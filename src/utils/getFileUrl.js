export const getFileUrl = (path) => {
  if (!path) return undefined;
  if (path.startsWith("http")) return path;
  const backendOrigin = import.meta.env.VITE_API_URL.replace("/api", "");
  return `${backendOrigin}${path}`;
};