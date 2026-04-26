let cart = [];

const products = [
    {
        id: 1,
        name: "Фотоаппарат моментальной печати Fujifilm Instax mini 12",
        category: "cameras",
        price: 5990,
        image: "https://yandex-images.clstorage.net/.../300x200",
        link: "item1.html"
    },
    {
        id: 2,
        name: "Картридж для моментальной печати Fujifilm Instax Mini",
        category: "accessories",
        price: 1290,
        image: "https://avatars.mds.yandex.net/i?id=...",
        link: "item2.html"
    },
    {
        id: 3,
        name: "Компактный фотоаппарат Canon Digital IXY 650",
        category: "cameras",
        price: 14990,
        image: "https://avatars.mds.yandex.net/i?id=...",
        link: "item3.html"
    }
];





// Ждем загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
    
    // === ИНИЦИАЛИЗАЦИЯ ===
    initFilters();
    initAddToCartButtons();
    initCheckoutButton();
    initClearCartButton();
    
    // === ФУНКЦИЯ ФИЛЬТРАЦИИ ===
    function initFilters() {
        const filterSelect = document.getElementById('categoryFilter');
        
        // Используем стрелочную функцию для обработчика
        filterSelect.addEventListener('change', (event) => {
            const selectedCategory = event.target.value;
            filterProducts(selectedCategory);
        });
    }
    
    // Стрелочная функция для фильтрации
    const filterProducts = (category) => {
        const products = document.querySelectorAll('.product');
        
        products.forEach(product => {
            const productCategory = product.dataset.category;
            
            if (category === 'all' || productCategory === category) {
                product.classList.remove('hidden');
            } else {
                product.classList.add('hidden');
            }
        });
    };
    
    // === ФУНКЦИИ ДЛЯ РАБОТЫ С КОРЗИНОЙ ===
    
    // Инициализация кнопок "Добавить в корзину"
    function initAddToCartButtons() {
        const addButtons = document.querySelectorAll('.add-to-cart');
        
        addButtons.forEach(button => {
            button.addEventListener('click', (event) => {
                const button = event.target;
                const product = {
                    id: Number(button.dataset.id),
                    name: button.dataset.name,
                    price: Number(button.dataset.price)
                };
                
                addToCart(product);
            });
        });
    }
    
    // Стрелочная функция добавления в корзину
    const addToCart = (product) => {
        cart.push(product);
        renderCart();
        
        // Визуальный feedback
        alert(`Товар "${product.name}" добавлен в корзину!`);
    };
    
    // Функция отрисовки корзины
    function renderCart() {
        const cartContainer = document.getElementById('cart-items');
        const totalElement = document.getElementById('cart-total');
        
        // Очищаем контейнер
        cartContainer.innerHTML = '';
        
        if (cart.length === 0) {
            cartContainer.innerHTML = '<p>Корзина пуста</p>';
            totalElement.textContent = 'Итого: 0 ₽';
            return;
        }
        
        // Отрисовываем каждый товар
        cart.forEach((item, index) => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <span>${item.name} - ${item.price} ₽</span>
                <button class="remove-item" data-index="${index}">Удалить</button>
            `;
            cartContainer.appendChild(cartItem);
        });
        
        // Добавляем обработчики для кнопок удаления
        const removeButtons = document.querySelectorAll('.remove-item');
        removeButtons.forEach(button => {
            button.addEventListener('click', (event) => {
                const index = event.target.dataset.index;
                removeFromCart(index);
            });
        });
        
        // Обновляем итоговую сумму
        updateTotal();
    }
    
    // Стрелочная функция удаления из корзины
    const removeFromCart = (index) => {
        cart.splice(index, 1);
        renderCart();
    };
    
    // Стрелочная функция подсчета общей суммы
    const calculateTotal = () => {
        // Используем forEach для подсчета суммы
        let total = 0;
        cart.forEach(item => {
            total += item.price;
        });
        return total;
    };
    
    // Функция обновления итоговой суммы
    function updateTotal() {
        const totalElement = document.getElementById('cart-total');
        const total = calculateTotal();
        totalElement.textContent = `Итого: ${total} ₽`;
    }
    
    // === ФУНКЦИИ ДЛЯ КНОПОК КОРЗИНЫ ===
    
    // Инициализация кнопки "Оплатить"
    function initCheckoutButton() {
        const checkoutBtn = document.getElementById('checkout-btn');
        
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                // При пустой корзине - всплывающее окно
                alert('Корзина пуста! Добавьте товары перед оплатой.');
            } else {
                // При успешной оплате
                alert('Оплата прошла успешно! Спасибо за покупку!');
                clearCart();
            }
        });
    }
    
    // Инициализация кнопки "Очистить корзину"
    function initClearCartButton() {
        const clearBtn = document.getElementById('clear-cart-btn');
        
        clearBtn.addEventListener('click', () => {
            if (cart.length > 0) {
                if (confirm('Вы уверены, что хотите очистить корзину?')) {
                    clearCart();
                }
            } else {
                alert('Корзина уже пуста');
            }
        });
    }
    
    // Стрелочная функция очистки корзины
    const clearCart = () => {
        cart = [];
        renderCart();
    };
    
}); // Конец DOMContentLoaded