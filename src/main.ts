import { navigation, portfolio, studio } from './config';
import { arrow, asset, escapeHtml as h, formatPrice, linkOut, photo, whatsappUrl } from './ui';
import { mountGallery } from './gallery';
import { mountEnquiry, enquiryMarkup } from './enquiry';
import '@fontsource-variable/dm-sans/wght.css';
import '@fontsource-variable/playfair-display/wght.css';
import '@fontsource-variable/playfair-display/wght-italic.css';
import './style.css';

const photographs = new Map([...portfolio, ...studio.extraPhotos].map((image) => [image.file, image]));
const brand = `<img src="${asset(studio.logo)}" width="38" height="38" alt=""><span>${h(studio.brand)}<small><b lang="${h(studio.nativeBrand.language)}">${h(studio.nativeBrand.text)}</b> · PHOTOGRAPHY</small></span>`;
const navLinks = navigation.map(([label, href]) => `<a href="${href}">${label}</a>`).join('');
const socials = [{ label: 'Instagram', url: studio.instagram }, ...studio.socials]
  .map(({ label, url }) => `<a href="${h(url)}" ${linkOut}>${h(label)} ${arrow}</a>`).join('');
const whatsApp = whatsappUrl(`Hi ${studio.photographer}, I’d like to enquire about a photography session.`);
const contactDetails = studio.demo
  ? `<span>${h(studio.email)}</span>${studio.phone ? '<span>' + h(studio.phone) + '</span>' : ''}`
  : `<a href="mailto:${h(studio.email)}">${h(studio.email)}</a>${studio.phone ? `<a href="tel:${studio.phone.replace(/[^+\d]/g, '')}">${h(studio.phone)}</a>` : ''}`;

const showPhoto = (file: string, sizes: string) => photo(photographs.get(file)!, sizes);

