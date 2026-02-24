import { ProfileStatsFormSchema } from "@/schema/profile-stats-schema";

import { BaseValidation } from "./base-validation";

class ProfileStatsValidation extends BaseValidation<typeof ProfileStatsFormSchema> {
  protected readonly schema = ProfileStatsFormSchema;

  constructor() {
    super("ProfileStatsValidation");
  }

  validateCreate(data: unknown) {
    return this.validateWithSchema("create", ProfileStatsFormSchema, data);
  }

  validateUpdate(data: unknown) {
    return this.validateWithSchema("update", ProfileStatsFormSchema, data);
  }
}

export const profileStatsValidation = new ProfileStatsValidation();
