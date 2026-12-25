/* AWS CLUB SATI — Contact form
   Configure ONE option below when the club provides an official inbox or form endpoint.

   1) CONTACT_EMAIL: opens the visitor's default email application with a prepared draft.
   2) CONTACT_FORM_ENDPOINT: POSTs to a form service endpoint (for example, a verified Formspree endpoint).

   Leave both blank until the club confirms the destination. In that state, the visitor can
   copy their prepared message; this static site does not silently discard or pretend to send it.
*/
(() => {
  const CONTACT_EMAIL = "";
  const CONTACT_FORM_ENDPOINT = "";

  const form = document.querySelector('#club-contact-form');
  if (!form) return;

  const status = document.querySelector('#contact-form-status');
  const messageField = document.querySelector('#contact-message');
  const counter = document.querySelector('#message-counter');
  const copyButton = document.querySelector('#copy-contact-message');
  const submitButton = form.querySelector('button[type="submit"]');

  const readMessage = () => {
    const values = new FormData(form);
    return [
      'AWS CLUB SATI — Website enquiry',
      '',
      `Name: ${values.get('name') || ''}`,
      `Email: ${values.get('email') || ''}`,
      `Topic: ${values.get('topic') || ''}`,
      '',
      'Message:',
      values.get('message') || ''
    ].join('\n');
  };

  const setStatus = (message, type = 'info') => {
    status.textContent = message;
    status.dataset.state = type;
    status.classList.add('is-visible');
  };

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    const temporary = document.createElement('textarea');
    temporary.value = text;
    temporary.setAttribute('readonly', '');
    temporary.style.position = 'fixed';
    temporary.style.opacity = '0';
    document.body.appendChild(temporary);
    temporary.select();
    const copied = document.execCommand('copy');
    temporary.remove();
    return copied;
  };

  const copyCurrentMessage = async () => {
    if (!form.reportValidity()) return;
    try {
      const copied = await copyText(readMessage());
      if (copied) {
        setStatus('Your message has been copied. The club has not received it yet; send it through an official channel once one is published.', 'success');
      } else {
        setStatus('Copy was unavailable in this browser. Please select and copy your message manually.', 'error');
      }
    } catch (error) {
      setStatus('Copy was blocked by the browser. Please select and copy your message manually.', 'error');
    }
  };

  messageField?.addEventListener('input', () => {
    counter.textContent = `${messageField.value.length} / 3000`;
  });

  document.querySelectorAll('[data-topic-link]').forEach((link) => {
    link.addEventListener('click', () => {
      const topic = link.getAttribute('data-topic-link');
      const select = document.querySelector('#contact-topic');
      if (select) select.value = topic;
    });
  });

  copyButton?.addEventListener('click', copyCurrentMessage);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const message = readMessage();
    const data = new FormData(form);
    const subject = `AWS Club SATI enquiry: ${data.get('topic')}`;

    if (CONTACT_FORM_ENDPOINT.trim()) {
      submitButton.disabled = true;
      submitButton.dataset.originalText = submitButton.innerHTML;
      submitButton.textContent = 'Sending…';
      setStatus('Sending your message to the configured form endpoint…', 'info');

      try {
        data.append('_subject', subject);
        const response = await fetch(CONTACT_FORM_ENDPOINT, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' }
        });
        if (!response.ok) throw new Error(`Form service returned ${response.status}`);
        form.reset();
        if (counter) counter.textContent = '0 / 3000';
        setStatus('Thank you. The form service confirmed that your message was submitted.', 'success');
      } catch (error) {
        setStatus('We could not confirm delivery. Your message is still in the form; please try again or use the copy option.', 'error');
      } finally {
        submitButton.disabled = false;
        submitButton.innerHTML = submitButton.dataset.originalText || '<span>Prepare message</span><span aria-hidden="true">↗</span>';
      }
      return;
    }

    if (CONTACT_EMAIL.trim()) {
      const mailto = `mailto:${CONTACT_EMAIL.trim()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
      window.location.href = mailto;
      setStatus('Your default email application should open with a draft. Review it and press Send there; this website does not send email by itself.', 'success');
      return;
    }

    try {
      const copied = await copyText(message);
      if (copied) {
        setStatus('Your message has been copied. The official club inbox is not configured yet, so it has not been delivered. You can paste it into a message when the verified contact channel is available.', 'success');
      } else {
        setStatus('The form is ready, but no official destination is configured yet. Use “Copy message instead” or contact the club through a verified channel.', 'info');
      }
    } catch (error) {
      setStatus('The form is ready, but no official destination is configured yet. Use “Copy message instead” or contact the club through a verified channel.', 'info');
    }
  });
})();
