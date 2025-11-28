/**
* Template Name: Yummy
* Template URL: https://bootstrapmade.com/yummy-bootstrap-restaurant-website-template/
* Updated: Aug 07 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

document.addEventListener('DOMContentLoaded', () => {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  mobileNavToggleBtn.addEventListener('click', mobileNavToogle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

    /**
   * Cart functionality
   */
  const cart = [];
  const cartItemsContainer = document.getElementById('cart-items');
  const cartCountSpan = document.getElementById('cart-count'); // อาจไม่มี element นี้ก็ได้
  const checkoutButton = document.querySelector('#cartModal .btn-primary'); // Select the Checkout button
  const cartTotalContainer = document.getElementById('cart-total');

  function updateCartCount() {
    // ถ้าไม่มี badge นับจำนวน cart ก็ไม่ต้องทำอะไร ป้องกัน error เวลาไม่มี #cart-count บนหน้า
    if (!cartCountSpan) return;

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountSpan.innerText = totalItems;
    if (totalItems > 0) {
      cartCountSpan.classList.remove('d-none'); // Show the badge
    } else {
      cartCountSpan.classList.add('d-none'); // Hide the badge
    }
  }

  function updateCartModal() {
    if (!cartItemsContainer || !cartTotalContainer) return;

    // Clear current items
    cartItemsContainer.innerHTML = '';

    let totalPrice = 0;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<p>ตะกร้าของคุณว่างเปล่า</p>';
    } else {
      cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.classList.add('cart-item', 'd-flex', 'justify-content-between', 'align-items-center', 'mb-2');
        cartItem.innerHTML = `
          <div>
            <h6 class="mb-0">${item.name}</h6>
            <small>จำนวน: ${item.quantity}</small>
          </div>
          <div>
            <span>${itemTotal.toLocaleString()} บาท</span>
          </div>
        `;
        cartItemsContainer.appendChild(cartItem);
      });
    }

    cartTotalContainer.innerText = totalPrice.toLocaleString() + ' บาท';
  }

  // Function to add item to cart
  function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ name, price, quantity: 1 });
    }
    updateCartCount();
    updateCartModal();
  }

  // Attach event listeners to "Add to Cart" buttons
  const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
  addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
      const menuItem = button.closest('.menu-item');
      const name = menuItem.querySelector('h4').innerText;
      const price = parseFloat(menuItem.dataset.price);
      addToCart(name, price);
    });
  });

  // Initialize cart modal when opened
  const cartModal = document.getElementById('cartModal');
  if (cartModal) {
    cartModal.addEventListener('show.bs.modal', () => {
      updateCartModal();
    });
  }

  // Checkout button functionality
  if (checkoutButton) {
    checkoutButton.addEventListener('click', () => {
      if (cart.length > 0) {
        alert('คุณทำรายการสั่งซื้อสำเร็จ'); // Your order has been placed successfully
        cart.length = 0; // Clear the cart
        updateCartModal(); // Update modal to show empty cart
        updateCartCount(); // Update cart count to 0
        // Optionally, close the modal here
        const modalInstance = bootstrap.Modal.getInstance(cartModal);
        if (modalInstance) {
          modalInstance.hide();
        }
      } else {
        alert('Your cart is empty. Please add items before checking out.');
      }
    });
  }

  // ตอนโหลดหน้า ถ้ามี cart-count ค่อยเรียก ไม่งั้นจะ error
  if (cartCountSpan) {
    updateCartCount(); // Initialize cart count on page load
  }


  // Checkout button functionality
  if (checkoutButton) {
    checkoutButton.addEventListener('click', () => {
      if (cart.length > 0) {
        alert('คุณทำรายการสั่งซื้อสำเร็จ'); // Your order has been placed successfully
        cart.length = 0; // Clear the cart
        updateCartModal(); // Update modal to show empty cart
        updateCartCount(); // Update cart count to 0
        // Optionally, close the modal here
        const modalInstance = bootstrap.Modal.getInstance(cartModal);
        if (modalInstance) {
          modalInstance.hide();
        }
      } else {
        alert('Your cart is empty. Please add items before checking out.');
      }
    });
  }

  updateCartCount(); // Initialize cart count on page load

  // Food Detail Modal Logic
  const detailButtons = document.querySelectorAll('.details-btn');
  const foodDetailModal = new bootstrap.Modal(document.getElementById('foodDetailModal'));
  const foodDetailModalBody = document.getElementById('foodDetailModalBody');
  const foodDetailModalLabel = document.getElementById('foodDetailModalLabel');

  detailButtons.forEach(button => {
    button.addEventListener('click', (event) => {
      const menuItem = event.target.closest('.menu-item');
      const name = menuItem.querySelector('h4').innerText;
      const ingredients = menuItem.dataset.ingredients;
      const taste = menuItem.dataset.taste;

      foodDetailModalLabel.innerText = name;
      foodDetailModalBody.innerHTML = `
        <p><strong>ส่วนประกอบ:</strong> ${ingredients}</p>
        <p><strong>รสชาติ:</strong> ${taste}</p>
      `;

      foodDetailModal.show();
    });
  });

  let isNavigatingFromMenu = false;

  // Listen for clicks on the dropdown menu links
  document.querySelectorAll('.navmenu .dropdown ul a').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      let hash = this.hash;
      const tabTrigger = document.querySelector(`.nav-tabs a[data-bs-target="${hash}"]`);

      if (tabTrigger) {
        isNavigatingFromMenu = true; // Set flag before showing tab
        const tab = new bootstrap.Tab(tabTrigger);
        tab.show();
      }
    });
  });

  // Listen for the 'shown.bs.tab' event which fires after a tab is shown
  const menuSection = document.querySelector('#menu');
  if (menuSection) {
    const menuTabs = menuSection.querySelectorAll('a[data-bs-toggle="tab"]');
    menuTabs.forEach(tab => {
      tab.addEventListener('shown.bs.tab', event => {
        // Only scroll if the navigation was initiated by our dropdown menu click
        if (isNavigatingFromMenu) {
          const scrollMarginTop = parseInt(getComputedStyle(menuSection).scrollMarginTop, 10) || 0;
          window.scrollTo({
            top: menuSection.offsetTop - scrollMarginTop,
            behavior: 'smooth'
          });
          isNavigatingFromMenu = false; // Reset the flag
        }
      });
    });
  }

  // Handle direct navigation to a hash link on page load
  window.addEventListener('load', () => {
    if (window.location.hash) {
      const tabTrigger = document.querySelector(`.nav-tabs a[data-bs-target="${window.location.hash}"]`);
      if (tabTrigger) {
        const tab = new bootstrap.Tab(tabTrigger);
        tab.show();

        // On load, we should always scroll to the menu
        setTimeout(() => {
          if (menuSection) {
            const scrollMarginTop = parseInt(getComputedStyle(menuSection).scrollMarginTop, 10) || 0;
            window.scrollTo({
              top: menuSection.offsetTop - scrollMarginTop,
              behavior: 'smooth'
            });
          }
        }, 300); // Increased delay for page load
      }
    }
  });

});