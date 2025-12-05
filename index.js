const TelegramBot = require('node-telegram-bot-api');
const express = require('express');
const questions = require('./questions');

// Telegram bot tokenini o'rnating (BotFather bergan token)
// Tokenni .env dan o'qing
const token = process.env.BOT_TOKEN || '8575376983:AAFnNoG3iTGAGngP_7aUe2Facz6zEDQLqGc';

// Botni yaratish
const bot = new TelegramBot(token, { polling: true });

// Vercel sayt linki
const vercelLink = 'https://html-css-js-librariy.vercel.app/';

// Foydalanuvchilar ma'lumotlari
const users = {};

// Botni ishga tushirish
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  
  // Foydalanuvchini ro'yxatdan o'tkazish
  if (!users[chatId]) {
    users[chatId] = {
      currentTest: null,
      currentQuestion: 0,
      score: 0,
      answers: [],
      testStarted: false
    };
  }
  
  const welcomeMessage = `👋 Salom, ${msg.from.first_name}!\n\n` +
    `🎯 *Web Development Quiz Bot* ga xush kelibsiz!\n\n` +
    `📚 Ushbu bot orqali siz:\n` +
    `• HTML\n` +
    `• CSS\n` +
    `• JavaScript\n` +
    `bo'yicha bilimingizni sinab ko'rishingiz mumkin.\n\n` +
    `📝 Har bir bo'limda 10 ta savol bor.\n` +
    `✅ Har bir to'g'ri javob uchun 1 ball.\n` +
    `📊 Test tugagach, natijangizni ko'rasiz.\n\n` +
    `🔗 Mening asosiy saytim: ${vercelLink}\n\n` +
    `Quyidagi tugmalardan birini tanlang:`;
  
  const options = {
    reply_markup: {
      keyboard: [
        [{ text: '📄 HTML Test' }, { text: '🎨 CSS Test' }],
        [{ text: '⚡ JavaScript Test' }]
      ],
      resize_keyboard: true,
      one_time_keyboard: true
    },
    parse_mode: 'Markdown'
  };
  
  bot.sendMessage(chatId, welcomeMessage, options);
});

// Test tanlash
bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;
  
  // Agar foydalanuvchi mavjud bo'lmasa
  if (!users[chatId]) {
    users[chatId] = {
      currentTest: null,
      currentQuestion: 0,
      score: 0,
      answers: [],
      testStarted: false
    };
  }
  
  // Test tanlash
  if (text === '📄 HTML Test') {
    startTest(chatId, 'html');
  } else if (text === '🎨 CSS Test') {
    startTest(chatId, 'css');
  } else if (text === '⚡ JavaScript Test') {
    startTest(chatId, 'javascript');
  } else if (text === '/restart') {
    // Testni qayta boshlash
    users[chatId] = {
      currentTest: null,
      currentQuestion: 0,
      score: 0,
      answers: [],
      testStarted: false
    };
    
    bot.sendMessage(chatId, 'Test qayta boshlandi. Yangi test tanlang!', {
      reply_markup: {
        keyboard: [
          [{ text: '📄 HTML Test' }, { text: '🎨 CSS Test' }],
          [{ text: '⚡ JavaScript Test' }]
        ],
        resize_keyboard: true
      }
    });
  }
});

// Testni boshlash
function startTest(chatId, testType) {
  users[chatId].currentTest = testType;
  users[chatId].currentQuestion = 0;
  users[chatId].score = 0;
  users[chatId].answers = [];
  users[chatId].testStarted = true;
  
  // Test turiga qarab nom
  let testName = '';
  if (testType === 'html') testName = 'HTML';
  else if (testType === 'css') testName = 'CSS';
  else if (testType === 'javascript') testName = 'JavaScript';
  
  bot.sendMessage(chatId, `✅ Siz ${testName} testini tanladingiz!\n\n` +
    `📝 Test 10 ta savoldan iborat.\n` +
    `⏰ Har bir savolga javob berishingiz mumkin.\n` +
    `🔍 Test davomida to'xtatib bo'lmaydi.\n\n` +
    `Boshlash uchun "Boshlaymiz" tugmasini bosing!`, {
    reply_markup: {
      keyboard: [[{ text: '🚀 Boshlaymiz' }]],
      resize_keyboard: true,
      one_time_keyboard: true
    }
  });
}

// Testni boshlash
bot.onText(/🚀 Boshlaymiz/, (msg) => {
  const chatId = msg.chat.id;
  
  if (users[chatId] && users[chatId].testStarted) {
    askQuestion(chatId);
  }
});

