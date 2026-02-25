import Word from '../db/models/Word.js';
import Translation from '../db/models/Translation.js';

export const getWords = () =>
    Word.findAll({
        attributes: {
            exclude: ['createdAt', 'updatedAt'],
        },
    });

export const getWordById = id => Word.findByPk(id);

export const getWordWithTranslationById = id => {
    return Word.findByPk(id, {
        attributes: {
            exclude: ['createdAt', 'updatedAt', 'card_id'],
        },
        include: [
            {
                model: Translation,
                attributes: ['translation', 'examples_translation'],
            },
        ],
    });
};

export const updateWord = async (id, data) => {
    const word = await getWordById(id);
    if (!word) return null;
    await word.update(data);
    return word;
};
