import express from 'express';
import morgan from 'morgan';
import cors from 'cors';

import notFoundHandler from './middlewares/notFoundHandler.js';
import errorHandler from './middlewares/errorHandler.js';

import cardsRouter from './routes/cardsRouter.js';
import topicRouter from './routes/topicsRouter.js';
import wordRouter from './routes/wordsRoter.js';
import authRouter from './routes/authRouter.js';

const app = express();

app.use(morgan('tiny'));
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/cards', cardsRouter);
app.use('/api/topics', topicRouter);
app.use('/api/words', wordRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
