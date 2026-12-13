export async function api(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('token');
  const res = await fetch(`/api${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);

  // an expired token sends the user back to login
  if (res.status === 401 && token) {
    localStorage.clear();
    window.location.assign('/login');
  }
  if (!res.ok) throw new Error(data?.error || 'Request failed');
  return data;
}