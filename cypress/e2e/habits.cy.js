describe('Мої звички', () => {
  beforeEach(() => {
    cy.register();
  });

  it('додає звичку', () => {
    cy.addHabit('Читати', '20 хв');

    cy.contains('20 хв');
    cy.contains('0 з 1 виконано (0%)');
  });

  it('відмічає і знімає відмітку звички', () => {
    cy.addHabit('Читати');

    cy.get('[aria-label="Відмітити"]').click();
    cy.contains('1 з 1 виконано (100%)');
    cy.contains('1 д');

    cy.get('[aria-label="Зняти відмітку"]').click();
    cy.contains('0 з 1 виконано (0%)');
  });

  it('видаляє звичку', () => {
    cy.addHabit('Читати');

    cy.contains('видалити').click();
    cy.contains('Звичок ще немає. Додай першу.');
  });

  it('зберігає звички після оновлення сторінки', () => {
    cy.addHabit('Читати');
    cy.get('[aria-label="Відмітити"]').click();
    cy.contains('1 з 1 виконано (100%)');

    cy.reload();
    cy.contains('Читати');
    cy.contains('1 з 1 виконано (100%)');
  });
});
