import { render } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import AuthProvider from '../context/AuthProvider.jsx';

export const testUser = {
  id: '1',
  name: 'Семен Лакатош',
  email: 'semen@example.com',
};

export function loginAs(user) {
  localStorage.setItem('user', JSON.stringify(user));
}

export function renderPage(page, path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <Routes>
          <Route path={path} element={page} />
          <Route path="/" element={<p>Головна сторінка</p>} />
          <Route path="/login" element={<p>Сторінка входу</p>} />
          <Route path="/habits" element={<p>Сторінка звичок</p>} />
          <Route path="/profile" element={<p>Сторінка профілю</p>} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>,
  );
}

export function jsonResponse(data, ok = true) {
  return Promise.resolve({ ok, json: () => Promise.resolve(data) });
}
