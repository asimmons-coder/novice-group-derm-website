// New clinical pages stay out of production until a physician signs them off.
// Preview deployments and local builds show them, marked as drafts and noindexed.
// To publish one page: set its `status` to 'approved' in src/lib/treatments.ts.
export const isProductionDeployment = process.env.VERCEL_ENV === 'production';

export const showDrafts = !isProductionDeployment;
