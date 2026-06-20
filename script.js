// Data produk (18 produk total)
const allProducts = [
    { id: 1, name: "Gula Pasir 1kg", price: 15000, category: "makanan", image: "assets/Gula pasir.jpg" },
    { id: 2, name: "Kopi Bubuk 200g", price: 22000, category: "makanan", image: "assets/kopi.jpg" },
    { id: 3, name: "Susu UHT 1L", price: 18000, category: "makanan", image: "assets/susu uht.jpg" },
    { id: 4, name: "Mie Instan (Dus)", price: 110000, category: "makanan", image: "assets/mie.jpg" },
    { id: 5, name: "Deterjen Cair 1L", price: 35000, category: "rumah", image: "assets/deterjen cair.jpg" },
    { id: 6, name: "Shampo Anti Ketombe", price: 28000, category: "perawatan", image: "assets/sampo.jpg" },
    { id: 7, name: "Beras Premium 5kg", price: 65000, category: "makanan", image: "assets/beras.jpg" },
    { id: 8, name: "Minyak Goreng 2L", price: 38000, category: "makanan", image: "assets/minyak.jpg" },
    { id: 9, name: "Sabun Mandi Cair", price: 25000, category: "perawatan", image: "assets/sabun cair.jpg" },
    { id: 10, name: "Pembersih Lantai 1L", price: 32000, category: "rumah", image: "assets/pembersih lantai.jpg" },
    { id: 11, name: "Pasta Gigi 190g", price: 18000, category: "perawatan", image: "assets/odol.jpg" },
    { id: 12, name: "Teh Celup 25pcs", price: 12000, category: "makanan", image: "assets/teh.jpg" },
    { id: 13, name: "Saus Tomat 600ml", price: 22000, category: "makanan", image: "assets/saus.jpg" },
    { id: 14, name: "Pewangi Pakaian 800ml", price: 28000, category: "rumah", image: "assets/pewangi pakaian.jpg" },
    { id: 15, name: "Sikat Gigi", price: 15000, category: "perawatan", image: "assets/sikat gigi.png" },
    { id: 16, name: "Kecap Manis 600ml", price: 25000, category: "makanan", image: "assets/kecap.jpg" },
    { id: 17, name: "Pembersih Kaca 500ml", price: 20000, category: "rumah", image: "assets/pembersih kaca.jpg" },
    { id: 18, name: "Deodoran 50ml", price: 35000, category: "perawatan", image: "assets/deodoran.jpg" }
];

let currentCategory = 'all';
let currentPage = 1;
const productsPerPage = 6;

// Format harga ke Rupiah
function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(angka);
}

// Generate produk cards
function generateProducts(products) {
    const productGrid = document.getElementById('productGrid');
    if (!productGrid) return;

    let htmlContent = '';
    products.forEach((prod) => {
        htmlContent += `
            <div class="col-md-4 col-sm-6">
                <div class="produk-card h-100">
                    <img src="${prod.image}" class="produk-img" alt="${prod.name}" 
                         onerror="this.src='https://placehold.co/400x250/e9ecef/495057?text=Gambar+Tidak+Tersedia'">
                    <div class="card-body text-center">
                        <h5 class="card-title fw-bold">${prod.name}</h5>
                        <p class="card-text text-danger fw-bold">${formatRupiah(prod.price)}</p>
                        <button class="btn btn-pink w-100" onclick="alert('Produk ditambahkan ke keranjang!')">Beli</button>
                    </div>
                </div>
            </div>
        `;
    });

    productGrid.innerHTML = htmlContent;
}

// Generate pagination
function generatePagination(totalProducts) {
    const pagination = document.getElementById('pagination');
    if (!pagination) return;

    const totalPages = Math.ceil(totalProducts / productsPerPage);
    let htmlContent = '';

    // Previous button
    htmlContent += `
        <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="goToPage(${currentPage - 1}); return false;">Sebelumnya</a>
        </li>
    `;

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        htmlContent += `
            <li class="page-item ${currentPage === i ? 'active' : ''}">
                <a class="page-link" href="#" onclick="goToPage(${i}); return false;">${i}</a>
            </li>
        `;
    }

    // Next button
    htmlContent += `
        <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="goToPage(${currentPage + 1}); return false;">Selanjutnya</a>
        </li>
    `;

    pagination.innerHTML = htmlContent;
}

// Go to specific page
function goToPage(page) {
    const filteredProducts = getFilteredProducts();
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    
    if (page < 1 || page > totalPages) return;
    
    currentPage = page;
    displayProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Get filtered products based on category
function getFilteredProducts() {
    if (currentCategory === 'all') {
        return allProducts;
    }
    return allProducts.filter(p => p.category === currentCategory);
}

// Display products for current page
function displayProducts() {
    const filteredProducts = getFilteredProducts();
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToShow = filteredProducts.slice(startIndex, endIndex);

    generateProducts(productsToShow);
    generatePagination(filteredProducts.length);

    // Update product count text
    const productCount = document.getElementById('productCount');
    if (productCount) {
        const showingStart = startIndex + 1;
        const showingEnd = Math.min(endIndex, filteredProducts.length);
        productCount.innerText = `Menampilkan ${showingStart}–${showingEnd} dari ${filteredProducts.length} produk`;
    }
}

// Filter by category
function filterByCategory(category) {
    currentCategory = category;
    currentPage = 1;

    // Update active state on category list
    const categoryItems = document.querySelectorAll('#categoryList .list-group-item');
    categoryItems.forEach(item => {
        item.classList.remove('active', 'bg-primary');
        if (item.dataset.category === category) {
            item.classList.add('active', 'bg-primary');
        }
    });

    displayProducts();
}

// Sort products
function sortProducts() {
    const sortValue = document.getElementById('sortSelect').value;
    
    if (sortValue === 'low') {
        allProducts.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'high') {
        allProducts.sort((a, b) => b.price - a.price);
    } else if (sortValue === 'name') {
        allProducts.sort((a, b) => a.name.localeCompare(b.name));
    }

    displayProducts();
}

// Update price label
function updatePriceLabel(value) {
    document.getElementById('priceLabel').innerText = formatRupiah(value);
}

// Navigation function
function showPage(pageId) {
    const sections = document.querySelectorAll('.page-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    const targetSection = document.getElementById(pageId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    const activeNav = document.getElementById('nav-' + pageId);
    if (activeNav) {
        activeNav.classList.add('active');
    }

    const navbarCollapse = document.getElementById('navbarNav');
    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse, {toggle: false});
        bsCollapse.hide();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Handle contact form submit
function handleContactSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const email = form.querySelector('input[type="email"]').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        alert("Format email tidak valid. Silakan periksa kembali.");
        return;
    }

    alert("Pesan Anda berhasil dikirim! Tim Nada Mart akan segera menghubungi Anda.");
    form.reset();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    displayProducts();
    updatePriceLabel(1000000);
});