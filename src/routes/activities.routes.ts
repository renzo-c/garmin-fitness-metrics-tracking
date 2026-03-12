import express from 'express';

const registerActivitiesRoutes = () => {
    const router = express.Router();
    router.get('/activities', (_req: express.Request, res: express.Response) => {
        res.status(200).json({ activities: [] });
    });
    return router;
};

export default registerActivitiesRoutes;
