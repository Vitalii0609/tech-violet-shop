// 1. Унікальні зображення для кожної конкретної моделі
const hardwareImages = {
  // Відеокарти
  'ASUS GeForce RTX 4060': 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcR8UVWHSM06nWtuGApNHgGZTH5BJ_YFlVxGS2wbc_S_d0No3BrX4HyXxX91wwMjE1BxtJzQMDMyJgniOHo',
  'MSI GeForce RTX 4070': 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQfAmEr2JHY5c7SC-SFnnOPyWvdGc2lCvKIs7lOkfqO9nxwXCCmmtIO2-2ncUNjxLtD3SAK8Xy_uMU7ztw',
  'Sapphire Radeon RX 7800 XT': 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQqtq-1vKXSIT30WgeLvPeVVTkiZvLOcevXiT2-BwnocKUvfTxMFgUbseOION2VidrH3H8TQhpUabJTjqw',
  'Gigabyte GeForce RTX 4090': 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcTmB14miISqjZrg7TMVhYM5rJF7WaPODCF94afUaBJX7qjSI6gG4TPmP7Ma2QV8aVzwUSu92t9JFZ4m25I',
  
  // Процесори
  'Intel Core i5-13400': 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcR_XdqqlIzgIDY7dWKInZgBy59VfwrJFYVDaoWrfwj-h-WCBb2xW7OYtjn_9ks1ts1T-6-k2v9qGW2w1H4',
  'Intel Core i7-14700': 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQm55rPD66FntEVIJTF3G49_YGNbTmmsw-ZpP7QFFSAc6s3N4zsJAPVbxG27prqtqHtbTYBZh32xjXXg0Q',
  'AMD Ryzen 5 7600X': 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTwEfhcc0AQ5fv3gYfrIQFRtwtl8Y-dC4pIiXOGDUvIS08XJ1R72LHCt8aHwRsCv-IldN7UX2J1vYt43pg',
  'AMD Ryzen 7 7800X3D': 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTKaWUZmlfkLu5gWlf7OBpl7UX4ImlmMkDdKoJzlo8N44CVbcwLs0Ho3CQ8iVh27WoYGH5A521_dl0gcfQ',

  // Смартфони
  'Apple iPhone 15 Pro': 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQsm3ydBPtx74YozLCV4_c5kjy4FozAi9DvmLxVt4xzBLfMkR96UVRCzmqzMsc4l86w9bKQdWBQ4T1Negs',
  'Samsung Galaxy S24 Ultra': 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcQ3Miemdn2PjCw-h6Yxah8lZlb9ZY5vBcP2MKa7VK3x9SyQNtmcOwUe8FCClJONYjo0LscpArRDUKleLlM',
  'Xiaomi 14 Ultra': 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTITsz_ee8MAoccK3E_MicSrYHvslxPgRfDgYkbFXqlPFqgLzZ72hHH8ewe3dKrdNehwgzx7YxGGpnr7e8',
  
  // Ноутбуки
  'Apple MacBook Air M3': 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRbIBLC38vvVv0N_UvJr4DSrHv2Cqe3Q0S_yApPqRgKqcmRkfT-jpnNt5i5e2jL3vPIjYH1Opmjxz1oJSw',
  'ASUS ROG Zephyrus': 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcRqzU0KH9XDLHz2CmnVHPXXn2tXHIU3EIt9cXmwwygAk88s4pUQn3_RqzkVC43WWfIrNWAQhCpc_xS52Ag',
  'Lenovo Legion Pro': 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSB2dsxHhpn_V7l80lKYdb_6956O0tdbJFdMYTNFGzrRmoDQOV3lAG8nDocQPHPzmEY0CFHz_BWXzcerxA',
  'HP Spectre x360': 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSznkqpQRUe3lsra3eKkcIDnm1HRNQIyOe6L4nbJRO2ZdVRp8YkRSRCYxKkcBfAB8MHZ_BQ_KjgCjfNWv4',
  
  // Телевізори
  'Samsung Neo QLED 4K': 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQQn0AXOdKpEdhE7Ozqofa36-kJErw-fqy2lVqMHKSNSowUiv6M5IJwceeQLuEVnGsDlrLHf2She3RMLnk',
  'LG OLED evo 4K': 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcT2IBDMqXVyPi642vOVKd6M7hc3PRgiAT0GMvJ0NLZc6juyYeQWphgQ4S8tgNqdpJdrlIACG9WmeqHRkmM',
  'Sony BRAVIA OLED': 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSM9X3F-NxUtMb7PE2FO4EUT_mtPgSBge43m4oeU9Z01ZT0T8r2SAEE1FMGH7xq_8JQ7PeyIuJa8p5ptXQ',
  
  // Планшети
  'Apple iPad Pro M4': 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRsJIrwzroBKRiCo7aJFhUmwW_UJY0_GOUePmy-QF4TfGC1cBcGtrMGyU_un3jXFxA8HtDVoj3uV-OlXZg',
  'Samsung Galaxy Tab S9': 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&auto=format&fit=crop&q=60'
};

