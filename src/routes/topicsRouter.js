import { Router } from 'express';
import {
  getAllTopicsController,
  getOneTopicController,
  createTopisController,
} from '../controllers/topicsController.js';
import validateBody from '../helpers/validateBody.js';
import { topicAddSchema } from '../schemas/topicsSchemas.js';

const topicRouter = new Router();

topicRouter.get('/', getAllTopicsController);
topicRouter.get('/:id', getOneTopicController);
topicRouter.post('/', validateBody(topicAddSchema), createTopisController);

export default topicRouter;
