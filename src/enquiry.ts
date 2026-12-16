import { studio } from './config';
import { arrow, escapeHtml as h, linkOut, whatsappUrl } from './ui';

const enquiryEndpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT?.trim() || '';

export function enquiryMarkup() {
  return `<form id="enquiry-form" class="enquiry-form">
    ${studio.demo ? '<p class="demo-note">Demo enquiry form. The contact details are illustrative.</p>' : ''}
    <div class="fields">
      <label>Full Name<input name="name" autocomplete="name" required maxlength="100" placeholder="Your name"></label>
      <label>Email Address<input name="email" type="email" autocomplete="email" required maxlength="254" placeholder="you@example.com"></label>
      <label>Phone Number<input name="phone" type="tel" autocomplete="tel" required maxlength="30" placeholder="+91 XXXXX XXXXX"></label>
      <label>Photography Service<select name="service" required><option value="">Select a service</option>
        ${studio.services.map(({ title }) => `<option>${h(title)}</option>`).join('')}</select></label>
      <label class="field-wide" data-package-field hidden>Wedding Package <span>(optional)</span><select name="weddingPackage" disabled><option value="">Select a package</option>
        ${studio.pricing.weddingPackages.map(({ title }) => `<option>${h(title)}</option>`).join('')}</select></label>
      <label>Event / Shoot Date<input name="date" type="date" required></label>
      <label>Event Location<input name="location" required maxlength="160" placeholder="City or venue"></label>
      <label class="field-wide">Budget Range <span>(optional)</span><select name="budget"><option value="">Select a range</option>
        ${studio.pricing.budgets.map((budget) => `<option>${h(budget)}</option>`).join('')}</select></label>
      <label class="field-wide">Message<textarea name="message" rows="4" required maxlength="2000" placeholder="Tell me a bit about your plans"></textarea></label>
    </div>
    <div class="form-trap" aria-hidden="true"><label>Leave this blank<input name="website" tabindex="-1" autocomplete="off"></label></div>
    <button class="button light-button submit" type="submit">${enquiryEndpoint ? 'Send Enquiry' : 'Prepare WhatsApp Enquiry'} ${arrow}</button>
    <p id="form-status" class="form-status" role="status" aria-live="polite"></p>
    <a id="form-whatsapp" class="text-link" hidden href="#" ${linkOut}>Continue on WhatsApp ${arrow}</a>
  </form>`;
}

export function mountEnquiry(form: HTMLFormElement) {
  const submit = form.querySelector<HTMLButtonElement>('.submit')!;
  const status = form.querySelector<HTMLElement>('#form-status')!;
  const service = form.querySelector<HTMLSelectElement>('[name="service"]')!;
  const packageField = form.querySelector<HTMLElement>('[data-package-field]')!;
  const weddingPackage = packageField.querySelector('select')!;
  const phone = form.querySelector<HTMLInputElement>('[name="phone"]')!;
  const fallback = form.querySelector<HTMLAnchorElement>('#form-whatsapp')!;
  const date = form.querySelector<HTMLInputElement>('[name="date"]')!;
  const today = new Date();
  date.min = new Date(today.getTime() - today.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
  let sending = false;

  function resetStatus() {
    if (sending) return;
    status.textContent = '';
    status.classList.remove('error');
    fallback.hidden = true;
    fallback.removeAttribute('href');
  }

  function updatePackageField() {
    const show = service.value === studio.pricing.weddingService;
    packageField.hidden = !show;
    weddingPackage.disabled = !show;
    if (!show) weddingPackage.value = '';
  }

  service.addEventListener('change', updatePackageField);
  document.querySelectorAll<HTMLAnchorElement>('[data-service]').forEach((link) => {
    link.addEventListener('click', () => {
      if (sending) return;
      service.value = link.dataset.service ?? '';
      updatePackageField();
      weddingPackage.value = link.dataset.package ?? '';
      resetStatus();
    });
  });
  form.addEventListener('input', (event) => {
    const field = event.target;
    if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) field.setCustomValidity('');
    resetStatus();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;
    resetStatus();
    for (const name of ['name', 'location', 'message']) {
      const field = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
      field.setCustomValidity(field.value.trim() ? '' : 'Please complete this field.');
    }
    const number = phone.value.trim();
    const digits = number.replace(/\D/g, '');
    phone.setCustomValidity(/^\+?[\d(). -]+$/.test(number) && digits.length >= 7 && digits.length <= 15
      ? '' : 'Enter a valid phone number with 7 to 15 digits.');
    if (!form.reportValidity()) return;

    const data = Object.fromEntries(Array.from(new FormData(form), ([key, value]) => [key, String(value).trim()]));
    if (data.website) {
      status.textContent = 'The enquiry could not be prepared. Please reload the page and try again.';
      status.classList.add('error');
      return;
    }
    delete data.website;
    const packageName = data.weddingPackage;
    delete data.weddingPackage;

    const whatsappMessage = [
      `Hi ${studio.photographer}, I’d like to enquire about a photography session.`,
      '',
      `Name: ${data.name}`,
      `Service: ${data.service}`,
      ...(packageName ? [`Wedding package: ${packageName}`] : []),
      `Event / shoot date: ${data.date}`,
      `Location: ${data.location}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      ...(data.budget ? [`Budget: ${data.budget}`] : []),
      '',
      data.message,
    ].join('\n');

    function offerWhatsApp(message: string, error = false) {
      fallback.href = whatsappUrl(whatsappMessage);
      fallback.hidden = false;
      status.classList.toggle('error', error);
      status.textContent = message;
      fallback.focus({ preventScroll: true });
    }

    if (!enquiryEndpoint) {
      offerWhatsApp(studio.whatsapp
        ? 'Your message is ready. Open WhatsApp and tap Send to submit your enquiry.'
        : 'Your demo message is ready. WhatsApp will ask you to choose a recipient.');
      return;
    }

    sending = true;
    submit.disabled = true;
    submit.textContent = 'Sending…';
    form.setAttribute('aria-busy', 'true');
    form.querySelectorAll('input, select, textarea').forEach((field) => field.setAttribute('disabled', ''));
    status.textContent = 'Sending your enquiry…';
    try {
      const response = await fetch(enquiryEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          message: packageName ? `Wedding package: ${packageName}\n\n${data.message}` : data.message,
        }),
        signal: AbortSignal.timeout(15000),
      });
      const result = response.ok ? await response.json() : null;
      if (result?.ok !== true) throw new Error('Delivery was not confirmed');
      form.reset();
      status.textContent = 'Your enquiry was sent. Thank you for getting in touch.';
    } catch {
      offerWhatsApp('Delivery could not be confirmed. Try again or continue on WhatsApp.', true);
    } finally {
      sending = false;
      submit.disabled = false;
      submit.innerHTML = 'Send Enquiry ' + arrow;
      form.removeAttribute('aria-busy');
      form.querySelectorAll('input, select, textarea').forEach((field) => field.removeAttribute('disabled'));
      updatePackageField();
    }
  });
}
