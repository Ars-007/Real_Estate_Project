/// <reference types="cypress" />
import homePage from "../page_objects/home.page"
import registrationPage from "../page_objects/registration.page"
import verfication from "../../fixtures/verefication text.json"
describe('Register', () => {
    beforeEach(() => {
      cy.visit('/');
    });
    it('Should not register without email and password', () => {
      homePage.registerBtn.click();
      registrationPage.submitBtnInput.click();
      registrationPage.emailError.should('have.text',verfication.errorMsgs.emailFieldError);
      registrationPage.paswordError.should('have.text',verfication.errorMsgs.passwordFieldError);
      registrationPage.titleRegConfirm;
    });
      })