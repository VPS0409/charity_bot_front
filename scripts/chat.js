import { loadKnowledgeBase, getSections, getQuestions, getAnswer, sendUserQuestion } from './api.js';

// DOM элементы
const sectionsList = document.querySelector('.sections-list');
const messagesContainer = document.getElementById('messages-container');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

// Текущее состояние чата
let currentState = {
    section: null,
    question: null,
    history: []
};

// Инициализация чат-бота
async function initChat() {
  // Загрузка базы знаний
  const loaded = await loadKnowledgeBase();
  
  if (loaded) {
    // Показываем разделы
    renderSections(getSections());
    
    // Добавляем системное приветствие
    addMessage('bot', 'Здравствуйте! Я виртуальный помощник фонда помощи детям. Выберите раздел, который вас интересует:');
  } else {
    addMessage('bot', 'Извините, сервис временно недоступен. Пожалуйста, попробуйте позже.');
    userInput.disabled = true;
    sendBtn.disabled = true;
  }

  // Обработчики событий
  sendBtn.addEventListener('click', handleSend);
  userInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleSend();
  });
}

// Отображение разделов
function renderSections(sections) {
  sectionsList.innerHTML = '';
  
  sections.forEach(section => {
      const li = document.createElement('li');
      li.textContent = section.name;
      li.dataset.id = section.id;
      li.addEventListener('click', () => selectSection(section));
      sectionsList.appendChild(li);
  });
}

// Выбор раздела
function selectSection(section) {
  currentState.section = section;
  
  // Получаем вопросы для раздела из локальной базы
  const questions = getQuestions(section.id);
  
  // Формируем быстрые ответы
  const quickReplies = questions.map(q => ({
    id: q.id,
    text: q.title
  }));
  
  // Добавляем сообщение с вопросами
  addMessage('bot', `В разделе "${section.name}" мы можем ответить на следующие вопросы:`, quickReplies);
  
  // Активируем поле ввода
  userInput.disabled = false;
  userInput.focus();
}

// Выбор вопроса
function selectQuestion(question) {
  // Находим полный объект вопроса
  const fullQuestion = knowledgeBase.questions.find(q => q.id === question.id);
  if (!fullQuestion) return;
  
  // Находим ответ в локальной базе
  const answer = getAnswer(fullQuestion.answer_id);
  
  // Добавляем ответ в чат
  addMessage('bot', answer);
  
  // Запоминаем текущий вопрос
  currentState.question = fullQuestion;
}

// Добавление сообщения в чат
function addMessage(sender, text, quickReplies = []) {
  // ... (прежняя реализация без изменений)
}

// Обработка отправки сообщения
async function handleSend() {
  const question = userInput.value.trim();
  if (!question) return;
  
  // Добавляем сообщение пользователя
  addMessage('user', question);
  userInput.value = '';
  
  // Сначала проверяем, нет ли точного совпадения в локальной базе
  const exactMatch = knowledgeBase.questions.find(q => 
    q.title.toLowerCase() === question.toLowerCase()
  );
  
  if (exactMatch) {
    // Используем локальный ответ
    const answer = getAnswer(exactMatch.answer_id);
    addMessage('bot', answer);
    return;
  }
  
  // Если точного совпадения нет, отправляем на сервер
  try {
    addMessage('bot', 'Ищу ответ на ваш вопрос...');
    const response = await sendUserQuestion(question);
    
    // Обновляем сообщение с результатом
    messagesContainer.lastChild.querySelector('p').textContent = response.answer;
    
    // Если есть уточняющие вопросы
    if (response.followup && response.followup.length > 0) {
      addMessage('bot', 'Уточните, что вас интересует:', response.followup);
    }
  } catch (error) {
    messagesContainer.lastChild.querySelector('p').textContent = 'Извините, произошла ошибка. Попробуйте позже.';
    console.error('Ошибка при обработке вопроса:', error);
  }
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', initChat);