---
trigger: always_on
---
# Backend layered architecture for this project

## 1. Overall layering

- Actions layer (`src/actions/*`):
  - Thin server actions, marked `"use server"`.
  - Responsibilities:
    - Accept raw input from UI or forms.
    - Call validation layer (for complex forms) or schemas wrapped in helpers.
    - If validation fails, immediately return the validation error result (no service call).
    - On success, delegate to service methods and return their result directly.
  - No direct Prisma, no file upload, no business logic, no DTO construction.

- Validation layer (`src/validation/*`):
  - Each domain (user, social-links, work-experiences, education, etc.) has a `*Validation` class extending `BaseValidation`.
  - Uses a single Zod form schema per domain (e.g. `WorkExperienceFormSchema`, `SocialLinksFormSchema`, `EducationFormSchema` and etc.).
  - Exposes methods like `validateCreate(data)` and `validateUpdate(data)` that call `validateWithSchema` with an activity label.
  - Returns `ValidationResult<z.output<typeof FormSchema>>`:
    - `{ success: true, data }` on success.
    - `{ success: false, error: AdminFormValidationErrorResult }` on failure.
  - Logging and error shaping are centralized in `BaseValidation`.

- Service layer (`src/services/*`):
  - Each domain has a `*Service` class extending `BaseService` and a singleton instance export.
  - Imports:
    - Its repository singleton from `src/repository/*`.
    - Relevant Zod schemas (form + server schemas) from `src/schema/*`.
    - Shared DTOs + mutation result types from `src/types/*`.
    - Utilities (e.g. `uploadPublicFile`) as needed.
  - Uses `this.execute<TPayload, TResult>(payload, handler, { activity, successMessage, errorMessage })` from `BaseService` for all operations.
  - Responsibilities:
    - Transform validated form payloads to server payloads (e.g. parse ints, trim strings, normalize nested arrays, handle backward compatibility with legacy encodings).
    - Orchestrate external side effects such as file uploads and additional business logics and take decisions like keeping exiting URLs when no new file is provided.
    - Call repository methods for all DB access.
    - Map raw DB records into DTOs (e.g. `WorkExperienceDTO[]`, `EducationDTO | null`).
  - Returns `Promise<AdminFormActionResult<TResult>>` where:
    - `success: true` branch contains `data` with a domain-specific result (e.g. `{ items: [...] }`, `WorkExperienceMutationResult`, counts, etc.).
    - `success: false` branch is shaped by `BaseService` and contains error metadata.

- Repository layer (`src/repository/*`):
  - Each domain has a `*Repository` class extending `BaseRepository` and a singleton export.
  - Imports the Prisma client from `@/lib/prisma`.
  - Responsibilities:
    - Encapsulate all Prisma calls (create, update, delete, find, transactions).
    - Provide domain-specific helpers like `findRootProfileId()`, `findAllForProfileOrdered(profileId)`, etc.
    - Use `BaseRepository` helpers (`create`, `update`, `delete`, `findFirst`, `findMany`, etc.) for standard operations.
    - Use `runOperation` directly for custom transactional or aggregate operations.
  - Never imported directly by actions or React components — only by services.

- Types layer (`src/types/*`):
  - All DTO and mutation result types live here, not in actions or services:
    - Example: `WorkExperienceDTO`, `WorkExperienceMutationResult`, education DTOs, etc.
  - DTOs represent stable shapes passed to the UI; they hide Prisma internals and DB-specific encodings.
  - When React components need props types derived from DTOs, they import them from this folder.

## 2. Existing domain patterns for better context

- User Info:
  - Actions (`user-info-form-actions.ts`) call `userValidation` and `userService`.
  - Validation: `userValidation` extends `BaseValidation`, wrapping `UserInfo` Zod schema.
  - Service: `userService` encapsulates business logic and uses a repository/service pattern for profile CRUD.
  - Actions simply glue validation + service and return the result.

- Social Links:
  - Validation: `SocialLinksValidation` wraps `SocialLinksFormSchema` with `validateCreate`/`validateUpdate`.
  - Repository: `SocialLinksRepository` encapsulates:
    - `findRootProfileId()`.
    - `createManyForProfile(data)` using `createMany`.
    - `replaceAllForProfile(profileId, data)` using `$transaction` and `deleteMany` + `createMany`.
    - `findAllOrdered()` for sorted retrieval.
  - Service (`SocialLinksService`):
    - Defines `SocialLinksCreatePayload` as `z.output<typeof SocialLinksFormSchema>`.
    - Uses `uploadPublicFile` to upload each icon into a `social-icons` container.
    - Builds arrays of prepared items with resolved icon URLs and delegates to repository methods.
    - Exposes `create`, `update`, and `getAll` with consistent `execute(...)` calls.
  - Actions (`social-links-actions.ts`):
    - Validate via `socialLinksValidation`.
    - Delegate to `socialLinksService` and return its result.

