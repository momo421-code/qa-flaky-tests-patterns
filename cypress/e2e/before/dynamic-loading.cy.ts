describe("AVANT - Chargement dynamique avec attente fixe (flaky)", () => {
  it("attend un temps fixe puis vérifie le contenu chargé", () => {
    cy.visit("/dynamic_loading/2");
    cy.contains("Start").click();

    // Anti-pattern : on parie sur une durée fixe de chargement.
    // Si le serveur répond plus lentement (charge, réseau, CI plus lent que le local),
    // ce test échoue alors qu'aucune régression fonctionnelle n'existe.
    cy.wait(3000);

    cy.get("#finish").should("be.visible").and("contain.text", "Hello World!");
  });
});
