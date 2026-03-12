import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

const registerMiddlewares = (app: express.Application) => {
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    app.use(cors());
    app.use(helmet());
};

export default registerMiddlewares;