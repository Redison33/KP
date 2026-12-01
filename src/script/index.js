import catalog from '../db/catalog.JSON' with { type: 'json' };

document.addEventListener('DOMContentLoaded', () => {
  const heroPopup = document.querySelector('.hero__popup');
  const heroPopupClose = heroPopup.querySelector('button');

  heroPopupClose.addEventListener('click', () => {
    heroPopup.style.display = 'none';
  });

  // const plan = document.querySelector('.plan');
  // planTabs = plan.querySelector('.plan__tabs').querySelectorAll('button');

  // planTabs.forEach((tab) => {
  //   tab.addEventListener('click', () => {
  //     planTabs.forEach((ostTab) => {
  //       ostTab.classList.remove('tab--active');
  //     });
  //     tab.classList.add('tab--active');
  //   });
  // });

  const modalForm = document.querySelector('.modal-form');
  const modalFormOpen = modalForm.querySelector('.modal-close');

  document.querySelectorAll('.open-form').forEach((button) => {
    button.addEventListener('click', () => {
      modal.classList.remove('modal--active');
      modalForm.classList.add('modal-form--active');
      document.querySelector('.overlay').style.display = 'block';
      document.body.style.overflow = 'hidden';
    });
  });

  modalFormOpen.addEventListener('click', () => {
    modalForm.classList.remove('modal-form--active');
    document.querySelector('.overlay').removeAttribute('style');
    document.body.removeAttribute('style');
  });

  let gallerySwiper;
  let thumbsSwiper;

  function updateSliders() {
    if (gallerySwiper) gallerySwiper.destroy(true, true);
    if (thumbsSwiper) thumbsSwiper.destroy(true, true);

    thumbsSwiper = new Swiper('.swiper__gallery', {
      spaceBetween: 10,
      slidesPerView: 'auto',
      freeMode: true,
      watchSlidesProgress: true,
    });

    gallerySwiper = new Swiper('.swiper__slider', {
      spaceBetween: 10,
      loop: true,

      thumbs: {
        swiper: thumbsSwiper,
      },
    });
  }

  let houses = catalog;

  const modal = document.querySelector('.modal');

  const modalName = modal.querySelector('.modal-name');
  const modalPrice = modal.querySelector('.modal-price');
  const modalDescription = modal.querySelector('.modal-description');

  const modalInfoList = modal.querySelector('.modal-info-list');
  const modalPlanList = modal.querySelector('.modal-plan-list');
  const modalPlanImg = modal.querySelector('.modal-plan-img');
  const modalPlanOpen = modal.querySelector('.modal-plan-open');
  // const modalPlus = modal.querySelector('.modal__plus');

  const sliderWrapper = modal.querySelector('.swiper__slider .swiper-wrapper');

  const galleryWrapper = modal.querySelector('.swiper__gallery .swiper-wrapper');

  function fillModal(id) {
    const house = houses.find((item) => item.id === id);

    if (!house) {
      console.error('Дом не найден:', id);
      return;
    }

    modalName.textContent = house.name;
    // modalPrice.textContent = `от ${house.price} руб.`;
    modalDescription.innerHTML = house.description;

    modalInfoList.innerHTML = `
    <li>
      <img src="./src/assets/img/catalog_card_info_1.svg" alt="">
      ${house.info.square}
    </li>

    <li>
      <img src="./src/assets/img/catalog_card_info_2.svg" alt="">
      ${house.info.room}
    </li>

    <li>
      <img src="./src/assets/img/catalog_card_info_3.svg" alt="">
      ${house.info.bathroom}
    </li>
  `;

    sliderWrapper.innerHTML = house.imgs
      .map(
        (src) => `
    <div class="swiper-slide">
      <img src="${src}" alt="${house.name}">
    </div>
  `,
      )
      .join('');

    galleryWrapper.innerHTML = house.imgs
      .map(
        (src) => `
    <div class="swiper-slide">
      <img src="${src}" alt="${house.name}">
    </div>
  `,
      )
      .join('');

    modalPlanList.innerHTML = house.plan
      .map(
        (room) => `
    <li>
      ${room.name}
      <strong>${room.square}</strong>
    </li>
  `,
      )
      .join('');

    const planImages = house.planImg;

    modalPlanImg.innerHTML = planImages
      .map(
        (src) => `
          <img src="${src}" alt="${house.name}">
      `,
      )
      .join('');

    modalPlanImg.onclick = () => {
      Fancybox.show(
        planImages.map((src, index) => ({
          src: src,
          type: 'image',
          caption: `${house.name} — этаж ${index + 1}`,
        })),
      );
    };

    modalPlanOpen.onclick = () => {
      Fancybox.show(
        planImages.map((src, index) => ({
          src: src,
          type: 'image',
          caption: `${house.name} — этаж ${index + 1}`,
        })),
      );
    };

    //   modalPlus.innerHTML = house.plus
    //     .map(
    //       (item) => `
    //   <div class="card">
    //     <div class="card__header">
    //       <img
    //         src="./src/assets/img/modal_plus_${item.flag ? 'on' : 'off'}.svg"
    //         alt=""
    //       >
    //       <h6>${item.name}</h6>
    //     </div>

    //     <p>${item.description}</p>
    //   </div>
    // `,
    //     )
    //     .join('');

    modal.classList.add('modal--active');
    document.querySelector('.overlay').style.display = 'block';
    document.body.style.overflow = 'hidden';

    updateSliders();
  }

  document.querySelectorAll('.open-modal').forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.info;

      fillModal(id);
    });
  });

  const closeModal = modal.querySelector('.modal-close');

  closeModal.addEventListener('click', () => {
    modal.classList.remove('modal--active');
    document.querySelector('.overlay').removeAttribute('style');
    document.body.removeAttribute('style');
  });

  document
    .querySelector('.popup-send')
    .querySelector('.modal-close')
    .addEventListener('click', () => {
      document.querySelector('.popup-send').classList.remove('popup-send--active');
    });

  document.querySelectorAll('input[type="tel"]').forEach((input) => {
    var mask = IMask(input, {
      mask: '+{7} (000) 000-00-00',
    });

    input.addEventListener('blur', function () {
      if (!mask.masked.isComplete) {
        mask.value = '';
      }
    });
  });
});
