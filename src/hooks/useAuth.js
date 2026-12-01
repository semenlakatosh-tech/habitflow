import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext.js';
import { request } from '../api/request.js';

function toUser(data) {
  return { id: data.id, name: data.name, email: data.email };
}

export function useAuth() {
  const { user, setUser } = useContext(AuthContext);

  async function login(email, password) {
    const users = await request('/users');
    const found = users.find(
      (item) => item.email === email && item.password === password,
    );

    if (!found) {
      throw new Error('Невірний email або пароль');
    }

    setUser(toUser(found));
  }

  async function register(name, email, password) {
    const users = await request('/users');

    if (users.some((item) => item.email === email)) {
      throw new Error('Цей email уже зареєстровано');
    }

    const created = await request('/users', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, habits: [] }),
    });

    setUser(toUser(created));
  }

  async function updateUser(name, email) {
    const updated = await request(`/users/${user.id}`, {
      method: 'PUT',
      body: JSON.stringify({ name, email }),
    });

    setUser(toUser(updated));
  }

  function logout() {
    setUser(null);
  }

  return { user, login, register, updateUser, logout };
}
