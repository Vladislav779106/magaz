// Данные товаров для каждой категории
const productsData = {
    women: [
        {
            id: 1,
            title: "Женское платье",
            description: "Элегантное платье для особых случаев. Изготовлено из высококачественного материала, приятного к телу.",
            price: 3490,
            image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
            sizes: ["XS", "S", "M", "L", "XL"]
        },
        {
            id: 2,
            title: "Женская блузка",
            description: "Стильная блузка для офиса и повседневной носки. Классический крой, удобная посадка.",
            price: 2490,
            image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=872&q=80",
            sizes: ["S", "M", "L"]
        },
        {
            id: 3,
            title: "Женские джинсы",
            description: "Удобные джинсы с завышенной талией. Современный дизайн и премиальное качество ткани.",
            price: 4290,
            image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
            sizes: ["XS", "S", "M", "L", "XL", "XXL"]
        }
    ],
    men: [
        {
            id: 4,
            title: "Мужская рубашка",
            description: "Классическая мужская рубашка для деловых встреч и повседневной носки. Хлопок 100%.",
            price: 2990,
            image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80",
            sizes: ["S", "M", "L", "XL", "XXL"]
        },
        {
            id: 5,
            title: "Мужские брюки",
            description: "Стильные мужские брюки чинос. Универсальный вариант для любого случая.",
            price: 3790,
            image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=898&q=80",
            sizes: ["46", "48", "50", "52", "54"]
        },
        {
            id: 6,
            title: "Мужская куртка",
            description: "Теплая мужская куртка для прохладной погоды. Современный дизайн и качественные материалы.",
            price: 5990,
            image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80",
            sizes: ["M", "L", "XL", "XXL"]
        }
    ],
    kids: [
        {
            id: 7,
            title: "Детская футболка",
            description: "Яркая детская футболка с принтом. Изготовлена из мягкого хлопка, безопасного для кожи ребенка.",
            price: 1290,
            image: "https://images.unsplash.com/photo-1585016495481-91613a3ab1bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80",
            sizes: ["104", "110", "116", "122", "128"]
        },
        {
            id: 8,
            title: "Детские джинсы",
            description: "Удобные детские джинсы с эластичной тканью для активных игр. Прочные и износостойкие.",
            price: 1990,
            image: "https://images.unsplash.com/photo-1598355531496-0a3b82a5ef3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80",
            sizes: ["104", "110", "116", "122"]
        },
        {
            id: 9,
            title: "Детская куртка",
            description: "Теплая детская куртка для прогулок в прохладную погоду. Водоотталкивающая пропитка.",
            price: 3490,
            image: "https://images.unsplash.com/photo-1558769132-cb894ee7b8c8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
            sizes: ["104", "110", "116", "122", "128"]
        }
    ]
};

// Корзина покупок
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let selectedSizes = {};

// DOM элементы
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeCartBtn = document.getElementById('close-cart');
const cartCount = document.querySelector('.cart-count');
const cartItemsContainer = document.querySelector('.cart-items');
const emptyCartMsg = document.querySelector('.empty-cart-msg');
const totalPriceElement = document.querySelector('.total-price');
const themeToggleBtn = document.getElementById('theme-toggle');
const checkoutBtn = document.querySelector('.checkout-btn');

// Функция для отображения товаров на странице
function renderProducts() {
    // Очищаем контейнеры перед добавлением товаров
    document.querySelectorAll('.products-grid').forEach(container => {
        container.innerHTML = '';
    });
    
    // Для каждой категории создаем карточки товаров
    for (const category in productsData) {
        const categoryContainer = document.querySelector(`#${category} .products-grid`);
        
        productsData[category].forEach(product => {
            const productCard = createProductCard(product, category);
            categoryContainer.appendChild(productCard);
        });
    }
}

// Функция создания карточки товара
function createProductCard(product, category) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.productId = product.id;
    card.dataset.category = category;
    
    // Генерируем HTML для карточки
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.title}">
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.title}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">${product.price} ₽</div>
            
            <div class="size-section">
                <div class="size-title">Выберите размер:</div>
                <div class="size-options">
                    ${product.sizes.map(size => `
                        <button class="size-btn" data-product-id="${product.id}" data-size="${size}">${size}</button>
                    `).join('')}
                </div>
            </div>
            
            <button class="add-to-cart" data-product-id="${product.id}">
                Добавить в корзину
            </button>
        </div>
    `;
    
    return card;
}

// Функция для обновления отображения корзины
function updateCart() {
    // Сохраняем корзину в localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Обновляем счетчик товаров
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Обновляем содержимое корзины
    renderCartItems();
    
    // Обновляем общую сумму
    updateTotalPrice();
}

// Функция для отображения товаров в корзине
function renderCartItems() {
    // Очищаем контейнер
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        emptyCartMsg.style.display = 'block';
        return;
    }
    
    emptyCartMsg.style.display = 'none';
    
    // Добавляем каждый товар из корзины
    cart.forEach((item, index) => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.title}</h4>
                <p class="cart-item-size">Размер: ${item.size}</p>
                <p class="cart-item-price">${item.price} ₽ × ${item.quantity}</p>
            </div>
            <button class="cart-item-remove" data-index="${index}">
                <i class="fas fa-trash"></i>
            </button>
        `;
        
        cartItemsContainer.appendChild(cartItem);
    });
}

