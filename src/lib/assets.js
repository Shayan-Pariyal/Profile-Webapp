/* Automatic image discovery (paths are relative to src/lib/).
   Images live in src/assets/ and are NOT committed to GitHub. */

const profileModules = import.meta.glob(
  "../assets/profile.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, query: "?url", import: "default" }
);

export const profileImage = Object.values(profileModules)[0] || null;

const photoModules = import.meta.glob(
  "../assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, query: "?url", import: "default" }
);

export const photos = Object.entries(photoModules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, src]) => ({
    src,
    name: path.split("/").pop().replace(/\.[^.]+$/, ""),
  }));

const nccModules = import.meta.glob(
  [
    "../assests/ncc/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
    "../assets/ncc/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  ],
  { eager: true, query: "?url", import: "default" }
);

export const nccPhotos = Object.entries(nccModules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, src]) => ({
    src,
    name: path.split("/").pop().replace(/\.[^.]+$/, ""),
  }));

const publicationModules = import.meta.glob(
  "../assets/publication/*.{jpg,jpeg,png,webp,svg,JPG,JPEG,PNG,WEBP,SVG}",
  { eager: true, query: "?url", import: "default" }
);

/* Paper system model: src/assets/publication/system-model.<ext> */
export const systemModelImage =
  Object.entries(publicationModules).find(([path]) =>
    path.toLowerCase().includes("system-model")
  )?.[1] ||
  Object.values(publicationModules)[0] ||
  null;

const projectImageModules = import.meta.glob(
  "../assets/projects/**/*.{jpg,jpeg,png,webp,svg,JPG,JPEG,PNG,WEBP,SVG}",
  { eager: true, query: "?url", import: "default" }
);

const projectImages = Object.entries(projectImageModules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, src]) => ({
    path,
    src,
    filename: path.split("/").pop().toLowerCase(),
  }));

/* Image naming convention (inside src/assets/projects/, subfolders allowed):
     <project-id>-system.<ext>   -> left slot  (architecture / method diagram)
     <project-id>-result.<ext>   -> right slot (results / evaluation)
   Example: medical-ai-system.png, medical-ai-result.png
   Older keyword-based names still work as a fallback. */

export function matchProjectImage(project, kind) {
  const exactName = `${project.id}-${kind}`;

  const exact = projectImages.find(
    (image) => image.filename.replace(/\.[^.]+$/, "") === exactName
  );
  if (exact) return exact.src;

  // Fallback: legacy keyword matching
  const terms = kind === "system" ? project.systemMatch : project.resultMatch;
  const exclude =
    kind === "system" ? ["result", "eval", "comparison", "output"] : [];

  const legacy = projectImages.find(
    (image) =>
      terms.some((term) => image.filename.includes(term)) &&
      !exclude.some((term) => image.filename.includes(term))
  );

  return legacy?.src || null;
}
