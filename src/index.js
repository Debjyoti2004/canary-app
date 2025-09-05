const express = require('express');
const app = express();
const port = 3000;

const APP_VERSION = process.env.APP_VERSION || 'v1';

app.get('/', (req, res) => {
  console.log(`Request received, responding with version: ${APP_VERSION}`);
  res.json({
    message: `Hello from the App! Version: ${APP_VERSION}`
  });
});


app.listen(port, () => {
  console.log(`App version ${APP_VERSION} listening on port ${port}`);
});