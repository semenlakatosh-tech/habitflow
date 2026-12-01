describe('Авторизація', () => {
  it('реєструє нового користувача', () => {
    cy.register('Тест Тестович');

    cy.contains('Звичок ще немає. Додай першу.');
    cy.get('[aria-label="Меню користувача"]').should('have.text', 'ТТ');
  });

  it('показує помилку при неправильному паролі і входить з правильним', () => {
    cy.register().then((email) => {
      cy.openUserMenu();
      cy.contains('button', 'Вийти').click();
      cy.url().should('include', '/login');

      cy.get('#email').type(email);
      cy.get('#password').type('wrong');
      cy.contains('button', 'Увійти').click();
      cy.contains('Невірний email або пароль');

      cy.get('#password').clear().type('123456');
      cy.contains('button', 'Увійти').click();
      cy.url().should('include', '/habits');
    });
  });

  it('не дає зареєструватися на зайнятий email', () => {
    cy.register().then((email) => {
      cy.openUserMenu();
      cy.contains('button', 'Вийти').click();

      cy.visit('/register');
      cy.get('#name').type('Інший');
      cy.get('#email').type(email);
      cy.get('#password').type('123456');
      cy.contains('button', 'Зареєструватися').click();
      cy.contains('Цей email уже зареєстровано');
    });
  });

  it('перенаправляє гостя із захищених сторінок на вхід', () => {
    cy.visit('/habits');
    cy.url().should('include', '/login');

    cy.visit('/stats');
    cy.url().should('include', '/login');
  });
});
