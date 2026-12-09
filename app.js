// เชื่อมต่อฐานข้อมูลออนไลน์ Firebase Realtime Database ของคุณเรียบร้อยแล้ว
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
    description: "กระเป๋าสานมือจากเส้นใยผักตบชวาธรรมชาติ ผ่านการตากแห้งและเคลือบกันเชื้อราอย่างดี แข็งแรง ทนทาน น้ำหนักเบา ดีไซน์ร่วมสมัย",
    reviews: []
  }
];

// --- ฟังก์ชันเชื่อมต่อฐานข้อมูลออนไลน์ (Cloud Sync) ---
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

// --- จัดการข้อมูลสินค้า ---
async function getProducts() {
  try {
    const data = await dbGet("products");
    if (!data) {
      await dbSet("products", defaultProducts);
      return defaultProducts;
    }
    return Array.isArray(data) ? data.filter(Boolean) : Object.values(data);
  } catch (err) {
    console.error("โหลดข้อมูลไม่สำเร็จ:", err);
    return defaultProducts;
  }
}

async function saveProducts(products) {
  await dbSet("products", products);
}

function getAverageRating(reviews) {
  if (!reviews || reviews.length === 0) return "ยังไม่มีรีวิว";
  const sum = reviews.reduce((acc, r) => acc + Number(r.rating), 0);
  return `⭐ ${(sum / reviews.length).toFixed(1)} (${reviews.length})`;
}

// --- จัดการตะกร้าสินค้า ---
function getCart() {
  return JSON.parse(localStorage.getItem("otop_cart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("otop_cart", JSON.stringify(cart));
  updateCartBadge();
}

async function addToCart(productId, qty = 1) {
  const products = await getProducts();
  const product = products.find(p => p.id === productId);
  if (!product) return;

  if (product.stock <= 0) return alert("ขออภัย สินค้านี้หมดชั่วคราว");

  const cart = getCart();
  const existing = cart.find(item => item.productId === productId);
  const currentQty = existing ? existing.qty : 0;

  if (currentQty + qty > product.stock) {
    return alert(`ไม่สามารถเพิ่มได้ เนื่องจากสินค้าคงเหลือเพียง ${product.stock} ชิ้น`);
  }

  if (existing) existing.qty += qty;
  else cart.push({ productId, qty });

  saveCart(cart);
  alert(`เพิ่ม "${product.name}" ลงตะกร้าเรียบร้อยแล้ว!`);
}

function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  if (!badge) return;
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = totalItems;
  badge.style.display = totalItems > 0 ? "inline-block" : "none";
}

// --- จัดการคำสั่งซื้อ (Orders) ---
async function getOrders() {
  const data = await dbGet("orders");
  if (!data) return [];
  return Array.isArray(data) ? data.filter(Boolean) : Object.values(data);
}

async function saveOrders(orders) {
  await dbSet("orders", orders);
}

// --- ย่อขนาดรูปภาพอัตโนมัติ ---
function compressImage(file, maxWidth = 600, quality = 0.7) {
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

// --- ระบบสมาชิก (Users & Authentication) ---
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
  alert("ออกจากระบบเรียบร้อยแล้ว");
  window.location.href = "index.html";
}

async function toggleWishlist(productId) {
  const current = getCurrentUser();
  if (!current) {
    alert("กรุณาเข้าสู่ระบบเพื่อบันทึกสินค้าที่ถูกใจ");
    window.location.href = "auth.html";
    return;
  }
  const users = await getUsers();
  const idx = users.findIndex(u => u.id === current.id);
  if (idx === -1) return;

  if (!users[idx].wishlist) users[idx].wishlist = [];
  if (users[idx].wishlist.includes(productId)) {
    users[idx].wishlist = users[idx].wishlist.filter(id => id !== productId);
  } else {
    users[idx].wishlist.push(productId);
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
        <button class="btn btn-light btn-sm dropdown-toggle fw-semibold" type="button" data-bs-toggle="dropdown">
          👤 ${user.name}
        </button>
        <ul class="dropdown-menu dropdown-menu-end">
          <li><a class="dropdown-item" href="profile.html?tab=info">📝 ข้อมูลส่วนตัวและที่อยู่</a></li>
          <li><a class="dropdown-item" href="profile.html?tab=orders">📦 ประวัติการสั่งซื้อของฉัน</a></li>
          <li><a class="dropdown-item" href="profile.html?tab=wishlist">❤️ สินค้าที่ถูกใจ</a></li>
          <li><hr class="dropdown-divider"></li>
          <li><button class="dropdown-item text-danger" onclick="logoutUser()">🚪 ออกจากระบบ</button></li>
        </ul>
      </div>
    `;
  } else {
    authSlot.innerHTML = `<a href="auth.html" class="btn btn-warning btn-sm fw-semibold px-3">เข้าสู่ระบบ / สมัครสมาชิก</a>`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  renderUserNavbar();
});