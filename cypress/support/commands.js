import user from '../../cypress/fixtures/user credentials.json'
import 'cypress-file-upload';
Cypress.Commands.add(
  'login1',
  (email1= user.email, password1= user.password) => {
    cy.request("POST", "/api/users/login", {
      email: email1,
      password: password1
    }).then((response) => {
      window.localStorage.setItem("accessToken", response.body.accessToken);
    });
  });

Cypress.Commands.add('errorHandler', () => {
  Cypress.on('uncaught:exception', (err, runnable) => {
    console.warn('Ignoring uncaught exception:', err);
    return false;
  });
});

Cypress.Commands.add("deleteListing", (listingId) => {
  const token = window.localStorage.getItem("accessToken"); 
  return cy.request({
    method: "DELETE",
    url: `/api/estate-objects/${listingId}`,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
});

Cypress.Commands.add("createListingAPI", (listingDetails) => {
  cy.fixture("images/Qahouse.jpg").then((image) => {
    const blob = Cypress.Blob.base64StringToBlob(image, "/QAhouse.jpg");
    const formData = new FormData();
    formData.append("images", blob);
    formData.append("lotSize", listingDetails.lotSize);
    formData.append("sqft", listingDetails.sqft);
    formData.append("garage", listingDetails.garage);
    formData.append("bathrooms", listingDetails.bathrooms);
    formData.append("bedrooms", listingDetails.bedrooms);
    formData.append("price", listingDetails.price);
    formData.append("zipCode", listingDetails.zipCode);
    formData.append("state", listingDetails.state);
    formData.append("city", listingDetails.city);
    formData.append("address", listingDetails.address);
    formData.append("description", listingDetails.description);
    formData.append("title", listingDetails.title);
    formData.append("isPublished", true);

    const token = window.localStorage.getItem("accessToken");
    return cy.request({
      method: "POST",
      url: "/api/estate-objects",
      body: formData,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then((response) => {
      const listingId = JSON.parse(String.fromCharCode.apply(null, new Uint8Array(response.body))).id;
      return listingId; 
    });
  });
});