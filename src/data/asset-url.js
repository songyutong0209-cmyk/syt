// Public paths remain relative so subdirectory static hosting keeps working.
export const assetUrl = (path) => `${import.meta.env.BASE_URL}${path}`;
