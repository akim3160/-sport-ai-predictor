SPORT AI PREDICTOR — prototype PWA iPhone

CONTENU
- Application web installable (PWA)
- Interface française
- Saisie manuelle des équipes, statistiques, forme, absences, météo et compositions
- Calcul local de probabilités 1N2, scores exacts, over/under et BTTS avec un modèle de Poisson
- Fonctionnement hors-ligne après premier chargement (selon navigateur)

IMPORTANT — LIMITES DE CETTE VERSION
Ce projet est un prototype fonctionnel, pas encore un service de pronostics connecté.
Il ne télécharge pas automatiquement les calendriers, statistiques, blessures, suspensions,
compositions, météo ou statistiques des buteurs. Les champs météo/absences/contexte sont
affichés dans l'analyse mais ne modifient pas encore les probabilités.
Les pourcentages dépendent des données entrées et ne garantissent aucun résultat.
Les buteurs ne sont pas proposés sans données joueurs fiables.

INSTALLATION SUR IPHONE
1. Héberger le contenu du dossier sur un site HTTPS (par exemple GitHub Pages ou Netlify).
2. Ouvrir l'adresse du site dans Safari sur l'iPhone.
3. Appuyer sur Partager > Sur l'écran d'accueil > Ajouter.
4. L'icône SPORT AI apparaît sur l'écran d'accueil.

POUR PASSER EN VERSION AUTOMATIQUE
Il faudra créer un petit backend sécurisé et connecter des fournisseurs adaptés :
- API football : calendriers, résultats, classements, statistiques d'équipes/joueurs,
  blessures, suspensions et compositions (couverture mondiale variable).
- API météo : prévisions horaires au stade et à l'heure du match.
- éventuellement données de cotes pour comparer les probabilités du modèle au marché.
Les clés API doivent rester côté serveur, jamais dans app.js ou dans l'application iPhone.

Structure conseillée pour la suite :
iPhone PWA -> Backend sécurisé -> fournisseurs football + météo -> moteur de prédiction.
