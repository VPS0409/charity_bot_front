<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Админ-панель | Чат-бот фонда</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Arial', sans-serif;
        }

        body {
            background-color: #f5f7fa;
            color: #333;
            line-height: 1.6;
            padding: 20px;
        }

        .admin-container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            overflow: hidden;
        }

        .admin-header {
            background: #8e44ad;
            color: white;
            padding: 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .admin-nav {
            background: #f8f9fa;
            padding: 15px 20px;
            border-bottom: 1px solid #e0e0e0;
        }

        .admin-nav ul {
            display: flex;
            list-style: none;
            gap: 20px;
        }

        .admin-nav a {
            color: #8e44ad;
            text-decoration: none;
            padding: 8px 15px;
            border-radius: 5px;
            transition: background 0.3s;
        }

        .admin-nav a:hover,
        .admin-nav a.active {
            background: #8e44ad;
            color: white;
        }

        .admin-content {
            padding: 20px;
        }

        .tab-content {
            display: none;
        }

        .tab-content.active {
            display: block;
        }

        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }

        .stat-card {
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            text-align: center;
        }

        .stat-card h3 {
            color: #8e44ad;
            margin-bottom: 10px;
        }

        .stat-card .value {
            font-size: 2em;
            font-weight: bold;
            color: #333;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
        }

        th, td {
            padding: 12px 15px;
            text-align: left;
            border-bottom: 1px solid #ddd;
        }

        th {
            background-color: #f8f9fa;
            font-weight: bold;
            color: #8e44ad;
        }

        tr:hover {
            background-color: #f5f5f5;
        }

        .btn {
            padding: 8px 15px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 0.9em;
            transition: background 0.3s;
        }

        .btn-primary {
            background: #8e44ad;
            color: white;
        }

        .btn-primary:hover {
            background: #732d91;
        }

        .btn-danger {
            background: #e74c3c;
            color: white;
        }

        .btn-danger:hover {
            background: #c0392b;
        }

        .modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            z-index: 1000;
            justify-content: center;
            align-items: center;
        }

        .modal-content {
            background: white;
            padding: 20px;
            border-radius: 8px;
            width: 90%;
            max-width: 500px;
            max-height: 80vh;
            overflow-y: auto;
        }

        .form-group {
            margin-bottom: 15px;
        }

        .form-group label {
            display: block;
            margin-bottom: 5px;
            font-weight: bold;
        }

        .form-group input,
        .form-group textarea,
        .form-group select {
            width: 100%;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 4px;
            font-size: 1em;
        }

        .form-group textarea {
            min-height: 100px;
            resize: vertical;
        }

        .action-buttons {
            display: flex;
            gap: 10px;
            margin-top: 20px;
        }

        .loading {
            text-align: center;
            padding: 20px;
            color: #777;
        }

        .error {
            color: #e74c3c;
            padding: 10px;
            background: #fadbd8;
            border-radius: 4px;
            margin-bottom: 15px;
        }

        .success {
            color: #27ae60;
            padding: 10px;
            background: #d5f4e6;
            border-radius: 4px;
            margin-bottom: 15px;
        }
    </style>
