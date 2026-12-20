'use strict';

/* =========================================================
   CONFIGURACIÓN CENTRAL
   Editá solamente este objeto para adaptar la app a tu negocio.
   ========================================================= */

const CONFIG = Object.freeze({
  businessName: '307Techos',
  businessSubtitle: 'Tapizados de techos Peugeot 307',
  businessLogoUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAIAAAADnC86AAAAA3NCSVQICAjb4U/gAAAFgElEQVRYhe2X629TdRjHn9PraU/Xdh3bSukNduM2YdMARrkMRECNxhdG3xCNhjfE+CcYI4kJiZpAkISY+EpFFLkneB0wugtsY2u3ubWlbO1pu7WlZ72cnfac9pzHF5VtEgZFMCa476vn9+T3PJ/f7/ndziEQEf4Lyf4T6iJ4EbwIfiLAin8Whoghmk4mmSTDZDNZBAQgAJHUkHq93mgwVOio6uoaitIulIF42CszGKK9Pl8wSFfoK8w1NZUmY211DZfPEQCIIAhClmWnp1NGoyGZZASBVygUL+/Z/Ujg8YkJr89vMplMlUaKopaazSV/iKYJgrBZrfM7h2i6prq6UCgw09M8zzc2NNyVraw1DoZCl650TKfSTY2NOkpbX1c3S41Eo9Zly1C6e/SiKJEkOegZ0ukoUk2GI5G7Oiy4xogYuHUrHotPxRPNa1evWO40GgxZlkXUzO9WLBaTDFNrrhWEQj6fy+XzPM8XCoWlZvNULPZMa4tGo5HL5J7hYa1Wa6qsnA28R6lHx7z5fF6tUtU31KuUypKTDkdmWFalVuVyeaPRgBICAYio0+n0FRXRyUmtRkOSJEmScrkcAAqFAs/zxWJRpVZPTcUMen2Hy/X6a6/eG5xKpS91dDhsttaW9bPOmRlOEHhElCRElBAAEeFOGCIiIkEQdwoFACCTy9RqtUajUatUABCiw5VGQ4im16xefe9Snz577pWXdguFIgBMxWJJhhF4YdXKpsp5JSpTiPjH6ChByMy1NXablcvliqIYomm7zXb3jLu6e2ZmOItlqWWpmWGme/v7rVarJIqxeGLnjjYgCDbLAgEAQPw1sfki7viRIIhKo/HkqTN2m1WpVI56fW1bNlMUJZfLbwYCz27aODe0knquXZ+1Dx05ms5kSnZnV09vXz8+jDpcna7OrpLNsuznh46U7AG3e7bPXKlVKlXJiE5OOh12fUVFqdnasm58YqK3rz+bzSqVSkEQdmxvA4Df2y/xPL/rxZ0I4HJ1IqJMJpMkaevWLZ6h4Xff3lsKpyhqZVOD2+OhtBSpVs/i5s5xc/Pa6719wyMjgUCAJElRFEt+r89vs1oTidvpTObgZ4cPfnoYAPa+s+/8hYsDgx7Hqg0FQWjbtpVhpq/19m1v24aStGfXzjGvb7ailFZrsVgcTsfKpqa5tVno5jpz7rzFbJ7hOL1e/3RrCwD4fP6mpkahUGCzWZPJVAokCMIzNJRKpTc//9wXR4+JkvjB+/sBYNDtZpiUTkdFotH5p+hv228hFYrF+c3rvX0fH/gEAG6Nj88GGhxP9d+4gYi5XA4AErdv3yfDfN0PPF+DbrcoihzHAcBULAYAY2PeeCIBAKlUChG/PX7ivX37y8z2EOAPPzpQqtDX3xxHxOHhkVLzSsdVRJQkCQDGvL7ywQ/9LD4uPeB1uurqPH36LC8I3T3Xcvnc2XMXgsGQ1+fr6u4+8f1JAGi/dFmSpB9PnbkxMMhx3HcnfojFYt091wYG3Y8Eblm/zrLM0tXV3X65I5lkMplMb3//yMiow+FYs3pVb19f++WOWDxet2J5IpE49uVXb735xsWffmFZtrQb7qMHlJrjuOjkZCwWdzodgcAtu93udNjdnqFBz9Byp0OhUDTU1fn8/mh00myubV675udff9u0cUM4HMnl8i/saLsfuZyNEAyGsiwbjydSqZQgCP6bgUwmE4lEeZ6fCAYFQRAEQRRFn/8mIk4EQ+XkLOsLRCgI4UhkfGJCoVAolUpJksKRiFqt9vr9Drt9YNDt6uwa9Xob6utcnV0cN1NOzrJ2tc/nr6oycbmcRqNZUlWVzmRQwnQ6bTAaGGa6pnoJABAEEaLDTqeDpsONDfWPB/xv6P/3J7EIfvLBfwI+RH63AvqztQAAAABJRU5ErkJggg==',
  googleReviewUrl: 'https://g.page/r/Cc1Pn6wsmkT9EBM/review',
  formSubmitToken: '197c9f7177432d92a616b7c90af2da8b',
  redirectDelayMs: 180
});

