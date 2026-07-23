describe("APRÈS - Chargement dynamique avec assertion à retry natif", () => {
  it("laisse Cypress retenter l'assertion jusqu'à l'apparition réelle du contenu", () => {
    cy.visit("/dynamic_loading/2");
    cy.contains("Start").click();

    // Fiabilisé : pas d'attente arbitraire. Cypress retente cette assertion
    // automatiquement (toutes les quelques ms) jusqu'à son timeout, quelle
    // que soit la durée réelle du chargement.
    cy.get("#finish", { timeout: 10000 })
      .should("be.visible")
      .and("contain.text", "Hello World!");
  });
});
