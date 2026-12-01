describe('Профіль і меню користувача', () => {
  beforeEach(() => {
    cy.register('Тест Тестович');
  });

  it('відкриває налаштування з меню користувача', () => {
    cy.openUserMenu();
    cy.contains('Тест Тестович');
    cy.contains('Налаштування').click();

    cy.url().should('include', '/profile');
    cy.get('#name').should('have.value', 'Тест Тестович');
  });

  it('змінює ім’я і оновлює ініціали в шапці', () => {
    cy.openUserMenu();
    cy.contains('Налаштування').click();

    cy.get('#name').clear().type('Іван Петренко');
    cy.contains('button', 'Зберегти').click();

    cy.contains('Збережено');
    cy.get('[aria-label="Меню користувача"]').should('have.text', 'ІП');
  });

  it('виходить з акаунта', () => {
    cy.openUserMenu();
    cy.contains('button', 'Вийти').click();

    cy.url().should('include', '/login');
    cy.visit('/habits');
    cy.url().should('include', '/login');
  });
});
