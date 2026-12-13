/* Loads personal data from src/content.js (private, gitignored).
   Falls back to src/content.example.js (placeholders) when it is absent. */

const localContent = import.meta.glob("../content.js", { eager: true });
const exampleContent = import.meta.glob("../content.example.js", { eager: true });

const content =
  Object.values(localContent)[0] || Object.values(exampleContent)[0];

export const {
  PROFILE,
  categories,
  projects,
  milestones,
  experiences,
  PUBLICATION,
  passReferences,
  beyond,
} = content;
