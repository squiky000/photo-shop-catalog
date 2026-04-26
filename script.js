let cart = [];

function saveCartToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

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





document.addEventListener('DOMContentLoaded', () => {
    

    const calculateTotal = () => {
        
        let total = 0;
        cart.forEach(item => {
            total += Number(item.price);
        });
        return total;
    };

    function updateTotal() {
        const totalElement = document.getElementById('cart-total');
        const total = calculateTotal();
        totalElement.textContent = `Итого: ${total} ₽`;
    }
    
    const removeFromCart = (index) => {
        cart.splice(index, 1);
        renderCart();
        saveCartToLocalStorage();
    };

    const clearCart = () => {
        cart = [];
        renderCart();
        saveCartToLocalStorage();
    };

    function renderCart() {
        const cartContainer = document.getElementById('cart-items');
        const totalElement = document.getElementById('cart-total');
        
        
        cartContainer.innerHTML = '';
        
        if (cart.length === 0) {
            cartContainer.innerHTML = '<p>Корзина пуста</p>';
            totalElement.textContent = 'Итого: 0 ₽';
            return;
        }
        
        
        cart.forEach((item, index) => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <span>${item.name} - ${item.price} ₽</span>
                <button class="remove-item" data-index="${index}">Удалить</button>
            `;
            cartContainer.append(cartItem);
        });
        
        
        const removeButtons = document.querySelectorAll('.remove-item');
        removeButtons.forEach(button => {
            button.addEventListener('click', (event) => {
                const index = event.target.dataset.index;
                removeFromCart(index);
            });
        });
        
        
        updateTotal();
    }

    const addToCart = (product) => {
        cart.push(product);
        renderCart();
        
        saveCartToLocalStorage();
        alert(`Товар "${product.name}" добавлен в корзину!`);
    };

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

    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        cart = cart.map(item => ({
            ...item,
            price: Number(item.price)
        }));
    renderCart();
         
    }

    
    
    
    
    function initFilters() {
        const filterSelect = document.getElementById('categoryFilter');
        
        
        filterSelect.addEventListener('change', (event) => {
            const selectedCategory = event.target.value;
            filterProducts(selectedCategory);
        });
    }
    
    
    
    
    
    
    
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
    
    
    
    function initCheckoutButton() {
        const checkoutBtn = document.getElementById('checkout-btn');
        
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                
                alert('Корзина пуста! Добавьте товары перед оплатой.');
            } else {
                
                alert('Оплата прошла успешно! Спасибо за покупку!');
                clearCart();
            }
        });
    }
    
    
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
    
    initFilters();
    initAddToCartButtons();
    initCheckoutButton();
    initClearCartButton();
    
    
}); 