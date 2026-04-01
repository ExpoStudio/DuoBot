const { Client, Message, MessageEmbed } = require('discord.js');
//This is an array (which consists of multiple things) that are all being defined to import from discord.js
const Discord = require('discord.js')
const translate = require('@iamtraction/google-translate')
//translate is defined to require google translate api made by @i am traction
module.exports = {
    name: 'tr',
    /**
     * @param {Client} client
     * @param {Message} message
     * @param {String[]} args
     */
    
//this text you see above uses @param. @param is a part of the description comment that tells you what the input parameter type is. It doesnt have anything to do with code syntax

    run: async (client, message, args) => {
     //this brings me back to what i said about execute. you may be asking. Why is run here and not execute. Remember that you still have to match whats being executed in the main file and in the command file. In the main file you can see this after the spanish translation command ".run(client, message, args)". This is matched with run: async (client, message, args). if in either file you have execute(client, message, args), then you may get an error
      const query = args.join(" ");
      //^ this defined as args.join, which is the text that comes after the command joined with, in this case, a space
     try {
      if (!query) return message.reply("Por que eres estupido. Literalmente tienes que proporcionar *texto* para que pueda traducir")
      //^ This says that if there isnt anything in the query (which is defined as the text that comes after the command) then it return a reply with a message
      const translated = await translate(query, {to: 'es'});
      //async always returns a promise. With await here, it makes JavaScript wait until that promise settles and returns its result. in this case, it waits until "query" is translated to spanish. If you were to want to translate it to a different language then look all the avaible letter abbreviations they have in Languages.txt. They have a wide veriety of them.
      
      const embed = new Discord.MessageEmbed()
          .setColor('#00FF00')
          .setTitle(`Aquí está "${query}", ¡traducido aproximadamente al español!`)
          .setDescription(`'${translated.text}'`)
      message.delete()
      message.channel.send('***Cargando...***').then(setTimeout(function(){message.channel.send(`<@${message.author.id}>`)}, 2000)).then(setTimeout(function(){message.reply(embed)}, 3500));
      
       
       //When the promise is settled, it will send the message Cargando, which means loading in spanish, and then send an embed containing the text that was translated in the description. "translated.text". 

// this catches an error and logs it into the console, and sends a message.
     } catch (error) {
        message.channel.send("No puedo traducir esto ahora mismo, hombre. Creo que algo se rompió")
        console.log(error)
      };
    },
  };