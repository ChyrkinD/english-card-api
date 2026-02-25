import { ValidationError } from 'sequelize';

const errorHandler = (err, req, res, next) => {
    if (err.name === 'SequelizeUniqueConstraintError') {
        err.status = 409;
    } else if (err instanceof ValidationError) {
        err.status = 400;
    }

    const { status = 500, message = 'Server error' } = err;
    res.status(status).json({ status: 'error', code: status, message });
};

export default errorHandler;
