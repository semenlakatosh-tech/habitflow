const API_URL = 'https://6b0ebdcc9c7de9cee406c7de.mockapi.io/api/v1';

export async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(API_URL + path, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    throw new Error('Сервер недоступний');
  }

  if (!response.ok) {
    throw new Error('Помилка сервера');
  }

  return response.json();
}
