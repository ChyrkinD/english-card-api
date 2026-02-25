import { Router } from 'express';
import {
    getAllCardsController,
    getOneCardController,
    createCardController,
    updateCardController,
    deleteCardController,
} from '../controllers/cardsControllers.js';
import validateBody from '../helpers/validation/validateBody.js';
import { cardAddSchema, cardUpdateSchema } from '../helpers/validation/schemas/cardsSchemas.js';

const cardsRouter = Router();

cardsRouter.get('/', getAllCardsController);
cardsRouter.get('/:id', getOneCardController);
cardsRouter.post('/', validateBody(cardAddSchema), createCardController);
cardsRouter.put('/:id', validateBody(cardUpdateSchema), updateCardController);
cardsRouter.delete('/:id', deleteCardController);

export default cardsRouter;
