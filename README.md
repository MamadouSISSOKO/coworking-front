# Coworking — système de réservation

Projet d'examen full-stack : gestion de réservations d'espaces de coworking.

## Structure

- **Racine** (`server.js`) — API Node.js/Express
  - MySQL pour les données relationnelles (utilisateurs, salles, réservations)
  - MongoDB (Mongoose) pour les notifications
- **`coworking-front/`** — front Vue.js (vue-router, vuex)

## Lancer le projet

```bash
# API (racine)
npm install
npm run dev

# Front
cd coworking-front
npm install
npm run serve
```

Variables d'environnement attendues côté API : `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `MONGO_URI`, `PORT`.
