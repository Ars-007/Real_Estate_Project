class HomePage {

get loginBtn() {return cy.get('[href="/auth/login"]')};
get registerBtn() {return cy.get('[href="/auth/register"]')};
get darkmodeSwitch() {return cy.get('[type="checkbox"]')};
get dashBoard() {return cy.contains('Dashboard').click()};
}
export default new HomePage();