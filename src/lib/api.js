// Backend URL comes from frontend/.env (VITE_API_URL)
const API = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');

export async function post(path, data) {
  try {
    const res = await fetch(`${API}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json().catch(() => ({}));
    return {
      ok: res.ok && json.success === true,
      message: json.message || (res.ok ? 'Done!' : 'Something went wrong. Please try again.'),
    };
  } catch (err) {
    return { ok: false, message: 'Cannot reach the server. Please try again later.' };
  }
}
