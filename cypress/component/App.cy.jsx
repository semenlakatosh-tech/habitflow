import { mount } from 'cypress/react';
import App from '../../src/App.jsx';

describe('App', () => {
  it('показує заголовок головної сторінки', () => {
    mount(<App />);
    cy.contains('h1', 'Маленькі звички, великі зміни');
  });
});
