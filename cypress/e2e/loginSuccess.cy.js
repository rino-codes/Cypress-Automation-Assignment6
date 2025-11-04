import LoginPage from '../support/pages/LoginPage';
import users from '../fixtures/users.json';

describe('TutorialsNinja Demo – Login Success', () => {
  beforeEach(() => {
    LoginPage.visit();
  });

  it('should login successfully and display My Account page', () => {
    LoginPage.login(users.validUser.email, users.validUser.password);

    // Verify page title or account heading
    cy.get('h2').should('contain.text', 'My Account');

    // Optional: check URL
    cy.url().should('include', 'route=account/account');
  });
});
