describe("APRÈS - Attente explicite de l'état avant interaction", () => {
  it("attend que le champ soit activé avant d'y saisir du texte", () => {
    cy.visit("/dynamic_controls");

    cy.get("#input-example button").click();

    // Fiabilisé : on attend explicitement la fin de la transition d'état
    // (champ non désactivé) avant d'interagir avec l'élément.
    cy.get("#input-example input", { timeout: 10000 })
      .should("not.be.disabled")
      .type("test");
  });
});
