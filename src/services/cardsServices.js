import fs from 'node:fs/promises';

import Card from '../db/models/Card.js';
import Word from '../db/models/Word.js';
import Translation from '../db/models/Translation.js';
import Topic from '../db/models/Topic.js';
import sequelize from '../db/sequelize.js';
import HttpError from '../helpers/errors/HttpError.js';
import cloudinary from '../helpers/cloudinary.js';

const wordInclude = {
    model: Word,
    attributes: [['term', 'englishWord'], 'transcription', ['examples', 'englishExamples'], 'audio_file'],
};
const translationInclude = {
    model: Translation,
    attributes: ['translation', 'examples_translation'],
};
const topicInclude = {
    model: Topic,
    attributes: ['title'],
};

export const getCards = () =>
    Card.findAll({
        attributes: ['card_number'],
        include: [wordInclude, translationInclude, topicInclude],
    });

export const getCardById = id =>
    Card.findByPk(id, {
        attributes: ['card_number'],
        include: [wordInclude, translationInclude, topicInclude],
    });

export const addCard = async (data, file) => {
    const transaction = await sequelize.transaction();

    try {
        const { card_number, term, transcription, examples, translation, examples_translation, topic } = data;

        const topicData = await Topic.findByPk(topic, { transaction });
        if (!topicData) throw HttpError(404, `Topic with this id=${topic} don't exist!`);
        const cardWithThisTopicAndNumber = await Card.findOne({ where: { topic_id: topic, card_number }, transaction });
        if (cardWithThisTopicAndNumber) throw HttpError(409, 'Word whit this card number already exist in this topic');

        const newCard = await Card.create(
            {
                card_number,
                topic_id: topic,
            },
            { transaction }
        );

        let audio_file = null;
        if (file) {
            console.log(file.path);
            const { secure_url } = await cloudinary.uploader.upload(file.path, {
                folder: 'englishAudio',
                resource_type: 'auto',
                use_filename: true,
                unique_filename: true,
            });
            audio_file = secure_url;
            await fs.unlink(file.path);
        }
        const newWord = await Word.create(
            {
                term: term,
                transcription: transcription,
                examples: examples.split(' | '),
                audio_file,
                card_id: newCard.id,
            },
            { transaction }
        );

        const newTranslatetion = await Translation.create(
            {
                translation: translation,
                examples_translation: examples_translation.split(' | '),
                word_id: newWord.id,
                card_id: newCard.id,
            },
            { transaction }
        );

        await transaction.commit();
        return {
            card_topic: topicData.title,
            card_number: newCard.card_number,
            term: newWord.term,
            translation: newTranslatetion.translation,
        };
    } catch (error) {
        if (transaction) await transaction.rollback();
        console.error('FULL ERROR DATA:', error);
        throw HttpError(error.status || 500, error.message);
    }
};

export const updateCard = () => {};
export const deleteCardById = () => {};
