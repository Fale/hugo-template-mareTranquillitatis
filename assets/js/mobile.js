document.addEventListener('DOMContentLoaded', function () {
    var toggler = document.querySelector('#nav-toggler');
    var navigation = document.querySelector('#site-navigation');

    if (!toggler || !navigation) { return; }

    toggler.addEventListener('click', function toggleNavigation() {
        var expanded = toggler.getAttribute('aria-expanded') === 'true';
        toggler.setAttribute('aria-expanded', String(!expanded));
        document.querySelector('header').classList.toggle('nav-open', !expanded);
    });
});
