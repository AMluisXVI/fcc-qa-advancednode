'use strict';
require('dotenv').config();
const express = require('express');
const myDB = require('./connection');
const fccTesting = require('./freeCodeCamp/fcctesting.js');
const session = require('express-session');
const passport = require('passport');
const MongoStore = require('connect-mongo')(session);
const store = new MongoStore({ url: process.env.MONGO_URI });
const ObjectID = require('mongodb').ObjectID;
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcrypt');

const app = express();

app.set('view engine', 'pug');
app.set('views', './views/pug');

fccTesting(app); //For FCC testing purposes
app.use('/public', express.static(process.cwd() + '/public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: true,
  saveUninitialized: true,
  cookie: { secure: false },
  key: 'express.sid',
  store: store
}));
app.use(passport.initialize());
app.use(passport.session());

passport.serializeUser((user, done) => {
  done(null, user._id);
});

passport.deserializeUser((id, done) => {
  myDB(async (client) => {
    const user = await client.db().collection('users').findOne({ _id: new ObjectID(id) });
    done(null, user);
  });
});

passport.use(new LocalStrategy((username, password, done) => {
  myDB(async (client) => {
    const user = await client.db().collection('users').findOne({ username: username });
    if (!user) return done(null, false);
    if (!bcrypt.compareSync(password, user.password)) return done(null, false);
    return done(null, user);
  });
}));

app.route('/register').post((req, res, next) => {
  myDB(async (client) => {
    const user = await client.db().collection('users').findOne({ username: req.body.username });
    if (user) {
      res.redirect('/');
    } else {
      const hash = bcrypt.hashSync(req.body.password, 12);
      client.db().collection('users').insertOne(
        { username: req.body.username, password: hash },
        (err, doc) => {
          if (err) {
            res.redirect('/');
          } else {
            next(null, doc.ops[0]);
          }
        }
      );
    }
  }, (err) => {
    console.log(err);
  });
}, passport.authenticate('local', { failureRedirect: '/' }), (req, res) => {
  res.redirect('/profile');
});

function ensureAuthenticated(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.redirect('/');
}

app.route('/login').post(passport.authenticate('local', { failureRedirect: '/' }), (req, res) => {
  res.redirect('/profile');
});

app.route('/profile').get(ensureAuthenticated, (req, res) => {
  res.render('profile', { user: req.user });
});

app.route('/logout').get((req, res) => {
  req.logout();
  res.redirect('/');
});

app.route('/').get((req, res) => {
  res.render('index', {
    title: 'Hello',
    message: 'Please login',
    showLogin: true,
    showRegistration: true
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Listening on port ' + PORT);
});