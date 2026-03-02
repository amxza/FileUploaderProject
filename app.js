/*
const express = require('express');
const session = require('express-session');
const { PrismaSessionStore } = require('@quixo3/prisma-session-store');
const { passport, prisma } = require('./lib/passport'); // Import your setup
*/
import express from 'express';
import session from 'express-session';
import { PrismaSessionStore } from '@quixo3/prisma-session-store';
import { passport, prisma } from './lib/passport.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(
  session({
    cookie: {
      maxAge: 7 * 24 * 60 * 60 * 1000 // ms (e.g., 7 days)
    },
    secret: 'a safe secret', // Replace with a real secret key
    resave: false, 
    saveUninitialized: false,
    store: new PrismaSessionStore(
      prisma, // Your Prisma 7+ Client instance
      {
        checkPeriod: 2 * 60 * 1000, // ms (checks for expired sessions every 2 mins)
        dbRecordIdIsSessionId: true,
        dbRecordIdFunction: undefined,
      }
    ),
  })
);

app.use(passport.initialize());
app.use(passport.session());

// Example Login Route
app.post('/login', passport.authenticate('local', {
  successRedirect: '/dashboard',
  failureRedirect: '/login'
}));

app.listen(3000, () => console.log('Server running on port 3000'));