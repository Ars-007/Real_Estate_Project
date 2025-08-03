/// <reference types="cypress" />
import homePage from "../page_objects/home.page"
import listingsPage from "../page_objects/listings.page"
import listingDetails from "../../fixtures/listingDetails.json"
import featuredListingsPage from "../page_objects/featured.listings.page";
import credentials from "../../fixtures/user credentials.json";
import 'cypress-file-upload';
describe('HomePage Search', () => {
 
  let listingId;

  before(() =>{
    cy.login1(credentials["admin email"],credentials["admin password"]);
    cy.createListingAPI(listingDetails).then((id) => {
      listingId = id;
  });
  });
  beforeEach(() => {
    cy.errorHandler();
    cy.visit('/');
    homePage.darkmodeSwitch.click();
  });
  after(() => {
    cy.deleteListing(listingId);
  });
  
  it('Should search by keyword', () => {
    listingsPage.searchForm.click().type(listingDetails.title);
    listingsPage.submitBtn.click();
    //assertion
    listingsPage.listingTitle.contains(listingDetails.title).should("be.visible");
  });
  it('Should search by bedrooms', () => {
    listingsPage.selectbedrooms();
    listingsPage.startSearchBtn.click();
    listingsPage.moreInfoBtn.eq(Math.floor(Math.random() * 5)).click();
    //assertion
    listingsPage.confirmNumberOfBedrooms.should("be.at.least", 2);
  });
  it('Should search by city', () => {
    listingsPage.CityForm.click().type(listingDetails.city);
    listingsPage.startSearchBtn.click();
    listingsPage.moreInfoBtn.click();
    //assertion
    listingDetails.listingDetails.forEach((info) => {
      const [value] = info.split(':'); 
      cy.contains(`${value}:`)
        .invoke('text') 
        .should('include', info.replace(/\u00a0/g, ' ').trim());
    });
  });
it('Should search by price', () =>{
cy.visit('https://dev.delekhomes.com/featured-listings?price=699990-699990')
featuredListingsPage.priceCheck;
listingsPage.moreInfoBtn.click();
//assertion
listingsPage.confirmAskinPrice.contains("$ 699,990").should("be.visible");
});
});

