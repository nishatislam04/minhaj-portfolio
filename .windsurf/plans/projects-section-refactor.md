# Projects Section Refactor Strategy

This plan focuses specifically on refactoring the complex Projects section to reduce complexity, improve maintainability, and make it easier to work with without breaking existing functionality.

## Current Problems Analysis

### 1. **Massive Component Files**
- `ProjectCard.tsx`: 369 lines - handles 3 variants, status badges, action buttons, and complex conditional rendering
- `ProjectModal.tsx`: 283 lines - handles modal layout, image carousel, and all project details
- `ProjectGrid.tsx`: 121 lines - manages state, filtering, sorting, and rendering logic

### 2. **Mixed Responsibilities**
- Data transformation in `Projects.tsx` (40+ lines of mapping logic)
- UI logic mixed with business logic in components
- No clear separation between display and behavior

### 3. **Complex Conditional Logic**
- Multiple variant handling in ProjectCard
- Complex grid layout logic in ProjectGrid
- Nested conditionals making code hard to follow

### 4. **Tight Coupling**
- Components directly depend on specific data structures
- Hard to test individual pieces
- Changes ripple through multiple files

## Refactor Strategy: Divide and Conquer

### Phase 1: Extract Data Logic

**Create dedicated data hooks to separate concerns:**

```typescript
// hooks/useProjectsData.ts
export function useProjectsData() {
  const transformProject = useCallback((rawProject: RawProject): Project => {
    // Move transformation logic from Projects.tsx here
    return {
      id: rawProject.id,
      slug: rawProject.id,
      title: rawProject.title,
      coverImage: rawProject.coverImage || {
        src: rawProject.image || "",
        alt: `${rawProject.title} Screenshot`,
        priority: rawProject.featured,
      },
      // ... rest of transformation
    };
  }, []);

  const getProjectsByCategory = useCallback((projects: Project[]) => {
    return {
      featured: projects.filter(p => p.featured).sort(byPriority),
      regular: projects.filter(p => !p.featured).sort(byPriority),
      client: projects.filter(p => p.category === 'Client Project').sort(byPriority),
    };
  }, []);

  return { transformProject, getProjectsByCategory };
}
```

### Phase 2: Decompose ProjectCard

**Break down the monolithic ProjectCard into specialized components:**

```typescript
// components/ProjectCard/index.tsx
export function ProjectCard({ project, variant, onProjectClick }: ProjectCardProps) {
  return (
    <ProjectCardWrapper onClick={() => onProjectClick?.(project)}>
      <ProjectCardImage project={project} variant={variant} />
      <ProjectCardContent project={project} variant={variant} />
      <ProjectCardActions project={project} variant={variant} />
    </ProjectCardWrapper>
  );
}

// components/ProjectCard/ProjectCardImage.tsx
export function ProjectCardImage({ project, variant }: { project: Project; variant: string }) {
  return (
    <div className="relative h-48 overflow-hidden">
      <Image
        src={project.coverImage?.src || ""}
        alt={project.coverImage?.alt || ""}
        fill
        className={getVariantClasses(variant)}
        // ... image props
      />
      <ProjectStatusBadge status={project.status} />
    </div>
  );
}

// components/ProjectCard/ProjectStatusBadge.tsx
export function ProjectStatusBadge({ status }: { status: string }) {
  const badgeConfig = {
    'in-progress': { icon: ClockIcon, label: 'In Progress', className: 'blue' },
    'coming-soon': { icon: ClockIcon, label: 'Coming Soon', className: 'purple' },
  };
  
  const config = badgeConfig[status];
  if (!config) return null;
  
  return (
    <div className={`flex items-center gap-1 rounded-full border border-${config.className}-500/30 bg-${config.className}-500/20 px-2 py-1 text-${config.className}-300 text-xs`}>
      <config.icon className="h-3 w-3" />
      {config.label}
    </div>
  );
}
```

### Phase 3: Simplify ProjectGrid

**Extract layout logic and state management:**

