# Advanced Node and Express: freeCodeCamp

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4b5563?style=flat-square&logo=express&logoColor=white)
![Passport](https://img.shields.io/badge/Passport-34E27A?style=flat-square&logo=passport&logoColor=black)
![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=flat-square&logo=socketdotio&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Pug](https://img.shields.io/badge/Pug-A86454?style=flat-square&logo=pug&logoColor=white)

Mis soluciones a los retos de **Advanced Node and Express** del certificado Quality Assurance de freeCodeCamp: una app con plantillas Pug, autenticación con Passport (local y GitHub), sesiones guardadas en MongoDB y un chat en tiempo real con Socket.IO.

My solutions to the **Advanced Node and Express** challenges of the freeCodeCamp Quality Assurance certificate: an app with Pug templates, Passport authentication (local and GitHub), sessions stored in MongoDB, and a real-time chat with Socket.IO.

## Qué incluye / What it covers

- **Plantillas / Templates:** Pug views rendered by Express.
- **Autenticación / Authentication:** `passport-local` with hashed passwords (`bcrypt`) and `passport-github` (OAuth).
- **Sesiones / Sessions:** `express-session` + `connect-mongo`, shared with Socket.IO through `passport.socketio`.
- **Tiempo real / Real time:** chat with join/leave notices and the number of users online.
- **Código por lección / Code per lesson:** `submissions/` keeps the server, routes and client as they were at each stage of the course.

## Ejecutar / Run

```bash
npm install
cp sample.env .env      # add SESSION_SECRET (and GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET for GitHub login)
node local-db.js        # starts an embedded MongoDB and then the server
```

`local-db.js` uses `mongodb-memory-server`, so no MongoDB installation is needed to try it locally. With your own database, set `MONGO_URI` in `.env` and run `npm start`.

## Estructura / Structure

```
├── server.js        # Express + Socket.IO
├── auth.js          # Passport strategies
├── routes.js        # Routes and authentication middleware
├── connection.js    # MongoDB connection
├── local-db.js      # Local launcher with an in-memory MongoDB
├── views/           # Pug templates
└── submissions/     # Snapshots of the code at each lesson
```

Basado en el boilerplate oficial de freeCodeCamp. / Based on the official freeCodeCamp boilerplate.
