
const foods = [
    {
        id: 1,
        name: "Burger Beef",
        category: "Makanan",
        price: 25000,
        desc: "Burger daging sapi dengan saus spesial.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        name: "Pizza Cheese",
        category: "Makanan",
        price: 35000,
        desc: "Pizza keju dengan topping melimpah.",
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        name: "French Fries",
        category: "Snack",
        price: 15000,
        desc: "Kentang goreng renyah dan gurih.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        name: "Chicken Crispy",
        category: "Makanan",
        price: 22000,
        desc: "Ayam crispy dengan bumbu pilihan.",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        name: "Es Teh Manis",
        category: "Minuman",
        price: 5000,
        desc: "Es teh segar untuk menemani makan.",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        name: "Milkshake",
        category: "Minuman",
        price: 18000,
        desc: "Milkshake creamy rasa cokelat.",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 7,
        name: "Donat Cokelat",
        category: "Snack",
        price: 10000,
        desc: "Donat lembut dengan topping cokelat.",
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 8,
        name: "Es Kopi Susu",
        category: "Minuman",
        price: 15000,
        desc: "Kopi susu dingin yang nikmat.",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=500&q=80"
    }
];

let cart = [];
let category = "Semua";

function rupiah(number) {
    return "Rp" + number.toLocaleString("id-ID");
}

function renderMenu() {
    const search = document.getElementById("search").value.toLowerCase();

    const filtered = foods.filter(food => {
        const matchCategory =
            category === "Semua" || food.category === category;

        const matchSearch =
            food.name.toLowerCase().includes(search);

        return matchCategory && matchSearch;
    });

    document.getElementById("menu-list").innerHTML =
        filtered.map(food => `
            <div class="card">
                <img src="${food.image}" alt="${food.name}">

                <div class="card-info">
                    <h3>${food.name}</h3>
                    <p>${food.desc}</p>

                    <div class="card-bottom">
                        <span class="price">${rupiah(food.price)}</span>

                        <button class="add"
                            onclick="addCart(${food.id})">
                            + Tambah
                        </button>
                    </div>
                </div>
            </div>
        `).join("");
}

function filterMenu(value, button) {
    category = value;

    document.querySelectorAll(".categories button")
        .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    renderMenu();
}

function addCart(id) {
    const item = cart.find(food => food.id === id);

    if (item) {
        item.qty++;
    } else {
        const food = foods.find(food => food.id === id);
        cart.push({...food, qty: 1});
    }

    renderCart();
}

function changeQty(id, amount) {
    const item = cart.find(food => food.id === id);

    if (!item) return;

    item.qty += amount;

    if (item.qty <= 0) {
        cart = cart.filter(food => food.id !== id);
    }

    renderCart();
}

function renderCart() {
    const list = document.getElementById("cart-list");

    if (cart.length === 0) {
        list.innerHTML = `
            <p class="empty">Keranjang masih kosong.</p>
        `;
    } else {
        list.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <h4>${item.name}</h4>
                    <p>${rupiah(item.price * item.qty)}</p>
                </div>

                <div class="quantity">
                    <button onclick="changeQty(${item.id},-1)">-</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${item.id},1)">+</button>
                </div>
            </div>
        `).join("");
    }

    const totalQty = cart.reduce(
        (sum, item) => sum + item.qty, 0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.qty, 0
    );

    document.getElementById("jumlah").textContent = totalQty;
    document.getElementById("total").textContent = rupiah(totalPrice);
}

function checkout() {
    const nama = document.getElementById("nama").value.trim();
    const alamat = document.getElementById("alamat").value.trim();
    const pembayaran = document.getElementById("pembayaran").value;

    if (cart.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    if (!nama || !alamat || !pembayaran) {
        alert("Lengkapi data pemesan terlebih dahulu!");
        return;
    }

    let pesan = "Halo SnackOverloud! Saya ingin memesan:\n\n";

    cart.forEach(item => {
        pesan += item.name + " x" + item.qty +
            " = " + rupiah(item.price * item.qty) + "\n";
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.qty, 0
    );

    pesan += "\nTotal: " + rupiah(total);
    pesan += "\nNama: " + nama;
    pesan += "\nAlamat: " + alamat;
    pesan += "\nPembayaran: " + pembayaran;

    const nomorWhatsApp = "6281233136219";

    window.open(
        "https://wa.me/" + nomorWhatsApp +
        "?text=" + encodeURIComponent(pesan),
        "_blank"
    );
}

renderMenu();
renderCart();
