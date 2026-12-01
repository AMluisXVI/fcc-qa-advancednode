<div align="center">

<img src=".github/readme/header.svg" width="100%" alt="Advanced Node and Express: freeCodeCamp"/>

[![Tests](https://github.com/AMluisXVI/fcc-qa-advancednode/actions/workflows/tests.yml/badge.svg)](https://github.com/AMluisXVI/fcc-qa-advancednode/actions/workflows/tests.yml) ![Node.js](https://img.shields.io/badge/Node.js-000000?style=flat-square&logo=nodedotjs&logoColor=339933) ![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=8b949e) ![Passport](https://img.shields.io/badge/Passport-000000?style=flat-square&logo=passport&logoColor=34E27A) ![Socket.IO](https://img.shields.io/badge/Socket.IO-000000?style=flat-square&logo=socketdotio&logoColor=010101) ![MongoDB](https://img.shields.io/badge/MongoDB-000000?style=flat-square&logo=mongodb&logoColor=47A248) ![Pug](https://img.shields.io/badge/Pug-000000?style=flat-square&logo=pug&logoColor=A86454)

</div>

Mis soluciones a los retos de **Advanced Node and Express** del certificado Quality Assurance de freeCodeCamp: una app con plantillas Pug, autenticación con Passport (local y GitHub), sesiones guardadas en MongoDB y un chat en tiempo real con Socket.IO.

My solutions to the **Advanced Node and Express** challenges of the freeCodeCamp Quality Assurance certificate: an app with Pug templates, Passport authentication (local and GitHub), sessions stored in MongoDB, and a real-time chat with Socket.IO.

<a id="qué-incluye--what-it-covers"></a>
<img src=".github/readme/s01.svg" width="100%" alt="Qué incluye / What it covers"/>


- **Plantillas / Templates:** Pug views rendered by Express.
- **Autenticación / Authentication:** `passport-local` with hashed passwords (`bcrypt`) and `passport-github` (OAuth).
- **Sesiones / Sessions:** `express-session` + `connect-mongo`, shared with Socket.IO through `passport.socketio`.
- **Tiempo real / Real time:** chat with join/leave notices and the number of users online.
- **Pruebas / Tests:** `tests/auth-flow.test.js` (Node test runner) starts the server with an in-memory MongoDB and checks the login flow end to end: home page, protected profile, register, right and wrong password, duplicate user and logout. GitHub Actions runs it on every push and pull request.
- **Código por lección / Code per lesson:** `submissions/` keeps the server, routes and client as they were at each stage of the course.

<a id="ejecutar--run"></a>
<img src=".github/readme/s02.svg" width="100%" alt="Ejecutar / Run"/>


```bash
npm install
cp sample.env .env      # add SESSION_SECRET (and GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET for GitHub login)
node local-db.js        # starts an embedded MongoDB and then the server
npm test                # end-to-end tests of the login flow
```

`local-db.js` uses `mongodb-memory-server`, so no MongoDB installation is needed to try it locally. With your own database, set `MONGO_URI` in `.env` and run `npm start`.

<a id="estructura--structure"></a>
<img src=".github/readme/s03.svg" width="100%" alt="Estructura / Structure"/>


```
├── server.js        # Express + Socket.IO
├── auth.js          # Passport strategies
├── routes.js        # Routes and authentication middleware
├── connection.js    # MongoDB connection
├── local-db.js      # Local launcher with an in-memory MongoDB
├── tests/           # End-to-end tests of the login flow
├── views/           # Pug templates
└── submissions/     # Snapshots of the code at each lesson
```

Basado en el boilerplate oficial de freeCodeCamp. / Based on the official freeCodeCamp boilerplate.

<br>

<div align="center">

<a href="https://github.com/AMluisXVI"><img src="https://img.shields.io/badge/MORE_PROJECTS-000000?style=flat-square&logo=github&logoColor=e6edf3"/></a>
<a href="https://amluisxvi.github.io"><img src="https://img.shields.io/badge/PORTFOLIO-000000?style=flat-square&logo=googlechrome&logoColor=ffb86c"/></a>
<a href="https://www.linkedin.com/in/amluis16/"><img src="https://img.shields.io/badge/LINKEDIN-000000?style=flat-square&logo=linkedin&logoColor=58a6ff"/></a>

<br><br>
<img src=".github/readme/footer.svg" width="100%"/>

</div>
