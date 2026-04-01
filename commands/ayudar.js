module.exports = {
  name: 'ayudar',
  description: "door",
  execute(message, args){
    const Discord = require('discord.js')

//this defines the name if the bot and the description, though the description isnt really realavent. maybe u could use it to remind you of things. So remember the "If" statement that i talked about with the ayudar command? well this file is where it goes out to. the name: "ayudar" defines the name of the command, so that way it can be accessed by the bot from the main file "index". Module exports exports different things (though im not really sure how to use it that much). execute message, args also runs back to the main file. after this command line "client.commands.get('ayudar').execute(message, args);", you can see .execute(message, args). This essentially defines what you are executing in the file. If you had something like execute(message, args, client) or something like that that reaches out to a file that says execute(message, args), then you may get an error. everything after execute(message, args) is the code that will be, well, executed.    

//the concept of try is to try this command out, and if it doesnt work, the catch at the bottom catches any error and in this case, sends a message that says "this help message is not sendning". you could use console.log(error) to put the error details in the log. WHy is this useful? well usually when the bot has an error or runs into a problem, then the bot shuts down completely and you will have to manually start it up again. This prevents that from happening although its still entirely possible.
        try {
          const embed = new Discord.MessageEmbed() 
            .setColor('#00FF00')
            .setTitle('DuoBot Commands list. ¡Bienvenidos!')
            .setDescription('Here is a list of all the commands. Note that the translated result will be shown in the description of the sent embed in single quotations. These are also rough translations, and might not translate calloquisms properly')
            .addFields(                     
                 { name: 'NOET', value: ' "+" Do is the prefix. Use this for infront of every command (Make sure you acctually type something after the command)' },
                 { name: 'tr>english', value: 'A string of text will be translated into English', inline: true },
                 { name: 'tr>spanish', value: 'A string of text will be translated into Spanish', inline: true },
                 { name: 'tr>french', value: 'A string of text will be translated in French', inline: true },
                 { name: 'tr>swedish', value: 'A string of text will be translated in Swedish', inline: true },
                 { name: 'tr>japanese', value: 'A string of text will be translated in Japanese', inline: true },
                 { name: 'help', value: 'DuoBot help center will come to the aid', inline: true },
            )                               
            .setFooter('The concepts, ideas, and existance of this bot originated from Christian at SquiddyBoy Studios. The bot was compiled and coded in JavaScript by Timbo at Expomation Studios Incorperated');
            //this blob of code essentially builds or constructs a discord embed. setColor, requiring the hex code of watevr color you want it (#00FF00 is lime), .setTitle, .setDescription, and .setFooter are self explanatory. .addFields adds like a chunck of text somewhere under the description and above the image. (.setThumbnail and .setImage exist too. You can set them both as images using image links or a file directory). 
          message.reply(embed);              
          //message.reply is a function that replies to the person who made the message by pinging them and following up with a comma. (like this "@doodookcan,")
          //you can also use message.channel.send, which sends a message in the channel the command was executed in. the parenthesis after .send() or .reply() can be used for a string (so long as you have "quotes" 'apostrophies' or `these things`) but it isnt just limited to string text. in the parenthesis you can call other defines variables. like for example. if earlier in the file you defined EXTEXT as "a string for example", you can chuck that into the parenthesis "(EXTEXT)" which when run, will send the message that it was defined as. there isnt really a difference between "quotes" or 'apostrophies' but with `These things,` you can use them not only to type in stringed text, but you can also call in other variables too using "${(insert variable here)}"
            } catch (error) {
            message.channel.send("This help message is not sending")    
            }
          }
        }
        //make sure your blocks end where they are suppsoed to, other wise code could be left out of what was supposed to be apart of the block. (a block is {code inside braces})