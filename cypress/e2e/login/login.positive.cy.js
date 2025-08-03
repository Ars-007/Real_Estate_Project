/// <reference types="cypress" />
import loginPage from "../page_objects/login.page"
import homePage from "../page_objects/home.page"
import dashbordPage from "../page_objects/dashbord.page"
import credentials from "../../fixtures/user credentials.json"
import verefication from "../../fixtures/verefication text.json"
describe('Login', () => {
    beforeEach(() => {
      cy.visit('/')
    })
    it('Should log in with your existing account as a user', () => {
      homePage.loginBtn.click();
      loginPage.emailInput.type(credentials.email);
      loginPage.passwordInput.type(credentials.password);
      loginPage.loginBtn.click()
      //
      dashbordPage.roleLbl.should('have.text',verefication.dashboard.role);
      dashbordPage.fullNameLbl.should('have.text',verefication.dashboard.fullName);
      cy.title().should('eq','User: Profile | Delek Homes')
    });
      });