document.querySelector('#app')!.innerHTML = `
  <a class="skip" href="#main">Skip to content</a>
  <header class="header" id="home">
    <div class="header-inner">
      <a class="brand" href="#home">${brand}</a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="navigation">
        <span>Menu</span><i aria-hidden="true"></i>
      </button>
      <nav id="navigation" class="nav" aria-label="Main navigation">${navLinks}
        <a class="button nav-contact" href="#contact">Let's Talk ${arrow}</a>
      </nav>
      <a class="button header-contact" href="#contact">Let's Talk ${arrow}</a>
    </div>
  </header>
  <main id="main">
    <section class="hero" aria-labelledby="hero-title">
      ${photo(studio.hero, '100vw', true)}
      <div class="hero-scrim"></div>
      <div class="wrap hero-inner">
        <div class="hero-copy">
          <p class="eyebrow"><span></span> ${h(studio.location)} · PHOTOGRAPHY</p>
          <h1 id="hero-title">${h(studio.tagline[0])}<br><em>${h(studio.tagline[1])}</em></h1>
          <p class="hero-intro">${h(studio.introduction)}</p>
          <div class="hero-actions">
            <a class="button light-button" href="#portfolio">Explore Portfolio ${arrow}</a>
            <a class="button outline-button" href="#contact">Book a Session</a>
          </div>
        </div>
        <div class="hero-foot">
          <a href="#portfolio"><span aria-hidden="true">↓</span> SCROLL TO EXPLORE</a>
          <span>${h(studio.hero.location)}</span>
        </div>
      </div>
    </section>

    <section class="wrap section work" id="portfolio" aria-labelledby="portfolio-title">
      <div class="section-heading">
        <div><p class="eyebrow"><span></span> THE PORTFOLIO</p><h2 id="portfolio-title">Selected <em>Work</em></h2></div>
        <p>Weddings, portraits, and stories from across Tamil Nadu.</p>
      </div>
      <div id="gallery"></div>
    </section>

    <section class="about section" id="about" aria-labelledby="about-title">
      <div class="wrap about-inner" data-reveal>
        <figure>${photo(studio.profile, '(max-width: 760px) 90vw, 44vw')}<figcaption>${h(studio.photographer)} · Photographer</figcaption></figure>
        <div>
          <p class="eyebrow"><span></span> BEHIND THE LENS</p>
          <h2 id="about-title">I’m <em>${h(studio.photographer.split(' ')[0])}.</em></h2>
          <p>${h(studio.about.introduction)}</p>
          <p>${h(studio.about.approach)}</p>
          <details class="about-details"><summary>More About Me <span aria-hidden="true">+</span></summary><p>${h(studio.about.details)}</p></details>
        </div>
      </div>
    </section>

    <section class="wrap section" id="services" aria-labelledby="services-title">
      <div class="section-heading" data-reveal><div><p class="eyebrow"><span></span> SERVICES</p><h2 id="services-title">Work <em>with me</em></h2></div><p>${studio.demo ? 'Illustrative starting prices in INR.' : 'Starting prices in INR.'} <a class="price-jump" href="#pricing">View wedding packages</a></p></div>
      <div class="services-grid">
        ${studio.services.map(({ title, image, description, startingPrice }) => `
          <article class="service" data-reveal>
            <div class="img-frame">${showPhoto(image, '(max-width: 540px) 94vw, (max-width: 900px) 45vw, 31vw')}</div>
            <h3>${h(title)}</h3><p class="service-price">From ${formatPrice(startingPrice)}</p><p>${h(description)}</p>
            <a class="text-link" href="#contact" data-service="${h(title)}" aria-label="Enquire about ${h(title)}">Enquire ${arrow}</a>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="section pricing" id="pricing" aria-labelledby="pricing-title">
      <div class="wrap">
        <div class="section-heading" data-reveal>
          <div><p class="eyebrow"><span></span> PRICING IN INR</p><h2 id="pricing-title">Wedding <em>Packages</em></h2></div>
          <p>${h(studio.pricing.note)}</p>
        </div>
        <div class="package-grid">
          ${studio.pricing.weddingPackages.map(({ title, price, coverage, inclusions }) => `
            <article class="package" data-reveal>
              <h3>${h(title)}</h3>
              <p class="package-price"><span>From</span> ${formatPrice(price)}</p>
              <p class="package-coverage">${h(coverage)}</p>
              <ul>${inclusions.map((item) => `<li>${h(item)}</li>`).join('')}</ul>
              <a class="text-link" href="#contact" data-service="${h(studio.pricing.weddingService)}" data-package="${h(title)}" aria-label="Enquire about the ${h(title)} package">Enquire about this package ${arrow}</a>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="stories section" id="stories" aria-labelledby="stories-title">
      <div class="wrap">
        <div class="section-heading" data-reveal><div><p class="eyebrow"><span></span> FEATURED PROJECTS</p><h2 id="stories-title">Signature <em>Stories</em></h2></div></div>
        <div class="story-grid">
          ${studio.stories.map(({ image, title, category, description }) => `
            <article class="story" data-reveal><div class="img-frame">${showPhoto(image, '(max-width: 700px) 92vw, 46vw')}</div>
            <p class="eyebrow">${h(category)}</p><h3>${h(title)}</h3><p>${h(description)}</p></article>
          `).join('')}
        </div>
        <div class="highlights" data-reveal>
          ${studio.demo ? '<p class="eyebrow">ILLUSTRATIVE STUDIO HIGHLIGHTS</p>' : ''}
          <dl>${studio.highlights.map(({ value, label }) => `<div><dt>${h(label)}</dt><dd>${h(value)}</dd></div>`).join('')}</dl>
        </div>
      </div>
    </section>

    <section class="wrap section testimonial" aria-labelledby="testimonial-title" data-reveal>
      <p class="eyebrow" id="testimonial-title"><span></span> ${studio.demo ? 'SAMPLE TESTIMONIALS' : 'CLIENT WORDS'}</p>
      <div id="testimonial-content" aria-live="polite"></div>
      <div class="testimonial-controls">
        <button type="button" data-testimonial-step="-1" aria-label="Previous testimonial">←</button>
        <button type="button" data-testimonial-step="1" aria-label="Next testimonial">→</button>
      </div>
    </section>

    <section class="instagram section" aria-labelledby="instagram-title">
      <div class="wrap">
        <div class="section-heading" data-reveal>
          <div><p class="eyebrow"><span></span> INSTAGRAM</p><h2 id="instagram-title">From the <em>studio</em></h2></div>
          <a class="text-link" href="${h(studio.instagram)}" ${linkOut}>${studio.instagramHandle ? 'Follow ' + h(studio.instagramHandle) : 'Explore Instagram'} ${arrow}</a>
        </div>
        <div class="instagram-grid" data-reveal>
          ${studio.instagramPhotos.map((file) => `<div class="img-frame">${showPhoto(file, '(max-width: 700px) 32vw, 16vw')}</div>`).join('')}
        </div>
      </div>
    </section>

    <section class="section contact" id="contact" aria-labelledby="contact-title">
      <div class="wrap contact-inner">
        <div class="contact-copy" data-reveal>
          <p class="eyebrow"><span></span> ENQUIRIES</p>
          <h2 id="contact-title">Tell me what<br><em>you’re planning.</em></h2>
          <p>Share a little about your plans, the people involved, and where you’d like to shoot.</p>
          <address>
            <span>${h(studio.location)}</span>
            ${contactDetails}
          </address>
          <a class="button outline-button whatsapp" href="${h(whatsApp)}" ${linkOut}>${studio.whatsapp ? 'Chat on WhatsApp' : 'Open WhatsApp'} ${arrow}</a>
          <div class="socials">${socials}</div>
        </div>
        ${enquiryMarkup()}
      </div>
    </section>
  </main>
  <footer class="footer">
    <div class="wrap">
      <div class="footer-top"><a class="brand" href="#home">${brand}</a><nav aria-label="Footer navigation">${navLinks}</nav></div>
      <div class="footer-info"><address><span>${h(studio.location)}</span>${contactDetails}</address><div class="socials">${socials}</div></div>
      <div class="footer-bottom"><span>© ${new Date().getFullYear()} ${h(studio.brand)}</span><span>${studio.demo ? 'Photography website demo by SK TECH DIGITAL' : h(studio.location)}</span></div>
    </div>
  </footer>
`;

mountGallery(document.querySelector('#gallery')!);
mountEnquiry(document.querySelector('#enquiry-form')!);

const menu = document.querySelector<HTMLButtonElement>('.menu-toggle')!;
const nav = document.querySelector<HTMLElement>('#navigation')!;
function setMenu(open: boolean) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
nav.addEventListener('click', (event) => {
  if ((event.target as Element).closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(min-width: 821px)').addEventListener('change', () => setMenu(false));

const testimonial = document.querySelector('#testimonial-content')!;
let testimonialIndex = 0;
function showTestimonial() {
  const { quote, author, context } = studio.testimonials[testimonialIndex];
  testimonial.innerHTML = `<blockquote>“${h(quote)}”</blockquote><p>${h(author)} <span>· ${h(context)}</span></p>`;
}
showTestimonial();
document.querySelectorAll<HTMLButtonElement>('[data-testimonial-step]').forEach((button) => {
  button.addEventListener('click', () => {
    const count = studio.testimonials.length;
    testimonialIndex = (testimonialIndex + Number(button.dataset.testimonialStep) + count) % count;
    showTestimonial();
  });
});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.14 });
  document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
}
