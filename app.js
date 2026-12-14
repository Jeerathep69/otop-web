const DB_URL = "https://otop-web-default-rtdb.asia-southeast1.firebasedatabase.app";

const defaultProducts = [
  {
    id: 1,
    name: "ผ้าทอไทลื้อบ้านศรีดอนชัย",
    category: "ผ้าและเครื่องแต่งกาย",
    price: 1200,
    stock: 15,
    community: "กลุ่มทอผ้าไทลื้อ อ.เชียงของ จ.เชียงราย",
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=800&q=80"
    ],
    description: "ผ้าทอมือลวดลายโบราณเอกลักษณ์ชาวไทลื้อ ทอด้วยฝ้ายย้อมสีธรรมชาติ เนื้อผ้านุ่ม ระบายอากาศได้ดี เหมาะสำหรับตัดชุดพื้นเมืองหรือเป็นของฝากทรงคุณค่า",
    reviews: [
      { user: "คุณสมชาย", rating: 5, comment: "ลายผ้าละเอียดและประณีตมากครับ สีสวยตรงปก" },
      { user: "คุณนภา", rating: 4, comment: "เนื้อผ้านิ่มมาก จัดส่งรวดเร็ว แพ็กของมาอย่างดีค่ะ" }
    ]
  },
  {
    id: 2,
    name: "ชาอู่หลงก้านอ่อนดอยแม่สลอง",
    category: "เครื่องดื่ม",
    price: 350,
    stock: 30,
    community: "วิสาหกิจชุมชนชาดอยแม่สลอง อ.แม่ฟ้าหลวง จ.เชียงราย",
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=80"
    ],
    description: "ยอดใบชาอู่หลงก้านอ่อนคัดพิเศษจากยอดดอยแม่สลอง ผ่านกระบวนการคั่วอย่างพิถีพิถัน ให้กลิ่นหอมดอกไม้ธรรมชาติ รสชาติชุ่มคอ",
    reviews: [
      { user: "คุณวิชัย", rating: 5, comment: "ชงแล้วกลิ่นหอมฟุ้งทั่วบ้าน รสชาติกลมกล่อมไม่ขมฝาด" }
    ]
  },
  {
    id: 3,
    name: "เครื่องปั้นดินเผาเวียงกาหลง",
    category: "ของใช้และของตกแต่ง",
    price: 590,
    stock: 8,
    community: "กลุ่มหัตถกรรมเครื่องเคลือบเวียงกาหลง อ.เวียงป่าเป้า จ.เชียงราย",
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=80"
    ],
    description: "เครื่องปั้นดินเผาเนื้อแกร่งเคลือบศิลาดลลวดลายโบราณ เขียนลายด้วยมือทุกชิ้น สืบสานภูมิปัญญาช่างปั้นล้านนากว่า 700 ปี",
    reviews: []
  },
  {
    id: 4,
    name: "น้ำพริกหนุ่มสูตรดั้งเดิมอบแห้ง",
    category: "อาหาร",
    price: 150,
    stock: 45,
    community: "กลุ่มแม่บ้านเกษตรกรบ้านดู่ อ.เมือง จ.เชียงราย",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80"
    ],
    description: "น้ำพริกหนุ่มรสชาติต้นตำรับล้านนา ผลิตจากพริกหนุ่มคัดคุณภาพ ย่างเตาถ่านจนหอมกรุ่น บรรจุภัณฑ์สะอาด เก็บได้นาน พกพาสะดวก",
    reviews: []
  },
  {
    id: 5,
    name: "กระเป๋าสานผักตบชวา",
    category: "ของใช้และของตกแต่ง",
    price: 450,
    stock: 20,
    community: "กลุ่มจักสานบ้านสันทราย อ.แม่จัน จ.เชียงราย",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80"
    ],
    description: "กระเป๋าสานมือจากเส้นใยผักตบชวาธรรมชาติ ผ่านการตากแห้งและเคลือบกันเชื้อราอย่างดี แข็งแรง ทนทาน น้ำหนักเบา ดีไซน์ร่วมสมัย",
    reviews: []
  }
];

