const months = [
  'січень',
  'лютий',
  'березень',
  'квітень',
  'травень',
  'червень',
  'липень',
  'серпень',
  'вересень',
  'жовтень',
  'листопад',
  'грудень',
];

describe('Статистика', () => {
  beforeEach(() => {
    cy.register();
    cy.addHabit('Читати');
    cy.addHabit('Зарядка');
    cy.get('[aria-label="Відмітити"]').first().click();
    cy.contains('1 з 2 виконано (50%)');
    cy.contains('a', 'статистика').click();
    cy.url().should('include', '/stats');
  });

  it('показує статистику за відмітками', () => {
    cy.contains('За тиждень').parent().should('contain.text', '7%');
    cy.contains('Найдовша серія').parent().should('contain.text', '1днів');
  });

  it('показує статистику однієї звички', () => {
    cy.get('select').select('Читати');
    cy.contains('За тиждень').parent().should('contain.text', '14%');

    cy.get('select').select('Зарядка');
    cy.contains('За тиждень').parent().should('contain.text', '0%');
  });

  it('перемикає місяці календаря', () => {
    const today = new Date();
    const previous = new Date(today.getFullYear(), today.getMonth() - 1, 1);

    cy.contains(`${months[today.getMonth()]} ${today.getFullYear()}`);
    cy.get('[aria-label="Попередній місяць"]').click();
    cy.contains(`${months[previous.getMonth()]} ${previous.getFullYear()}`);
  });
});
