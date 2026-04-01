const Discord = require("discord.js");
const client = new Discord.Client();

//Notice. Hey christian buddy mans. Uh I wanted you to know that I never intended to steal you idea. Id understand if you were upset because you wanted to do this yourself and thats completely understanable. I figured out how to translate things on Squillglob because i was trying to look for a google translate api for you when you make your own duolingo bot. Then i ended up toying around with commands, then i decided i would create an entirely new bot, and here we are now. You said at one point that you didnt think you were going to get to that right now, and id understand if you were upset that i did this before you even got the chance to, because i would be too. but i decided to create this bot and give it to you scine you were litterally the creator of this idea Like you are litterally duolingo. Im not using thing for me nor am i labeling it to be created by me because thats plaigarism, and I dont stand by it. I do apologize for any disturbances or upsets caused. I know i should've asked you for consent before making this. It isnt even coded in python either. I coded it in java script. so My ApoloCheese. You dont have to use this bot, maybe you could use it as possible things you could do with it? I dont know. Somethings here im not sure are the same as they are for whats available in python. I was really scared to show you what i did. I really was. Even if this isnt a big deal to you, I just wanted you to know. Thanks for reading. I will be explaining many of the code lines and things I did.

const prefix = "+";
//const defines a constant variable which stays consistant through out the whole file. This means later through out a particular point of the file, this cannot be re defined or assigned another variable. It stays the same {or if its in braces, then the constant stays the same until the braces are closed. This defines the prefix for the bot} The command prefix and the command set up are all tributes to your idea.
const fs = require("fs");
const { ClientRequest } = require("http");
const textDictionary = require("./Languages.json").Languages;
//this is a constant that will be used later in order to reach out to other files.
client.commands = new Discord.Collection(); //< that initiallizes a discord collection of things. in this case... Commands (thats my understanding of it atelast)
client.cooldowns = new Discord.Collection(); //not sure if this is used in the bot or not. I dont think so sicne i didnt impliment cooldown into this bot.
const commandFiles = fs
  .readdirSync("./commands/")
  .filter((file) => file.endsWith(".js"));
for (const file of commandFiles) {
  const command = require(`./commands/${file}`);
  //This entire chunck of code initializes where and what type of files will be used for the commands. In this case, it is javascript files ".js"
  client.commands.set(command.name, command);
}

client.once("ready", () => {
  console.log("Hora en linea");
  client.user.setActivity(
    "Owned By SquddyBoi Studios. Developed by SqiddyBoi Studios and ESI Productions. Licensed by Chriblob",
  );
  //This defines what will happen when the bot starts up. console.log logs a message in the console. Client.user.Activity sets the users activity. (so like do you know how it says "Playing Software made by" on the status of squillglob right? well this happens becasue of that)
});

client.on("message", (message) => {
  if (!message.content.startsWith(prefix) || message.author.bot) return;
  //^ this defines if the message or command starts with the prefix, or if a bot sent the message, then it will ignore it and return to the rest of the code
  const args = message.content.slice(prefix.length).split(" ");
  //^ this defines the arguments as the message content sliced by the prefix length, and split by spaces. stuffs each instance of the split into an array.
  const command = args.shift().toLowerCase();
  //This defines how spaces inbetween arguments will be seperated.
  if (command === "help") {
    client.commands.get("ayudar").execute(message, args);
  } else if (command === `tr>spanish`) {
    client.commands.get("tr").run(client, message, args);
  } else if (command === `tr>english`) {
    client.commands.get("trE").run(client, message, args);
  } else if (command === `tr>french`) {
    client.commands.get("trF").run(client, message, args);
  } else if (command === `ayudar`) {
    client.commands.get("ayudar").execute(message, args);
  } else if (command === `aider`) {
    client.commands.get("ayudar").execute(message, args);
  } else if (command === `tr>swedish`) {
    client.commands.get("trSwe").run(client, message, args);
  } else if (command === `tr>japanese`) {
    client.commands.get("trJap").run(client, message, args);
  } else if (command === `hjälp`) {
    client.commands.get("ayudar").execute(message, args);
  } else if (command === `ayudar`) {
    client.commands.get("ayudar").execute(message, args);
  } else if (command === `tr>english>spanish`) {
    client.commands.get("test").run(client, message, args);
  } else if (command === `tr>to`) {
    client.commands.get("trTo").run(client, message, args, textDictionary);
  }
});

client.on("message", (message) => {
  if (message.content == "shut up") {
    message.channel.send("You know what? Why cant you shut up");
  }
});

//this entire chunck is a chain of if and else. Like for the first one, it is saying if the command string (somewhat fancy way of saying text) is equal to "help", then the client (which is the bot) reaches out to get the file with the name ayudar. with the else commands its like saying "if thishappens, then this. something else if this happens". Kinda like adding an also to text, then again else can be used to find anything within the critera of the command that isnt part of "if". "if" and "else" go together. (This is how i understand it)

client.login();
//this is the client bot login. Use this if you will however you want. This is techincally your bot.
