const { Client, Message, MessageEmbed } = require('discord.js');
const translate = require('@iamtraction/google-translate')
const Discord = require('discord.js')
module.exports = {
    name: 'trF',
    /**
     * @param {Client} client
     * @param {Message} message
     * @param {String[]} args
     */
    run: async (client, message, args) => {
      
      const query = args.join(" ");
     try {
      if (!query) return message.reply("Pourquoi es-tu stupide. Vous devez fournir un texte pour que je le traduise stupide. Est-ce que le bébé veut un croissant ???");

      const translated = await translate(query, {to: 'fr'});
      const embed = new Discord.MessageEmbed()
          .setColor('#00FF00')
          .setTitle(`Voici "${query}", à peu près traduit en français!`)
          .setDescription(`'${translated.text}'`)
       message.delete()
      message.channel.send('***Chargement...***').then(setTimeout(function(){message.channel.send(`<@${message.author.id}>`)}, 2000)).then(setTimeout(function(){message.reply(embed)}, 3500));
      



     } catch (error) {
        message.channel.send("Hé mec. Je ne peux pas traduire cette chaîne de texte pour le moment. Peut-être que quelque chose a juste décidé de casser?")
        console.log(error)
      };
    },
  };
  //This is french. you could simply copy and paste this file, rename it something else, and change what language its being translated to. Then in your main file, copy the one of the "else if" chains and paste it after the braces }
  /* just exactly like this

   if(command === 'help'){
        client.commands.get('ayudar').execute(message, args);
    } else if (command === `translate>spanish>`){
      client.commands.get('tr').run(client, message, args);
    } else if (command === `translate>english`){
      client.commands.get('trE').run(client, message, args);
    } else if (command === `translate>french`){
      client.commands.get('trF').run(client, message, args);
    } else if (command === `ayudar`){
      client.commands.get('ayudar').execute(message, args);
    } /else if (command === `aider`){
      client.commands.get('ayudar').execute(message, args); - you can copy any of them. im going to use the text between / /
    }/ 


    then you can paste it after the last brace that goes like "}"
    like this

    } else if (command === `(any text)`{
      client.commands.get('(Any text, so long as the name in the file this is reaching out to is spelt the exact same)').execute(message, args);
    }

    Im not sure if you read through any of this, but If you did, thanks for reading it. If im wrong on anything let me know.
    */
    
