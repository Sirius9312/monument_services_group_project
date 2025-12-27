class MonumentServicesGriup {
  currentIndexWorksCarousel = 0;
  endingIndexWorksCarousel = [...document.querySelectorAll('[data-js-works-carousel-item]')].length - (document.querySelector('[data-js-works-carousel-frame]').offsetWidth / document.querySelector('[data-js-works-carousel-item]').offsetWidth);
  worksStartX = 0;
  worksDeltaX = 0;
  worksIsDraging = false;

  currentIndexGalleryCarousel = 0;
  endingIndexGalleryCarousel = [...document.querySelectorAll('[data-js-gallery-carousel-item]')].length - (document.querySelector('[data-js-gallery-carousel-frame]').offsetWidth / document.querySelector('[data-js-gallery-carousel-item]').offsetWidth);
  galleryStartX = 0;
  galleryDeltaX = 0;
  galleryIsDraging = false;

  currentIndexReviewsCarousel = 0;
  endingIndexReviewsCarousel = [...document.querySelectorAll('[data-js-reviews-carousel-item]')].length - (document.querySelector('[data-js-reviews-carousel-frame]').offsetWidth / document.querySelector('[data-js-reviews-carousel-item]').offsetWidth);
  reviewsStartX = 0;
  reviewsDeltaX = 0;
  reviewsIsDraging = false;

  leftX = 0;

  constructor () {
    //start position works carousel
    document.querySelector('[data-js-current-index-works-carousel]').innerText = this.currentIndexWorksCarousel + (document.querySelector('[data-js-works-carousel-frame]').offsetWidth / document.querySelector('[data-js-works-carousel-item]').offsetWidth);
    document.querySelector('[data-js-ending-index-works-carousel]').innerText = [...document.querySelectorAll('[data-js-works-carousel-item]')].length;

    //bottom mini button of gallery carousel
    this.#createGalleryBottomMiniButtons();

    document.querySelector('[data-js-current-index-reviews-carousel]').innerText = this.currentIndexReviewsCarousel + 1;
    document.querySelector('[data-js-ending-index-reviews-carousel]').innerText = this.endingIndexReviewsCarousel + 1;

    this.#hideCarouselButtons();
    this.bindEvents();
  }

  //MEDIA QUERIES METHODS
  onMobileMedia(e) {
    if (e.matches) {
      this.#hideCarouselButtons();
      this.#updateWorkingCarousel();
      this.#updateGalleryCarousel();
      this.#updateReviewsCarousel();
    }
  }

  onTabletMedia(e) {
    if (e.matches) {
      this.#hideCarouselButtons();
      this.#updateWorkingCarousel();
      this.#updateGalleryCarousel();
      this.#updateReviewsCarousel();
    }
  }

  onDesktopMedia(e) {
    if (e.matches) {
      this.#hideCarouselButtons();
      this.#updateWorkingCarousel();
      this.#updateGalleryCarousel();
      this.#updateReviewsCarousel();
    }
  }

  onClick (e) {
    //#region 1) OPEN CLOSE BURGER MENU
    if (e.target.matches('[data-js-open-close-burger-menu]')) {
      this.#openCloseBurgerMenu('toggle');
    }
    //#endregion

    //#region 2) CLOSE BURGER MENU AFTER CLICK ON LINK OR Book now BUTTON
    if (e.target.matches('[data-js-burger-menu-book-now-button]') || e.target.matches('[data-js-burger-menu-link]')) {
      this.#openCloseBurgerMenu('remove');
    }
    //#endregion

    //#region 3) OPEN AND CLOSE FAQ ANSWERS
    // a) OPEN AFTER CLICK ON ARROW
    if (e.target.matches('[data-js-button-open-close-answer]') && e.target.closest('[data-js-question-container]')) {
      this.#openCloseFaq(
        e.target,
        e.target.closest('[data-js-question-container]'),
        e.target.closest('[data-js-question-container]').querySelector('[data-js-answer]')
      );
    }

    // b) OPEN AFTER CLICK ON TITLE QUESTION
    if (e.target.matches('[data-js-question]') && e.target.closest('[data-js-question-container]')) {
      this.#openCloseFaq(
        e.target.closest('[data-js-question-container]').querySelector('[data-js-button-open-close-answer]'),
        e.target.closest('[data-js-question-container]'),
        e.target.closest('[data-js-question-container]').querySelector('[data-js-answer]')
      );
    }

    // c) OPEN AFTER CLICK ON ELIPSE TITLE QUESTION
    if (e.target.matches('[data-js-faq-elipse]') && e.target.closest('[data-js-question-container]')) {
      this.#openCloseFaq(
        e.target.closest('[data-js-question-container]').querySelector('[data-js-button-open-close-answer]'),
        e.target.closest('[data-js-question-container]'),
        e.target.closest('[data-js-question-container]').querySelector('[data-js-answer]')
      );
    }

    // d) OPEN AFTER CLICK ON CONTAINER
    if (e.target.matches('[data-js-question-container]')) {
      this.#openCloseFaq(
        e.target.querySelector('[data-js-button-open-close-answer]'),
        e.target,
        e.target.querySelector('[data-js-answer]')
      );
    }

    // e) CLOSE ANSWER AFTER CLICK ON ANSWER
    if (e.target.matches('[data-js-answer]') && e.target.closest('[data-js-question-container]')) {
      e.target.closest('[data-js-question-container]').querySelector('[data-js-button-open-close-answer]').classList.remove('icon--close-answer');
      e.target.closest('[data-js-question-container]').querySelector('[data-js-button-open-close-answer]').classList.add('icon--open-answer');

      e.target.closest('[data-js-question-container]').classList.remove('faq__question-container--active');

      e.target.style.padding = '0';
      e.target.style.height = null;
    }
    //#endregion

    //#region 4) MOVING CAROUSELS WITH BUTTONS
    // a) WORKS CAROUSEL
    //LEFT BUTTON
    if (e.target.matches('[data-js-works-carousel-left-button]') && e.target.closest('[data-js-works]')) {
      if (this.currentIndexWorksCarousel === 0) return;

      this.currentIndexWorksCarousel--;

      document.querySelector('[data-js-current-index-works-carousel]').innerText = this.currentIndexWorksCarousel + (document.querySelector('[data-js-works-carousel-frame]').offsetWidth / document.querySelector('[data-js-works-carousel-item]').offsetWidth);
      document.querySelector('[data-js-ending-index-works-carousel]').innerText = [...document.querySelectorAll('[data-js-works-carousel-item]')].length;

      this.#movingCarousel(
        e.target.closest('[data-js-works]').querySelector('[data-js-works-carousel-list]'),
        e.target.closest('[data-js-works]').querySelector('[data-js-works-carousel-item]').offsetWidth,
        this.currentIndexWorksCarousel,
      );
    }

    //RIGHT BUTTON
    if (e.target.matches('[data-js-works-carousel-right-button]') && e.target.closest('[data-js-works]')) {
      if (this.currentIndexWorksCarousel === this.endingIndexWorksCarousel) return;

      this.currentIndexWorksCarousel++;

      document.querySelector('[data-js-current-index-works-carousel]').innerText = this.currentIndexWorksCarousel + (document.querySelector('[data-js-works-carousel-frame]').offsetWidth / document.querySelector('[data-js-works-carousel-item]').offsetWidth);
      document.querySelector('[data-js-ending-index-works-carousel]').innerText = [...document.querySelectorAll('[data-js-works-carousel-item]')].length;

      this.#movingCarousel(
        e.target.closest('[data-js-works]').querySelector('[data-js-works-carousel-list]'),
        e.target.closest('[data-js-works]').querySelector('[data-js-works-carousel-item]').offsetWidth,
        this.currentIndexWorksCarousel,
      );
    }

    // b) GALLERY CAROUSEL
    //MINI BUTTONS IN BOTTOM
    if (e.target.matches('[data-js-mini-gallery-carousel-button]') && e.target.closest('[data-js-gallery]')) {
      [...e.target.closest('[data-js-gallery]').querySelectorAll('[data-js-mini-gallery-carousel-button]')].forEach(item => item.classList.remove('gallery__carousel-bottom-button--active'));

      e.target.classList.add('gallery__carousel-bottom-button--active');

      this.currentIndexGalleryCarousel = [...e.target.closest('[data-js-gallery]').querySelectorAll('[data-js-mini-gallery-carousel-button]')].findIndex(button => button.classList.contains('gallery__carousel-bottom-button--active'));

      this.#movingCarousel(
        e.target.closest('[data-js-gallery]').querySelector('[data-js-gallery-carousel-list]'),
        e.target.closest('[data-js-gallery]').querySelector('[data-js-gallery-carousel-item]').offsetWidth,
        this.currentIndexGalleryCarousel,
      );
    }

    //LEFT BUTTON
    if ((e.target.matches('[data-js-gallery-carousel-left-button]') || e.target.matches('[data-js-gallery-carousel-left-icon]')) && e.target.closest('[data-js-gallery]')) {
      if (this.currentIndexGalleryCarousel === 0) return;

      this.currentIndexGalleryCarousel--;

      [...e.target.closest('[data-js-gallery]').querySelectorAll('[data-js-mini-gallery-carousel-button]')].forEach(button => button.classList.remove('gallery__carousel-bottom-button--active'));
      [...e.target.closest('[data-js-gallery]').querySelectorAll('[data-js-mini-gallery-carousel-button]')].forEach((button, index) => {
        if (index === this.currentIndexGalleryCarousel) {
          button.classList.add('gallery__carousel-bottom-button--active');
        }
      });

      this.#movingCarousel(
        e.target.closest('[data-js-gallery]').querySelector('[data-js-gallery-carousel-list]'),
        e.target.closest('[data-js-gallery]').querySelector('[data-js-gallery-carousel-item]').offsetWidth,
        this.currentIndexGalleryCarousel,
      );
    }

    //RIGHT BUTTON
    if ((e.target.matches('[data-js-gallery-carousel-right-button]') || e.target.matches('[data-js-gallery-carousel-right-icon]')) && e.target.closest('[data-js-gallery]')) {
      if (this.currentIndexGalleryCarousel === this.endingIndexGalleryCarousel) return;

      this.currentIndexGalleryCarousel++;

      [...e.target.closest('[data-js-gallery]').querySelectorAll('[data-js-mini-gallery-carousel-button]')].forEach(button => button.classList.remove('gallery__carousel-bottom-button--active'));
      [...e.target.closest('[data-js-gallery]').querySelectorAll('[data-js-mini-gallery-carousel-button]')].forEach((button, index) => {
        if (index === this.currentIndexGalleryCarousel) {
          button.classList.add('gallery__carousel-bottom-button--active');
        }
      });

      this.#movingCarousel(
        e.target.closest('[data-js-gallery]').querySelector('[data-js-gallery-carousel-list]'),
        e.target.closest('[data-js-gallery]').querySelector('[data-js-gallery-carousel-item]').offsetWidth,
        this.currentIndexGalleryCarousel,
      );
    }

    // c) REVIEWS CAROUSEL
    //LEFT BUTTON
    if (e.target.matches('[data-js-reviews-carousel-left-button]') && e.target.closest('[data-js-reviews]')) {
      if (this.currentIndexReviewsCarousel === 0) return;

      this.currentIndexReviewsCarousel--;

      e.target.closest('[data-js-reviews]').querySelector('[data-js-current-index-reviews-carousel]').innerText = this.currentIndexReviewsCarousel + 1;
      e.target.closest('[data-js-reviews]').querySelector('[data-js-ending-index-reviews-carousel]').innerText = this.endingIndexReviewsCarousel + 1;

      this.#movingCarousel(
        e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-carousel-list]'),
        e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-carousel-item]').offsetWidth,
        this.currentIndexReviewsCarousel,
      );
    }

    //RIGHT BUTTON
    if (e.target.matches('[data-js-reviews-carousel-right-button]') && e.target.closest('[data-js-reviews]')) {
      if (this.currentIndexReviewsCarousel === this.endingIndexReviewsCarousel) return;

      this.currentIndexReviewsCarousel++;

      e.target.closest('[data-js-reviews]').querySelector('[data-js-current-index-reviews-carousel]').innerText = this.currentIndexReviewsCarousel + 1;
      e.target.closest('[data-js-reviews]').querySelector('[data-js-ending-index-reviews-carousel]').innerText = this.endingIndexReviewsCarousel + 1;

      this.#movingCarousel(
        e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-carousel-list]'),
        e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-carousel-item]').offsetWidth,
        this.currentIndexReviewsCarousel,
      );
    }
    //#endregion
  }

  //#region 6) MOVE CAROUSELS USING SWIPE
  onTouchStart (e) {
    if (e.target.closest('[data-js-works-carousel-list]')) {
      this.worksStartX = e.touches[0].clientX;
      this.worksIsDraging = true;
      e.target.closest('[data-js-works-carousel-list]').style.transition = 'none';
    }

    if (e.target.closest('[data-js-gallery-carousel-list]')) {
      this.galleryStartX = e.touches[0].clientX;
      this.galleryIsDraging = true;
      e.target.closest('[data-js-gallery-carousel-list]').style.transition = 'none';
    }

    if (e.target.closest('[data-js-reviews-carousel-list]')) {
      this.reviewsStartX = e.touches[0].clientX;
      this.reviewsIsDraging = true;
      e.target.closest('[data-js-reviews-carousel-list]').style.transition = 'none';
    }
  }

  onTouchMove (e) {
    if (e.target.closest('[data-js-works-carousel-list]')) {
      if (!this.worksIsDraging) return;

      let moveX = e.touches[0].clientX;
      this.worksDeltaX = moveX - this.worksStartX;

      let translate = -this.currentIndexWorksCarousel * e.target.closest('[data-js-works-carousel-list]').querySelector('[data-js-works-carousel-item]').offsetWidth + this.worksDeltaX;

      e.target.closest('[data-js-works-carousel-list]').style.transform = `translateX(${translate}px)`;
    }

    if (e.target.closest('[data-js-gallery-carousel-list]')) {
      if (!this.galleryIsDraging) return;

      let moveX = e.touches[0].clientX;
      this.galleryDeltaX = moveX - this.galleryStartX;

      let translate = -this.currentIndexGalleryCarousel * e.target.closest('[data-js-gallery-carousel-list]').querySelector('[data-js-gallery-carousel-item]').offsetWidth + this.galleryDeltaX;

      e.target.closest('[data-js-gallery-carousel-list]').style.transform = `translateX(${translate}px)`;
    }

    if (e.target.closest('[data-js-reviews-carousel-list]')) {
      if (!this.reviewsIsDraging) return;

      let moveX = e.touches[0].clientX;
      this.reviewsDeltaX = moveX - this.reviewsStartX;

      let translate = -this.currentIndexReviewsCarousel * e.target.closest('[data-js-reviews-carousel-list]').querySelector('[data-js-reviews-carousel-item]').offsetWidth + this.reviewsDeltaX;

      e.target.closest('[data-js-reviews-carousel-list]').style.transform = `translateX(${translate}px)`;
    }
  }

  onTouchEnd (e) {
    if (e.target.closest('[data-js-works-carousel-list]')) {
      this.worksIsDraging = false;
      e.target.closest('[data-js-works-carousel-list]').style.transition = 'transform 0.3s ease';

      if (Math.abs(this.worksDeltaX) > 50) {
        if (this.worksDeltaX < 0 && this.currentIndexWorksCarousel < this.endingIndexWorksCarousel) {
          this.currentIndexWorksCarousel++;
        }

        if (this.worksDeltaX > 0 && this.currentIndexWorksCarousel > 0) {
          this.currentIndexWorksCarousel--;
        }
      }

      document.querySelector('[data-js-current-index-works-carousel]').innerText = this.currentIndexWorksCarousel + (document.querySelector('[data-js-works-carousel-frame]').offsetWidth / document.querySelector('[data-js-works-carousel-item]').offsetWidth);
      document.querySelector('[data-js-ending-index-works-carousel]').innerText = [...document.querySelectorAll('[data-js-works-carousel-item]')].length;

      this.#movingCarousel(
        e.target.closest('[data-js-works-carousel-list]'),
        e.target.closest('[data-js-works-carousel-list]').querySelector('[data-js-works-carousel-item]').offsetWidth,
        this.currentIndexWorksCarousel,
      );
    }

    if (e.target.closest('[data-js-gallery-carousel-list]')) {
      this.galleryIsDraging = false;
      e.target.closest('[data-js-gallery-carousel-list]').style.transition = 'transform 0.3s ease';

      if (Math.abs(this.galleryDeltaX) > 50) {
        if (this.galleryDeltaX < 0 && this.currentIndexGalleryCarousel < this.endingIndexGalleryCarousel) {
          this.currentIndexGalleryCarousel++;
        }

        if (this.galleryDeltaX > 0 && this.currentIndexGalleryCarousel > 0) {
          this.currentIndexGalleryCarousel--;
        }
      }

      [...document.querySelectorAll('[data-js-mini-gallery-carousel-button]')].forEach(button => button.classList.remove('gallery__carousel-bottom-button--active'));
      [...document.querySelectorAll('[data-js-mini-gallery-carousel-button]')].forEach((button, index) => {
        if (index === this.currentIndexGalleryCarousel) {
          button.classList.add('gallery__carousel-bottom-button--active');
        }
      })

      this.#movingCarousel(
        e.target.closest('[data-js-gallery-carousel-list]'),
        e.target.closest('[data-js-gallery-carousel-list]').querySelector('[data-js-gallery-carousel-item]').offsetWidth,
        this.currentIndexGalleryCarousel,
      );
    }

    if (e.target.closest('[data-js-reviews-carousel-list]')) {
      this.reviewsIsDraging = false;
      e.target.closest('[data-js-reviews-carousel-list]').style.transition = 'transform 0.3s ease';

      if (Math.abs(this.reviewsDeltaX) > 50) {
        if (this.reviewsDeltaX < 0 && this.currentIndexReviewsCarousel < this.endingIndexReviewsCarousel) {
          this.currentIndexReviewsCarousel++;
        }

        if (this.reviewsDeltaX > 0 && this.currentIndexReviewsCarousel > 0) {
          this.currentIndexReviewsCarousel--;
        }
      }

      document.querySelector('[data-js-current-index-reviews-carousel]').innerText = this.currentIndexReviewsCarousel + 1;
      document.querySelector('[data-js-ending-index-reviews-carousel]').innerText = this.endingIndexReviewsCarousel + 1;

      this.#movingCarousel(
        e.target.closest('[data-js-reviews-carousel-list]'),
        e.target.closest('[data-js-reviews-carousel-list]').querySelector('[data-js-reviews-carousel-item]').offsetWidth,
        this.currentIndexReviewsCarousel,
      );
    }
  }
  //#endregion

  //#region METHODS
  #openCloseBurgerMenu (methodString) {
    document.querySelector('[data-js-html-page]').classList[methodString]('page--hidden');
    document.querySelector('[data-js-burger-menu]').classList[methodString]('page__burger-menu--open');
  }

  #openCloseFaq (openCloseButton, questionContainer, answer) {
    if (openCloseButton.classList.contains('icon--close-answer')) {
      openCloseButton.classList.remove('icon--close-answer');
      openCloseButton.classList.add('icon--open-answer');

      questionContainer.classList.toggle('faq__question-container--active');

      answer.style.padding = '0';
      answer.style.height = null;
    } else {
      openCloseButton.classList.remove('icon--open-answer');
      openCloseButton.classList.add('icon--close-answer');

      questionContainer.classList.toggle('faq__question-container--active');

      answer.style.padding = '9px 0 0';
      answer.style.height = answer.scrollHeight + 'px';
    }
  }

  #updateWorkingCarousel() {
    this.currentIndexWorksCarousel = 0;
    this.endingIndexWorksCarousel = [...document.querySelectorAll('[data-js-works-carousel-item]')].length - (document.querySelector('[data-js-works-carousel-frame]').offsetWidth / document.querySelector('[data-js-works-carousel-item]').offsetWidth);

    document.querySelector('[data-js-current-index-works-carousel]').innerText = this.currentIndexWorksCarousel + (document.querySelector('[data-js-works-carousel-frame]').offsetWidth / document.querySelector('[data-js-works-carousel-item]').offsetWidth);
    document.querySelector('[data-js-ending-index-works-carousel]').innerText = [...document.querySelectorAll('[data-js-works-carousel-item]')].length;

    this.#movingCarousel(
      document.querySelector('[data-js-works-carousel-list]'),
      document.querySelector('[data-js-works-carousel-item]').offsetWidth,
      this.currentIndexWorksCarousel,
    );
  }

  #updateGalleryCarousel() {
    this.currentIndexGalleryCarousel = 0;
    this.endingIndexGalleryCarousel = [...document.querySelectorAll('[data-js-gallery-carousel-item]')].length - (document.querySelector('[data-js-gallery-carousel-frame]').offsetWidth / document.querySelector('[data-js-gallery-carousel-item]').offsetWidth);

    [...document.querySelectorAll('[data-js-mini-gallery-carousel-button]')].forEach(button => button.remove());

    this.#createGalleryBottomMiniButtons();

    this.#movingCarousel(
      document.querySelector('[data-js-gallery-carousel-list]'),
      document.querySelector('[data-js-gallery-carousel-item]').offsetWidth,
      this.currentIndexGalleryCarousel,
    );
  }

  #createGalleryBottomMiniButtons() {
    [...document.querySelectorAll('[data-js-gallery-carousel-item]')].forEach((_, index) => {
      let button = document.createElement('button');
      button.type = 'button';
      button.className = (index === 0)
        ? "gallery__carousel-bottom-button gallery__carousel-bottom-button--active"
        : "gallery__carousel-bottom-button";
      button.dataset.jsMiniGalleryCarouselButton = '';
      
      document.querySelector('[data-js-mini-buttons-gallery-carousel]').append(button);
    })
  }

  #updateReviewsCarousel () {
    this.currentIndexReviewsCarousel = 0;
    this.endingIndexReviewsCarousel = [...document.querySelectorAll('[data-js-reviews-carousel-item]')].length - (document.querySelector('[data-js-reviews-carousel-frame]').offsetWidth / document.querySelector('[data-js-reviews-carousel-item]').offsetWidth);

    document.querySelector('[data-js-current-index-reviews-carousel]').innerText = this.currentIndexReviewsCarousel + 1;
    document.querySelector('[data-js-ending-index-reviews-carousel]').innerText = this.endingIndexReviewsCarousel + 1;

    this.#movingCarousel(
      document.querySelector('[data-js-reviews-carousel-list]'),
      document.querySelector('[data-js-reviews-carousel-item]').offsetWidth,
      this.currentIndexReviewsCarousel,
    );
  }

  #hideCarouselButtons () {
    if ([...document.querySelectorAll('[data-js-works-carousel-item]')].length <= (document.querySelector('[data-js-works-carousel-frame]').offsetWidth / document.querySelector('[data-js-works-carousel-item]').offsetWidth)) {
      document.querySelector('[data-js-works-carousel-buttons]').classList.add('carousel-buttons--hidden');
    } else {
      document.querySelector('[data-js-works-carousel-buttons]').classList.remove('carousel-buttons--hidden');
    }


    if ([...document.querySelectorAll('[data-js-gallery-carousel-item]')].length <= (document.querySelector('[data-js-gallery-carousel-frame]').offsetWidth / document.querySelector('[data-js-gallery-carousel-item]').offsetWidth)) {
      document.querySelector('[data-js-gallery-carousel-left-button]').classList.add('gallery__button--hidden');
      document.querySelector('[data-js-gallery-carousel-right-button]').classList.add('gallery__button--hidden');
      document.querySelector('[data-js-mini-buttons-gallery-carousel]').classList.add('gallery__carousel-bottom-buttons--hidden');
    } else {
      document.querySelector('[data-js-gallery-carousel-left-button]').classList.remove('gallery__button--hidden');
      document.querySelector('[data-js-gallery-carousel-right-button]').classList.remove('gallery__button--hidden');
      document.querySelector('[data-js-mini-buttons-gallery-carousel]').classList.remove('gallery__carousel-bottom-buttons--hidden');
    }

    if ([...document.querySelectorAll('[data-js-reviews-carousel-item]')].length <= (document.querySelector('[data-js-reviews-carousel-frame]').offsetWidth / document.querySelector('[data-js-reviews-carousel-item]').offsetWidth)) {
      document.querySelector('[data-js-reviews-carousel-buttons]').classList.add('carousel-buttons--hidden');
    } else {
      document.querySelector('[data-js-reviews-carousel-buttons]').classList.remove('carousel-buttons--hidden');
    }
  }

  #movingCarousel(carouselList, carouselItemWidth, currentIndex) {
    carouselList.style.transform = `translateX(-${currentIndex * carouselItemWidth}px)`;
  }

  animationIteration () {
    let newItem = [...document.querySelectorAll('[data-js-run-line-item]')][0].cloneNode(true);

    [...document.querySelectorAll('[data-js-run-line-item]')][0].remove();

    document.querySelector('[data-js-run-line-list]').append(newItem);
  }
  //#endregion

  //EVENTS METHOD

  bindEvents () {
    document.addEventListener('click', (e) => this.onClick(e));
    document.addEventListener('touchstart', (e) => this.onTouchStart(e), {passive: false});
    document.addEventListener('touchmove', (e) => this.onTouchMove(e), {passive: false});
    document.addEventListener('touchend', (e) => this.onTouchEnd(e), {passive: false});
    document.querySelector('.run-line__list').addEventListener('animationiteration', () => this.animationIteration())

    window.matchMedia('(min-width: 475px) and (max-width: 959px)').addEventListener('change', (e) => this.onMobileMedia(e));
    window.matchMedia('(min-width: 960px) and (max-width: 1469px)').addEventListener('change', (e) => this.onTabletMedia(e));
    window.matchMedia('(min-width: 1470px)').addEventListener('change', (e) => this.onDesktopMedia(e));
  }
}

new MonumentServicesGriup();
