import multer from 'multer';
import path from 'node:path';

import HttpError from '../helpers/errors/HttpError.js';

const destination = path.resolve('temp');

const storage = multer.diskStorage({
    destination,
    filename: (_, file, cb) => {
        cb(null, file.originalname);
    },
});

const fileFilter = (_, file, cb) => {
    const extension = file.originalname.split('.').pop();
    if (extension !== 'mp3') {
        return cb(HttpError(400, 'Allow only file with extention: mp3'));
    }
    cb(null, true);
};

const upload = multer({
    storage,
    fileFilter,
});

export default upload;
