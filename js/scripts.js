/*!
* Start Bootstrap - Resume v7.0.6 (https://startbootstrap.com/theme/resume)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-resume/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {

    // Activate Bootstrap scrollspy on the main nav element
    const sideNav = document.body.querySelector('#sideNav');
    if (sideNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#sideNav',
            rootMargin: '0px 0px -40%',
        });
    };

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

});

// Contact form: submit in the background and report the real outcome
const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

function showFormStatus(type, message) {
    formStatus.className = type;
    formStatus.textContent = message;
}

if (form && formStatus) {
    const submitButton = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', async event => {
        event.preventDefault();
        if (submitButton.disabled) return;

        submitButton.disabled = true;
        showFormStatus('', 'Sending…');

        try {
            const response = await fetch('https://formsubmit.co/ajax/daxp2909@gmail.com', {
                method: 'POST',
                body: new FormData(form),
                headers: { Accept: 'application/json' },
            });
            // A 2xx status alone doesn't mean it was accepted: the body has its own
            // success flag, which can be a boolean or a string.
            const result = await response.json();
            if (!response.ok || String(result.success) !== 'true') {
                throw new Error(result.message || `Form service returned ${response.status}`);
            }
            form.reset();
            showFormStatus('success', 'Message sent. Thank you!');
        } catch (error) {
            console.error('Contact form submission failed:', error);
            showFormStatus('error', "We couldn't confirm your message was sent. Please email daxp2909@gmail.com instead.");
        } finally {
            submitButton.disabled = false;
        }
    });
}
