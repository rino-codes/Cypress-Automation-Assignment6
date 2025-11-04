import LoginPage from '../support/pages/LoginPage';
import users from '../fixtures/users.json';

describe('TutorialsNinja Demo – Login Failure', () => {
  beforeEach(() => {
    LoginPage.visit();
  });

  it('displays warning for invalid credentials', () => {
    LoginPage.login(users.invalidUser.email, users.invalidUser.password);
    LoginPage.getWarningMessage()
      .should('be.visible')
      .and('contain.text', 'Warning: No match for E-Mail Address and/or Password.');
  });
});
