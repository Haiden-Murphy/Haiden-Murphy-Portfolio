
// Find the filter buttons and artwork items
const filterButtons = document.querySelectorAll('.filter-button');
const artworkItems = document.querySelectorAll('.artwork-item');

// Listen for clicks on each filter
filterButtons.forEach(button => {

    button.addEventListener('click', () => {

        // Get the selected category
        const selectedFilter = button.dataset.filter;

        // Update the active button
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        button.classList.add('active');

        // Sort artwork so the selected category appears first
        const sortedArtwork = Array.from(artworkItems).sort((a, b) => {

            const aMatches = a.dataset.category === selectedFilter;
            const bMatches = b.dataset.category === selectedFilter;

            return Number(bMatches) - Number(aMatches);

        });

        // Put the sorted artwork back into the gallery
        const gallery = document.querySelector('.artwork-grid');

        sortedArtwork.forEach(item => {
            gallery.appendChild(item);
        });

    });

});
