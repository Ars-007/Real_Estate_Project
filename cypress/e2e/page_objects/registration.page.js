class RegistrationPage {
    
    get firstNameInput() {return cy.get('[name="firstName"]')};
    get lastNameInput() {return cy.get('[name="lastName"]')};
    get emailInput() {return cy.get('[name="email"]')};
    get passwordInput() {return cy.get('[name="password"]')};
    get submitBtnInput() {return cy.get('[type="submit"]')};
    get titleRegConfirm() {return cy.title().should('eq','Register | Delek Homes')};
    get registratioError() {return cy.get('[role="alert"]')};
    get emailError() {return cy.get('[id=":r7:-helper-text"]')};
    get paswordError() {return cy.get('[id=":r8:-helper-text"]')};
    get profileTitle() {return cy.title().should("eq", "User: Profile | Delek Homes")};
}
export default new RegistrationPage();