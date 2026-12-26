import { getCollection, type CollectionEntry } from 'astro:content';

export type Role = CollectionEntry<'experience'>;
export type School = CollectionEntry<'education'>;

const sortKey = (ym: string) => (ym === 'present' ? '9999-99' : ym);

/** Roles grouped by company: companies by their latest role, roles newest first. */
export async function getExperience(): Promise<{ company: string; roles: Role[] }[]> {
  const roles = (await getCollection('experience')).sort(
    (a, b) =>
      b.data.start.localeCompare(a.data.start) ||
      sortKey(b.data.end).localeCompare(sortKey(a.data.end)) ||
      a.id.localeCompare(b.id),
  );
  const groups: { company: string; roles: Role[] }[] = [];
  for (const role of roles) {
    let group = groups.find((g) => g.company === role.data.company);
    if (!group) groups.push((group = { company: role.data.company, roles: [] }));
    group.roles.push(role);
  }
  return groups;
}

/** Schools, most recent first. */
export async function getEducation(): Promise<School[]> {
  return (await getCollection('education')).sort(
    (a, b) => b.data.end - a.data.end || b.data.start - a.data.start,
  );
}

/** Heading ids match the anchors the old pages had (#juniper-square, #arklexai). */
export const headingId = (text: string) =>
  text.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/g, '-');
