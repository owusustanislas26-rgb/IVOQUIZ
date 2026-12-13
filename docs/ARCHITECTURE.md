# Architecture initiale de IVOQUIZ

## Objectif
Construire une plateforme de quiz, d'apprentissage et de compétition avec une identité ivoirienne et une portée africaine et internationale.

## Technologies retenues
- React + TypeScript : interface utilisateur.
- Vite : environnement de développement et compilation Web.
- Capacitor : future intégration Android et iOS.
- Supabase / PostgreSQL : authentification, base de données et stockage.
- Python : services spécialisés de Nova IA.
- GitHub : dépôt de code et historique des modifications.
- Vercel : hébergement de la version Web.

## Espaces principaux
Accueil, Jouer, Classements, Communauté, Nova IA, Mon profil et Administration (espace séparé et protégé).

## Principes
1. Concevoir d'abord une interface Web responsive.
2. Séparer interface, composants, données, types et services.
3. Ne jamais placer de clés secrètes dans le code navigateur.
4. Protéger les opérations sensibles côté serveur.
5. Faire valider les contenus officiels générés par IA.
6. Ajouter les fonctionnalités progressivement et tester chaque étape.

## État
Version 0.1 : interface initiale et navigation de démonstration.
Aucune authentification, base de données, récompense financière ou compétition réelle n'est activée.