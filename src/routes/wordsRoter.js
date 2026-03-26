import { Router } from 'express';
import {
  getAllWordsController,
  getOneWordController,
  getWordWithTranslationController,
  updateCardController,
} from '../controllers/wordsControllers.js';
import validateBody from '../helpers/validateBody.js';
import { wordUpdateSchema } from '../schemas/wordsSchemas.js';

const wordRouter = new Router();

wordRouter.get('/', getAllWordsController);

wordRouter.get('/:id', getOneWordController);

wordRouter.get('/:id/translation', getWordWithTranslationController);

wordRouter.put('/:id', validateBody(wordUpdateSchema), updateCardController);

export default wordRouter;
