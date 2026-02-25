import Topic from '../db/models/Topic.js';

export const getTopics = () => Topic.findAll();
export const getTopicById = id => Topic.findByPk(id);
export const addTopic = async data => {
    const newTopic = await Topic.create(data);
    return {
        id: newTopic.id,
        title: newTopic.title,
    };
};
// export const updateTopic = () => Topic.findAll();
// export const deleteTopic = () => Topic.findAll();