// Функция для обновления общей суммы
function updateTotalPrice() {
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPriceElement.textContent = `${totalPrice} ₽`;
}

// Функция добавления товара в корзину
function addToCart(productId) {
    // Находим продукт по ID
    let product = null;
    let category = '';
    
    for (const cat in productsData) {
        const foundProduct = productsData[cat].find(p => p.id === productId);
        if (foundProduct) {
            product = foundProduct;
            category = cat;
            break;
        }
    }
    
    if (!product) {
        console.error('Товар не найден');
        return;
    }
    
    // Проверяем, выбран ли размер
    const selectedSize = selectedSizes[productId];
    if (!selectedSize) {
        alert('Пожалуйста, выберите размер');
        return;
    }
    
    // Проверяем, есть ли уже такой товар в корзине
    const existingItemIndex = cart.findIndex(item => 
        item.id === productId && item.size === selectedSize
    );
    
    if (existingItemIndex !== -1) {
        // Увеличиваем количество
        cart[existingItemIndex].quantity += 1;
    } else {
        // Добавляем новый товар
        cart.push({
            id: productId,
            title: product.title,
            price: product.price,
            image: product.image,
            size: selectedSize,
            quantity: 1
        });
    }
    
    // Обновляем корзину
    updateCart();
    
    // Показываем уведомление
    showNotification('Товар добавлен в корзину!');
}

// Функция для показа уведомления
function showNotification(message) {
    // Создаем элемент уведомления
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Стили для уведомления
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: var(--primary-color);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        transform: translateX(150%);
        transition: transform 0.3s ease;
    `;
    
    // Добавляем уведомление на страницу
    document.body.appendChild(notification);
    
    // Показываем уведомление
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Скрываем уведомление через 3 секунды
    setTimeout(() => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Функция для удаления товара из корзины
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// Функция для переключения темы
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    
    // Сохраняем выбор темы в localStorage
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    
    // Меняем иконку
    const themeIcon = themeToggleBtn.querySelector('i');
    if (isDarkMode) {
        themeIcon.className = 'fas fa-sun';
    } else {
        themeIcon.className = 'fas fa-moon';
    }
}

// Функция для оформления заказа
function checkout() {
    if (cart.length === 0) {
        alert('Ваша корзина пуста');
        return;
    }
    
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Заказ оформлен! Сумма заказа: ${totalPrice} ₽. Спасибо за покупку!`);
    
    // Очищаем корзину после оформления заказа
    cart = [];
    updateCart();
    
    // Закрываем модальное окно корзины
    cartModal.classList.remove('active');
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    // Отображаем товары
    renderProducts();
    
    // Восстанавливаем корзину из localStorage
    updateCart();
    
    // Восстанавливаем тему из localStorage
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    if (savedDarkMode) {
        document.body.classList.add('dark-mode');
        const themeIcon = themeToggleBtn.querySelector('i');
        themeIcon.className = 'fas fa-sun';
    }
    
    // Обработчик клика на кнопки выбора размера
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('size-btn')) {
            const productId = parseInt(e.target.dataset.productId);
            const size = e.target.dataset.size;
            
            // Снимаем выделение со всех размеров этого товара
            document.querySelectorAll(`.size-btn[data-product-id="${productId}"]`).forEach(btn => {
                btn.classList.remove('selected');
            });
            
            // Выделяем выбранный размер
            e.target.classList.add('selected');
            
            // Сохраняем выбранный размер
            selectedSizes[productId] = size;
        }
        
        // Обработчик клика на кнопку "Добавить в корзину"
        if (e.target.classList.contains('add-to-cart')) {
            const productId = parseInt(e.target.dataset.productId);
            addToCart(productId);
        }
        
        // Обработчик клика на кнопку удаления товара из корзины
        if (e.target.closest('.cart-item-remove')) {
            const button = e.target.closest('.cart-item-remove');
            const index = parseInt(button.dataset.index);
            removeFromCart(index);
        }
    });
    
    // Обработчики для модального окна корзины
    cartBtn.addEventListener('click', () => {
        cartModal.classList.add('active');
    });
    
    closeCartBtn.addEventListener('click', () => {
        cartModal.classList.remove('active');
    });
    
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove('active');
        }
    });
    
    // Обработчик для переключения темы
    themeToggleBtn.addEventListener('click', toggleTheme);
    
    // Обработчик для оформления заказа
    checkoutBtn.addEventListener('click', checkout);
    
    // Плавная прокрутка при клике на ссылки в навигации
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});