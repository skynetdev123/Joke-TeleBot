const TelegramBot = require('node-telegram-bot-api');
const dotenv = require('dotenv');
const axios = require('axios');
dotenv.config();

const TOKEN=process.env.BOT_TOKEN;
const bot = new TelegramBot(TOKEN, {polling: true});

bot.on('message', (msg) => {
    const text = msg.text;
    console.log("message received" ,text);
    bot.sendMessage(msg.chat.id, `Hi here's another joke for you`);
});

bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id, "Welcome to the Telebot! Type anything and I'll echo it back to you.");
});

console.log("Bot is running...");
bot.onText(/\/help/,(msg)=>{
    bot.sendMessage(msg.chat.id,"hi How can I help you?");
});

bot.onText(/\/jokes/,async(msg)=>{
    const joke = await axios.get('https://official-joke-api.appspot.com/random_joke');
    const jokeText = `${joke.data.setup}\n\n${joke.data.punchline}`;
    bot.sendMessage(msg.chat.id,jokeText);
})