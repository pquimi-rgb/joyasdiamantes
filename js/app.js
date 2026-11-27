// ==========================================================================
// AURÉLIA ALTA JOYERÍA - LÓGICA INTERACTIVA & CATÁLOGO
// ==========================================================================

// Configuración del negocio (¡Edita tu número de WhatsApp aquí!)
const WHATSAPP_NUMBER = "593990000000";

// Catálogo de Cadenas y Anillos de Diamante
const products = [
    {
        id: 1,
        name: "Anillo Solitario Céleste",
        category: "anillos",
        metal: "Platino 950 & Diamante GIA",
        specs: "1.20 ct | Color D | Pureza VVS1 | Corte Ideal",
        price: 4850,
        badge: "Certificado GIA",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=85",
        description: "Un clásico atemporal engastado en cuatro garras de platino puro que elevan un diamante central de 1.20 quilates para capturar la máxima luminosidad."
    },
    {
        id: 2,
        name: "Cadena Cubana Imperial 18k",
        category: "cadenas",
        metal: "Oro Amarillo Macizo 18k",
        specs: "Ancho 7mm | Largo 55cm | Peso 68.5g | Broche Cajón",
        price: 5400,
        badge: "Oro Macizo",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=85",
        description: "Forjada y pulida a mano eslabón por eslabón en oro amarillo de 18 quilates. Incorpora broche oculto de doble seguridad con acabado espejo."
    },
    {
        id: 3,
        name: "Anillo Halo Lumière",
        category: "anillos",
        metal: "Oro Blanco 18k & Pavé",
        specs: "1.65 ct Total | Diamante Central Ovalado | VVS2",
        price: 6200,
        badge: "Edición Limitada",
        image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=85",
        description: "Diamante central talla oval rodeado por una aureola de micro-pavé que amplifica su presencia y destello desde cualquier ángulo."
    },
    {
        id: 4,
        name: "Cadena Tenis Diamantes Rivière",
        category: "conjuntos",
        metal: "Oro Blanco 18k & Diamantes",
        specs: "8.50 ct Total | 112 Diamantes Redondos | 45cm",
        price: 11800,
        badge: "Alta Gala",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=85",
        description: "Una línea continua de 112 diamantes naturales calibrados a mano con articulación flexible para adaptarse con elegancia al cuello."
    },
    {
        id: 5,
        name: "Cadena Figaro Milano",
        category: "cadenas",
        metal: "Oro Amarillo 18k",
        specs: "Ancho 5mm | Largo 50cm | Peso 34.2g",
        price: 2890,
        badge: "Clásico Italiano",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=85",
        description: "Inspirada en la tradición orfebre milanesa, combina tres eslabones circulares con uno alargado biselado a diamante."
    },
    {
        id: 6,
        name: "Anillo Eternity Infinito",
        category: "anillos",
        metal: "Oro Rosa 18k & Diamantes",
        specs: "2.40 ct Total | Engaste Carril Completo | Color E",
        price: 3950,
        badge: "Más Vendido",
        image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=800&q=85",
        description: "Alianza completa rodeada de diamantes talla brillante engastados a ras sobre cálido oro rosa de 18 quilates."
    }
];

let cart = [];

// Inicializar iconos Lucide y renderizado
document.addEventListener("DOMContentLoaded", () => {
    lucide.createIcons();
    renderProducts("all");
    setupEventListeners();
});

// Renderizar tarjetas de productos
function renderProducts(filter) {
    const grid = document.getElementById("productsGrid");
    const filtered = filter === "all" 
        ? products 
        : products.filter(p => p.category === filter);

    grid.innerHTML = filtered.map(product => `
        <article class="product-card">
            <div class="product-img-wrapper">
                <span class="product-badge">${product.badge}</span>
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <button class="quick-view-btn" onclick="openProductModal(${product.id})" title="Ver detalles">
                    <i data-lucide="eye"></i>
                </button>
            </div>
            <div class="product-info">
                <div>
                    <p class="product-meta">${product.metal}</p>
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-specs">${product.specs}</p>
                </div>
                <div>
                    <p class="product-price">$${product.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}</p>
                    <button class="btn btn-dark full-width" onclick="addToCart(${product.id})">
                        Añadir a la Selección
                    </button>
                </div>
            </div>
        </article>
    `).join("");

    lucide.createIcons();
}

