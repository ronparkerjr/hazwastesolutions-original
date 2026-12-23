/* Archive copy: draws still versions of the live chat and reCAPTCHA badge, and stops every form from sending. */
(function () {
  var me = document.currentScript, base = me.dataset.base;
  function css(f) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = base + f; document.head.appendChild(l); return l; }

  // Forms: let the site's own validation messages show, but never send anything.
  window.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!e.target.checkValidity || e.target.checkValidity()) {
      e.stopImmediatePropagation();
      alert('This is an archived copy of the site. The form is not connected.');
    }
  }, true);

  if (me.dataset.badge === '1') {
    css('badge.css');
    var b = document.createElement('div');
    b.className = 'grecaptcha-badge';
    b.innerHTML = '<div class="archive-rc-logo"></div><div class="archive-rc-text"><span>protected by <strong>reCAPTCHA</strong></span></div>';
    document.body.appendChild(b);
  }

  var sheet = css('olark.css');
  Promise.all([fetch(base + 'olark.html').then(function (r) { return r.text(); }),
    new Promise(function (r) { sheet.onload = sheet.onerror = r; })]).then(function (x) {
    var host = document.createElement('div');
    host.id = 'hbl-live-chat-wrapper';
    host.setAttribute('role', 'region');
    host.setAttribute('aria-label', 'Chat widget');
    host.innerHTML = x[0];
    var box = host.querySelector('#olark-container'), wrap = host.querySelector('.olark-launch-button-wrapper'),
        btn = host.querySelector('.olark-launch-button'), closeBtn = host.querySelector('.olark-close-button'),
        mobile = /Mobi|Android/i.test(navigator.userAgent), full = btn.innerHTML,
        icon = btn.querySelector('svg').outerHTML, chevron = closeBtn.innerHTML;
    function set(open) {
      var text = !open && !mobile;
      box.classList.toggle('olark-hidden', !open);
      box.setAttribute('aria-hidden', String(!open));
      box.tabIndex = open ? 0 : -1;
      wrap.classList.toggle('olark-text-button', text);
      btn.classList.toggle('olark-text-button', text);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close Chatbox' : mobile ? 'Launch chat' : 'Contact us!');
      btn.innerHTML = open ? chevron : mobile ? icon : full;
      if (open) box.focus();
    }
    set(false);
    btn.addEventListener('click', function () { set(box.classList.contains('olark-hidden')); });
    closeBtn.addEventListener('click', function () { set(false); });
    host.querySelector('.olark-survey-form-submit').addEventListener('click', function () {
      alert('This is an archived copy of the site. The chat is not connected.');
    });
    document.body.appendChild(host);
  });
})();
