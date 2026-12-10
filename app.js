const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const open = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
}

const orderForm = document.querySelector('#order-form');
if (orderForm) {
  orderForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = document.querySelector('#form-message');
    message.textContent = 'Спасибо! Заявка подготовлена. Для оформления заказа свяжитесь с нами по телефону.';
    orderForm.reset();
  });
}
