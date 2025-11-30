document.addEventListener('DOMContentLoaded', () => {

    // Function to generate a product card
    const createProductCard = (product) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <a href="product-detail.html?id=${product.id}">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">$${product.price.toFixed(2)}</p>
            </a>
            <button class="btn" data-product-id="${product.id}">Add to Cart</button>
        `;
        return card;
    };

    // Code for the main index page
    if (document.querySelector('#featured-products')) {
        const featuredGrid = document.querySelector('#featured-products .product-grid');
        const bestSellersGrid = document.querySelector('#best-sellers .product-grid');

        const featuredProducts = products.filter(p => p.category === 'featured');
        const bestSellerProducts = products.filter(p => p.category === 'best-seller');

        featuredProducts.forEach(product => {
            featuredGrid.appendChild(createProductCard(product));
        });

        bestSellerProducts.forEach(product => {
            bestSellersGrid.appendChild(createProductCard(product));
        });
    }

    // Code for the shop page
    if (document.querySelector('#shop-product-grid')) {
        const shopGrid = document.querySelector('#shop-product-grid');
        products.forEach(product => {
            shopGrid.appendChild(createProductCard(product));
        });
    }

    // Code for the product detail page
    if (document.querySelector('#product-detail-container')) {
        const container = document.querySelector('#product-detail-container');
        const urlParams = new URLSearchParams(window.location.search);
        const productId = parseInt(urlParams.get('id'));
        const product = products.find(p => p.id === productId);

        if (product) {
            container.innerHTML = `
                <div class="product-detail">
                    <div class="product-detail-image">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="product-detail-info">
                        <h1>${product.name}</h1>
                        <p class="price">$${product.price.toFixed(2)}</p>
                        <p>${product.description}</p>
                        <button class="btn" data-product-id="${product.id}">Add to Cart</button>
                        <a href="index.html" class="btn">Back to Shop</a>
                    </div>
                </div>
            `;
        } else {
            container.innerHTML = '<h2>Product not found</h2>';
        }
    }


    // Sticky Header
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('nav ul a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href;
                if(targetId && targetId !== '#') {
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        targetElement.scrollIntoView({
                            behavior: 'smooth'
                        });
                    }
                }
            }
        });
    });

    // Back to top button functionality
    const backToTopButton = document.querySelector('.back-to-top');
    if(backToTopButton) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        });

        backToTopButton.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // "Add to Cart" alert and counter
    let itemCount = 0;
    const cartCount = document.querySelector('.cart span');
    
    document.body.addEventListener('click', event => {
        if (event.target.matches('.btn[data-product-id]')) {
            alert('Added to cart!');
            itemCount++;
            if(cartCount) {
                cartCount.textContent = itemCount;
            }
        }
    });

    // Scroll animation for product and category cards
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, {
        threshold: 0.1
    });

    const animatedElements = document.querySelectorAll('.product-card, .category-card');
    animatedElements.forEach((el) => observer.observe(el));

});