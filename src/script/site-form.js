(function () {
  var script = document.currentScript;
  var CRM_URL = script.dataset.crmUrl;
  var CRM_KEY = script.dataset.crmKey;
  var METRIKA_ID = script.dataset.metrikaId;
  var STORAGE_KEY = 'crm_attribution';
  var UTM_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'yclid'];

  function saveAttribution() {
    var params = new URLSearchParams(window.location.search);
    var hasUtm = UTM_FIELDS.some(function (f) {
      return params.get(f);
    });
    if (!hasUtm) return;
    var data = { savedAt: Date.now() };
    UTM_FIELDS.forEach(function (f) {
      data[f] = params.get(f) || '';
    });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      /* приватный режим */
    }
  }

  function loadAttribution() {
    try {
      var data = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (data && Date.now() - data.savedAt < 30 * 24 * 3600 * 1000) return data;
    } catch (e) {
      /* нет доступа к хранилищу */
    }
    return {};
  }

  function getClientId() {
    return new Promise(function (resolve) {
      if (!METRIKA_ID || typeof window.ym !== 'function') return resolve('');
      var done = false;
      setTimeout(function () {
        if (!done) resolve('');
      }, 800);
      window.ym(METRIKA_ID, 'getClientID', function (id) {
        done = true;
        resolve(id || '');
      });
    });
  }

  function reachGoal(name) {
    if (METRIKA_ID && typeof window.ym === 'function') window.ym(METRIKA_ID, 'reachGoal', name);
  }

  async function submit(form, event) {
    event.preventDefault();
    var button = form.querySelector('button[type=submit], button:not([type])');
    if (button) button.disabled = true;
    var fd = new FormData(form);
    var attribution = loadAttribution();
    var payload = {
      name: fd.get('name') || '',
      phone: fd.get('phone') || '',
      email: fd.get('email') || '',
      comment: fd.get('comment') || '',
      lot_number: fd.get('lot_number') || '',
      form: form.dataset.crmForm || 'Форма на сайте',
      page_url: window.location.href.split('#')[0],
      consent: fd.get('consent') === 'on',
      marketing_consent: fd.get('marketing_consent') === 'on',
      website: fd.get('website') || '',
      metrika_client_id: await getClientId(),
    };

    UTM_FIELDS.forEach(function (f) {
      payload[f] = attribution[f] || '';
    });

    try {
      var response = await fetch(CRM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Api-Key': CRM_KEY },
        body: JSON.stringify(payload),
      });

      console.log(response);

      if (!response.ok) throw new Error('status ' + response.status);
      reachGoal('lead_sent');
      form.dispatchEvent(new CustomEvent('crm:success', { bubbles: true }));
      form.reset();

      document.querySelector('.popup-send').classList.add('popup-send--active');
    } catch (error) {
      console.log(error);
      form.dispatchEvent(new CustomEvent('crm:error', { bubbles: true, detail: String(error) }));
    } finally {
      if (button) button.disabled = false;
    }
  }

  saveAttribution();
  document.addEventListener('submit', function (event) {
    var form = event.target.closest('form[data-crm-form]');

    if (form) submit(form, event);
  });
})();
