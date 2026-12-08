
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
let currentArtwork = [];


// Display the artwork
function updateGallery() {

    currentArtwork = artworkItems.filter(item => {
        return currentFilter === 'all' ||
               item.dataset.category === currentFilter;
    });

    artworkItems.forEach(item => {
        item.style.display = 'none';
    });

    currentArtwork.forEach((item, index) => {

        gallery.appendChild(item);

        if (index < visibleCount) {
            item.style.display = '';
        }

    });

    if (loadMoreButton) {
        loadMoreButton.style.display =
            currentArtwork.length > visibleCount ? 'block' : 'none';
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


// =================================
// ARTWORK LIGHTBOX
// =================================

const lightbox = document.querySelector('#artwork-lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
const lightboxTitle = document.querySelector('#lightbox-title');

const closeButton = document.querySelector('.lightbox-close');
const previousButton = document.querySelector('.lightbox-previous');
const nextButton = document.querySelector('.lightbox-next');

let currentImageIndex = 0;


// Open the lightbox
function openLightbox(index) {

    currentImageIndex = index;

    showArtwork();

    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';

    closeButton.focus();

}


// Display the selected artwork
function showArtwork() {

    const artwork = currentArtwork[currentImageIndex];
    const image = artwork.querySelector('img');

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    // Use the image description as its temporary title
    lightboxTitle.textContent = image.alt;

}


// Close the lightbox
function closeLightbox() {

    lightbox.hidden = true;
    document.body.style.overflow = '';

}


// Next artwork
function nextArtwork() {

    currentImageIndex =
        (currentImageIndex + 1) % currentArtwork.length;

    showArtwork();

}


// Previous artwork
function previousArtwork() {

    currentImageIndex =
        (currentImageIndex - 1 + currentArtwork.length) %
        currentArtwork.length;

    showArtwork();

}


// Listen for artwork clicks
gallery.addEventListener('click', event => {

    const clickedImage = event.target.closest('.artwork-item img');

    if (!clickedImage) return;

    const artwork = clickedImage.closest('.artwork-item');
    const index = currentArtwork.indexOf(artwork);

    if (index !== -1) {
        openLightbox(index);
    }

});


// Button controls
closeButton.addEventListener('click', closeLightbox);

nextButton.addEventListener('click', nextArtwork);

previousButton.addEventListener('click', previousArtwork);


// Close when clicking the dark background
lightbox.addEventListener('click', event => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


// Keyboard controls
document.addEventListener('keydown', event => {

    if (lightbox.hidden) return;

    if (event.key === 'Escape') {
        closeLightbox();
    }

    if (event.key === 'ArrowRight') {
        nextArtwork();
    }

    if (event.key === 'ArrowLeft') {
        previousArtwork();
    }

});


// Initial gallery display
updateGallery();

// Automatically update footer copyright year
document.getElementById("copyright-year").textContent =
    new Date().getFullYear();