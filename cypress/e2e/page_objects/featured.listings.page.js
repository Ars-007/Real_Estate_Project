class FeaturedListingsPage {
    
get searchField() {return cy.get ('[id=":r5:"]')};
get startSearchBtn() {return cy.contains('Start Search')};
get bedroomsField() {return cy.get ('[id=":r6:"]')};
get number0fBedrooms() {return cy.contains("2+")};
get CityField() {return cy.get('[id=":r8:"]')};
get listingData() { return cy.get(".MuiGrid-root.MuiGrid-item.MuiGrid-grid-xs-6")};
get confirmListingTitle() {return cy.get('')};
get priceCheck() { return cy.url().then((url) => {
    const priceRange = url.match(/price=(\d+)-(\d+)/);
    const minPrice = parseInt(priceRange[1], 10);
    const maxPrice = parseInt(priceRange[2], 10);
    expect(minPrice).to.be.at.least(600000);
    expect(maxPrice).to.be.lte(701000);}
)};
}
export default new FeaturedListingsPage();