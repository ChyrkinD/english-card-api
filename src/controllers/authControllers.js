import { registerUser, loginUser, logoutUser } from '../services/authServices.js';

export const registerController = async (req, res) => {
    const user = await registerUser(req.body);
    res.status(201).json({
        status: 'success',
        code: 201,
        data: {
            username: user.username,
            email: user.email,
        },
    });
};

export const loginController = async (req, res) => {
    const user = await loginUser(req.body);
    res.json({
        status: 'success',
        code: 200,
        data: {
            token: user.token,
            user: {
                username: user.username,
                email: user.email,
            },
        },
    });
};

export const currentController = async (req, res) => {
    const { email, username } = req.user;
    res.json({
        status: 'success',
        code: 200,
        data: {
            username,
            email,
        },
    });
};

export const logoutController = async (req, res) => {
    const user = await logoutUser(req.user);
    res.status(204).send();
};
