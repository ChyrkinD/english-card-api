import { Router } from 'express';

import {
    registerController,
    loginController,
    currentController,
    logoutController,
} from '../controllers/authControllers.js';
import validateBody from '../helpers/validation/validateBody.js';
import { authLoginSchema, authRegisterSchema } from '../helpers/validation/schemas/authSchemas.js';
import authenticate from '../middlewares/authenticate.js';

const authRouter = new Router();

authRouter.get('/current', authenticate, currentController);

authRouter.post('/register', validateBody(authRegisterSchema), registerController);

authRouter.post('/login', validateBody(authLoginSchema), loginController);

authRouter.post('/logout', authenticate, logoutController);

export default authRouter;
