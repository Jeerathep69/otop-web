// ข้อมูลสินค้า OTOP เริ่มต้น (สามารถเพิ่ม/ลบ/แก้ไขได้จริงผ่านหน้า admin.html)
const defaultProducts = [
  {
    id: 1,
    name: "ผ้าทอไทลื้อบ้านศรีดอนชัย",
    category: "ผ้าและเครื่องแต่งกาย",
    price: 1200,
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
    community: "กลุ่มแม่บ้านเกษตรกรบ้านดู่ อ.เมือง จ.เชียงราย",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    description: "น้ำพริกหนุ่มรสชาติต้นตำรับล้านนา ผลิตจากพริกหนุ่มคัดคุณภาพ ย่างเตาถ่านจนหอมกรุ่น บรรจุภัณฑ์สะอาด เก็บได้นาน พกพาสะดวก",
    reviews: []
  },
  {
    id: 5,
    name: "ชื่อสินค้าของคุณ (เช่น กระเป๋าสานผักตบชวา)",
    category: "ของใช้และของตกแต่ง", // เลือกให้ตรงกับหมวดหมู่: ผ้าและเครื่องแต่งกาย / อาหาร / เครื่องดื่ม / ของใช้และของตกแต่ง
    price: 450,
    community: "ชื่อกลุ่มวิสาหกิจชุมชน / อำเภอ / จังหวัด",
    image: "ลิงก์รูปภาพสินค้า (URL)",
    description: "คำอธิบายรายละเอียดและจุดเด่นของสินค้า",
    reviews: []
  }
];

// โหลดข้อมูลสินค้าจาก localStorage (หากยังไม่เคยมี ให้ใช้ข้อมูลเริ่มต้น)
function getProducts() {
  const stored = localStorage.getItem("otop_products");
  if (!stored) {
    localStorage.setItem("otop_products", JSON.stringify(defaultProducts));
    return defaultProducts;
  }
  return JSON.parse(stored);
}

// บันทึกข้อมูลสินค้าลง localStorage
function saveProducts(products) {
  localStorage.setItem("otop_products", JSON.stringify(products));
}

// คำนวณคะแนนรีวิวเฉลี่ย
function getAverageRating(reviews) {
  if (!reviews || reviews.length === 0) return "ยังไม่มีรีวิว";
  const sum = reviews.reduce((acc, r) => acc + Number(r.rating), 0);
  return `⭐ ${(sum / reviews.length).toFixed(1)} (${reviews.length} รีวิว)`;
}