import { getCards, getCardById, addCard, updateCard, deleteCardById } from '../services/cardsServices.js';
import HttpError from '../helpers/errors/HttpError.js';

export const getAllCardsController = async (req, res) => {
    const data = await getCards();
    res.json({
        status: 'success',
        code: 200,
        data,
    });
};

export const getOneCardController = async (req, res) => {
    const { id } = req.params;
    const data = await getCardById(id);
    if (!data) throw HttpError(404, `Card with id=${id} not found!`);
    res.json({
        status: 'success',
        code: 200,
        data,
    });
};

export const createCardController = async (req, res) => {
    const data = await addCard(
        {
            ...req.body,
            card_number: Number(req.body.card_number),
            topic: Number(req.body.topic),
        },
        req.file
    );
    res.status(201).json({
        status: 'success',
        code: 201,
        data,
    });
};

export const updateCardController = async (req, res) => {
    const { id } = req.params;
    const data = await updateCard(id, req.body);
    if (!data) throw HttpError(404, `Card with id=${id} not found!`);
    res.json({
        status: 'success',
        code: 200,
        data,
    });
};

export const deleteCardController = async (req, res) => {
    const { id } = req.params;
    const data = await deleteCardById(id);
    if (!data) throw HttpError(404, `Card with id=${id} not found!`);
    res.status(204).json({
        status: 'success',
        code: 204,
    });
};
