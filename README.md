🔐 Astra Auth — Full-Stack User Management (Next.js & Django REST)

Astra Auth est une application web Full-Stack moderne conçue pour l'inscription, la gestion des utilisateurs et le suivi des soldes en temps réel. Ce projet met en œuvre une architecture découplée alliant la rapidité de Next.js (App Router) côté client et la robustesse de Django REST Framework (DRF) côté serveur.

✨ Fonctionnalités clés

• 🚀 Inscription rapide & fluide : Gestion moderne des formulaires via FormData natif sans re-rendus inutiles.
• ⚡ Mise à jour en temps réel : Affichage dynamique de la liste des membres inscrits et de leur solde dès la validation.
• 🎨 Interface moderne & responsive : Design épuré construit avec Tailwind CSS et DaisyUI, incluant des états de chargement (spinners) et des notifications instantanées (React Hot Toast).
• 🛡️ Architecture découplée (API REST) : Communication sécurisée via Axios entre le frontend Next.js et le backend Django.
• 🧩 Typage strict : Code frontend entièrement typé avec TypeScript pour une maintenabilité optimale.

🏗️ Architecture du projet

Afficher le code
Télécharger le diagramme au format SVG

🛠️ Stack Technique

Couche Technologies utilisées
Frontend
Next.js, React, TypeScript, Tailwind CSS, DaisyUI, Axios, React Hot Toast
Backend
Python, Django, Django REST Framework (DRF)
Base de données
SQLite (Développement) — Prêt pour PostgreSQL

🚀 Installation et démarrage rapide

1. Cloner le dépôt

bash
git clone https://github.com/rigobertojeanemady-tech/authentification-User.git
cd authentification-User
Utilisez le code avec précaution.

2. Lancer le Backend (Django)

bash
cd backend

# Créer et activer l'environnement virtuel

python -m venv venv
source venv/bin/activate # Sur Windows : venv\Scripts\activate

# Installer les dépendances (Django, djangorestframework, django-cors-headers)

pip install django djangorestframework django-cors-headers

# Appliquer les migrations et démarrer le serveur

python manage.py migrate
python manage.py runserver
Utilisez le code avec précaution.
Le serveur API sera accessible sur http://localhost:8000

3. Lancer le Frontend (Next.js)

Ouvrez un nouveau terminal à la racine du projet :
bash
cd frontend

# Installer les dépendances

pnpm install # ou npm install

# Démarrer le serveur de développement

pnpm dev # ou npm run dev
Utilisez le code avec précaution.
L'application sera accessible sur http://localhost:3000

🗺️ Feuille de route (Roadmap)

• [x] Création de compte utilisateur (POST)
• [x] Affichage dynamique de la liste des utilisateurs (GET)
• [ ] Authentification complète (Login) avec JWT (SimpleJWT)
• [ ] Hachage sécurisé des mots de passe côté Django
• [ ] Modification et suppression d'utilisateurs (PUT / DELETE)

🤝 Contribution

Les contributions, idées d'amélioration et suggestions sont les bienvenues ! N'hésitez pas à ouvrir une Issue ou à proposer une Pull Request.

👨‍💻 Auteur

Développé avec passion par Rigoberto Jean Emady
⭐️ Si ce projet vous a aidé ou inspiré, n'hésitez pas à lui laisser une étoile (Star) sur GitHub !
