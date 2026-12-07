
// =================================
// GALLERY FILTERS AND LOAD MORE
// =================================

const filterButtons = document.querySelectorAll('.filter-button');
const artworkItems = Array.from(document.querySelectorAll('.artwork-item'));
const gallery = document.querySelector('.artwork-grid');
const loadMoreButton = document.querySelector('.load-more-button');

const itemsPerPage = 12;
let currentFilter = 'all';
let visibleCount = itemsPerPage;


// Display the artwork
function updateGallery() {

    // Get artwork matching the selected category
    const filteredArtwork = artworkItems.filter(item => {
        return currentFilter === 'all' ||
               item.dataset.category === currentFilter;
    });

    // Hide all artwork first
    artworkItems.forEach(item => {
        item.style.display = 'none';
    });

    // Display the correct artwork in the correct order
    filteredArtwork.forEach((item, index) => {

        gallery.appendChild(item);

        if (index < visibleCount) {
            item.style.display = '';
        }

    });

    // Hide Load More when everything is visible
    if (loadMoreButton) {
        loadMoreButton.style.display =
            filteredArtwork.length > visibleCount ? 'block' : 'none';
    }

}


// Filter button clicks
filterButtons.forEach(button => {

    button.addEventListener('click', () => {

        currentFilter = button.dataset.filter;
        visibleCount = itemsPerPage;

        filterButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        button.classList.add('active');

        updateGallery();

    });

});


// Load More button
if (loadMoreButton) {

    loadMoreButton.addEventListener('click', () => {

        visibleCount += itemsPerPage;
        updateGallery();

    });

}


// Initial gallery display
updateGallery();
