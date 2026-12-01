import { mount } from 'cypress/react';
import App from '../../src/App.jsx';

describe('App', () => {
  it('показує назву застосунку', () => {
    mount(<App />);
    cy.contains('h1', 'HabitFlow');
  });
});
