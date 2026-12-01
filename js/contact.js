
document.addEventListener('DOMContentLoaded', function () {

    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (!contactForm) return;

    contactForm.addEventListener('submit', function (e) {

        e.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const formData = {
            fullName: document.getElementById('fullName').value.trim(),
            email: document.getElementById('email').value.trim(),
            storeUrl: document.getElementById('storeUrl').value.trim(),
            message: document.getElementById('message').value.trim()
        };

        const subject = encodeURIComponent(
            'FindKit AI Support Request'
        );

        const body = encodeURIComponent(
            'Full Name: ' + formData.fullName + '\n' +
            'Email: ' + formData.email + '\n' +
            'Shopify Store URL: ' + formData.storeUrl + '\n\n' +
            'Message:\n' + formData.message
        );

        const mailtoLink =
            'mailto:support@seeroxsuite.com' +
            '?subject=' + subject +
            '&body=' + body;

        formMessage.textContent =
            'Opening your email application...';

        formMessage.style.color = '#059669';

        window.location.href = mailtoLink;

    });

});
