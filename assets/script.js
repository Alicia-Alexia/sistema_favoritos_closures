function createFavoriteManager() {
    let favorites = new Set();

    return {
        add(id) {
            favorites.add(id);
            console.log(`Produto ${id} adicionado.`);
        },
        remove(id) {
            favorites.delete(id);
            console.log(`Produto ${id} removido.`);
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
