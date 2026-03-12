import express from 'express';
import registerMiddlewares from './middlewares/index.js';
import registerRoutes from './routes/index.js';

const createApp = async () => {
  const app = express();

  try {
    registerMiddlewares(app);
    registerRoutes(app);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
  return app;
};

export { createApp };
