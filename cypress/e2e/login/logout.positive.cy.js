/// <reference types="cypress" />
import homePage from "../page_objects/home.page";
import dashbordPage from "../page_objects/dashbord.page";
describe("Logout",() => {
  beforeEach(() => {
     cy.visit("/");
    cy.login1();
    cy.reload(); 
  });

  it("Should log out", () => {

    homePage.dashBoard;
    dashbordPage.userIconBtn.click();
    dashbordPage.logoutBtn.click();

    cy.title().should("eq", "Login | Delek Homes");
  });
});