// 2. Список категорій
const categories = [
  { id: 'gpu', name: 'Відеокарти' },
  { id: 'cpu', name: 'Процесори' },
  { id: 'smartphone', name: 'Смартфони' },
  { id: 'laptop', name: 'Ноутбуки' },
  { id: 'tv', name: 'Телевізори' },
  { id: 'tablet', name: 'Планшети' }
];

// 3. Статична база унікальних товарів (ціни в доларах)
const products = [
  { id: 1, category: 'gpu', brand: 'ASUS', name: 'ASUS GeForce RTX 4060', price: 299, description: 'Надійна відеокарта для геймінгу в Full HD з технологією DLSS 3.', rating: 4.7, reviewsCount: 42, inStock: true },
  { id: 2, category: 'gpu', brand: 'MSI', name: 'MSI GeForce RTX 4070', price: 599, description: 'Ідеальний вибір для 2K роздільної здатності. Потужна система Gaming X Slim.', rating: 4.9, reviewsCount: 29, inStock: true },
  { id: 3, category: 'gpu', brand: 'Sapphire', name: 'Sapphire Radeon RX 7800 XT', price: 499, description: 'Флагманська архітектура RDNA 3, 16GB швидкої пам\'яті.', rating: 4.6, reviewsCount: 18, inStock: true },
  { id: 4, category: 'gpu', brand: 'Gigabyte', name: 'Gigabyte GeForce RTX 4090', price: 1599, description: 'Ультимативна потужність для 4K геймінгу, 3D рендерингу та AI.', rating: 5.0, reviewsCount: 11, inStock: true },
  { id: 5, category: 'cpu', brand: 'Intel', name: 'Intel Core i5-13400', price: 220, description: 'Оптимальний баланс продуктивності: 10 ядер та 16 потоків.', rating: 4.5, reviewsCount: 56, inStock: true },
  { id: 6, category: 'cpu', brand: 'Intel', name: 'Intel Core i7-14700', price: 399, description: 'Суперпотужний процесор 14-го покоління з розширеним кешем.', rating: 4.8, reviewsCount: 23, inStock: true },
  { id: 7, category: 'cpu', brand: 'AMD', name: 'AMD Ryzen 5 7600X', price: 229, description: 'Сучасна енергоефективна архітектура Zen 4.', rating: 4.6, reviewsCount: 37, inStock: true },
  { id: 8, category: 'cpu', brand: 'AMD', name: 'AMD Ryzen 7 7800X3D', price: 399, description: 'Найкращий у світі ігровий процесор завдяки 3D V-Cache.', rating: 4.9, reviewsCount: 64, inStock: true },
  { id: 9, category: 'smartphone', brand: 'Apple', name: 'Apple iPhone 15 Pro', price: 999, description: 'Легкий титановий корпус, функціональна кнопка Action та A17 Pro.', rating: 4.8, reviewsCount: 89, inStock: true },
  { id: 10, category: 'smartphone', brand: 'Samsung', name: 'Samsung Galaxy S24 Ultra', price: 1299, description: 'Інтелектуальні функції Galaxy AI, екран без відблисків та стилус S Pen.', rating: 4.7, reviewsCount: 71, inStock: true },
  { id: 11, category: 'smartphone', brand: 'Xiaomi', name: 'Xiaomi 14 Ultra', price: 999, description: 'Спільна розробка камери з легендарною Leica. Професійна фотографія.', rating: 4.6, reviewsCount: 34, inStock: true },
  { id: 12, category: 'laptop', brand: 'Apple', name: 'Apple MacBook Air M3', price: 1099, description: 'Тонкий корпус, пасивне охолодження та до 18 годин автономної роботи.', rating: 4.9, reviewsCount: 45, inStock: true },
  { id: 13, category: 'laptop', brand: 'ASUS', name: 'ASUS ROG Zephyrus', price: 1499, description: 'Тонкий геймерський преміум-ноутбук із яскравим дисплеєм Nebula.', rating: 4.8, reviewsCount: 19, inStock: true },
  { id: 14, category: 'laptop', brand: 'Lenovo', name: 'Lenovo Legion Pro', price: 1399, description: 'Професійна ігрова станція з просунутою системою охолодження.', rating: 4.7, reviewsCount: 26, inStock: true },
  { id: 15, category: 'laptop', brand: 'HP', name: 'HP Spectre x360', price: 1299, description: 'Елегантний ноутбук-трансформер з OLED-сенсорним дисплеєм.', rating: 4.8, reviewsCount: 14, inStock: true },
  { id: 16, category: 'tv', brand: 'Samsung', name: 'Samsung Neo QLED 4K', price: 1199, description: 'Глибокий контраст завдяки технології локального затемнення Mini LED.', rating: 4.6, reviewsCount: 31, inStock: true },
  { id: 17, category: 'tv', brand: 'LG', name: 'LG OLED evo 4K', price: 1499, description: 'Ідеальний чорний колір, нескінченна контрастність та 120 Гц.', rating: 4.9, reviewsCount: 52, inStock: true },
  { id: 18, category: 'tv', brand: 'Sony', name: 'Sony BRAVIA OLED', price: 1799, description: 'Еталонна передача кольору та акустична технологія в екрані.', rating: 4.9, reviewsCount: 22, inStock: true },
  { id: 19, category: 'tablet', brand: 'Apple', name: 'Apple iPad Pro M4', price: 999, description: 'Революційно тонкий дизайн, екран Tandem OLED та чіп M4.', rating: 5.0, reviewsCount: 41, inStock: true },
  { id: 20, category: 'tablet', brand: 'Samsung', name: 'Samsung Galaxy Tab S9', price: 799, description: 'Захищений від вологи AMOLED-екран, фірмове перо S Pen.', rating: 4.7, reviewsCount: 37, inStock: true }
];