const defaultShopSettings = {
  promptpayId: "0999999999",
  accountName: "กลุ่มวิสาหกิจชุมชน OTOP",
  lineUrl: "https://line.me",
  phone: "089-999-9999",
  shippingFee: 50,
  adminHash: "ac9689e2272427085e35b9d3e3e8be88cb3d895403347509cc52a57b06bb207f"
};

// --- ระบบแจ้งเตือนแบบ Toast ---
function showToast(message, type = "success") {
  let container = document.getElementById("globalToastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "globalToastContainer";
    container.className = "toast-container position-fixed top-50 start-50 translate-middle p-3";
    container.style.zIndex = "9999";
    document.body.appendChild(container);
  }
  const bgMap = {
    success: "bg-success text-white",
    danger: "bg-danger text-white",
    warning: "bg-warning text-dark",
    info: "bg-dark text-white"
  };
  const toastEl = document.createElement("div");
  toastEl.className = `toast align-items-center ${bgMap[type] || bgMap.success} border-0 shadow-lg rounded-3 px-2 py-1`;
  toastEl.setAttribute("role", "alert");
  toastEl.innerHTML = `
    <div class="d-flex align-items-center">
      <div class="toast-body fw-medium text-center">${message}</div>
    </div>
  `;
  container.appendChild(toastEl);
  if (window.bootstrap) {
    const toast = new bootstrap.Toast(toastEl, { delay: 2000 });
    toast.show();
    toastEl.addEventListener("hidden.bs.toast", () => toastEl.remove());
  }
}

// --- เข้ารหัส SHA-256 ---
async function hashPassword(text) {
  const msgUint8 = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest("SHA-256", msgUint8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

// --- สร้างรหัส PromptPay QR ---
function generatePromptPayPayload(target, amount) {
  const cleanTarget = target.replace(/[^0-9]/g, "");
  let formattedTarget = "";
  let subTag = "";
  if (cleanTarget.length >= 13) {
    formattedTarget = cleanTarget.slice(0, 13);
    subTag = "02";
  } else {
    formattedTarget = ("0000000000000" + cleanTarget.replace(/^0/, "66")).slice(-13);
    subTag = "01";
  }
  const f = (tag, val) => tag + ("00" + val.length).slice(-2) + val;
  const merchantInfo = f("00", "A000000677010111") + f(subTag, formattedTarget);
  let payload = f("00", "01") + f("01", amount > 0 ? "12" : "11") + f("29", merchantInfo) + f("53", "764") + f("58", "TH");
  if (amount > 0) {
    payload += f("54", Number(amount).toFixed(2));
  }
  payload += "6304";
  let crc = 0xFFFF;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
    }
  }
  const crcHex = ("0000" + (crc & 0xFFFF).toString(16).toUpperCase()).slice(-4);
  return payload + crcHex;
}

// --- เชื่อมต่อ Firebase ---
async function dbGet(path) {
  const res = await fetch(`${DB_URL}/${path}.json`);
  return await res.json();
}

