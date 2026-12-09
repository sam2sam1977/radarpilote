# Radar concurrents Taloche

Outil interne pour les commerciaux : on tape le nom d'un concurrent ou une question (« Obat fait la signature ? ») et on obtient la fiche face-à-face avec Taloche.

Un `index.html` servi par un mini serveur Node (`server.js`, aucune dépendance), protégé par identifiant et mot de passe.

## Déployer sur Render

1. Pousse ces fichiers à la racine d'un repo GitHub **privé**.
2. Sur Render : **New → Blueprint**, sélectionne le repo.
3. Render demande les valeurs de `AUTH_USER` et `AUTH_PASS` : renseigne l'identifiant et le mot de passe d'accès.
4. Chaque push sur la branche principale redéploie automatiquement.

Les identifiants ne sont **jamais** dans le code : pour les changer, Render → le service → Environment.

## Mettre à jour les données

Tout est dans `index.html`, dans le script en bas de page :
- `T` : les fonctionnalités de Taloche
- `C` : un objet par concurrent (cible, prix, notoriété, avantage, force, faiblesse, phrase à dire)
- `codes` : 18 statuts dans l'ordre de la liste `F`
  (`y` oui · `n` non · `o` option/payant · `v` oui en V2 · `s` bientôt · `p` partiel · `u` non vérifié)
- `notes` : précisions affichées dans le tableau

## Bon à savoir

- Plan gratuit Render : le service se met en veille après 15 min sans visite, la première ouverture prend alors ~30 s. Passer en plan Starter pour l'éviter.
- Tester en local : `AUTH_USER=test AUTH_PASS=test node server.js` puis http://localhost:3000