// Автоматичне застосування зображень
products.forEach(p => {
  p.image = hardwareImages[p.name] || 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=500';
});

// Додавання фіолетового фону через JS
const applyTheme = () => {
  const style = document.createElement('style');
  style.innerHTML = `
    body {
        background: linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%);
        min-height: 100vh;
    }
  `;
  document.head.appendChild(style);
};

// Стан додатку
let cart = JSON.parse(localStorage.getItem('tech_shop_cart')) || [];
let currentCategory = 'all';
let currentSearch = '';
let currentSort = 'popular';
let activeBrands = [];

// Ініціалізація
document.addEventListener('DOMContentLoaded', () => {
  applyTheme();
  renderCategoryTabs();
  renderBrandFilters();
  applyFiltersAndRender();
  updateCartUI();
  setupEventListeners();
});

// 4. Вкладки категорій (з фіолетовими кольорами)
function renderCategoryTabs() {
  const container = document.getElementById('categories-list'); 
  if (!container) return;
  
  let html = `
    <button class="category-tab text-left px-4 py-2.5 rounded-xl transition-all duration-200 font-medium ${currentCategory === 'all' ? 'bg-violet-600 text-white shadow-md' : 'bg-violet-50 hover:bg-violet-100 text-gray-700'}" data-cat="all">
      Всі товари
    </button>
  `;
  
  categories.forEach(cat => {
    const isActive = currentCategory === cat.id;
    html += `
      <button class="category-tab text-left px-4 py-2.5 rounded-xl transition-all duration-200 font-medium ${isActive ? 'bg-violet-600 text-white shadow-md' : 'bg-violet-50 hover:bg-violet-100 text-gray-700'}" data-cat="${cat.id}">
        ${cat.name}
      </button>
    `;
  });

  container.innerHTML = html;

  container.querySelectorAll('.category-tab').forEach(btn => {
    btn.addEventListener('click', (e) => {
      currentCategory = e.currentTarget.getAttribute('data-cat');
      activeBrands = []; 
      renderCategoryTabs();
      renderBrandFilters();
      applyFiltersAndRender();
    });
  });
}