- Work Experiences:
  - Types: `WorkExperienceDTO`, `WorkExperienceMutationResult`, and nested DTO types live in `src/types/work-experiences.ts`.
  - Validation: `WorkExperiencesValidation` wraps `WorkExperienceFormSchema` with `validateCreate`/`validateUpdate`.
  - Repository: `WorkExperiencesRepository` encapsulates:
    - `findRootProfileId()` using `findFirst` on `profile`.
    - `findAllForProfileOrdered(profileId)` using `findMany` on `workExperience` with `sortOrder`.
    - `createForProfile(...)`, `updateById(id, data)`, `deleteById(id)` using `create`/`update`/`delete` helpers.
  - Service (`WorkExperiencesService`):
    - Types: `WorkExperienceFormPayload` (form schema output) and `WorkExperienceServerPayload` (server schema output).
    - `buildServerPayload` handles:
      - File upload of technologies via `uploadPublicFile("work-experience-tech", tech.icon)`.
      - Merging uploaded URL with `existingIconUrl`.
      - Converting string sortOrder to number.
      - Mapping achievements to `{ value }` objects.
    - `getAll()`:
      - Finds root profile, fetches experiences ordered by `sortOrder`.
      - Normalizes `technologies` from legacy `string[]` or new object-array JSON via a Zod union (`LegacyOrObjectArraySchema`).
      - Returns `AdminFormActionResult<WorkExperienceDTO[]>` via `execute`.
    - `create`, `update`, `delete` all delegate to `execute` with specific activities and messages.
  - Actions (`work-experience-actions.ts`):
    - `getWorkExperiences` calls `workExperiencesService.getAll()` and returns its result.
    - `createWorkExperience` / `updateWorkExperience` validate via `workExperiencesValidation` and then call the service.
    - No Prisma or file upload logic in actions.

- Education
  - `src/types/education.ts`:
    - Define and export:
      - `EducationDTO` (the DTO used by actions and UI components) — typically matching `EducationEntry` shape.
      - `EducationMutationResult` with a standard `{ success: true; message: string }` shape.
    - UI components (like `EducationEditFormProps`) consume DTOs from here.

  - `src/validation/education.ts`:
    - Implement `EducationValidation` extending `BaseValidation<typeof EducationFormSchema>`.
    - Provide `validateCreate(data)` and `validateUpdate(data)` methods that call `validateWithSchema` with activity names.
    - Export a singleton `educationValidation`.

  - `src/repository/education.ts`:
    - Implement `EducationRepository` extending `BaseRepository` with methods:
      - `findRootProfileId()` using `profile` model, throwing if none.
      - `findFirstForProfileOrdered(profileId)` for the primary education record.
      - (Or use `findAllForProfileOrdered` if multiple records are required.)
      - `createForProfile(data)` and `updateById(id, data)` using `create` / `update` helpers.
    - Export `educationRepository` singleton.

  - `src/services/education.ts`:
    - Implement `EducationService` extending `BaseService` with:
      - Types:
        - `EducationFormPayload = z.output<typeof EducationFormSchema>`
        - `EducationServerPayload = z.output<typeof EducationServerSchema>`
      - A private `buildServerPayload(payload)` that:
        - Trims and normalizes description.
        - Parses `sortOrder` string into a number.
        - Forwards highlights array without shape changes.
      - A private `normalizeHighlights(json)` that:
        - Accepts legacy `string[]` or `{ value: string }[]`.
        - Returns a clean `[{ value: string }]` list.
        - (Same logic currently in actions.)
      - Methods:
        - `get(): Promise<AdminFormActionResult<EducationDTO | null>>`
          - Uses `execute<null, EducationDTO | null>`.
        - `create(data: EducationFormPayload): Promise<AdminFormActionResult<EducationMutationResult>>`
          - Uses `execute`.
          - Calls `educationRepository.createForProfile`.
        - `update(id: string, data: EducationFormPayload): Promise<AdminFormActionResult<EducationMutationResult>>`
          - Uses `execute`.
          - Calls `educationRepository.updateById`.
    - Export `educationService` singleton.

  - `src/actions/education-actions.ts`:
    - Replace inline types, Prisma, and Zod parsing with:
      - Imports:
        - `EducationFormInput` from schema.
        - `educationService` from services.
        - `educationValidation` from validation.
        - DTO + mutation types from `src/types/education`.
        - `AdminFormActionResult` from `src/types/admin-form`.
    - Implement actions as:
      - `getEducation = async () => educationService.get();`
      - `createEducation(formData)`:
        - Validate via `educationValidation.validateCreate(formData)`.
        - On failure → return `validationResults.error`.
        - On success → call `educationService.create(validationResults.data)`.
      - `updateEducation(id, formData)`:
        - Validate via `educationValidation.validateUpdate(formData)`.
        - On failure → return `validationResults.error`.
        - On success → call `educationService.update(id, validationResults.data)`.

## Base Layer Protection Rules

- Never modify base layers:
  - `BaseService`
  - `BaseRepository`
  - `BaseValidation`

- These base layers are considered stable, framework-level abstractions.
- They are already generalized, tested, and architecturally correct.
- They must remain unchanged regardless of specific resource requirements.

### Adaptation Rule

- If a resource layer (e.g., Education, Experience, Project, etc.) conflicts with a base layer:
  - Do NOT change the base layer.
  - Refactor the resource-specific implementation to comply with the base layer contract.
  - Align method signatures, return types, generics, and execution patterns with base layer expectations.

### Architectural Principle

- Base layers define the system contract.
- Feature/resource layers must adapt to that contract.
- Specific use-cases must never weaken or reshape foundational abstractions.

## 4. General principles

- All backend side logic must flow: Actions → Validation → Services → Repositories → Prisma.
- All file uploads, multi-step orchestration and additional business logic belong in services, never in actions.
- All schema parsing for UI inputs is done via Zod in the validation layer (or, in special cases, via helpers that mirror `BaseValidation` behavior).
- Services and repositories should log through the existing `BaseService` and `BaseRepository` mechanisms for observability.
- DTOs and mutation result types must be shared from `src/types` to avoid duplication and drift.

Use this guideline whenever adding or refactoring backend features so they match the existing user-info, social-links, and work-experience design.
