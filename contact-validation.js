
/* Inline validation for the enquiry form. Without this script, native browser validation remains active. */
(function () {
  var form = document.getElementById('survey-enquiry-form');
  if (!form) return;

  var messages = {
    'full-name': 'Enter your name.',
    'email': 'Enter your email address.',
    'postcode': 'Enter your Essex postcode and town.',
    'property-type': 'Select a property type.',
    'issue-summary': 'Describe the cracks or movement you have noticed.',
    'referral-disclosure-ack': 'Tick this box to confirm you understand how the referral service works.'
  };
  var fields = Object.keys(messages).map(function (id) {
    return document.getElementById(id);
  }).filter(Boolean);

  function show(field) {
    var error = document.getElementById(field.id + '-error');
    if (!error) return field.validity.valid;
    if (field.validity.valid) {
      field.removeAttribute('aria-invalid');
      var ids = (field.getAttribute('aria-describedby') || '').split(/\s+/).filter(function (id) {
        return id && id !== error.id;
      });
      if (ids.length) field.setAttribute('aria-describedby', ids.join(' '));
      else field.removeAttribute('aria-describedby');
      error.textContent = '';
      error.hidden = true;
      return true;
    }
    var text = messages[field.id];
    if (field.id === 'email' && field.validity.typeMismatch) {
      text = 'Enter an email address in the correct format, such as you@example.co.uk.';
    } else if (!field.validity.valueMissing && field.validationMessage) {
      text = field.validationMessage;
    }
    field.setAttribute('aria-invalid', 'true');
    var described = (field.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
    if (described.indexOf(error.id) === -1) described.push(error.id);
    field.setAttribute('aria-describedby', described.join(' '));
    error.textContent = text;
    error.hidden = false;
    return false;
  }

  form.noValidate = true;

  fields.forEach(function (field) {
    function update() {
      if (field.getAttribute('aria-invalid') === 'true') show(field);
    }
    field.addEventListener('input', update);
    field.addEventListener('change', update);
  });

  window.addEventListener('submit', function (e) {
    if (e.target !== form) return;
    var first = null;
    fields.forEach(function (field) {
      if (!show(field) && !first) first = field;
    });
    if (first) {
      e.preventDefault();
      e.stopImmediatePropagation();
      first.focus();
    }
  }, true);

  form.addEventListener('reset', function () {
    setTimeout(function () {
      fields.forEach(function (field) {
        var error = document.getElementById(field.id + '-error');
        if (field.getAttribute('aria-invalid') === 'true') show(field);
        else if (error) {
          error.hidden = true;
          error.textContent = '';
        }
      });
    }, 0);
  });
})();
