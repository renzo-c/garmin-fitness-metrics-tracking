import express from 'express';

const registerStatusRoutes = () => {
    const router = express.Router();
    router.get('/status', (_req: express.Request, res: express.Response) => {
        res.status(200).json({ ok: true });
    });
    return router;
};

export default registerStatusRoutes;
