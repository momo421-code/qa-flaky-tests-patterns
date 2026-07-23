describe("AVANT - Aucun retry sur erreur transitoire (flaky)", () => {
  it("échoue dès la première erreur 502, sans retenter", () => {
    let callCount = 0;

    // Simule un service qui échoue 2 fois (502) puis répond correctement.
    // Un vrai appel réseau se comporterait pareil sous charge ponctuelle.
    const flakyCall = () => {
      callCount += 1;
      if (callCount <= 2) {
        return Promise.resolve({ status: 502 });
      }
      return Promise.resolve({ status: 200 });
    };

    // Anti-pattern : une seule tentative, sans retry.
    cy.wrap(null)
      .then(() => flakyCall())
      .then((response) => {
        expect(response.status).to.eq(200); // échoue : le 1er appel reçoit un 502
      });
  });
});
