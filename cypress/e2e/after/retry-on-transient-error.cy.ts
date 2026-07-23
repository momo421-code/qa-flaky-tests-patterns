import { requestWithRetry } from "../../support/retry";

describe("APRÈS - Retry automatique sur erreur transitoire (502)", () => {
  it("retente automatiquement jusqu'à obtenir une réponse valide", () => {
    let callCount = 0;

    // Même comportement instable simulé : 2 échecs (502) puis un succès.
    const flakyCall = () => {
      callCount += 1;
      if (callCount <= 2) {
        return Promise.resolve({ status: 502 });
      }
      return Promise.resolve({ status: 200 });
    };

    // Fiabilisé : requestWithRetry absorbe les erreurs transitoires
    // et ne remonte un échec que si toutes les tentatives sont épuisées.
    cy.wrap(null)
      .then(() => requestWithRetry(flakyCall, 3))
      .then((response) => {
        expect(response.status).to.eq(200);
        expect(callCount).to.eq(3); // 2 échecs absorbés + 1 succès
      });
  });

  it("remonte l'échec si toutes les tentatives sont épuisées", () => {
    const alwaysFailingCall = () => Promise.resolve({ status: 502 });

    cy.wrap(null)
      .then(() => requestWithRetry(alwaysFailingCall, 2))
      .then((response) => {
        // Après épuisement des tentatives, on obtient bien la dernière
        // réponse en échec plutôt qu'un blocage silencieux.
        expect(response.status).to.eq(502);
      });
  });
});
