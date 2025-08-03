/// <reference types="cypress" />
import { faker } from "@faker-js/faker";
import homePage from "../page_objects/home.page";
import registrationPage from "../page_objects/registration.page";
import dashbordPage from "../page_objects/dashbord.page";
import loginPage from "../page_objects/login.page";
import credentials from "../../fixtures/user credentials.json"
import verefication from "../../fixtures/verefication text.json"
const email = faker.internet.email();
const password = faker.string.uuid();
describe("Register", () => {
  beforeEach(() => {
    cy.visit("/");
  });
  it("Should register a new user account", () => {
    homePage.registerBtn.click();
    registrationPage.firstNameInput.type(credentials.username);
    registrationPage.lastNameInput.type(credentials.userpass);
    registrationPage.emailInput.type(email);
    registrationPage.passwordInput.type(password);
    registrationPage.submitBtnInput.click();

    dashbordPage.roleLbl.should("have.text",verefication.dashboard.role);
    dashbordPage.fullNameLbl.should("have.text",verefication.dashboard.username);
    registrationPage.profileTitle;
    dashbordPage.confirmDashboard;

    dashbordPage.userIconBtn.click();
    dashbordPage.logoutBtn.click();

    loginPage.loginBtn.click();
    loginPage.login(email, password);
  });
});
