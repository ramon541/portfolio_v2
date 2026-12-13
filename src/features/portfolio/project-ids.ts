export const projectIds = ["lms-evolog", "evolog-comercial"] as const;
export type ProjectId = (typeof projectIds)[number];

export function isProjectId(value: string): value is ProjectId {
  return (projectIds as readonly string[]).includes(value);
}
