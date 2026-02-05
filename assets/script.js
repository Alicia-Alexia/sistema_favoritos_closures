const products = [
    { id: 1, name: "Jordan Retro High", price: "R$ 1.299", category: "Sneakers", image: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?auto=format&fit=crop&q=80&w=400" },
    { id: 2, name: "Moletom Oversized", price: "R$ 349", category: "Apparel", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=400" },
    { id: 3, name: "Boné Streetwear", price: "R$ 159", category: "Accessories", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=400" },
    { id: 4, name: "Calça Cargo Tech", price: "R$ 499", category: "Apparel", image: "https://images.unsplash.com/photo-1511794322962-129ddbd0af38?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&q=80&w=400"},
]

function createFavoriteManager() {
    const saved = JSON.parse(localStorage.getItem('store_favs')) || [];
    let favorites = new Set(saved); 

    const saveToDisk = () => {
        localStorage.setItem('store_favs', JSON.stringify(Array.from(favorites)));
    };

    return {
        add(id) {
            favorites.add(id);
            saveToDisk();
            console.log(`Produto ${id} salvo no LocalStorage.`);
        },
        remove(id) {
            favorites.delete(id);
            saveToDisk();
            console.log(`Produto ${id} removido do LocalStorage.`);
        },
        has(id) {
            return favorites.has(id);
        },
        getAll() {
            return Array.from(favorites);
        }
    };
}

const favManager = createFavoriteManager();
const grid = document.getElementById('product-grid');
const counter = document.getElementById('fav-counter');

function updateUI() {
    grid.innerHTML = products.map(product => {
        const isFav = favManager.has(product.id);
        return `
            <div class="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100">
                <div class="relative h-64 overflow-hidden">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                    <button 
                        onclick="toggleFavorite(${product.id})"
                        class="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all ${isFav ? 'bg-red-500 text-white shadow-lg' : 'bg-white/80 text-slate-600 hover:bg-white'}"
                    >
                        <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                    </button>
                </div>
                <div class="p-5">
                    <span class="text-xs font-bold uppercase tracking-wider text-indigo-500">${product.category}</span>
                    <h3 class="text-lg font-semibold text-slate-800 mt-1">${product.name}</h3>
                    <div class="flex justify-between items-center mt-4">
                        <span class="text-xl font-bold text-slate-900">${product.price}</span>
                        <button class="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors">Ver detalhes →</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    counter.innerText = `❤ Favoritos: ${favManager.getAll().length}`;
}

function toggleFavorite(id) {
    if (favManager.has(id)) {
        favManager.remove(id);
    } else {
        favManager.add(id);
    }
    updateUI(); 
}

updateUI();
