export function getAccessToken() {
  const token = localStorage.getItem("authUser");

  if (!token) return null;

  return `Bearer ${JSON.parse(token).token}`;
}