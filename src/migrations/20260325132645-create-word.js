/** @type {import('sequelize-cli').Migration} */
export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('words', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      term: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      transcription: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      examples: {
        type: Sequelize.ARRAY(Sequelize.TEXT),
        allowNull: false,
      },
      audio_file: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('words');
  },
};
