import Card from '../db/models/Card.js';
import Word from '../db/models/Word.js';
import Translation from '../db/models/Translation.js';
import Topic from '../db/models/Topic.js';
import sequelize from '../db/sequelize.js';
import HttpError from '../helpers/errors/HttpError.js';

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

export const addCard = async data => {
    const transaction = await sequelize.transaction();

    try {
        const { card_number, term, transcription, examples, audio_file, translation, examples_translation, topic } =
            data;

        const topicData = await Topic.findByPk(topic, { transaction });
        if (!topicData) throw HttpError(404, `Topic with this id=${topic} don't exist!`);
        const cardWithThisTopicAndNumber = await Card.findOne({ where: { topic_id: topic, card_number } });
        if (cardWithThisTopicAndNumber) throw HttpError(409, 'Word whit this card number already exist in this topic');

        const newCard = await Card.create(
            {
                card_number,
                topic_id: topic,
            },
            { transaction }
        );

        const newWord = await Word.create(
            {
                term: term,
                transcription: transcription,
                examples: [examples],
                audio_file: audio_file,
                card_id: newCard.id,
            },
            { transaction }
        );

        const newTranslatetion = await Translation.create(
            {
                translation: translation,
                examples_translation: [examples_translation],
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
        throw HttpError(error.status || 500, error.message);
    }
};

export const updateCard = () => {};
export const deleteCardById = () => {};
