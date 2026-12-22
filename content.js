(() => {
  const controls = 'button, a, [role="button"], input[type="button"], input[type="submit"]';
  const normalize = s => (s || '').normalize('NFD').replace(/\p{M}/gu, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const cookies = /\b(cookies?|traceurs?|consentement|consent|tracking technologies|preferences de confidentialite)\b/;
  const newsletter = /\b(newsletters?|lettre d information|mailing list|subscribe to|recevez nos|abonnez vous|inscrivez vous|sign up for)\b/;
  const refusal = /^(?:(?:tout |tous |les )?(?:refuser|rejeter|decliner|reject|deny|decline|refuse)(?: (?:tous les |les |all )?cookies)?(?: tout|all| tous)?|continuer sans accepter|continue without accepting|uniquement les cookies necessaires|necessary only|essential only|non merci|no thanks|no thank you|je refuse|je n accepte pas|pas maintenant|plus tard|not now|maybe later)$/;
  const acceptance = /^(?:tout accepter|accepter(?: tout| tous les cookies| les cookies)?|j accepte(?: tout)?|accept(?: all)?(?: cookies)?|allow all(?: cookies)?|tout autoriser|i agree|agree to all|oui j accepte)$/;
  const signup = /^(?:je m inscris|s inscrire|m inscrire|je m abonne|s abonner|m abonner|subscribe|sign up|join now|oui merci|yes please|recevoir la newsletter)$/;

  function classify(el) {
    if (el.matches('#rgpd_banner .rgpd_banner_btns .accept_all')) return 'accept';
    if (el.matches('#rgpd_banner .rgpd_banner_btns .reject_all')) return 'refuse';
    const label = normalize(el.value && el.matches('input') ? el.value : el.textContent.trim() || el.ariaLabel || el.title);
    if (refusal.test(label)) return 'refuse';
    if (acceptance.test(label)) return 'accept';
    if (signup.test(label)) return 'signup';
  }

  function scan() {
    const marked = new Map();
    for (const button of document.querySelectorAll(controls)) {
      if (classify(button) !== 'refuse') continue;
      for (let box = button.parentElement; box && box !== document.documentElement; box = box.parentElement) {
        if (box === document.body && window === window.top) break;
        const content = box.textContent;
        if (content.length > 12000) break;
        const hint = normalize(box.id + ' ' + box.className + ' ' + (box.ariaLabel || ''));
        // Adjacent elements can join words in textContent, e.g. "CookiesTout refuser".
        const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
        const parts = [];
        while (walker.nextNode()) parts.push(walker.currentNode.data);
        const copy = normalize(parts.join(' '));
        const isCookie = cookies.test(copy) || /cookie|onetrust|didomi|consent|axeptio/.test(hint);
        const isNews = newsletter.test(copy) || hint.includes('newsletter');
        if (!isCookie && !isNews) continue;
        const actions = box.querySelectorAll(controls);
        if (actions.length > 40) break;
        marked.set(button, 'refuse');
        for (const action of actions) {
          const type = classify(action);
          if ((isCookie && type === 'accept') || (isNews && type === 'signup')) {
            marked.set(action, 'accept');
          }
        }
        if ([...actions].some(action => marked.get(action) === 'accept')) break;
        if (box.matches('dialog, [role="dialog"], [aria-modal="true"]')) break;
      }
    }
    for (const old of document.querySelectorAll('[data-nonmerci]')) {
      if (!marked.has(old)) old.removeAttribute('data-nonmerci');
    }
    for (const [el, type] of marked) {
      if (el.dataset.nonmerci !== type) el.dataset.nonmerci = type;
    }
  }

  let pending = false;
  new MutationObserver(() => {
    if (pending) return;
    pending = true;
    setTimeout(() => {
      pending = false;
      scan();
    }, 200);
  }).observe(document.documentElement, {
    subtree: true, childList: true, characterData: true,
    attributes: true, attributeFilter: ['aria-label', 'value']
  });
  scan();
})();
