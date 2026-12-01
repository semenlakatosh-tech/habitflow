describe('Головна сторінка', () => {
  it('відкривається і показує заголовок', () => {
    cy.visit('/');
    cy.contains('h1', 'Маленькі звички, великі зміни');
  });

  it('кнопка «Почати» веде на реєстрацію', () => {
    cy.visit('/');
    cy.contains('Почати').click();
    cy.url().should('include', '/register');
    cy.contains('h1', 'Реєстрація');
  });

  it('кнопка «Увійти» веде на сторінку входу', () => {
    cy.visit('/');
    cy.contains('header a', 'Увійти').click();
    cy.url().should('include', '/login');
  });
});
