#!/usr/bin/env node
/*
  Helper to obtain a Gmail OAuth2 refresh token by running a local callback server.
  Usage:
    Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in env, then run:
      node scripts/get_refresh_token.js

  The script will print an auth URL to open. After you allow access, Google will redirect
  back to http://localhost:3002/oauth2callback and the script will exchange the code for tokens
  and print the refresh_token.
*/











