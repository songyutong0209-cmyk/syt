// Prefix public paths with Vite BASE_URL so subdirectory hosting (/syt/) keeps working.
export const assetUrl = (path) => `${import.meta.env.BASE_URL}${path}`;
