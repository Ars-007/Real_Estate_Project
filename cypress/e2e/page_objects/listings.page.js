class ListingsPage {

get submitBtn() {return cy.contains('Start Search')};
get searchForm() {return cy.get ('[id=":r1:"]')};
get bedroomsForm() {return cy.get ('[id=":r2:"]')};
get numberOfBedrooms() {return cy.contains("2+")};
get startSearchBtn() {return cy.get('[class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeLarge MuiButton-containedSizeLarge MuiButton-fullWidth  css-9znbx"]')};
get moreInfoBtn() { return cy.get(".MuiBox-root.css-xi606m")};
get listingTitle() { return cy.get('div[class *= "MuiGrid-root"] div[class *= "MuiPaper-root MuiPaper-elevation MuiPaper"]')};
get CityForm() {return cy.get('[id=":r4:"]')};

get confirmAskinPrice() {return cy.get('div:nth-of-type(1)[class *="MuiGrid-root MuiGrid-item MuiGrid-grid-xs-6"]')};
get confirmSqaureFt() {return cy.get('div:nth-of-type(2)[class *="MuiGrid-root MuiGrid-item MuiGrid-grid-xs-6"]')};
get confirmLotSize() {return cy.get('div:nth-of-type(3)[class *="MuiGrid-root MuiGrid-item MuiGrid-grid-xs-6"]')};
get confirmListinfdate() {return cy.get('div:nth-of-type(4)[class *="MuiGrid-root MuiGrid-item MuiGrid-grid-xs-6"]')};
get confirmGarageSpace() {return cy.get('div:nth-of-type(5)[class *="MuiGrid-root MuiGrid-item MuiGrid-grid-xs-6"]')};
get confirmNumberOfBedrooms() { return cy.get(".MuiGrid-root").contains("Bedrooms:").invoke("text").then((text) => parseInt(text.replace(/\D/g, ""), 10));};
get confirmNumberOfBaths() {return cy.get('div:nth-of-type(7)[class *="MuiGrid-root MuiGrid-item MuiGrid-grid-xs-6"]')};
get confirmRealtor() {return cy.get('div:nth-of-type(8)[class *="MuiGrid-root MuiGrid-item MuiGrid-grid-xs-6"]')};

selectbedrooms () {
this.bedroomsForm.click();
this.numberOfBedrooms.click();
}
}
export default new ListingsPage();