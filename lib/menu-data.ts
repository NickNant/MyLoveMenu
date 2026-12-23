export type MenuCategory = 'ทั้งหมด' | 'ผัด' | 'ทอด' | 'ต้ม' | 'ยำ' | 'เครื่องดื่ม';

export const MENU_CATEGORIES: MenuCategory[] = [
  'ทั้งหมด',
  'ผัด',
  'ทอด',
  'ต้ม',
  'ยำ',
  'เครื่องดื่ม',
];

export interface MenuItem {
  id: number;
  name: string;
  category: Exclude<MenuCategory, 'ทั้งหมด'>;
  desc: string;
  price: number;
  img: string;
  supportsSpice?: boolean;
  supportsSweetness?: boolean;
}

export interface CartEntry {
  itemId: number;
  qty: number;
  option?: string;
  note?: string;
}

export interface KitchenOrder {
  orderNumber: string;
  table: string;
  timestamp: string;
  items: Array<{
    itemId: number;
    name: string;
    price: number;
    qty: number;
    option?: string;
    note?: string;
  }>;
  total: number;
  status: 'preparing' | 'served';
  paid: boolean;
}

export const SPICE_LEVELS = ['ไม่เผ็ด', 'เผ็ดน้อย', 'เผ็ดกลาง', 'เผ็ดมาก'] as const;
export const SWEETNESS_LEVELS = ['หวานน้อย 25%', 'หวานกลาง 50%', 'หวานปกติ 100%', 'ไม่หวาน 0%'] as const;

