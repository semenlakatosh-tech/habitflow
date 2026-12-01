const API_URL = 'https://6b0ebdcc9c7de9cee406c7de.mockapi.io/api/v1';
let createdUserId = null;

Cypress.Commands.add('register', (name = 'Тест Тестович') => {
  const email = `test${Date.now()}@example.com`;

  cy.intercept('POST', '**/users').as('createUser');
  cy.visit('/register');
  cy.get('#name').type(name);
  cy.get('#email').type(email);
  cy.get('#password').type('123456');
  cy.contains('button', 'Зареєструватися').click();

  cy.wait('@createUser')
    .its('response.body.id')
    .then((id) => {
      createdUserId = id;
    });
  cy.url().should('include', '/habits');

  return cy.wrap(email);
});

Cypress.Commands.add('openUserMenu', () => {
  cy.get('[aria-label="Меню користувача"]').click();
});

Cypress.Commands.add('addHabit', (title, goal) => {
  cy.contains('button', '+ додати звичку').click();
  cy.get('input[placeholder="Назва звички"]').type(title);
  if (goal) {
    cy.get('input[placeholder^="Мета"]').type(goal);
  }
  cy.contains('button', 'Додати').click();
  cy.contains(title).should('be.visible');
});

afterEach(() => {
  if (createdUserId) {
    cy.request({
      method: 'DELETE',
      url: `${API_URL}/users/${createdUserId}`,
      failOnStatusCode: false,
    });
    createdUserId = null;
  }
});
