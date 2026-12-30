/*
 * Blog authors. Posts set `author: <id>` in their front matter.
 *
 * Posts are credited to the team by default. To credit a real person, add them here with
 * their own name, role and bio. Don't invent writers: search engines read these as people.
 */

/** `team` marks the company itself as the author, so search engines don't read it as a person. */
export type Author = { id: string; name: string; role: string; bio: string; color: string; team?: boolean };

export const authors: Author[] = [
  {
    id: 'bigbrosai-team',
    name: 'BigBrosAI Team',
    role: 'WhatsApp Business API platform',
    bio: 'Written by the team behind BigBrosAI, the WhatsApp Business API platform for Indian businesses.',
    color: '#0B2E23',
    team: true,
  },
];

const byId: Record<string, Author> = Object.fromEntries(authors.map((a) => [a.id, a]));

/** Looks up an author by id; unknown values are treated as a plain name. */
export function getAuthor(idOrName: string): Author {
  return byId[idOrName] ?? { id: idOrName, name: idOrName, role: 'BigBrosAI', bio: '', color: '#0B2E23' };
}

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
