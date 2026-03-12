import express from 'express';
import { createApp } from './app.js';

const app = await createApp();

const host = process.env.HOST ?? 'localhost';
const port = Number(process.env.PORT ?? 3000);

app.listen(port, host, () => {
  console.log(`activity-gateway listening on http://${host}:${port}`);
});

