import 'cypress-file-upload';
import listingDetails from "../../fixtures/listingDetails.json";
import credentials from "../../fixtures/user credentials.json";
import createNewEstatePage from "../page_objects/createNewEstate.page.js";
import listingsPage from "../page_objects/listings.page.js"

let listingId;
describe("Create a new listing", () => {
    afterEach(() => {
    cy.url().then((url) => {
    const listingId = url.split("/").pop();
    cy.deleteListing(listingId);
    });
    });

    it("Verify that the Admin can successfully create a new listing", () => {
        cy.login1(credentials['admin email'],credentials['admin password']);
        cy.visit("/dashboard/real-estate/new");

        createNewEstatePage.listingTitleInput.type(listingDetails.title);
        createNewEstatePage.listingDescriptionInput.type(listingDetails.description);
        createNewEstatePage.listingCityInput.type(listingDetails.city);
        createNewEstatePage.listingAddressInput.type(listingDetails.address);
        createNewEstatePage.listingZipCodeInput.type(listingDetails.zipCode);
        createNewEstatePage.listingStateInput.type(listingDetails.state);
        createNewEstatePage.listingselectState.click();
        createNewEstatePage.listingAddImage.attachFile("images/Qahouse.jpg", { subjectType: 'drag-n-drop' });
        createNewEstatePage.listingsetPublishCheck.click();
        createNewEstatePage.listingPriceInput.type(listingDetails.price);
        createNewEstatePage.listingBedroomsInput.type(listingDetails.bedrooms);
        createNewEstatePage.listingBathroomsInput.type(listingDetails.bathrooms);
        createNewEstatePage.listingGarageInput.type(listingDetails.garage);
        createNewEstatePage.listingSqftInput.type(listingDetails.sqft);
        createNewEstatePage.listingLotSizeInput.type(listingDetails.lotSize);
        createNewEstatePage.postButton.click();

        cy.visit("/");
        listingsPage.searchForm.click().type(listingDetails.title);
        listingsPage.submitBtn.click();
        listingsPage.moreInfoBtn.click();
        
        listingDetails.listingDetails.forEach((info) =>{
            const [value] = info.split(':'); 
            cy.contains(`${value}:`)
              .invoke('text') 
              .should('include', info.replace(/\u00a0/g, ' ').trim());
        });
    });
 });