// Savol berish
function askQuestion(chatId) {
  const user = users[chatId];
  const testQuestions = questions[user.currentTest];
  const currentQ = testQuestions[user.currentQuestion];
  
  // Savol matni
  let questionText = `📌 Savol ${user.currentQuestion + 1}/${testQuestions.length}\n\n`;
  questionText += `❓ ${currentQ.question}\n\n`;
  
  // Variantlar
  currentQ.options.forEach((option, index) => {
    questionText += `${index + 1}. ${option}\n`;
  });
  
  // Variant tugmalari
  const options = {
    reply_markup: {
      keyboard: [
        [{ text: '1' }, { text: '2' }, { text: '3' }, { text: '4' }]
      ],
      resize_keyboard: true,
      one_time_keyboard: true
    }
  };
  
  bot.sendMessage(chatId, questionText, options);
}

// Javoblarni qabul qilish
bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;
  
  // Agar foydalanuvchi test jarayonida bo'lsa va 1-4 raqamlaridan birini yuborsa
  if (users[chatId] && users[chatId].testStarted && ['1', '2', '3', '4'].includes(text)) {
    checkAnswer(chatId, parseInt(text) - 1);
  }
});

// Javobni tekshirish
function checkAnswer(chatId, answerIndex) {
  const user = users[chatId];
  const testQuestions = questions[user.currentTest];
  const currentQ = testQuestions[user.currentQuestion];
  
  // Javobni saqlash
  user.answers.push({
    question: currentQ.question,
    userAnswer: answerIndex,
    correctAnswer: currentQ.correct,
    isCorrect: answerIndex === currentQ.correct
  });
  
  // Agar javob to'g'ri bo'lsa
  if (answerIndex === currentQ.correct) {
    user.score++;
    bot.sendMessage(chatId, '✅ To\'g\'ri javob!');
  } else {
    bot.sendMessage(chatId, `❌ Noto'g'ri javob! To'g'ri javob: ${currentQ.correct + 1}`);
  }
  
  // Keyingi savol
  user.currentQuestion++;
  
  // Agar test tugagan bo'lsa
  if (user.currentQuestion >= testQuestions.length) {
    finishTest(chatId);
  } else {
    // 1 soniya kutib, keyingi savol
    setTimeout(() => {
      askQuestion(chatId);
    }, 1000);
  }
}

// Testni tugatish
function finishTest(chatId) {
  const user = users[chatId];
  const testQuestions = questions[user.currentTest];
  
  // Test turiga qarab nom
  let testName = '';
  if (user.currentTest === 'html') testName = 'HTML';
  else if (user.currentTest === 'css') testName = 'CSS';
  else if (user.currentTest === 'javascript') testName = 'JavaScript';
  
  // Natija matni
  let resultText = `🎉 *${testName} Testi Tugadi!*\n\n`;
  resultText += `📊 *Natijangiz:*\n`;
  resultText += `✅ To'g'ri javoblar: ${user.score}/${testQuestions.length}\n`;
  resultText += `❌ Noto'g'ri javoblar: ${testQuestions.length - user.score}/${testQuestions.length}\n`;
  resultText += `📈 Foiz: ${Math.round((user.score / testQuestions.length) * 100)}%\n\n`;
  
  // Baholash
  let rating = '';
  const percentage = (user.score / testQuestions.length) * 100;
  
  if (percentage >= 90) rating = '🎖 A\'lo';
  else if (percentage >= 70) rating = '👍 Yaxshi';
  else if (percentage >= 50) rating = '👌 Qoniqarli';
  else rating = "📚 Qo'shimcha o'rganish kerak";
  
  resultText += `🏆 *Baholash:* ${rating}\n\n`;
  resultText += `🔗 Mening asosiy saytim: ${vercelLink}\n\n`;
  resultText += `🔄 Yangi test boshlash uchun /restart buyrug'ini yuboring yoki quyidagi tugmalardan birini tanlang:`;
  
  // Testni tugatish
  user.testStarted = false;
  
  // Tugmalar
  const options = {
    reply_markup: {
      keyboard: [
        [{ text: '📄 HTML Test' }, { text: '🎨 CSS Test' }],
        [{ text: '⚡ JavaScript Test' }, { text: '🔄 Yangi test' }]
      ],
      resize_keyboard: true
    },
    parse_mode: 'Markdown'
  };
  
  bot.sendMessage(chatId, resultText, options);
}

// Server ishga tushirish (Vercel uchun)
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('WebDev Quiz Bot is running!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

console.log('Bot ishga tushdi...');