/* The apps' header (_includes/app-header.html) turns into a pill once the page has moved. */
{
    const header = document.querySelector('.modern-header');
    const refresh = () => header.classList.toggle('modern-header-scrolled', window.scrollY > 20);
    header.classList.add('is-following');
    window.addEventListener('scroll', refresh, { passive: true });
    refresh();
}
