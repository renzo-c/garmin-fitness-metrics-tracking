import express from 'express';

import registerStatusRoutes from './status.routes.js';
import registerActivitiesRoutes from './activities.routes.js';

const registerRoutes = (app: express.Application) => {
  const v1Router = express.Router();

  v1Router.use(registerStatusRoutes());
  v1Router.use(registerActivitiesRoutes());

  app.use('/v1/', v1Router);
};

export default registerRoutes;