</head>
<body>
    <div class="admin-container">
        <div class="admin-header">
            <h1>Админ-панель чат-бота</h1>
            <div class="admin-status">Статус: <span id="status">Загрузка...</span></div>
        </div>

        <div class="admin-nav">
            <ul>
                <li><a href="#" class="nav-link active" data-tab="dashboard">Дашборд</a></li>
                <li><a href="#" class="nav-link" data-tab="pending">Неотвеченные вопросы</a></li>
                <li><a href="#" class="nav-link" data-tab="questions">База вопросов</a></li>
                <li><a href="#" class="nav-link" data-tab="settings">Настройки</a></li>
            </ul>
        </div>

        <div class="admin-content">
            <!-- Дашборд -->
            <div id="dashboard" class="tab-content active">
                <h2>Общая статистика</h2>
                <div class="stats-grid">
                    <div class="stat-card">
                        <h3>Всего вопросов</h3>
                        <div class="value" id="total-questions">0</div>
                    </div>
                    <div class="stat-card">
                        <h3>Неотвеченных</h3>
                        <div class="value" id="pending-questions">0</div>
                    </div>
                    <div class="stat-card">
                        <h3>Ответов в базе</h3>
                        <div class="value" id="total-answers">0</div>
                    </div>
                    <div class="stat-card">
                        <h3>Групп вопросов</h3>
                        <div class="value" id="total-groups">0</div>
                    </div>
                </div>

                <h2>Последние неотвеченные вопросы</h2>
                <div id="recent-pending">
                    <div class="loading">Загрузка...</div>
                </div>
            </div>

            <!-- Неотвеченные вопросы -->
            <div id="pending" class="tab-content">
                <h2>Неотвеченные вопросы</h2>
                <div class="action-buttons">
                    <button class="btn btn-primary" id="refresh-pending">Обновить</button>
                    <button class="btn btn-primary" id="process-all">Обработать все</button>
                </div>
                <div id="pending-list">
                    <div class="loading">Загрузка...</div>
                </div>
            </div>

            <!-- База вопросов -->
            <div id="questions" class="tab-content">
                <h2>База вопросов и ответов</h2>
                <div class="action-buttons">
                    <button class="btn btn-primary" id="refresh-questions">Обновить</button>
                    <button class="btn btn-primary" id="add-question">Добавить вопрос</button>
                </div>
                <div id="questions-list">
                    <div class="loading">Загрузка...</div>
                </div>
            </div>

            <!-- Настройки -->
            <div id="settings" class="tab-content">
                <h2>Настройки системы</h2>
                <div class="form-group">
                    <label>Порог схожести вопросов (0.7-0.9)</label>
                    <input type="number" id="similarity-threshold" step="0.01" min="0.7" max="0.9">
                </div>
                <div class="form-group">
                    <label>Путь к модели</label>
                    <input type="text" id="model-path" readonly>
                </div>
                <button class="btn btn-primary" id="save-settings">Сохранить настройки</button>

                <h2 style="margin-top: 30px;">Системные команды</h2>
                <div class="action-buttons">
                    <button class="btn btn-primary" id="run-script" data-script="view_pending">Просмотр вопросов</button>
                    <button class="btn btn-primary" id="run-script" data-script="process_pending">Обработка вопросов</button>
                    <button class="btn btn-primary" id="run-script" data-script="add_question">Добавить вопрос</button>
                </div>
                <div id="script-output" style="margin-top: 20px; padding: 15px; background: #f8f9fa; border-radius: 4px; min-height: 100px;">
                    <pre>Вывод скриптов будет отображаться здесь...</pre>
                </div>
            </div>
        </div>
    </div>

    <!-- Модальное окно обработки вопроса -->
    <div id="process-modal" class="modal">
        <div class="modal-content">
            <h3>Обработка вопроса <span id="question-id"></span></h3>
            <p><strong>Текст вопроса:</strong> <span id="question-text"></span></p>
            
            <div class="form-group">
                <label>Действие</label>
                <select id="process-action">
                    <option value="add">Добавить как новый вопрос-ответ</option>
                    <option value="link">Привязать к существующему вопросу</option>
                    <option value="skip">Пропустить</option>
                </select>
            </div>

            <div id="add-form">
                <div class="form-group">
                    <label>Ответ</label>
                    <textarea id="answer-text" placeholder="Введите текст ответа"></textarea>
                </div>
                <div class="form-group">
                    <label>Группа вопросов</label>
                    <select id="question-group">
                        <option value="">Выберите группу</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Intent (служебное название)</label>
                    <input type="text" id="question-intent" placeholder="Например: donation_how">
                </div>
            </div>

            <div id="link-form" style="display: none;">
                <div class="form-group">
                    <label>Выберите существующий вопрос</label>
                    <select id="existing-question">
                        <option value="">Выберите вопрос</option>
                    </select>
                </div>
            </div>

            <div class="action-buttons">
                <button class="btn btn-primary" id="confirm-process">Подтвердить</button>
                <button class="btn btn-danger" id="cancel-process">Отмена</button>
            </div>
        </div>
    </div>

    <script>
        const API_BASE_URL = 'http://localhost:5050';

        // Глобальные переменные
        let currentPendingId = null;
        let questionsData = [];
        let groupsData = [];

        // Инициализация при загрузке
        document.addEventListener('DOMContentLoaded', function() {
            // Навигация
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const tab = this.getAttribute('data-tab');
                    
                    // Активируем вкладку
                    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                    this.classList.add('active');
                    
                    document.querySelectorAll('.tab-content').forEach(content => {
                        content.classList.remove('active');
                    });
                    document.getElementById(tab).classList.add('active');
                    
                    // Загружаем данные для вкладки
                    if (tab === 'pending') loadPendingQuestions();
                    else if (tab === 'questions') loadQuestions();
                    else if (tab === 'dashboard') loadDashboard();
                });
            });

            // Кнопки действий
            document.getElementById('refresh-pending').addEventListener('click', loadPendingQuestions);
            document.getElementById('process-all').addEventListener('click', processAllQuestions);
            document.getElementById('refresh-questions').addEventListener('click', loadQuestions);
            document.getElementById('add-question').addEventListener('click', showAddQuestionForm);
            document.getElementById('save-settings').addEventListener('click', saveSettings);

            // Обработчики для запуска скриптов
            document.querySelectorAll('#run-script').forEach(btn => {
                btn.addEventListener('click', function() {
                    runScript(this.getAttribute('data-script'));
                });
            });

            // Модальное окно обработки
            document.getElementById('process-action').addEventListener('change', toggleProcessForms);
            document.getElementById('confirm-process').addEventListener('click', processQuestion);
            document.getElementById('cancel-process').addEventListener('click', closeModal);

            // Загружаем начальные данные
            loadDashboard();
            loadSettings();
        });

        // Загрузка дашборда
        async function loadDashboard() {
            try {
                const [questionsRes, pendingRes, answersRes, groupsRes] = await Promise.all([
                    fetch(`${API_BASE_URL}/api/questions`),
                    fetch(`${API_BASE_URL}/api/pending`),
                    fetch(`${API_BASE_URL}/api/answers`),
                    fetch(`${API_BASE_URL}/api/groups`)
                ]);

                if (!questionsRes.ok || !pendingRes.ok || !answersRes.ok || !groupsRes.ok) {
                    throw new Error('Ошибка загрузки данных');
                }

                const questions = await questionsRes.json();
                const pending = await pendingRes.json();
                const answers = await answersRes.json();
                const groups = await groupsRes.json();

                // Обновляем статистику
                document.getElementById('total-questions').textContent = questions.length;
                document.getElementById('pending-questions').textContent = pending.length;
                document.getElementById('total-answers').textContent = answers.length;
                document.getElementById('total-groups').textContent = groups.length;

                // Показываем последние неотвеченные вопросы
                const recentPending = pending.slice(0, 5);
                let html = '<table><tr><th>ID</th><th>Вопрос</th><th>Дата</th><th>Действия</th></tr>';
                
                if (recentPending.length === 0) {
                    html += '<tr><td colspan="4" style="text-align: center;">Нет неотвеченных вопросов</td></tr>';
                } else {
                    recentPending.forEach(q => {
                        html += `
                            <tr>
                                <td>${q.pending_id}</td>
                                <td>${q.raw_question}</td>
                                <td>${new Date(q.created_at).toLocaleDateString()}</td>
                                <td><button class="btn btn-primary" onclick="openProcessModal(${q.pending_id}, '${q.raw_question.replace(/'/g, "\\'")}')">Обработать</button></td>
                            </tr>
                        `;
                    });
                }
                html += '</table>';
                
                document.getElementById('recent-pending').innerHTML = html;
                document.getElementById('status').textContent = 'Онлайн';
                
            } catch (error) {
                console.error('Ошибка загрузки дашборда:', error);
                document.getElementById('status').textContent = 'Офлайн';
                document.getElementById('recent-pending').innerHTML = '<div class="error">Ошибка загрузки данных</div>';
            }
        }

        // Загрузка неотвеченных вопросов
        async function loadPendingQuestions() {
            try {
                document.getElementById('pending-list').innerHTML = '<div class="loading">Загрузка...</div>';
                
                const response = await fetch(`${API_BASE_URL}/api/pending`);
                if (!response.ok) throw new Error('Ошибка загрузки вопросов');
                
                const questions = await response.json();
                let html = '<table><tr><th>ID</th><th>Вопрос</th><th>Дата</th><th>Действия</th></tr>';
                
                if (questions.length === 0) {
                    html += '<tr><td colspan="4" style="text-align: center;">Нет неотвеченных вопросов</td></tr>';
                } else {
                    questions.forEach(q => {
                        html += `
                            <tr>
                                <td>${q.pending_id}</td>
                                <td>${q.raw_question}</td>
                                <td>${new Date(q.created_at).toLocaleDateString()}</td>
                                <td><button class="btn btn-primary" onclick="openProcessModal(${q.pending_id}, '${q.raw_question.replace(/'/g, "\\'")}')">Обработать</button></td>
                            </tr>
                        `;
                    });
                }
                html += '</table>';
                
                document.getElementById('pending-list').innerHTML = html;
                
            } catch (error) {
                console.error('Ошибка загрузки вопросов:', error);
                document.getElementById('pending-list').innerHTML = '<div class="error">Ошибка загрузки вопросов</div>';
            }
        }

        // Открытие модального окна обработки
        function openProcessModal(id, text) {
            currentPendingId = id;
            document.getElementById('question-id').textContent = id;
            document.getElementById('question-text').textContent = text;
            document.getElementById('process-modal').style.display = 'flex';
        }

        // Закрытие модального окна
        function closeModal() {
            document.getElementById('process-modal').style.display = 'none';
            currentPendingId = null;
        }

        // Переключение форм в модальном окне
        function toggleProcessForms() {
            const action = document.getElementById('process-action').value;
            document.getElementById('add-form').style.display = action === 'add' ? 'block' : 'none';
            document.getElementById('link-form').style.display = action === 'link' ? 'block' : 'none';
        }

        // Обработка вопроса
        async function processQuestion() {
            const action = document.getElementById('process-action').value;
            
            try {
                let response;
                
                if (action === 'add') {
                    const answer = document.getElementById('answer-text').value;
                    const groupId = document.getElementById('question-group').value;
                    const intent = document.getElementById('question-intent').value;
                    
                    response = await fetch(`${API_BASE_URL}/admin/process`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            pending_id: currentPendingId,
                            action: 'add',
                            answer: answer,
                            group_id: groupId,
                            intent: intent
                        })
                    });
                } else if (action === 'link') {
                    const questionId = document.getElementById('existing-question').value;
                    
                    response = await fetch(`${API_BASE_URL}/admin/process`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            pending_id: currentPendingId,
                            action: 'link',
                            question_id: questionId
                        })
                    });
                } else if (action === 'skip') {
                    response = await fetch(`${API_BASE_URL}/admin/process`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            pending_id: currentPendingId,
                            action: 'skip'
                        })
                    });
                }
                
                if (response && response.ok) {
                    alert('Вопрос успешно обработан!');
                    closeModal();
                    loadPendingQuestions();
                    loadDashboard();
                } else {
                    throw new Error('Ошибка обработки вопроса');
                }
                
            } catch (error) {
                console.error('Ошибка обработки вопроса:', error);
                alert('Ошибка обработки вопроса: ' + error.message);
            }
        }

        // Загрузка настроек
        async function loadSettings() {
            try {
                const response = await fetch(`${API_BASE_URL}/api/settings`);
                if (!response.ok) throw new Error('Ошибка загрузки настроек');
                
                const settings = await response.json();
                document.getElementById('similarity-threshold').value = settings.similarity_threshold;
                document.getElementById('model-path').value = settings.model_path;
                
            } catch (error) {
                console.error('Ошибка загрузки настроек:', error);
            }
        }

        // Сохранение настроек
        async function saveSettings() {
            try {
                const response = await fetch(`${API_BASE_URL}/api/settings`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        similarity_threshold: document.getElementById('similarity-threshold').value,
                        model_path: document.getElementById('model-path').value
                    })
                });
                
                if (response.ok) {
                    alert('Настройки успешно сохранены!');
                } else {
                    throw new Error('Ошибка сохранения настроек');
                }
                
            } catch (error) {
                console.error('Ошибка сохранения настроек:', error);
                alert('Ошибка сохранения настроек: ' + error.message);
            }
        }

        // Запуск скрипта
        async function runScript(scriptName) {
            try {
                const response = await fetch(`${API_BASE_URL}/admin/run-script`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ script: scriptName })
                });
                
                if (!response.ok) throw new Error('Ошибка выполнения скрипта');
                
                const result = await response.json();
                document.getElementById('script-output').innerHTML = `<pre>${result.output}</pre>`;
                
            } catch (error) {
                console.error('Ошибка выполнения скрипта:', error);
                document.getElementById('script-output').innerHTML = `<pre>Ошибка: ${error.message}</pre>`;
            }
        }
    </script>
</body>
</html>