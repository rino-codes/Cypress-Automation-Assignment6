class InventoryPage {
  elements = {
    title: () => cy.get('.title'),
    products: () => cy.get('.inventory_item'),
    menuButton: () => cy.get('#react-burger-menu-btn')
  }

  verifyHomePage() {
    this.elements.title().should('contain.text', 'Products')
  }

  verifyProductsVisible() {
    this.elements.products().should('have.length.greaterThan', 0)
  }
}

export default new InventoryPage()