function renderBrandFilters() {
  const container = document.getElementById('brands-filter-container');
  if (!container) return;

  let filteredProducts = currentCategory === 'all' ? products : products.filter(p => p.category === currentCategory);
  const availableBrands = [...new Set(filteredProducts.map(p => p.brand))];

  if (availableBrands.length === 0) {
    container.innerHTML = '<p class="text-xs text-gray-400">Брендів немає</p>';
    return;
  }

  container.innerHTML = availableBrands.map(brand => {
    const isChecked = activeBrands.includes(brand);
    return `
      <label class="flex items-center space-x-2 p-1.5 hover:bg-violet-50 rounded-lg cursor-pointer text-sm text-gray-700">
        <input type="checkbox" class="brand-checkbox rounded text-violet-600 focus:ring-violet-500" value="${brand}" ${isChecked ? 'checked' : ''}>
        <span>${brand}</span>
      </label>
    `;
  }).join('');

  container.querySelectorAll('.brand-checkbox').forEach(cb => {
    cb.addEventListener('change', (e) => {
      const val = e.target.value;
      if (e.target.checked) {
        if (!activeBrands.includes(val)) activeBrands.push(val);
      } else {
        activeBrands = activeBrands.filter(b => b !== val);
      }
      applyFiltersAndRender();
    });
  });
}

