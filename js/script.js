
document.addEventListener('DOMContentLoaded', function () {

    // Features Section
    const featureImage = document.getElementById('featureImage');
    const featureItems = document.querySelectorAll('.feature-item');

    function updateFeature(selectedItem) {

        featureItems.forEach(function (item) {

            const content = item.querySelector('.feature-content');
            const icon = item.querySelector('.feature-icon');
            const button = item.querySelector('.feature-btn');

            const isSelected = item === selectedItem;

            content.classList.toggle('open', isSelected);
            item.classList.toggle('active-item', isSelected);
            icon.classList.toggle('active', isSelected);

            icon.textContent = isSelected ? '−' : '+';

            button.setAttribute('aria-expanded', isSelected);

        });

        const imagePath = selectedItem.dataset.image;

        if (imagePath && featureImage.getAttribute('src') !== imagePath) {

            featureImage.style.opacity = '0';

            const newImage = new Image();

            newImage.onload = function () {
                featureImage.src = imagePath;
                featureImage.style.opacity = '1';
            };

            newImage.onerror = function () {
                featureImage.style.opacity = '1';
            };

            newImage.src = imagePath;
        }
    }

    featureItems.forEach(function (item) {

        const button = item.querySelector('.feature-btn');

        button.addEventListener('click', function () {
            updateFeature(item);
        });

    });


    // FAQ Section
    const faqItems = document.querySelectorAll('.accordion-collapse');

    faqItems.forEach(function (item) {

        const button = document.querySelector(
            `[data-bs-target="#${item.id}"]`
        );

        if (!button) return;

        const icon = button.querySelector('.faq-icon');

        if (!icon) return;

        item.addEventListener('show.bs.collapse', function () {
            icon.textContent = '×';
        });

        item.addEventListener('hide.bs.collapse', function () {
            icon.textContent = '+';
        });

    });

});
