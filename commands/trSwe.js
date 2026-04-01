const { Client, Message, MessageEmbed } = require('discord.js');
const translate = require('@iamtraction/google-translate')
const Discord = require('discord.js')
module.exports = {
    name: 'trSwe',
    /**
     * @param {Client} client
     * @param {Message} message
     * @param {String[]} args
     */
    run: async (client, message, args) => {
      
      const query = args.join(" ");
     try {
      if (!query) return message.reply("Varför är du dum. Du måste ange text för att jag ska kunna översätta");

      const translated = await translate(query, {to: 'sv'});
      const embed = new Discord.MessageEmbed()
          .setColor('#00FF00')
          .setTitle(`Här är "${query}", grovt översatt på engelska!`)
          .setDescription(`'${translated.text}'`)
        message.delete()
      message.channel.send('***läser in...***').then(setTimeout(function(){message.channel.send(`<@${message.author.id}>`)}, 2000)).then(setTimeout(function(){message.reply(embed)}, 3500));
      


     } catch (error) {
        message.channel.send("Jag kan inte översätta detta just nu. Jag tror att något bröt ...")
        console.log(error)
      };
    },
  };