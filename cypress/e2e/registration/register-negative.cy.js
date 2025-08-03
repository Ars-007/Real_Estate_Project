/// <reference types="cypress" />
import homePage from "../page_objects/home.page";
import registrationPage from "../page_objects/registration.page";
import credentials from "../../fixtures/user credentials.json"
import verefication from "../../fixtures/verefication text.json"
describe('Register', () => {
  beforeEach(() => {
    cy.visit('/')
  })
  it('Should not register with existing email', () => {
    homePage.registerBtn.click();
    registrationPage.firstNameInput.type(credentials.firstName);
    registrationPage.lastNameInput.type(credentials.LastName);
    registrationPage.emailInput.type(credentials["admin email"]);
    registrationPage.passwordInput.type(credentials.registerpass);
    registrationPage.submitBtnInput.click();
    
    registrationPage.registratioError.should('have.text',verefication.dataFail.error);
    registrationPage.titleRegConfirm;
  });
    })
  