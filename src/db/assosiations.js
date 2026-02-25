import Card from './models/Card.js';
import Word from './models/Word.js';
import Translation from './models/Translation.js';
import Topic from './models/Topic.js';

Card.hasOne(Word, { foreignKey: 'card_id', onDelete: 'CASCADE' });
Word.belongsTo(Card, { foreignKey: 'card_id' });

Card.hasOne(Translation, { foreignKey: 'card_id', onDelete: 'CASCADE' });
Translation.belongsTo(Card, { foreignKey: 'card_id' });

Card.belongsTo(Topic, { foreignKey: 'topic_id' });
Topic.hasMany(Card, { foreignKey: 'topic_id' });

Word.hasMany(Translation, { foreignKey: 'word_id' });
Translation.belongsTo(Word, { foreignKey: 'word_id' });
