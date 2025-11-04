class LoginPage {
  visit() {
    cy.visit('https://tutorialsninja.com/demo/index.php?route=account/login');
  }

  getEmailInput() {
    return cy.get('#input-email');
  }

  getPasswordInput() {
    return cy.get('#input-password');
  }

  getLoginButton() {
    return cy.get('input[type="submit"][value="Login"]');
  }

  getWarningMessage() {
    return cy.get('.alert.alert-danger');
  }

  login(email, password) {
    this.getEmailInput().clear().type(email);
    this.getPasswordInput().clear().type(password);
    this.getLoginButton().click();
  }
}

export default new LoginPage();
