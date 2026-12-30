(function () {
  'use strict';
  // Turn standalone forms into closed, click-to-open panels.
  document.querySelectorAll('main form:not([data-no-accordion])').forEach(function (form) {
    if (form.closest('details.form-accordion')) return;
    var details = document.createElement('details');
    details.className = 'form-accordion';
    var summary = document.createElement('summary');
    var formTitles = { 'supplier-registration': 'Become a supplier', 'partnership-page-enquiry': 'Send a partnership enquiry', 'advertising-enquiry': 'Enquire about advertising', 'corporate-partnership-enquiry': 'Corporate partnership enquiry' };
    summary.textContent = form.getAttribute('data-accordion-title') || formTitles[form.getAttribute('name')] || (form.querySelector('h2,h3') ? form.querySelector('h2,h3').textContent.trim() : 'Open the form');
    form.parentNode.insertBefore(details, form);
    details.appendChild(summary);
  });

  // Keep only one enquiry panel open at a time within each accordion group.
  document.querySelectorAll('[data-accordion-group]').forEach(function (group) {
    group.querySelectorAll('details.form-accordion').forEach(function (panel) {
      panel.addEventListener('toggle', function () {
        if (!panel.open) return;
        group.querySelectorAll('details.form-accordion').forEach(function (other) {
          if (other !== panel) other.open = false;
        });
      });
    });
  });

  // Send all website enquiries through Web3Forms instead of Netlify Forms.
  document.querySelectorAll('form[data-netlify="true"]').forEach(function (form) {
    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      var submit = form.querySelector('[type="submit"]');
      var original = submit ? submit.textContent : '';
      if (submit) { submit.disabled = true; submit.textContent = 'Sending…'; }
      try {
        var data = new FormData(form);
        data.append('access_key', '553361bc-e331-4b75-a5b6-68475315f0c9');
        data.append('subject', form.getAttribute('data-subject') || 'New DRIZLE Travels website enquiry');
        data.append('from_name', 'DRIZLE Travels Website');
        var payload = {};
        data.forEach(function (value, key) { payload[key] = value; });
        var response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload)
        });
        var result = await response.json();
        if (!response.ok || !result.success) throw new Error(result.message || 'Submission was not accepted');

        var panel = form.closest('details.form-accordion');
        var success = document.createElement('div');
        success.className = 'form-success';
        success.setAttribute('role', 'status');
        success.setAttribute('aria-live', 'polite');
        success.innerHTML = form.getAttribute('name') === 'community-review' ? '<p class="eyebrow">Review received</p><h3>Asante sana!</h3><p>Your experience has been received. DRIZLE will check it against the community review standards before deciding whether to publish it. We may contact you if clarification is needed.</p>' : form.getAttribute('name') === 'event-submission' ? '<p class="eyebrow">Event submitted</p><h3>Thank you for sharing it.</h3><p>Your event details have been received for editorial review. The event will not appear on the public calendar unless Drizle verifies and approves the listing. We may contact the organiser for clarification.</p>' : '<p class="eyebrow">Message received</p><h3>Asante sana!</h3><p>Your submission has been received. DRIZLE will review your message and aims to get back to you within 48 hours.</p><p>Thank you for reaching out and being part of the journey.</p>';
        if (panel) {
          panel.replaceChildren(success);
          panel.open = true;
          panel.classList.add('is-submitted');
        } else {
          form.replaceWith(success);
        }
      } catch (error) {
        var status = form.querySelector('[role="status"]') || document.createElement('p');
        status.className = 'form-error';
        status.setAttribute('role', 'alert');
        status.textContent = 'Sorry, your message could not be sent just now. Please try again, or contact DRIZLE directly by WhatsApp or email.';
        if (!status.parentNode) form.appendChild(status);
        if (submit) { submit.disabled = false; submit.textContent = original; }
      }
    });
  });

  // Open a panel when a visitor follows a link to its form anchor.
  function openHashPanel() {
    var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!target) return;
    var panel = target.closest('details.form-accordion');
    if (panel) panel.open = true;
    var details = target.closest('details');
    if (details) details.open = true;
  }
  window.addEventListener('hashchange', openHashPanel);
  openHashPanel();
})();