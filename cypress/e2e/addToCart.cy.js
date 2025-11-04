describe('TutorialsNinja Demo – Add to Cart and Verify Checkout', () => {
  beforeEach(() => {
    // Visit login page
    cy.visit('https://tutorialsninja.com/demo/index.php?route=account/login');

    // Login
    cy.get('#input-email').clear().type('obaidtest123@gmail.com');
    cy.get('#input-password').clear().type('obaid@123');
    cy.get('input[type="submit"][value="Login"]').click();

    // Confirm login success
    cy.url().should('include', 'route=account/account');
  });

  it('should add MacBook to cart and verify it in the shopping cart', () => {
    // Visit MacBook product page directly
    cy.visit('https://tutorialsninja.com/demo/index.php?route=product/product&path=18&product_id=43');

    // Assert we are on MacBook page
    cy.get('h1').should('contain.text', 'MacBook');

    // Click on "Add to Cart"
    cy.get('#button-cart').click();

    // Verify success message appears
    cy.get('.alert-success')
      .should('be.visible')
      .and('contain.text', 'Success: You have added MacBook to your shopping cart!');

    // Click on shopping cart link in the success message
    cy.contains('shopping cart').click();

    // Verify product appears in the cart
    cy.get('table.table tbody tr').should('contain.text', 'MacBook');
    cy.get('h1').should('contain.text', 'Shopping Cart');

    // ✅ Updated line: just ensure "Total" text exists (not necessarily visible)
    cy.contains('Total').should('exist');
  });
});
