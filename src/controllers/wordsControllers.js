import { getWords, getWordById, getWordWithTranslationById, updateWord } from '../services/wordServices.js';
import HttpError from '../helpers/errors/HttpError.js';

export const getAllWordsController = async (req, res) => {
    const data = await getWords();
    res.json({
        status: 'success',
        code: 200,
        data,
    });
};

export const getOneWordController = async (req, res) => {
    const { id } = req.params;
    const data = await getWordById(id);
    if (!data) throw HttpError(404, `Word with id=${id} not found!`);
    res.json({
        status: 'success',
        code: 200,
        data,
    });
};

export const getWordWithTranslationController = async (req, res) => {
    const { id } = req.params;
    const data = await getWordWithTranslationById(id);
    if (!data) throw HttpError(404, `Word with id=${id} not found!`);
    res.json({
        status: 'success',
        code: 200,
        data,
    });
};

export const updateCardController = async (req, res) => {
    const { id } = req.params;
    const data = await updateWord(id, req.body);
    if (!data) throw HttpError(404, `Word with id=${id} not found!`);
    res.status(201).json({
        status: 'success',
        code: 201,
        data,
    });
};