export const TABLE_OPTIONS = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'] as const;

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: 'ผัดไทยกุ้งสด',
    category: 'ผัด',
    desc: 'เส้นจันท์เหนียวนุ่ม กุ้งแม่น้ำสด ซอสมะขามสูตรร้าน',
    price: 120,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDQvqztUHPygKx-7TbiF1C5d2ChVM-z0I5Vhbgl24xG7hrNWJvb78sYN5JHg2f8QNaxXo2VZfqvQlhtZiGFmR9sBNl6OZPWBAUWA7yi7k3vxJWK_g9fAa1mc7NOjPJnng5XqhPbSd7tx2QdZqjcA3-7NG2f1DOqWnAx-EHCfLyhE20efm-bIbLu21nRvy8yS9aAsBSjoXFuBdqQYfIIKnTcatixQXN9JXuRgIN8KcoooH5KnL7nZhSH',
    supportsSpice: true,
  },
  {
    id: 2,
    name: 'ผัดกะเพราหมูสับไข่ดาว',
    category: 'ผัด',
    desc: 'กะเพราแท้คั่วพริกแห้งหอมกรุ่น เสิร์ฟพร้อมข้าวหอมมะลิ',
    price: 85,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBulZ65fel1b7BQPJRLSfIwCSWthe4kiUdkRgQhOhl6-CsDtl9GDCea76coiE361c8LQWcNs18MYqG-jvjdXxF4i8WwgjzzIFAxtQwPIZcSoOVg9Vbwxjz1yoBBT2UrusDemUGBWO5jLX6OZAkRNa57zIQNtmrYlamDuSMoREvq7OCFHq4trtSaDUm9CA49MREiM2bhO999QFQfd6ooqjQzYBU-x9e1IfrzOd1SkaqpRGkMqmeq',
    supportsSpice: true,
  },
  {
    id: 3,
    name: 'ข้าวผัดปู',
    category: 'ผัด',
    desc: 'เนื้อปูก้อนสดผัดข้าวหอมมะลิเรียงเม็ด หอมกลิ่นกระทะ',
    price: 145,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCTjn5QaG5JRk-WNZaL999DGB5FjTDuhemmADRTrxV2IgJGPOpVEyVL_-oil9RDvZE2vGjlkXF46bMWVRBX-top5YHgx5g4FyV4imtYDs5VeThX-f845yo9j0CMtUax53gNI6dTAeMTbDqjOjqWN1k7tyuKoxwEGzylmGsAFIZfXHL1XaenWUsIxaQEOPYGmOlmPlkDdkoaeNLkL-EbTft4MLWDF5OoW7GUK23Oz97XYq6E98Z1qfcWr5TI',
  },
  {
    id: 4,
    name: 'ปีกไก่ทอดน้ำปลา',
    category: 'ทอด',
    desc: 'หมักน้ำปลาแท้ทอดกรอบนอกนุ่มใน เสิร์ฟพร้อมน้ำจิ้มแจ่ว',
    price: 110,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAp0W2qyVfUcBghaiJvPH3rL44UkliQhZVEJj9sjLuAHELptjQjzxLx9_JbbiLu3njCZ1Q04_Z_tNT2XyCtJv-oCKqdeDxfpJMig0zMdcX-hwOUyI2cixKje5iefTmo-k3YdWGnaGVWjHQqcrTAo9Wl4tV6QXt2uNWXKT_GRrr9vBYjDVbXR9zyOPfiUOKUbdpn2aKWk6TatVyVaTM04QoGrOC0Cjl7_7OaeHhlVgSPbJgb3jGQRyOGOwCOHQ',
  },
  {
    id: 5,
    name: 'หมูสามชั้นทอดน้ำปลา',
    category: 'ทอด',
    desc: 'สามชั้นคัดพิเศษทอดกรอบกำลังดี จิ้มแจ่วรสเด็ด',
    price: 130,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrB4pHZVJih3rik3Vwv1slaT2JL4d7HytNc0sKIX-BIqQACD0jxfT1hLth-BtstaPLrgwLdlMRJzQbMwpuk9KWdMzW9_2J8udIimczik3zUgtcvSb4PRcccfS5BmL_S8x3DGxc-biGHAB8xKGCzLvIVgsSK2fPde6wkCtjKyphgQGu1sSRd36kSTXafqWEuAtPrUdxzDQWZGrJz1eZ77PWfGVaaWu0hMYuFu_g0gdDoiJ6gf9iFQKA',
  },
  {
    id: 6,
    name: 'ต้มยำกุ้งน้ำข้น',
    category: 'ต้ม',
    desc: 'เครื่องต้มยำสดจัดจ้าน กุ้งแม่น้ำตัวโต รสกลมกล่อม',
    price: 165,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDUt6hCaUmQrlMYCECTLV1NVRFd6LmL20X5jtzOOHXB8Ek7vyLs5Syukjxxk4evrwHDN-sYmBmRAe7-ZirTyZjHXNQzhxUU_hy9X_NLhrrjFugQHqp7Kltswx1YoghkPXo1uBTfu-8NoxlMBbKeNdemzdMJlah7svMRMH2l2g98q5qiMnRRh8R5c_mcL0a8Mgy3IiEJr-rP9NOjJ57IcePClEXLxdRvt6ptdQ2SM_MVtJQLpJGX',
    supportsSpice: true,
  },
  {
    id: 7,
    name: 'ต้มข่าไก่',
    category: 'ต้ม',
    desc: 'กะทิสดหอมข่าอ่อนและตะไคร้ อกไก่นุ่มละมุนลิ้น',
    price: 135,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDYiqjMID3X_JFkJ99bUl2UQHvHqyt1Xxp7V_wLeOz7sZKYRiogz60xzaSYLmESitDtL0XopqFPXa35YXmnp-R9fZbq43xma18WvJRczSZ42Vs8_mz2hWGCl3jOsWGlUzFhC27ThXndXfg2okaXtLEpm52-_cPd9BvXeGDCaT1KHyAHpTohxDXzVoQzm2L75ZJ87_EOJNmIj9ROm1mWrwBGe6B4MModzEPsltliXUe9okS64WsZY0PceyHl',
    supportsSpice: true,
  },
  {
    id: 8,
    name: 'ยำวุ้นเส้นทะเล',
    category: 'ยำ',
    desc: 'วุ้นเส้นเหนียวนุ่ม กุ้ง ปลาหมึก น้ำยำมะนาวสดรสแซ่บ',
    price: 135,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBQQTnZ0-Skaq5sjZk6zNHDH7lre_krbd5Y3RgZArCp-XMYuQh3yF-NgnmIXY6CVYlRJnn6h7c3Cs4eb4OScM4_KiM-YqGJ-9N8LqxasJPFkvGg6EqwWBzn8Nwf8RGbvWCsecgBQHPBhnQOTIAHmkY509b09Vp0B2SQs9asjNJKvLJ4tlv_S_xaqnAHn80u_BLM9eFkG8fHLbuMgDyu1bMHfg43BWWM4Ik5IlV8OlhQLvIatJDYro52xl8Hdg',
    supportsSpice: true,
  },
  {
    id: 9,
    name: 'ลาบหมูคั่ว',
    category: 'ยำ',
    desc: 'ข้าวคั่วหอมใหม่ พริกป่นคั่วเอง คลุกเคล้าใบสะระแหน่',
    price: 115,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrC3IY36ADu5ndqk8mmm6mNlmXYNsPyoHwBRDRCKMuMrFiNK_jiAY-wCkhI5KH9oJitQJuVZDGdH6WwPFgne-94r7ijYJZb1Y3GrF2939RePKXT6QS-umCWuZymeMkhJov1yylJpoV1EY9zbQ68UWxZVqLIZWsS39mOx9C-kIhIVnRxvJgcIBW1gqHpz0fYgP8Dc3PyC_otF95rZetqOXJUgThwo39245FOTaaYmqj9BPyiKN2X_31S7',
    supportsSpice: true,
  },
  {
    id: 10,
    name: 'ส้มตำไทยไข่เค็ม',
    category: 'ยำ',
    desc: 'มะละกอสดกรอบ ไข่เค็มมันกำลังดี ถั่วลิสงคั่วใหม่',
    price: 95,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBXNJWBaBV9LfVfDgc7ERylyycj2zxbC_V7drZC2VVYzDFqTikof1_Mi8htFfVrIT5GGLNdggt1d5CTBcF-v7O6I_i1wM-3dCOjxsIeLYGrQfy6BiclOA13jsAnhHr4QOf07bB5JoZGpoK7JN-Zul-2yBIVBzuulLENZbNo0G7acO80BymANfsfXQ0isckNCotAjmKEyP87DefNSKLZ3zc2mjdu__OkZRp-I05l1SgSyOeFfaR_BA',
    supportsSpice: true,
  },
  {
    id: 11,
    name: 'ชาไทยเย็น',
    category: 'เครื่องดื่ม',
    desc: 'ชาไทยชงสดเข้มข้น หอมมัน หวานกำลังดี',
    price: 55,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAZN5_Sieytq6BlN4lPpRbuoPvKBUJOpL1oyJx0GqFCUVzG0Ty46j3ZANfH19w95KUm_A9JNG0GCrK3xhDRGpQxpC_n6CN3mmJ7CEeJ9tUQz6m_8Q8PeuvOJIAN6kwgGTadh4vW6XNwJ5SfPsCCAt-qlqI5L1vtw18Dx90NgSuDWON3egp4_SFuZi5-h8FujhspJXWrr9kdsYuKX7nwnMUxfDV0EbwQle8PsvYsRJ3UZFo318Zk1x84',
    supportsSweetness: true,
  },
  {
    id: 12,
    name: 'มัทฉะลาเต้เย็น',
    category: 'เครื่องดื่ม',
    desc: 'ผงมัทฉะแท้นำเข้า ตีสดผสมนมสดเนื้อเนียนนุ่ม',
    price: 75,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrChYF67jubP8jLW8Lpk0VZpiLJQmPpgTQie9CiBD3ghY4yZ5JE49JdDHhd8q5cPJHkbOSPvN3hDa9kefSRTc-37zOXCHTu_pxi3OjKtj4F2y2Dal-VIQiLTaNPyy4gtTIEGmDSpJid2TJOPjoDbJr-ci1SHnFffAGApYfKZA6mPO8uwmi4oVeptYodfVzQVbi3QSMIekxrG5VbSjZMFETfFwCUK_bKGl9oTOlfipxoddHAQ23-kpyWfzAyzRA',
    supportsSweetness: true,
  },
  {
    id: 13,
    name: 'น้ำแข็งเปล่า',
    category: 'เครื่องดื่ม',
    desc: 'น้ำแข็งหลอดสะอาด เสิร์ฟเต็มแก้วเย็นชื่นใจ',
    price: 3,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrA7lrIr5FtgSH4-ybq-d4xfvhzhmnqAQFsu1DybNQJhNAoLNYtbCEaU73vfDZosABzg2A9SPud4pZFEQY3yo7FAwY_yYoeIa1hm0LSDFJ8uuNjP-2ZK_aiY0YFAX3O92H0Dg90bu2PhmWobZXfdBhp6gfPthtsOOZ55tx-Ndc9ZSbRbxL4IY1PZV9ZKSy8bywjt_fI9yz2f-8p5pESO97SynltHNwWEH4KEZRaOvf33PiQFvw',
  },
  {
    id: 14,
    name: 'เป๊ปซี่',
    category: 'เครื่องดื่ม',
    desc: 'น้ำอัดลมเป๊ปซี่เย็นซ่าสดชื่น',
    price: 25,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrA1ZW_DwXfG3c1F4-VEN6uTNGTIZrQ-xLG_Q67EpYHkiNVVNjFfj4JiOzg1-XHsHMkJIqqw9JzrOI1JkOO5ye5F2WgegExyAaWUPxqVwyv48ePN8lGakgeodxBGAA3MRq13dnLBMli9isf2ZTHm7LoUTdnAraYfdDVaR4gwGYsuTe_Wlk2x43-wvyDJhrHsmf6rua0AwP_OmONzsDfiy-9reJOWfd6PLrmkA5XWD6-oTv7GJpD1',
  },
  {
    id: 15,
    name: 'แฟนต้าน้ำแดง',
    category: 'เครื่องดื่ม',
    desc: 'แฟนต้าน้ำแดงกลิ่นสตรอว์เบอร์รี หวานหอมซ่า',
    price: 25,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrC0zfyqaNxs39LhGDyQZDJZjN67Rrb68iyUmLI-nba-ATwiIzmiRrObKZXMrAx0dwV3x-_LXmno3FK3oN_b2UQct4NjaEkTDxOkTifrplM_AxIpKbbGx3QE1nUJHmU7Fjv4BgFUbsHRwp1aAym0uIAuZBYGTpmUEtxkD_JnqMgxkoeVJbEafvJLoYhXHgg7JREdId4jjUn7QeTMoewQ_NU6dGrVpqm5T05Z7T_BaDTPC6mcuPiteoz6rkE',
  },
  {
    id: 16,
    name: 'น้ำเขียว',
    category: 'เครื่องดื่ม',
    desc: 'แฟนต้าน้ำเขียวกลิ่นครีมโซดา หวานเย็นชื่นใจ',
    price: 25,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDwXx3vOhfnlVAeBwIO2erpnXvk5_kouao_LQosRHZOHFP4WQ3ictXuJLYtfMEz7hhtKExF36gsr6kBTUW4RMtYA4axw3sSi3MwZohBEue6vISYs-cuJVu4JjWkp_hlo-FWi9Gnt5oFgZPt8YhPvCzvA-N_82K6Q50rmvn40Otd0gRjMJBwzICXEYZPre23PVqi4oHY1Kj0cjzkEhxVW6pMB9bAntaZzQPGvrJBLHD-J5ZBLCJtRnfbXJnx',
  },
  {
    id: 17,
    name: 'สไปรท์',
    category: 'เครื่องดื่ม',
    desc: 'น้ำอัดลมสไปรท์กลิ่นเลมอนไลม์ ใสซ่าสดชื่น',
    price: 25,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBk67Gy387pOKQdrs2QZ4xxCAl5URST7aayYsBF8VsMwgGigXkHP4f9rBxHFXER87Gx42GOuL-SfQLgQP1ASsOp6cIN4XYlFDQ5jboxo7iffzyWeuINmiFJiOtCQjK5YpvVN0qLkzRjnvBuEyQ2VNx-5GcVoO0o_ClRpSIEML85tAZNd-cFWiATY_PLcCl8VDmwLuhSbOrrqHp9WAtTY_OwliRPMYWq5rOpg-QWh_xJcuGa84aTbA',
  },
];

// Matches the initial pre-selected cart from the Stitch design:
// ผัดไทยกุ้งสด (฿120) + ต้มยำกุ้งน้ำข้น (฿165) = 2 รายการ, ฿285
export const INITIAL_CART: Record<number, number> = {
  1: 1,
  6: 1,
};

export function formatBaht(amount: number): string {
  return `฿${amount.toLocaleString('en-US')}`;
}