```typescript
// hooks/useProjectGrid.ts
export function useProjectGrid(projects: Project[], clientProjects?: Project[]) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const projectCategories = useMemo(() => ({
    featured: projects.filter(p => p.featured).sort(byPriority),
    regular: projects.filter(p => !p.featured).sort(byPriority),
    client: clientProjects?.sort(byPriority) || [],
  }), [projects, clientProjects]);

  const handleProjectClick = useCallback((project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedProject(null);
  }, []);

  return {
    projectCategories,
    selectedProject,
    isModalOpen,
    handleProjectClick,
    handleCloseModal,
  };
}

// components/ProjectSection.tsx
export function ProjectSection({ projects, clientProjects }: ProjectSectionProps) {
  const { projectCategories, selectedProject, isModalOpen, handleProjectClick, handleCloseModal } = useProjectGrid(projects, clientProjects);

  return (
    <div className="space-y-12">
      <ProjectCategorySection 
        title="Featured Projects" 
        projects={projectCategories.featured.slice(0, 2)}
        variant="featured"
        onProjectClick={handleProjectClick}
      />
      
      <ProjectCategorySection 
        title="Client Projects" 
        projects={projectCategories.client}
        variant="featured"
        onProjectClick={handleProjectClick}
      />
      
      <ProjectBentoGrid 
        projects={projectCategories.regular}
        onProjectClick={handleProjectClick}
      />
      
      <ProjectModal 
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}
```

### Phase 4: Modularize ProjectModal

**Break down the modal into manageable pieces:**

```typescript
// components/ProjectModal/index.tsx
export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-h-[85vh] w-full max-w-[85vw] overflow-y-auto">
        <ProjectModalHero project={project} />
        <ProjectModalContent project={project} />
      </DialogContent>
    </Dialog>
  );
}

// components/ProjectModal/ProjectModalHero.tsx
export function ProjectModalHero({ project }: { project: Project }) {
  return (
    <div className="relative h-80 md:h-96 lg:h-112">
      <ProjectModalImage project={project} />
      <ProjectModalOverlay project={project} />
    </div>
  );
}

// components/ProjectModal/ProjectModalContent.tsx
export function ProjectModalContent({ project }: { project: Project }) {
  return (
    <div className="p-6 space-y-6">
      <ProjectModalHeader project={project} />
      <ProjectModalDescription project={project} />
      <ProjectModalTechnologies project={project} />
      <ProjectModalFeatures project={project} />
      <ProjectModalResults project={project} />
      <ProjectModalActions project={project} />
    </div>
  );
}
```

## Benefits of This Approach

### 1. **Reduced Complexity**
- Each component has a single responsibility
- Easier to understand and modify
- Clear boundaries between concerns

### 2. **Better Testability**
- Can test each piece independently
- Mock dependencies easily
- More focused unit tests

### 3. **Improved Reusability**
- Status badges can be used elsewhere
- Card components can be reused
- Modal pieces can be combined differently

### 4. **Easier Maintenance**
- Changes to one variant don't affect others
- Clear file structure makes navigation easy
- Reduced cognitive load when working on features

### 5. **Better Performance**
- Smaller components enable better memoization
- Lazy loading of modal pieces
- Optimized re-renders

## File Structure After Refactor

```
src/homepage-sections/projects/
├── Projects.tsx (simplified - just orchestrates)
├── hooks/
│   ├── useProjectsData.ts
│   └── useProjectGrid.ts
├── components/
│   ├── ProjectSection.tsx
│   ├── ProjectCategorySection.tsx
│   ├── ProjectBentoGrid.tsx
│   └── ProjectCard/
│       ├── index.tsx
│       ├── ProjectCardImage.tsx
│       ├── ProjectCardContent.tsx
│       ├── ProjectCardActions.tsx
│       └── ProjectStatusBadge.tsx
└── ProjectModal/
    ├── index.tsx
    ├── ProjectModalHero.tsx
    ├── ProjectModalContent.tsx
    ├── ProjectModalImage.tsx
    ├── ProjectModalHeader.tsx
    └── ProjectModalActions.tsx
```

## Migration Strategy

### Step 1: Create New Structure
1. Create hooks directory and extract data logic
2. Create new component directories
3. Build new components alongside existing ones

### Step 2: Gradual Replacement
1. Replace data transformation in Projects.tsx with hooks
2. Replace ProjectCard with new modular version
3. Replace ProjectGrid with new structure
4. Replace ProjectModal with modular version

### Step 3: Cleanup
1. Remove old component files
2. Update imports
3. Add comprehensive tests
4. Update documentation

## Expected Outcomes

### Code Quality
- **70% reduction** in largest file size (369 → ~100 lines)
- **Clear separation** of concerns
- **Consistent patterns** across all components

### Developer Experience
- **Easier to understand** - each file has one purpose
- **Faster to modify** - changes are localized
- **Better debugging** - clear component boundaries

### Maintainability
- **Reduced bugs** - less complex logic
- **Easier testing** - focused unit tests
- **Better onboarding** - clear file structure

This focused refactor will make the Projects section much more approachable and maintainable while preserving all existing functionality.