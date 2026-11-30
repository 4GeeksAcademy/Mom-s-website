// Phone menu: the "Menu" button opens and closes the page links.
const header = document.querySelector('.site-header')
const toggle = header?.querySelector('.nav-toggle')

if (header && toggle) {
  toggle.addEventListener('click', () => {
    const isOpen = header.classList.toggle('nav-open')
    toggle.setAttribute('aria-expanded', String(isOpen))
  })
}