// Configurar eventos
function setupEventListeners() {
    // Filtros
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            renderProducts(e.target.dataset.filter);
        });
    });

    // Menú móvil
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    mobileBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => navLinks.classList.remove("active"));
    });

    // Drawer del carrito
    document.getElementById("cartToggle").addEventListener("click", toggleCart);
    document.getElementById("closeCart").addEventListener("click", toggleCart);
    document.getElementById("cartOverlay").addEventListener("click", toggleCart);

    // Modal de vista rápida
    document.getElementById("closeModal").addEventListener("click", closeProductModal);
    document.getElementById("productModal").addEventListener("click", (e) => {
        if (e.target.id === "productModal") closeProductModal();
    });

    // Finalizar pedido por WhatsApp
    document.getElementById("checkoutWhatsAppBtn").addEventListener("click", sendOrderToWhatsApp);

    // Formulario de diseño personalizado
    document.getElementById("customOrderForm").addEventListener("submit", handleCustomOrder);
}

// Gestión del Carrito
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCartUI();
    openCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateCartUI() {
    const cartItemsContainer = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
    const totalAmount = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

    cartCount.textContent = totalItems;
    cartTotal.textContent = `$${totalAmount.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p style="text-align:center; color:#777; margin-top:40px;">Tu bolsa de selección está vacía.</p>`;
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${item.metal}</p>
                <p><strong>$${item.price.toLocaleString("en-US")}</strong> x ${item.qty}</p>
                <div class="cart-item-controls">
                    <button class="remove-item" onclick="removeFromCart(${item.id})">Eliminar</button>
                </div>
            </div>
        </div>
    `).join("");
}

function toggleCart() {
    document.getElementById("cartDrawer").classList.toggle("open");
    document.getElementById("cartOverlay").classList.toggle("open");
}

function openCart() {
    document.getElementById("cartDrawer").classList.add("open");
    document.getElementById("cartOverlay").classList.add("open");
}

// Modal de Producto
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    const modalBody = document.getElementById("modalBody");

    modalBody.innerHTML = `
        <div class="modal-grid">
            <img src="${product.image}" alt="${product.name}" style="width:100%; aspect-ratio:4/5; object-fit:cover;">
            <div>
                <span class="subtitle">${product.metal}</span>
                <h2 style="font-size:2rem; margin-bottom:12px;">${product.name}</h2>
                <p style="font-size:1.25rem; font-weight:600; color:var(--gold); margin-bottom:16px;">
                    $${product.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </p>
                <p style="font-size:0.85rem; color:#555; margin-bottom:16px;">${product.description}</p>
                <div style="background:#FAF8F5; padding:14px; border:1px solid #E5E0D8; font-size:0.8rem; margin-bottom:24px;">
                    <strong>Especificaciones Técnicas:</strong><br>${product.specs}
                </div>
                <button class="btn btn-primary full-width" onclick="addToCart(${product.id}); closeProductModal();">
                    Añadir a Mi Selección
                </button>
            </div>
        </div>
    `;

    document.getElementById("productModal").classList.add("open");
}

function closeProductModal() {
    document.getElementById("productModal").classList.remove("open");
}

// Enviar Pedido por WhatsApp
function sendOrderToWhatsApp() {
    if (cart.length === 0) {
        alert("Agrega al menos una pieza a tu selección antes de continuar.");
        return;
    }

    let message = "Hola *AURÉLIA Alta Joyería*, me gustaría consultar disponibilidad y adquirir las siguientes piezas:%0A%0A";
    let total = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.qty;
        total += subtotal;
        message += `• *${item.name}* (${item.metal}) - Cant: ${item.qty} - $${subtotal.toLocaleString("en-US")}%0A`;
    });

    message += `%0A*Total Estimado:* $${total.toLocaleString("en-US", { minimumFractionDigits: 2 })}%0A%0AQuedo atento a su asesoría.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
}

// Formulario de Diseño a Medida
function handleCustomOrder(e) {
    e.preventDefault();
    const name = document.getElementById("clientName").value;
    const phone = document.getElementById("clientPhone").value;
    const type = document.getElementById("pieceType").value;
    const metal = document.getElementById("goldTone").value;
    const details = document.getElementById("pieceDetails").value;

    const feedback = document.getElementById("formFeedback");
    feedback.textContent = "Redirigiendo con un maestro joyero vía WhatsApp...";

    const text = `Hola *AURÉLIA*, solicito una cotización de *Diseño a Medida*:%0A%0A` +
                 `• *Nombre:* ${name}%0A` +
                 `• *Teléfono:* ${phone}%0A` +
                 `• *Pieza:* ${type}%0A` +
                 `• *Metal:* ${metal}%0A` +
                 `• *Detalles:* ${details}`;

    setTimeout(() => {
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
        e.target.reset();
        feedback.textContent = "¡Solicitud preparada! Te atenderemos de inmediato.";
    }, 600);
}
