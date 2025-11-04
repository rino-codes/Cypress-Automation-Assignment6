describe('TutorialsNinja Demo – Product Navigation and Validation', () => {
  beforeEach(() => {
    // Visit login page
    cy.visit('https://tutorialsninja.com/demo/index.php?route=account/login');

    // Login with valid credentials
    cy.get('#input-email').clear().type('obaidtest123@gmail.com');
    cy.get('#input-password').clear().type('obaid@123');
    cy.get('input[type="submit"][value="Login"]').click();

    // Assert login success
    cy.url().should('include', 'route=account/account');
    cy.contains('My Account').should('be.visible');
  });

  it('should navigate to Laptops & Notebooks and open MacBook product', () => {
    // Instead of using dropdown hover, directly visit the Laptops & Notebooks page
    cy.visit('https://tutorialsninja.com/demo/index.php?route=product/category&path=18');

    // Wait for page to load
    cy.get('h2').should('contain.text', 'Laptops & Notebooks');

    // Click on "MacBook"
    cy.contains('MacBook').should('be.visible').click();

    // Assert MacBook product page
    cy.get('h1').should('contain.text', 'MacBook');
    cy.url().should('include', 'product/product');
  });
});
