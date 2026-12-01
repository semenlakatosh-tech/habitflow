import { mount } from 'cypress/react';
import { MemoryRouter } from 'react-router';
import App from '../../src/App.jsx';

describe('App', () => {
  it('показує заголовок головної сторінки', () => {
    mount(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );
    cy.contains('h1', 'Маленькі звички, великі зміни');
  });
});
