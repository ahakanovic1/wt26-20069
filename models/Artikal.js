
const { DataTypes } = require("sequelize");

const sequelize = require("../database");

const Artikal = sequelize.define(
    "Artikal",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        naziv: {
            type: DataTypes.STRING(100),
            allowNull: false
        },

        kolicina: {
            type: DataTypes.INTEGER.UNSIGNED,
            allowNull: false,

            validate: {
                isInt: true,
                min: 0
            }
        }
    },
    {
        tableName: "artikli",
        timestamps: false,
        engine: "InnoDB"
    }
);

module.exports = Artikal;
