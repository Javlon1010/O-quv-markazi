// script.js

// Инициализация меню навигации
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
});

// Валидация формы регистрации
document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const name = document.querySelector('input[type="text"]').value.trim();
    const phone = document.querySelector('input[type="tel"]').value.trim();
    const message = document.querySelector('textarea').value.trim();
    
    if (!name || !phone || !message) {
        alert('Barcha maydonlarni toliq toldiring!');
        return;
    }
    
    // Отправка данных на сервер (пример)
    fetch('/api/registration', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: name,
            phone: phone,
            message: message
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert('Xabaringiz muvaffaqiyatli yuborildi!');
            this.reset();
        } else {
            alert('Xatolik yuz berdi, iltimos, keyinroq qayta urining.');
        }
    })
    .catch(error => {
        console.error('Xatolik:', error);
        alert('Serverda xatolik yuz berdi.');
    });
});

// Анимация для карточек курсов
document.querySelectorAll('.course-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.02)';
        card.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1)';
        card.style.boxShadow = 'none';
    });
});

// Скролл до раздела при клике на меню
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(event) {
        event.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 60, // 60 - высота заголовка
                behavior: 'smooth'
            });
            
            // Закрытие мобильного меню
            document.querySelector('.nav-links').classList.remove('active');
        }
    });
});

// Функция для подсчета оставшихся мест в группах
function updateAvailableSeats() {
    const totalStudents = 500; // Общее количество студентов
    const currentStudents = 450; // Текущее количество студентов
    const remainingSeats = totalStudents - currentStudents;
    
    document.querySelector('.stat-number:nth-child(1)').innerText = remainingSeats;
}

// Вызов функции при загрузке страницы
window.addEventListener('load', updateAvailableSeats);

// Таймер для обновления статистики
setInterval(updateAvailableSeats, 60000); // Обновление каждые 60 секунд

const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/bilim', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

const registrationSchema = new mongoose.Schema({
    name: String,
    phone: String,
    message: String,
    createdAt: { type: Date, default: Date.now }
});

const Registration = mongoose.model('Registration', registrationSchema);

// Использование в роуте
app.post('/api/registration', async (req, res) => {
    try {
        const registration = new Registration(req.body);
        await registration.save();
        res.status(201).json({ success: true });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});
