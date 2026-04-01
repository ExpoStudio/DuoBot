const { Client, Message, MessageEmbed } = require('discord.js');
const Discord = require('discord.js')
const translate = require('@iamtraction/google-translate')
module.exports = {
    name: 'trJap',
    /**
     * @param {Client} client
     * @param {Message} message
     * @param {String[]} args
     */
    run: async (client, message, args) => {
      
      const query = args.join(" ");
     try {
      if (!query) return message.reply("なぜあなたは愚かです。私が翻訳するためにあなたはテキストを提供しなければなりません");

      const translated = await translate(query, {to: 'ja'});
      message.channel.send('読み込み中...')
      const embed = new Discord.MessageEmbed()
          .setColor('#00FF00')
          .setTitle(`これが "${query}", で、大まかに日本語に翻訳されています！`)
          .setDescription(`'${translated.text}'`)
        message.delete()
      message.channel.send('***読み込み中...***').then(setTimeout(function(){message.channel.send(`<@${message.author.id}>`)}, 2000)).then(setTimeout(function(){message.reply(embed)}, 3500));
      



     } catch (error) {
        message.channel.send("ヨ、今は翻訳できません。何かが壊れたと思います...")
        console.log(error)
      };
    },
  };