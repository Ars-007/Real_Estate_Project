class DashboardPage{
   
   get userIconBtn() {return cy.get('button [class*= "MuiAvatar-root"]')};  
   get logoutBtn() {return cy.contains('Logout')};
   get roleLbl() {return cy.get('a p')};
   get fullNameLbl() {return cy.get('a h6')}
   get confirmDashboard() {return cy.url().should("include", "dashboard/user/profile")};
}

export default new DashboardPage ();
