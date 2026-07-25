// DÉMO — Exécute chaque fonction et affiche le résultat

const set = (id, v) => {
  document.getElementById(id).textContent = v;
};

set("r1",  estPair(4));
set("r2",  estPair(7));
set("r3",  maxDeDeux(12, 25));
set("r4",  maxDeDeux(99, 3));
set("r5",  factorielle(5));
set("r6",  factorielle(0));
set("r7",  inverserChaine("bonjour"));
set("r8",  inverserChaine("JS"));
set("r9",  compterVoyelles("bonjour"));
set("r10", compterVoyelles("rhythm"));
set("r11", estPalindrome("Kayak"));
set("r12", estPalindrome("bonjour"));
set("r13", convertirTemperature(0));
set("r14", convertirTemperature(37));
set("r15", calculerTVA(100, 0.20));
set("r16", calculerTVA(49.99, 0.055));
set("r17", JSON.stringify(sansDoublons([1,2,2,3])));
set("r18", JSON.stringify(sansDoublons(["a","b","a"])));
set("r19", JSON.stringify(fibonacci(8)));
set("r20", JSON.stringify(fibonacci(1)));
