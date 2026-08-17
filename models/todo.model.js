const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const User = require("./user.model");

const Todo = sequelize.define(
  "Todo",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    title: {
      type: DataTypes.STRING(150),
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "Judul tugas tidak boleh kosong",
        },
        len: {
          args: [3, 150],
          msg: "Judul tugas harus 3 sampai 150 karakter",
        },
      },
    },

    is_done: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },

    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "todos",
    timestamps: true,
  },
);

// Satu user mempunyai banyak todo
User.hasMany(Todo, {
  foreignKey: "user_id",
  onDelete: "CASCADE",
});

// Satu todo dimiliki satu user
Todo.belongsTo(User, {
  foreignKey: "user_id",
});

module.exports = Todo;