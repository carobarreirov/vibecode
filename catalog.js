const filterButtons = document.querySelectorAll('.filter-button');
const searchInput = document.querySelector('#recipe-search');
const recipeCards = document.querySelectorAll('.recipe-card');
const emptyState = document.querySelector('#empty-state');
const resultCount = document.querySelector('#catalog-count');

let activeCategory = 'all';

function updateRecipes() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    recipeCards.forEach((card) => {
        const matchesCategory = activeCategory === 'all' || card.dataset.category === activeCategory;
        const matchesQuery = card.dataset.search.includes(query);
        const visible = matchesCategory && matchesQuery;
        card.hidden = !visible;
        if (visible) visibleCount += 1;
    });

    emptyState.hidden = visibleCount > 0;
    resultCount.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'recipe' : 'recipes'}`;
}

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        activeCategory = button.dataset.filter;
        filterButtons.forEach((item) => {
            const selected = item === button;
            item.classList.toggle('selected', selected);
            item.setAttribute('aria-pressed', String(selected));
        });
        updateRecipes();
    });
});

searchInput.addEventListener('input', updateRecipes);
