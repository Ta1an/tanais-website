import { joinURL } from "ufo";

export const useAssetUrl = () => {
  const { app } = useRuntimeConfig();

  return (path: string) => joinURL(app.baseURL, path);
};