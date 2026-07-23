describe("AVANT - Interaction avant fin d'activation (race condition)", () => {
  it("saisit du texte sans attendre l'activation réelle du champ", () => {
    cy.visit("/dynamic_controls");

    cy.get("#input-example button").click();

    // Anti-pattern : le clic déclenche une activation asynchrone du champ.
    // Sans attente explicite de cet état, Cypress peut tenter de taper
    // dans un champ encore désactivé — flaky selon la vitesse d'exécution.
    cy.get("#input-example input").type("test");
  });
});
