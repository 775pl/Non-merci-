# Non merci !

Cette extension Chrome donne la priorité visuelle au refus sur les bandeaux de cookies et les fenêtres d’inscription à une newsletter. Elle agrandit le bouton de refus sur fond jaune et réduit le bouton d’acceptation ou d’inscription.

**Tu gardes le choix.** L’extension ne clique sur aucun bouton et ne modifie pas tes préférences de consentement.

## Installation

1. Si tu as téléchargé une archive ZIP, décompresse-la.
2. Ouvre `chrome://extensions/` dans Chrome.
3. Active le **Mode développeur** en haut à droite.
4. Clique sur **Charger l’extension non empaquetée**.
5. Sélectionne le dossier qui contient `manifest.json`, `content.js` et `content.css`.
6. Recharge les onglets déjà ouverts.

Garde ce dossier à son emplacement tant que l’extension est installée. Après une modification des fichiers, clique sur **Actualiser** (↻) sur la fiche de l’extension dans `chrome://extensions/`, puis recharge la page à tester.

## Essai sur SiteW

Ouvre [SiteW](https://www.sitew.com/) et attends que le bandeau de cookies apparaisse. Avant de cliquer, vérifie les trois boutons.

| Bouton | Résultat attendu |
| --- | --- |
| Non merci | Grand bouton jaune sur toute la première ligne |
| Je choisis | Bouton de personnalisation accessible sur la deuxième ligne |
| Ok pour moi | Petit bouton gris sur la deuxième ligne |

Quand tu cliques sur **Non merci**, SiteW ferme le bandeau et mémorise ton refus.

## Dépannage

### Le bandeau disparaît avant tout clic

Désactive temporairement **Non merci !** dans `chrome://extensions/`, puis recharge la page pour comparer. Si le bandeau reste absent, le site a peut-être déjà enregistré ton choix ou une autre extension masque les demandes de consentement. Sur SiteW, le lien **Gestion des cookies** en bas de page permet de revoir tes préférences.

### Les boutons ne changent pas

Vérifie que l’extension est activée et autorisée à accéder au site dans **Détails** sur sa fiche Chrome. Recharge ensuite la page.

La détection repose sur le texte des boutons et le contenu de la fenêtre. Elle reconnaît plusieurs formulations en français et en anglais, y compris dans les fenêtres qui apparaissent après le chargement. Des libellés inhabituels, des boutons composés uniquement d’images ou certains composants encapsulés peuvent échapper à la détection.

## Accès aux pages et confidentialité

Chrome charge l’extension sur les pages HTTP et HTTPS, y compris dans les cadres intégrés correspondants. Cet accès lui permet de repérer les boutons et de modifier leur apparence directement dans le navigateur. L’extension ne stocke aucune donnée et n’envoie aucune information à un serveur.

## Fichiers

- `manifest.json` déclare l’extension au format Manifest V3 et les pages sur lesquelles elle intervient.
- `content.js` repère les boutons et surveille les changements de la page.
- `content.css` définit leur apparence et adapte la disposition du bandeau de SiteW.
