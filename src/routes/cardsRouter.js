import { Router } from 'express';
import {
  getAllCardsController,
  getOneCardController,
  createCardController,
  updateCardController,
  deleteCardController,
} from '../controllers/cardsControllers.js';
import validateBody from '../helpers/validateBody.js';
import { cardAddSchema, cardUpdateSchema } from '../schemas/cardsSchemas.js';
import upload from '../middlewares/upload.js';

const cardsRouter = Router();

cardsRouter.get('/', getAllCardsController);
cardsRouter.get('/:id', getOneCardController);
cardsRouter.post('/', upload.single('audio_file'), validateBody(cardAddSchema), createCardController);
cardsRouter.put('/:id', validateBody(cardUpdateSchema), updateCardController);
cardsRouter.delete('/:id', deleteCardController);

export default cardsRouter;
