// BOÎTE À OUTILS — 10 fonctions utilitaires

// --- NOMBRES ---

const estPair = (n) => {
  return n % 2 === 0;
};

const maxDeDeux = (a, b) => {
  return a > b ? a : b;
};

const factorielle = (n) => {
  if (n < 0) return undefined;
  let resultat = 1;
  for (let i = 2; i <= n; i++) {
    resultat *= i;
  }
  return resultat;
};

// --- CHAÎNES ---

const inverserChaine = (texte) => {
  return texte.split('').reverse().join('');
};

const compterVoyelles = (texte) => {
  const voyelles = texte.match(/[aeiouéèêëàâùûüôîïœæ]/gi);
  return voyelles ? voyelles.length : 0;
};

const estPalindrome = (texte) => {
  const nettoye = texte.toLowerCase().replace(/[^a-z0-9]/g, '');
  return nettoye === inverserChaine(nettoye);
};

// --- CONVERSION ---

const convertirTemperature = (c) => {
  return Math.round((c * 9) / 5 + 32);
};

const calculerTVA = (prix, taux) => {
  return Math.round(prix * (1 + taux) * 100) / 100;
};

// --- TABLEAUX ---

const sansDoublons = (tableau) => {
  return [...new Set(tableau)];
};

const fibonacci = (n) => {
  if (n <= 0) return [];
  if (n === 1) return [0];
  const suite = [0, 1];
  for (let i = 2; i < n; i++) {
    suite.push(suite[i - 1] + suite[i - 2]);
  }
  return suite;
};
