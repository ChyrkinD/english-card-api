import { getTopics, getTopicById, addTopic } from '../services/topicServices.js';
import HttpError from '../helpers/errors/HttpError.js';

export const getAllTopicsController = async (req, res) => {
    const data = await getTopics();
    res.json({
        status: 'success',
        code: 200,
        data,
    });
};

export const getOneTopicController = async (req, res) => {
    const { id } = req.params;
    const data = await getTopicById(id);
    if (!data) throw HttpError(404, `Topic with id=${id} not found!`);
    res.json({
        status: 'success',
        code: 200,
        data,
    });
};

export const createTopisController = async (req, res) => {
    const data = await addTopic(req.body);
    res.status(201).json({
        status: 'success',
        code: 201,
        data,
    });
};
