/**
 * Rejoue une fonction retournant une réponse HTTP-like jusqu'à obtenir
 * un statut non-serveur (< 500), ou jusqu'à épuisement des tentatives.
 *
 * Conçu pour être testé en isolation (pas de dépendance réseau directe) :
 * `fn` peut être un vrai appel réseau en production, ou une fonction
 * simulée dans les tests.
 */
export async function requestWithRetry<T extends { status: number }>(
  fn: () => Promise<T>,
  maxRetries = 3,
): Promise<T> {
  let lastResponse: T;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    lastResponse = await fn();

    if (lastResponse.status < 500) {
      return lastResponse;
    }
  }

  return lastResponse!;
}