async function dbSet(path, data) {
  await fetch(`${DB_URL}/${path}.json`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
}

async function getShopSettings() {
  try {
    const data = await dbGet("settings");
    if (!data) {
      await dbSet("settings", defaultShopSettings);
      return defaultShopSettings;
    }
    return { ...defaultShopSettings, ...data };
  } catch (e) {
    return defaultShopSettings;
  }
}

async function saveShopSettings(settings) {
  await dbSet("settings", settings);
}

// --- จัดการสินค้า ---
async function getProducts() {
  try {
    const data = await dbGet("products");
    if (!data) {
      await dbSet("products", defaultProducts);
      return defaultProducts;
    }
    return Array.isArray(data) ? data.filter(Boolean) : Object.values(data);
  } catch (err) {
    return defaultProducts;
  }
}

async function saveProducts(products) {
  await dbSet("products", products);
}

function getAverageRating(reviews) {
  if (!reviews || reviews.length === 0) return `<span class="text-muted">ยังไม่มีคะแนน</span>`;
  const sum = reviews.reduce((acc, r) => acc + Number(r.rating), 0);
  return `<span class="text-warning">★</span> ${(sum / reviews.length).toFixed(1)} <span class="text-muted">(${reviews.length})</span>`;
}

// --- จัดการตะกร้าสินค้า ---
function getCart() {
  return JSON.parse(localStorage.getItem("otop_cart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("otop_cart", JSON.stringify(cart));
  updateCartBadge();
}

async function addToCart(productId, qty = 1, goCheckout = false) {
  const products = await getProducts();
  const product = products.find(p => p.id === productId);
  if (!product) return;

  if (product.stock <= 0) return showToast("ขออภัย สินค้านี้หมดชั่วคราว", "danger");

  const cart = getCart();
  const existing = cart.find(item => item.productId === productId);
  const currentQty = existing ? existing.qty : 0;

  if (currentQty + qty > product.stock) {
    return showToast(`สินค้าคงเหลือเพียง ${product.stock} ชิ้น`, "warning");
  }

  if (existing) existing.qty += qty;
  else cart.push({ productId, qty });

  saveCart(cart);
  if (goCheckout) {
    window.location.href = "cart.html";
  } else {
    showToast(`✓ เพิ่มลงรถเข็นแล้ว`, "success");
  }
}

function updateCartBadge() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll(".cart-badge-count").forEach(badge => {
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? "inline-block" : "none";
  });
}

// --- จัดการคำสั่งซื้อ ---
async function getOrders() {
  const data = await dbGet("orders");
  if (!data) return [];
  return Array.isArray(data) ? data.filter(Boolean) : Object.values(data);
}

async function saveOrders(orders) {
  await dbSet("orders", orders);
}

// --- ย่อขนาดรูปภาพ ---
function compressImage(file, maxWidth = 650, quality = 0.72) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// --- ระบบสมาชิก ---
async function getUsers() {
  const data = await dbGet("users");
  if (!data) return [];
  return Array.isArray(data) ? data.filter(Boolean) : Object.values(data);
}

async function saveUsers(users) {
  await dbSet("users", users);
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("otop_current_user") || "null");
}

function setCurrentUser(user) {
  localStorage.setItem("otop_current_user", JSON.stringify(user));
}

function logoutUser() {
  localStorage.removeItem("otop_current_user");
  showToast("ออกจากระบบแล้ว", "info");
  setTimeout(() => { window.location.href = "index.html"; }, 600);
}

async function toggleWishlist(productId) {
  const current = getCurrentUser();
  if (!current) {
    showToast("กรุณาเข้าสู่ระบบก่อนกดถูกใจ", "warning");
    setTimeout(() => { window.location.href = "auth.html"; }, 800);
    return;
  }
  const users = await getUsers();
  const idx = users.findIndex(u => u.id === current.id);
  if (idx === -1) return;

  if (!users[idx].wishlist) users[idx].wishlist = [];
  const exists = users[idx].wishlist.includes(productId);
  if (exists) {
    users[idx].wishlist = users[idx].wishlist.filter(id => id !== productId);
    showToast("นำออกจากรายการที่ถูกใจแล้ว", "info");
  } else {
    users[idx].wishlist.push(productId);
    showToast("❤️ เพิ่มในรายการที่ถูกใจแล้ว", "success");
  }
  await saveUsers(users);
  setCurrentUser(users[idx]);
  if (typeof renderProducts === "function") renderProducts();
}

function renderUserNavbar() {
  const authSlot = document.getElementById("userAuthSlot");
  if (!authSlot) return;
  const user = getCurrentUser();

  if (user) {
    authSlot.innerHTML = `
      <div class="dropdown">
        <button class="btn btn-light btn-sm dropdown-toggle fw-semibold rounded-pill px-3 text-success" type="button" data-bs-toggle="dropdown">
          👤 ${user.name.split(" ")[0]}
        </button>
        <ul class="dropdown-menu dropdown-menu-end shadow border-0">
          <li><a class="dropdown-item" href="profile.html?tab=info">📝 บัญชีของฉัน</a></li>
          <li><a class="dropdown-item" href="profile.html?tab=orders">📦 การซื้อของฉัน</a></li>
          <li><a class="dropdown-item" href="profile.html?tab=wishlist">❤️ สินค้าที่ถูกใจ</a></li>
          <li><hr class="dropdown-divider"></li>
          <li><button class="dropdown-item text-danger" onclick="logoutUser()">🚪 ออกจากระบบ</button></li>
        </ul>
      </div>
    `;
  } else {
    authSlot.innerHTML = `
      <div class="d-flex align-items-center gap-2 text-white small">
        <a href="auth.html" class="text-white text-decoration-none fw-semibold">สมัครใหม่</a>
        <span class="opacity-50">|</span>
        <a href="auth.html" class="text-white text-decoration-none fw-semibold">เข้าสู่ระบบ</a>
      </div>
    `;
  }
}

// --- แถบเมนูล่างสำหรับมือถือ + ปุ่มแชทร้านค้า (ธีมเขียวธรรมชาติ) ---
async function renderShopeeChrome() {
  if (window.location.pathname.includes("admin.html")) return;
  const settings = await getShopSettings();
  const user = getCurrentUser();
  const path = window.location.pathname;

  // ปุ่มแชทมุมขวาล่าง
  const chatBtn = document.createElement("div");
  chatBtn.style.cssText = "position:fixed; bottom:72px; right:14px; z-index:990;";
  chatBtn.innerHTML = `
    <div class="dropdown dropup">
      <button class="btn text-white rounded-3 shadow d-flex align-items-center gap-1 px-3 py-2 fw-semibold"
        style="background-color:#2d6a4f;" data-bs-toggle="dropdown">
        💬 <span class="d-none d-sm-inline">แชท</span>
      </button>
      <ul class="dropdown-menu dropdown-menu-end shadow border-0 mb-2">
        <li class="px-3 py-1 small text-muted fw-bold">ติดต่อร้านค้าชุมชน</li>
        <li><a class="dropdown-item" href="${settings.lineUrl}" target="_blank">💚 แชทผ่าน LINE</a></li>
        <li><a class="dropdown-item" href="tel:${settings.phone}">📞 โทร: ${settings.phone}</a></li>
      </ul>
    </div>
  `;
  document.body.appendChild(chatBtn);

  // แถบ Bottom Nav บนมือถือ
  const mobileNav = document.createElement("nav");
  mobileNav.className = "d-lg-none fixed-bottom bg-white border-top shadow-sm py-1";
  mobileNav.style.zIndex = "995";
  mobileNav.innerHTML = `
    <div class="d-flex justify-content-around text-center small">
      <a href="index.html" class="text-decoration-none ${path.endsWith('index.html') || path.endsWith('/') ? 'text-success fw-bold' : 'text-secondary'}">
        <div style="font-size:18px;">🏠</div>
        <div style="font-size:11px;">หน้าแรก</div>
      </a>
      <a href="cart.html" class="text-decoration-none position-relative ${path.includes('cart.html') && !window.location.search.includes('track') ? 'text-success fw-bold' : 'text-secondary'}">
        <div style="font-size:18px;">🛒</div>
        <div style="font-size:11px;">รถเข็น</div>
        <span class="badge rounded-pill bg-success cart-badge-count position-absolute top-0 start-50 translate-middle-x" style="font-size:9px; display:none;">0</span>
      </a>
      <a href="cart.html?tab=track" class="text-decoration-none ${window.location.search.includes('track') ? 'text-success fw-bold' : 'text-secondary'}">
        <div style="font-size:18px;">🚚</div>
        <div style="font-size:11px;">ติดตามพัสดุ</div>
      </a>
      <a href="${user ? 'profile.html' : 'auth.html'}" class="text-decoration-none ${path.includes('profile.html') || path.includes('auth.html') ? 'text-success fw-bold' : 'text-secondary'}">
        <div style="font-size:18px;">👤</div>
        <div style="font-size:11px;">ฉัน</div>
      </a>
    </div>
  `;
  document.body.appendChild(mobileNav);
  document.body.style.paddingBottom = "65px";
  updateCartBadge();
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  renderUserNavbar();
  renderShopeeChrome();
});