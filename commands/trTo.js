const { Client, Message, MessageEmbed } = require("discord.js");

const Discord = require("discord.js");
const translate = require("@iamtraction/google-translate");

module.exports = {
    name: "trTo",
    /**
     * @param {Client} client
     * @param {Message} message
     * @param {String[]} args
     */

    //this text you see above uses @param. @param is a part of the description comment that tells you what the input parameter type is. It doesnt have anything to do with code syntax

    run: async (client, message, args, textDictionary) => {

        const languageSelection = args[0];
        const query = args.slice(1).join(" ");
        //^ this defined as args.join, which is the text that comes after the command joined with, in this case, a space. slice is prepended in front of join to skip the first argument, since args is defined as an array of strings that comes after the command. 
        try {
            if (textDictionary[languageSelection] == undefined)
                return message.reply(
                    "Ese idioma no es compatible. Por favor, inténtelo de nuevo. (language not supported. Please try again)",
                );
            if (!query)
                return message.reply(
                    "Por que eres estupido. Literalmente tienes que proporcionar *texto* para que pueda traducir",
                );

            
            const translated = await translate(query, {
                to: languageSelection.toString().toLowerCase(),
            });
            const embedMessage = translate(
                `Here is "${query}", translated to ${textDictionary[languageSelection]}`,
                { to: languageSelection.toString().toLowerCase() },
            );
            

            const embed = new Discord.MessageEmbed()
                .setColor("#00FF00")
                .setTitle(embedMessage)
                .setDescription(`'${translated.text}'`);
            message.delete();
            message.channel
                .send("***Cargando...***")
                .then(
                    setTimeout(function () {
                        message.channel.send(`<@${message.author.id}>`);
                    }, 2000),
                )
                .then(
                    setTimeout(function () {
                        message.reply(embed);
                    }, 3500),
                );

        } catch (error) {
            message.channel.send(
                "No puedo traducir esto ahora mismo, hombre. Creo que algo se rompió",
            );
            console.log(error);
        }
    },
};
