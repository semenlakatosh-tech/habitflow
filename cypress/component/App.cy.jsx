import { mount } from 'cypress/react';
import { MemoryRouter } from 'react-router';
import App from '../../src/App.jsx';
import AuthProvider from '../../src/context/AuthProvider.jsx';

describe('App', () => {
  it('показує заголовок головної сторінки', () => {
    mount(
      <MemoryRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </MemoryRouter>,
    );
    cy.contains('h1', 'Маленькі звички, великі зміни');
  });
});
