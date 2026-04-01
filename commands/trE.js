const { Client, Message, MessageEmbed } = require('discord.js');
const Discord = require('discord.js')
const translate = require('@iamtraction/google-translate')
module.exports = {
    name: 'trE',
    /**
     * @param {Client} client
     * @param {Message} message
     * @param {String[]} args
     */
    run: async (client, message, args) => {
      
      const query = args.join(" ");
     try {
      if (!query) return message.reply("Why are you stupid. You have to provide text in order for me to translate") 

      const translated = await translate(query, {to: 'en'}); 
      
      const embed = new Discord.MessageEmbed()
          .setColor('#00FF00')
          .setTitle(`Here is "${query}", roughly translated in english!`)
          .setDescription(`'${translated.text}'`)
       message.delete()
      message.channel.send('***Loading...***').then(setTimeout(function(){message.channel.send(`<@${message.author.id}>`)}, 2000)).then(setTimeout(function(){message.reply(embed)}, 3500));
      

          
     } catch (error) {
        message.channel.send("Yo, I cant translate this right now. I think something broke...")
        console.log(error)
      };
    },
  };
  //this essentially repeats everything from the other command, except the text query is being translated into is being changed, in addition to the name: (Note that it is never required to rename your files exactly like this. Your main file can call for any "name:". you just need to make sure its spelt the exact same way in both files.)