const RATING_LABELS = Object.freeze({
  1: 'Muy mala',
  2: 'Mala',
  3: 'Regular',
  4: 'Muy buena',
  5: 'Excelente'
});

/* =========================================================
   ENVÍO DEL FORMULARIO — IMPORTANTE (FormSubmit)
   ---------------------------------------------------------
   No hace falta backend: los comentarios de 1, 2 y 3 estrellas
   se envían por AJAX a https://formsubmit.co/ajax/<formSubmitToken>.

   La PRIMERA vez que se envía un formulario de prueba, FormSubmit
   manda un correo de ACTIVACIÓN a CONFIG.ownerEmail. Hay que abrir
   ese correo y confirmar el enlace UNA sola vez. Hasta hacerlo,
   los envíos no van a llegar a la bandeja de entrada.

   Revisá también Spam / Promociones. Después de activar el
   formulario, hacé un nuevo envío de prueba para verificar que
   llegue con el asunto y la tabla de datos.
   ========================================================= */

(() => {
  /* ---------- Helpers ---------- */

  const $ = (id) => document.getElementById(id);

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const scrollBehavior = () => (reduceMotion.matches ? 'auto' : 'smooth');

  const pad = (value) => String(value).padStart(2, '0');

  function formatLocalDate(date) {
    try {
      const datePart = `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
      const timePart = `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      return zone ? `${datePart} ${timePart} (${zone})` : `${datePart} ${timePart}`;
    } catch (error) {
      return date.toLocaleString();
    }
  }

  /* ---------- Elementos ---------- */

  const reviewCard = $('reviewCard');
  const businessNameEl = $('businessName');
  const businessSubtitleEl = $('businessSubtitle');
  const businessAvatar = $('businessAvatar');
  const businessLogo = $('businessLogo');
  const businessMonogram = document.querySelector('.business__monogram');

  const ratingView = $('ratingView');
  const starsEl = $('stars');
  const starButtons = Array.from(starsEl.querySelectorAll('.star'));
  const ratingCaption = $('ratingCaption');
  const ratingLabel = $('ratingLabel');
  const ratingAnnouncement = $('ratingAnnouncement');
  const redirectStatus = $('redirectStatus');
  const manualLink = $('manualLink');

  const formCollapse = $('formCollapse');
  const form = $('feedbackForm');
  const formTitle = $('formTitle');
  const contactName = $('contactName');
  const comment = $('comment');
  const websiteTrap = $('website');
  const commentField = $('commentField');
  const commentError = $('commentError');
  const formError = $('formError');
  const formErrorText = $('formErrorText');
  const submitButton = $('submitButton');
  const submitButtonText = submitButton.querySelector('.button__text');

  const thanksView = $('thanksView');
  const thanksTitle = $('thanksTitle');

  /* ---------- Estado ---------- */

  const state = {
    rating: 0,
    preview: 0,
    redirecting: false,
    submitting: false,
    submitted: false
  };

  let redirectTimer = 0;

  /* ---------- Datos de configuración en pantalla ---------- */

  businessNameEl.textContent = CONFIG.businessName;
  businessSubtitleEl.textContent = CONFIG.businessSubtitle;
  businessMonogram.textContent = CONFIG.businessName.slice(0, 3).toUpperCase();
  businessLogo.alt = `Logo de ${CONFIG.businessName}`;
  document.title = `Calificá tu experiencia · ${CONFIG.businessName}`;

  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute(
      'content',
      `Contanos cómo fue tu experiencia con ${CONFIG.businessName}. Tu opinión nos ayuda a mejorar nuestro servicio.`
    );
  }

  if (CONFIG.businessLogoUrl) {
    businessLogo.addEventListener('load', () => {
      businessAvatar.classList.add('has-logo');
    }, { once: true });

    businessLogo.addEventListener('error', () => {
      businessAvatar.classList.remove('has-logo');
      businessLogo.removeAttribute('src');
    }, { once: true });

    businessLogo.src = CONFIG.businessLogoUrl;
  }

  manualLink.href = CONFIG.googleReviewUrl;

  /* ---------- Estrellas ---------- */

  function paintStars(value, popValue = 0) {
    starButtons.forEach((button) => {
      const buttonValue = Number(button.dataset.value);
      button.classList.toggle('is-active', buttonValue <= value);
      button.classList.remove('is-pop');
      button.setAttribute('aria-pressed', String(buttonValue === state.rating));
    });

    if (popValue > 0) {
      const chosen = starButtons[popValue - 1];
      if (chosen) {
        // Fuerza un reflow para poder repetir la animación.
        void chosen.offsetWidth;
        chosen.classList.add('is-pop');
      }
    }
  }

  function updateLabel(value) {
    const hasValue = value >= 1;
    ratingLabel.textContent = hasValue
      ? RATING_LABELS[value]
      : 'Tocá una estrella para calificar';
    ratingCaption.classList.toggle('is-active', hasValue);
  }

  function previewRating(value) {
    if (state.redirecting || state.submitted) return;
    state.preview = value;
    const visibleValue = value || state.rating;
    paintStars(visibleValue);
    updateLabel(visibleValue);
  }

  function commitRating(value, viaKeyboard = false) {
    if (state.redirecting || state.submitted) return;

    state.rating = value;
    state.preview = 0;
    paintStars(value, value);
    updateLabel(value);

    const starsWord = value === 1 ? 'estrella' : 'estrellas';
    ratingAnnouncement.textContent =
      `Calificaste con ${value} ${starsWord}: ${RATING_LABELS[value]}.`;

    if (value >= 4) {
      beginRedirect();
    } else {
      openForm({ focusHeading: viaKeyboard });
    }
  }

  starButtons.forEach((button) => {
    const value = Number(button.dataset.value);

    button.addEventListener('mouseenter', () => previewRating(value));
    button.addEventListener('focus', () => previewRating(value));
    button.addEventListener('blur', () => previewRating(0));

    // event.detail === 0: activación por teclado o lector de pantalla.
    // En ese caso llevamos el foco al inicio del formulario para que la
    // próxima tecla Tab entre directo en los campos (y no recorra las
    // estrellas 4 y 5, que podrían disparar la redirección a Google).
    button.addEventListener('click', (event) => commitRating(value, event.detail === 0));
  });

  starsEl.addEventListener('mouseleave', () => previewRating(0));

  /* ---------- Formulario: abrir / cerrar ---------- */

  function openForm({ focusHeading = false } = {}) {
    const alreadyOpen = formCollapse.classList.contains('is-open');

    if (!alreadyOpen) {
      formCollapse.classList.add('is-open');
      formCollapse.inert = false;
      formCollapse.setAttribute('aria-hidden', 'false');
    }

    if (focusHeading) {
      // El título tiene tabindex="-1": se anuncia el contexto del formulario
      // sin abrir el teclado virtual en celulares.
      formTitle.focus({ preventScroll: true });
    }

    if (alreadyOpen) return;

    // Si el formulario quedó justo debajo del borde de la pantalla,
    // lo acercamos para que se vea el inicio.
    window.setTimeout(() => {
      if (state.redirecting || state.submitted) return;
      if (!formCollapse.classList.contains('is-open')) return;
      const rect = formCollapse.getBoundingClientRect();
      if (rect.top > window.innerHeight - 72) {
        formCollapse.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      }
    }, 380);
  }

  function closeForm() {
    formCollapse.classList.remove('is-open');
    formCollapse.inert = true;
    formCollapse.setAttribute('aria-hidden', 'true');
  }

  /* ---------- Caso A: redirección a Google ---------- */

  function beginRedirect() {
    state.redirecting = true;
    window.clearTimeout(redirectTimer);

    starsEl.classList.add('is-locked');
    starButtons.forEach((button) => {
      button.disabled = true;
    });

    ratingCaption.hidden = true;
    redirectStatus.hidden = false;
    closeForm();

    manualLink.href = CONFIG.googleReviewUrl;

    if (!CONFIG.googleReviewUrl) {
      console.error('[307Techos] Falta configurar CONFIG.googleReviewUrl.');
      return;
    }

    const delay = Math.max(0, Number(CONFIG.redirectDelayMs) || 0);

    redirectTimer = window.setTimeout(() => {
      try {
        // replace() evita que el botón "Atrás" vuelva a esta pantalla.
        window.location.replace(CONFIG.googleReviewUrl);
      } catch (error) {
        // El enlace manual queda visible como respaldo.
        console.error('[307Techos] No se pudo redirigir automáticamente:', error);
      }
    }, delay);
  }

  manualLink.addEventListener('click', () => {
    window.clearTimeout(redirectTimer);
  });

  /* ---------- Campos outlined ---------- */

  function syncFieldState(control) {
    control.classList.toggle('is-filled', control.value.length > 0);
  }

  [contactName, comment].forEach((control) => {
    const sync = () => syncFieldState(control);
    control.addEventListener('input', sync);
    control.addEventListener('change', sync);
    control.addEventListener('blur', sync);
    sync();
  });

  /* ---------- Errores del formulario ---------- */

  function clearCommentError() {
    commentField.classList.remove('is-invalid');
    comment.setAttribute('aria-invalid', 'false');
    commentError.hidden = true;
    commentError.textContent = '';
  }

  function showCommentError(message) {
    commentField.classList.add('is-invalid');
    comment.setAttribute('aria-invalid', 'true');
    commentError.textContent = message;
    commentError.hidden = false;
    comment.focus({ preventScroll: true });
    commentField.scrollIntoView({ behavior: scrollBehavior(), block: 'center' });
  }

  function showFormError(message) {
    formErrorText.textContent = message;
    formError.hidden = false;
    formError.scrollIntoView({ behavior: scrollBehavior(), block: 'nearest' });
  }

  comment.addEventListener('input', () => {
    if (!commentError.hidden) clearCommentError();
  });

  /* ---------- Botón: estado de envío ---------- */

  function setLoading(loading) {
    state.submitting = loading;
    submitButton.disabled = loading;
    submitButton.classList.toggle('is-loading', loading);
    submitButton.setAttribute('aria-busy', String(loading));
    form.setAttribute('aria-busy', String(loading));
    submitButtonText.textContent = loading ? 'Enviando...' : 'Enviar opinión';
  }

  /* ---------- Confirmación ---------- */

  function showThanks() {
    state.submitted = true;

    ratingView.hidden = true;
    thanksView.hidden = false;
    ratingAnnouncement.textContent = '¡Gracias! Recibimos tu opinión.';

    thanksTitle.focus({ preventScroll: true });
    reviewCard.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  }

  /* ---------- Caso B: envío por FormSubmit ---------- */

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (state.submitting || state.redirecting || state.submitted) return;

    const commentText = comment.value.trim();
    const contactText = contactName.value.trim();

    formError.hidden = true;
    clearCommentError();

    if (!commentText) {
      showCommentError('Contanos un poco sobre tu experiencia antes de enviar.');
      return;
    }

    // Este formulario solo debe enviarse con 1, 2 o 3 estrellas.
    if (state.rating < 1 || state.rating > 3) return;

    // Honeypot anti-bots: si fue completado, simulamos éxito sin enviar.
    if (websiteTrap && websiteTrap.value.trim()) {
      showThanks();
      return;
    }

    setLoading(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${CONFIG.formSubmitToken}`,
        {
          method: 'POST',
          referrerPolicy: 'strict-origin-when-cross-origin',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            _subject: `Nueva calificación baja (${state.rating} estrellas) - ${CONFIG.businessName}`,
            _captcha: 'false',
            _template: 'table',
            _honey: '',
            'Negocio': CONFIG.businessName,
            'Calificación': `${state.rating} de 5 estrellas (${RATING_LABELS[state.rating]})`,
            'Comentario': commentText,
            'Nombre o teléfono': contactText || 'No informado',
            'Fecha y hora': formatLocalDate(new Date())
          }),
          signal: controller.signal
        }
      );

      let data = {};
      try {
        data = await response.json();
      } catch (error) {
        // FormSubmit puede responder sin JSON; validamos el status igual.
      }

      if (!response.ok || String(data.success).toLowerCase() === 'false') {
        throw new Error(data.message || `Error HTTP ${response.status}`);
      }

      setLoading(false);
      showThanks();
    } catch (error) {
      console.error('[307Techos] Error al enviar la opinión:', error);
      setLoading(false);
      showFormError('No pudimos enviar tu opinión. Revisá tu conexión e intentá de nuevo.');
    } finally {
      window.clearTimeout(timeoutId);
    }
  });

  /* ---------- Volver desde Google (bfcache) ---------- */

  window.addEventListener('pageshow', (event) => {
    if (!event.persisted || state.submitted) return;

    window.clearTimeout(redirectTimer);
    state.redirecting = false;
    state.rating = 0;
    state.preview = 0;

    starButtons.forEach((button) => {
      button.disabled = false;
    });
    starsEl.classList.remove('is-locked');
    redirectStatus.hidden = true;
    ratingCaption.hidden = false;
    ratingAnnouncement.textContent = '';

    closeForm();
    paintStars(0);
    updateLabel(0);
  });

  /* ---------- Estado inicial ---------- */

  paintStars(0);
  updateLabel(0);
})();
