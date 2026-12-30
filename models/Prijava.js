
const { DataTypes } = require("sequelize");

const sequelize = require("../database");

const Prijava = sequelize.define(
    "Prijava",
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

        kontakt: {
            type: DataTypes.STRING(100)
        },

        internaNapomena: {
            type: DataTypes.STRING(255)
        }
    },
    {
        tableName: "prijave",
        timestamps: false
    }
);

module.exports = Prijava;