function applyFiltersAndRender() {
  let filtered = [...products];

  if (currentCategory !== 'all') {
    filtered = filtered.filter(p => p.category === currentCategory);
  }

  if (activeBrands.length > 0) {
    filtered = filtered.filter(p => activeBrands.includes(p.brand));
  }

  if (currentSearch.trim() !== '') {
    const query = currentSearch.toLowerCase().trim();
    filtered = filtered.filter(p => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query));
  }

  if (currentSort === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (currentSort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else {
    filtered.sort((a, b) => b.reviewsCount - a.reviewsCount);
  }

  renderProducts(filtered);
}

// Виведення карток товарів (долари та фіолетові акценти)
function renderProducts(items) {
  const container = document.getElementById('products-grid');
  const countEl = document.getElementById('products-count');
  
  if (countEl) countEl.innerText = `Знайдено товарів: ${items.length}`;
  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = `
      <div class="col-span-full flex flex-col items-center justify-center py-12 text-gray-500">
        <svg class="w-14 h-14 text-gray-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <p class="text-base font-medium">Товарів не знайдено</p>
      </div>
    `;
    return;
  }

  container.innerHTML = items.map(p => `
    <div class="bg-white rounded-2xl border border-violet-100 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col group">
      <div class="relative bg-gray-50 pt-[70%] overflow-hidden">
        <img src="${p.image}" alt="${p.name}" class="absolute inset-0 w-full h-full object-contain p-4 group-hover:scale-102 transition-transform duration-200" onerror="this.src='https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=500'">
      </div>
      <div class="p-4 flex flex-col flex-grow">
        <span class="text-[10px] bg-violet-50 text-violet-700 px-2 py-0.5 rounded-md w-max font-medium uppercase tracking-wider mb-2">${categories.find(c => c.id === p.category)?.name}</span>
        <h3 class="font-bold text-gray-800 text-sm md:text-base line-clamp-2 h-10 md:h-12 mb-1 hover:text-violet-600 cursor-pointer" onclick="openProductModal(${p.id})">
          ${p.name}
        </h3>
        <div class="flex items-center space-x-1 mb-2">
          <div class="flex text-amber-400 text-xs">${'★'.repeat(Math.round(p.rating))}${'☆'.repeat(5 - Math.round(p.rating))}</div>
          <span class="text-xs font-semibold text-gray-600">${p.rating}</span>
          <span class="text-xs text-gray-400">(${p.reviewsCount})</span>
        </div>
        <p class="text-xs text-gray-500 line-clamp-2 mb-4 flex-grow">${p.description}</p>
        <div class="flex items-center justify-between mt-auto pt-3 border-t border-violet-50">
          <span class="text-base md:text-lg font-black text-gray-900">$${p.price.toLocaleString('en-US')}</span>
          <button class="px-3.5 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-xs font-bold transition-colors" onclick="addToCart(${p.id})">
            Купити
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function setupEventListeners() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value;
      applyFiltersAndRender();
    });
  }

  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      applyFiltersAndRender();
    });
  }

  const cartBtn = document.getElementById('cart-btn');
  const closeCartBtn = document.getElementById('close-cart');
  const cartModal = document.getElementById('cart-modal');
  
  if (cartBtn && cartModal) cartBtn.addEventListener('click', () => cartModal.classList.remove('hidden'));
  if (closeCartBtn && cartModal) closeCartBtn.addEventListener('click', () => cartModal.classList.add('hidden'));

  const closeProductBtn = document.getElementById('close-product-modal');
  const productModal = document.getElementById('product-modal');
  if (closeProductBtn && productModal) {
    closeProductBtn.addEventListener('click', () => productModal.classList.add('hidden'));
  }
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem('tech_shop_cart', JSON.stringify(cart));
  updateCartUI();
  alert(`Товар "${product.name}" додано до кошика!`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  localStorage.setItem('tech_shop_cart', JSON.stringify(cart));
  updateCartUI();
}

function updateQuantity(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) cart = cart.filter(i => i.id !== productId);

  localStorage.setItem('tech_shop_cart', JSON.stringify(cart));
  updateCartUI();
}

function updateCartUI() {
  const cartBadge = document.getElementById('cart-badge');
  const cartItemsContainer = document.getElementById('cart-items');
  const cartTotalEl = document.getElementById('cart-total');
  
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cartBadge) {
    cartBadge.innerText = totalItems;
    cartBadge.classList.toggle('hidden', totalItems === 0);
    cartBadge.classList.add('bg-violet-600'); 
  }

  if (cartTotalEl) cartTotalEl.innerText = `$${totalPrice.toLocaleString('en-US')}`;
  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<div class="text-center py-8 text-gray-500 text-sm">Кошик порожній</div>`;
    return;
  }

  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="flex items-center justify-between border-b border-violet-100 py-3">
      <div class="flex items-center space-x-3 min-w-0 flex-grow">
        <img src="${item.image}" alt="${item.name}" class="w-12 h-12 object-contain bg-gray-50 p-1 rounded border border-violet-50">
        <div class="truncate flex-grow min-w-0">
          <h4 class="text-sm font-semibold text-gray-800 truncate">${item.name}</h4>
          <span class="text-xs text-violet-600 font-bold">$${item.price.toLocaleString('en-US')}</span>
        </div>
      </div>
      <div class="flex items-center space-x-2 ml-4">
        <div class="flex items-center border border-violet-100 rounded-lg bg-violet-50 overflow-hidden">
          <button class="px-2 py-0.5 hover:bg-violet-200 font-bold text-violet-700" onclick="updateQuantity(${item.id}, -1)">-</button>
          <span class="px-2 text-sm font-medium">${item.quantity}</span>
          <button class="px-2 py-0.5 hover:bg-violet-200 font-bold text-violet-700" onclick="updateQuantity(${item.id}, 1)">+</button>
        </div>
        <button class="text-gray-400 hover:text-red-500 text-xs" onclick="removeFromCart(${item.id})">Видалити</button>
      </div>
    </div>
  `).join('');
}

function openProductModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('product-modal');
  const content = document.getElementById('product-modal-content');
  if (!modal || !content) return;

  content.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="bg-violet-50/50 p-4 rounded-2xl flex items-center justify-center border border-violet-100 max-h-[350px]">
        <img src="${product.image}" alt="${product.name}" class="max-h-full max-w-full object-contain rounded-lg">
      </div>
      <div class="flex flex-col justify-between">
        <div>
          <span class="text-xs bg-violet-100 text-violet-800 font-bold px-2 py-1 rounded-md">
            ${categories.find(c => c.id === product.category)?.name}
          </span>
          <h2 class="text-xl font-black text-gray-900 mt-3 mb-2">${product.name}</h2>
          <p class="text-gray-600 text-sm leading-relaxed mb-6">${product.description}</p>
        </div>
        <div>
          <div class="flex items-baseline space-x-2 mb-4">
            <span class="text-2xl font-black text-gray-900">$${product.price.toLocaleString('en-US')}</span>
          </div>
          <button class="w-full py-3.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-bold transition-colors shadow-sm" onclick="addToCart(${product.id}); document.getElementById('product-modal').classList.add('hidden');">
            Додати в кошик
          </button>
        </div>
      </div>
    </div>
  `;
  modal.classList.remove('hidden');
}

function checkout() {
  if (cart.length === 0) return;
  alert('Замовлення успішно оформлено!');
  cart = [];
  localStorage.removeItem('tech_shop_cart');
  updateCartUI();
  document.getElementById('cart-modal').classList.add('hidden');
}
