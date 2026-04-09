 const exhibitsData = [
    {
        id: 1,
        name: "Греческая ваза",
        period: "Древняя Греция, XIV век до н.э.",
        category: "greece",
        image: "img/греческая ваза.jpg",
        description: "Терракотовая ваза в форме граната, украшенная геометрическим орнаментом."
    },
    {
        id: 2,
        name: "Египетское творение",
        period: "Египет, XIV век до н.э.",
        category: "egypt",
        image: "img/экспонат недели.jpg",
        description: "Коллекция египетских ваз с необычными рисунками."
    },
    {
        id: 3,
        name: "Топор викингов",
        period: "Скандинавия, IX век",
        category: "viking",
        image: "img/topor1.jpg",
        description: "Боевой топор с руническими надписями, призывающими победу."
    },
    {
        id: 4,
        name: "Японская ваза",
        period: "Япония, период Эдо",
        category: "japan",
        image: "img/японская ваза1.jpg",
        description: "Керамическая ваза с изображением сакуры и журавлей, символ долголетия."
    },
    {
        id: 5,
        name: "Китайская игрушка",
        period: "Китай, династия Тан",
        category: "china",
        image: "img/китайская игрушка1.jpg",
        description: "Kimmidoll — декоративная кукла, продолжающая традиции японских кокэси; украшена цветочным орнаментом и узором кимоно, символизирует гармонию и красоту."
    },
    {
        id: 6,
        name: "Рыцарский меч",
        period: "Европа, XII век",
        category: "medieval",
        image: "img/рыцарский меч.jpg",
        description: "Двуручный меч тамплиеров с инкрустацией из серебра."
    },
    {
        id: 7,
        name: "Китайская фигурка кота",
        period: "Китай, XIII век",
        category: "china",
        image: "img/китайский котик.jpg",
        description: "Белая керамическая фигурка котика, которая приносит богатство и удачу."
    },
    {
        id: 8,
        name: "Шлем викинга",
        period: "Скандинавия, VIII век",
        category: "viking",
        image: "img/шлем викинга.jpg",
        description: "Железный шлем с рогами, металл которого несёт следы времени и битв."
    },
    {
        id: 9,
        name: "Катана самурая",
        period: "Япония, XV век",
        category: "japan",
        image: "img/катана самурая.jpg",
        description: "Легендарный меч самурая с узором хамон на лезвии."
    }
];

function displayExhibits(filter = "all") {
    const grid = document.getElementById("collectionsGrid");
    if (!grid) return;  
    
    let filteredExhibits = exhibitsData;
    if (filter !== "all") {
        filteredExhibits = exhibitsData.filter(ex => ex.category === filter);
    }
    
    grid.innerHTML = "";
    
    if (filteredExhibits.length === 0) {
        grid.innerHTML = '<p style="text-align:center; grid-column:1/-1;">Экспонатов не найдено</p>';
        return;
    }
    
    filteredExhibits.forEach(exhibit => {
        const card = document.createElement("div");
        card.className = "collection-card";
        card.innerHTML = `
            <img src="${exhibit.image}" alt="${exhibit.name}">
            <div class="card-info">
                <h3>${exhibit.name}</h3>
                <div class="card-period">📅 ${exhibit.period}</div>
                <div class="card-desc">${exhibit.description}</div>
                <button class="btn-3d" data-id="${exhibit.id}">🔍 Смотреть в 3D</button>
            </div>
        `;
        grid.appendChild(card);
    });
    
    document.querySelectorAll('.btn-3d').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = btn.getAttribute('data-id');
            const exhibit = exhibitsData.find(ex => ex.id == id);
            alert(`Открывается 3D-модель: ${exhibit.name}`);
        });
    });
}

function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (filterBtns.length === 0) return;
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const filter = this.getAttribute('data-filter');
            displayExhibits(filter);
        });
    });
}

function setupMainPage() {
    document.querySelectorAll('.watch-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.widget');
            const title = card ? card.querySelector('h3').textContent : 'экспонат';
            alert(`3D-модель "${title}" откроется в новом окне`);
        });
    });
    
    document.querySelectorAll('.quick-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            alert(`Открывается раздел: ${btn.textContent}`);
        });
    });
    
    const tourBtn = document.querySelector('.tour');
    if (tourBtn) {
        tourBtn.addEventListener('click', () => {
            alert('Запуск виртуального 3D-тура по музею...');
        });
    }
    
    const excursionBtn = document.querySelector('.excursion');
    if (excursionBtn) {
        excursionBtn.addEventListener('click', () => {
            alert('Открывается список доступных экскурсий');
        });
    }
    
    const searchBtn = document.querySelector('.search');
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const query = prompt('Введите название экспоната или эпоху:');
            if (query) {
                alert(`Поиск: "${query}"\nНайдено 3 результата`);
            }
        });
    }
}
 
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('collectionsGrid')) {
        displayExhibits();
        setupFilters();
    } else {
        setupMainPage();
    }
    
    console.log('Сайт музея загружен!');
});
// ===== ФУНКЦИИ ДЛЯ СТРАНИЦЫ ЗАГАДОК =====

// Функция для добавления комментария
function addComment(mysteryId) {
    let nameInput = document.getElementById(`name${mysteryId}`);
    let commentInput = document.getElementById(`comment${mysteryId}`);
    
    let name = nameInput ? nameInput.value.trim() : "";
    let comment = commentInput ? commentInput.value.trim() : "";
    
    if (name === "") name = "Аноним";
    if (comment === "") {
        alert("Напишите комментарий!");
        return;
    }
    
    let commentsDiv = document.getElementById(`comments${mysteryId}`);
    if (commentsDiv) {
        let newComment = document.createElement("div");
        newComment.className = "comment";
        newComment.innerHTML = `
            <div class="comment-user">💬 ${name}:</div>
            <div>${comment}</div>
        `;
        commentsDiv.appendChild(newComment);
        
        if (nameInput) nameInput.value = "";
        if (commentInput) commentInput.value = "";
        
        alert("Комментарий добавлен!");
    }
}

// Функция для голосования
function vote(mysteryId, theory) {
    alert(`Спасибо за голос! Вы выбрали: ${theory}`);
}
function startTest(testName) {
    alert(`Тест "${testName}" начнется сейчас!`);
}