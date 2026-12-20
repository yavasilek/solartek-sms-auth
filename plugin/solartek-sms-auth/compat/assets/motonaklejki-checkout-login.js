/* Native WooCommerce form, moved intact into the same card used on My Account. */
(() => {
    'use strict';
    const phone = document.querySelector('[data-moto-phone-auth][data-destination="checkout"]');
    const form = document.querySelector('form.woocommerce-form-login');
    if (!phone || !form || phone.dataset.checkoutLoginReady) return;
    phone.dataset.checkoutLoginReady = '1';
    const card = document.createElement('section');
    card.className = 'moto-phone-auth moto-password-auth';
    card.setAttribute('aria-labelledby', 'moto-checkout-password-title');
    const intro = document.createElement('div'); intro.className = 'moto-phone-auth__intro';
    const title = document.createElement('h2'); title.id = 'moto-checkout-password-title'; title.textContent = 'Войти по паролю';
    const description = document.createElement('p'); description.textContent = 'Введите email или логин и пароль своего аккаунта.';
    intro.append(title, description); card.append(intro, form); phone.after(card);
    form.style.removeProperty('display'); form.hidden = false;
    form.querySelector(':scope > p:not([class])')?.remove();
    form.querySelectorAll('[name=username], [name=password]').forEach(input => input.closest('p')?.classList.add('woocommerce-form-row'));
    document.querySelector('.woocommerce-form-login-toggle')?.remove();
    const box = document.createElement('details');
    box.className = 'moto-checkout-access';
    box.innerHTML = `
        <summary>Уже есть аккаунт? <strong>Войти</strong></summary>
        <div role="tablist" aria-label="Способ входа">
            <button type="button" role="tab" id="checkout-by-phone" aria-controls="checkout-phone-panel">По телефону</button>
            <button type="button" role="tab" id="checkout-by-password" aria-controls="checkout-password-panel">По паролю</button>
        </div>`;
    phone.before(box);
    const tabs = [...box.querySelectorAll('[role=tab]')];
    const panels = [phone, card].map((content, i) => {
        const panel = document.createElement('div');
        panel.id = tabs[i].getAttribute('aria-controls');
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', tabs[i].id);
        panel.append(content);
        box.append(panel);
        return panel;
    });
    function select(index) {
        tabs.forEach((tab, i) => {
            tab.tabIndex = i === index ? 0 : -1;
            tab.setAttribute('aria-selected', String(i === index));
            panels[i].hidden = i !== index;
        });
    }
    tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => select(i));
        tab.addEventListener('keydown', event => {
            const next = {ArrowLeft: 1 - i, ArrowRight: 1 - i, Home: 0, End: 1}[event.key];
            if (typeof next !== 'number') return;
            event.preventDefault();
            select(next);
            tabs[next].focus();
        });
    });
    box.open = Boolean(window.MotoCheckoutLogin?.passwordSubmitted);
    select(box.open ? 1 : 0);
})();
