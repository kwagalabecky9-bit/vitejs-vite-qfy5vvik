import { useState, useMemo, useEffect } from "react";

function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : initial; }
    catch { return initial; }
  });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }, [key, value]);
  return [value, setValue];
}

// ── KITO real data from spreadsheet ──
const KITO_SALES_SEED=[{id:1000,date:"2025-12-03",product:"Earrings",qty:1,unitPrice:28000,total:28000,tithe:2800,restock:11200,bizExpenses:5600,profit:8400,ownerPay:2520,bizSavings:5880,notes:"First sale"},{id:1001,date:"2025-12-03",product:"Necklaces",qty:1,unitPrice:25000,total:25000,tithe:2500,restock:10000,bizExpenses:5000,profit:7500,ownerPay:2250,bizSavings:5250,notes:"Necklace custom Anne"},{id:1002,date:"2025-12-04",product:"Earrings",qty:1,unitPrice:18000,total:18000,tithe:1800,restock:7200,bizExpenses:3600,profit:5400,ownerPay:1620,bizSavings:3780,notes:"Pesh"},{id:1003,date:"2025-12-05",product:"Hamper",qty:1,unitPrice:50000,total:50000,tithe:5000,restock:20000,bizExpenses:10000,profit:15000,ownerPay:4500,bizSavings:10500,notes:"Kyaks"},{id:1004,date:"2025-12-05",product:"Card holder Pink",qty:1,unitPrice:20000,total:20000,tithe:2000,restock:8000,bizExpenses:4000,profit:6000,ownerPay:1800,bizSavings:4200,notes:"Edrine"},{id:1005,date:"2025-12-05",product:"Phone case",qty:1,unitPrice:20000,total:20000,tithe:2000,restock:8000,bizExpenses:4000,profit:6000,ownerPay:1800,bizSavings:4200,notes:"Maggie HR"},{id:1006,date:"2025-12-05",product:"Keychain",qty:1,unitPrice:20000,total:20000,tithe:2000,restock:8000,bizExpenses:4000,profit:6000,ownerPay:1800,bizSavings:4200,notes:"Mark Ethan"},{id:1007,date:"2025-12-06",product:"Watch Strap",qty:1,unitPrice:20000,total:20000,tithe:2000,restock:8000,bizExpenses:4000,profit:6000,ownerPay:1800,bizSavings:4200,notes:"Moose"},{id:1008,date:"2025-12-06",product:"Bangles",qty:2,unitPrice:12000,total:24000,tithe:2400,restock:9600,bizExpenses:4800,profit:7200,ownerPay:2160,bizSavings:5040,notes:"Jose"},{id:1009,date:"2025-12-10",product:"Necklaces",qty:1,unitPrice:20000,total:20000,tithe:2000,restock:8000,bizExpenses:4000,profit:6000,ownerPay:1800,bizSavings:4200,notes:"Communication house"},{id:1010,date:"2025-12-10",product:"Watch and bracelet",qty:1,unitPrice:160000,total:160000,tithe:16000,restock:64000,bizExpenses:32000,profit:48000,ownerPay:14400,bizSavings:33600,notes:""},{id:1011,date:"2025-12-10",product:"Necklaces",qty:1,unitPrice:15000,total:15000,tithe:1500,restock:6000,bizExpenses:3000,profit:4500,ownerPay:1350,bizSavings:3150,notes:""},{id:1012,date:"2025-12-12",product:"Earrings",qty:1,unitPrice:15000,total:15000,tithe:1500,restock:6000,bizExpenses:3000,profit:4500,ownerPay:1350,bizSavings:3150,notes:""},{id:1013,date:"2025-12-15",product:"Earrings",qty:1,unitPrice:14000,total:14000,tithe:1400,restock:5600,bizExpenses:2800,profit:4200,ownerPay:1260,bizSavings:2940,notes:""},{id:1014,date:"2025-12-18",product:"Hamper",qty:1,unitPrice:50000,total:50000,tithe:5000,restock:20000,bizExpenses:10000,profit:15000,ownerPay:4500,bizSavings:10500,notes:"Kasomi"},{id:1015,date:"2025-12-22",product:"Hamper",qty:1,unitPrice:50000,total:50000,tithe:5000,restock:20000,bizExpenses:10000,profit:15000,ownerPay:4500,bizSavings:10500,notes:"Mable"},{id:1016,date:"2025-12-23",product:"Earring set",qty:1,unitPrice:20000,total:20000,tithe:2000,restock:8000,bizExpenses:4000,profit:6000,ownerPay:1800,bizSavings:4200,notes:"Catherine"},{id:1017,date:"2025-12-23",product:"Watch and bracelet",qty:1,unitPrice:180000,total:180000,tithe:18000,restock:72000,bizExpenses:36000,profit:54000,ownerPay:16200,bizSavings:37800,notes:"Cindy adong"},{id:1018,date:"2025-12-24",product:"Ring set",qty:1,unitPrice:20000,total:20000,tithe:2000,restock:8000,bizExpenses:4000,profit:6000,ownerPay:1800,bizSavings:4200,notes:"Shadia"},{id:1019,date:"2025-12-23",product:"Earrings",qty:1,unitPrice:10000,total:10000,tithe:1000,restock:4000,bizExpenses:2000,profit:3000,ownerPay:900,bizSavings:2100,notes:"Catherine"},{id:1022,date:"2026-01-05",product:"Personalised Necklaces",qty:1,unitPrice:50000,total:50000,tithe:5000,restock:20000,bizExpenses:10000,profit:15000,ownerPay:4500,bizSavings:10500,notes:"Hrishi Princess"},{id:1023,date:"2026-01-06",product:"Earrings",qty:2,unitPrice:12500,total:25000,tithe:2500,restock:10000,bizExpenses:5000,profit:7500,ownerPay:2250,bizSavings:5250,notes:"Shillz natu"},{id:1024,date:"2026-01-08",product:"Card holder Pink",qty:1,unitPrice:20000,total:20000,tithe:2000,restock:8000,bizExpenses:4000,profit:6000,ownerPay:1800,bizSavings:4200,notes:"Kyle"},{id:1025,date:"2026-01-09",product:"Necklaces",qty:1,unitPrice:20000,total:20000,tithe:2000,restock:8000,bizExpenses:4000,profit:6000,ownerPay:1800,bizSavings:4200,notes:"Shillz natu"},{id:1026,date:"2026-01-09",product:"Earrings",qty:1,unitPrice:10000,total:10000,tithe:1000,restock:4000,bizExpenses:2000,profit:3000,ownerPay:900,bizSavings:2100,notes:"Shillz natu"},{id:1027,date:"2026-01-09",product:"Watch: Tiffany blue",qty:1,unitPrice:40000,total:40000,tithe:4000,restock:16000,bizExpenses:8000,profit:12000,ownerPay:3600,bizSavings:8400,notes:"Dianah"},{id:1028,date:"2026-01-09",product:"Personalised Necklaces",qty:1,unitPrice:15000,total:15000,tithe:1500,restock:6000,bizExpenses:3000,profit:4500,ownerPay:1350,bizSavings:3150,notes:"Denise sunshine"},{id:1029,date:"2026-01-10",product:"Personalised Necklaces",qty:1,unitPrice:20000,total:20000,tithe:2000,restock:8000,bizExpenses:4000,profit:6000,ownerPay:1800,bizSavings:4200,notes:"Najjuma"},{id:1030,date:"2026-01-20",product:"Personalised Anklet",qty:1,unitPrice:25000,total:25000,tithe:2500,restock:10000,bizExpenses:5000,profit:7500,ownerPay:2250,bizSavings:5250,notes:"Tony"},{id:1031,date:"2026-01-23",product:"Lanyards short",qty:1,unitPrice:20000,total:20000,tithe:2000,restock:8000,bizExpenses:4000,profit:6000,ownerPay:1800,bizSavings:4200,notes:"Mukyala pink"},{id:1032,date:"2026-01-22",product:"Glitter Hair pins",qty:2,unitPrice:10000,total:20000,tithe:2000,restock:8000,bizExpenses:4000,profit:6000,ownerPay:1800,bizSavings:4200,notes:"Ruthie"},{id:1033,date:"2026-01-24",product:"Lanyards short",qty:1,unitPrice:20000,total:20000,tithe:2000,restock:8000,bizExpenses:4000,profit:6000,ownerPay:1800,bizSavings:4200,notes:"Aggie"},{id:1034,date:"2026-01-24",product:"Lanyards short",qty:1,unitPrice:20000,total:20000,tithe:2000,restock:8000,bizExpenses:4000,profit:6000,ownerPay:1800,bizSavings:4200,notes:"ANSSK"},{id:1035,date:"2026-01-24",product:"Lanyards Long Purse",qty:1,unitPrice:30000,total:30000,tithe:3000,restock:12000,bizExpenses:6000,profit:9000,ownerPay:2700,bizSavings:6300,notes:"Mega standard"},{id:1036,date:"2026-01-26",product:"Lanyards Long",qty:1,unitPrice:25000,total:25000,tithe:2500,restock:10000,bizExpenses:5000,profit:7500,ownerPay:2250,bizSavings:5250,notes:"Olga"},{id:1037,date:"2026-01-26",product:"Lanyards short",qty:1,unitPrice:20000,total:20000,tithe:2000,restock:8000,bizExpenses:4000,profit:6000,ownerPay:1800,bizSavings:4200,notes:"Cindy"},{id:1041,date:"2026-02-02",product:"Lanyards short",qty:2,unitPrice:20000,total:40000,tithe:4000,restock:16000,bizExpenses:8000,profit:12000,ownerPay:3600,bizSavings:8400,notes:"Laura and Rhona"},{id:1042,date:"2026-02-10",product:"Lanyards short",qty:1,unitPrice:20000,total:20000,tithe:2000,restock:8000,bizExpenses:4000,profit:6000,ownerPay:1800,bizSavings:4200,notes:"Anita Kiwatule"},{id:1043,date:"2026-02-10",product:"Valentine Custom",qty:1,unitPrice:243000,total:243000,tithe:24300,restock:97200,bizExpenses:48600,profit:72900,ownerPay:21870,bizSavings:51030,notes:"Ethan"},{id:1044,date:"2026-02-10",product:"Valentine Custom 2",qty:1,unitPrice:260000,total:260000,tithe:26000,restock:104000,bizExpenses:52000,profit:78000,ownerPay:23400,bizSavings:54600,notes:"Anwar"},{id:1045,date:"2026-02-10",product:"Valentine Hampers",qty:1,unitPrice:50000,total:50000,tithe:5000,restock:20000,bizExpenses:10000,profit:15000,ownerPay:4500,bizSavings:10500,notes:"Samuel"},{id:1046,date:"2026-02-10",product:"Valentine Hampers",qty:1,unitPrice:50000,total:50000,tithe:5000,restock:20000,bizExpenses:10000,profit:15000,ownerPay:4500,bizSavings:10500,notes:"Ruben"},{id:1047,date:"2026-02-10",product:"Valentine Hampers",qty:1,unitPrice:50000,total:50000,tithe:5000,restock:20000,bizExpenses:10000,profit:15000,ownerPay:4500,bizSavings:10500,notes:"Kemi"},{id:1048,date:"2026-02-10",product:"Valentine Hampers",qty:1,unitPrice:50000,total:50000,tithe:5000,restock:20000,bizExpenses:10000,profit:15000,ownerPay:4500,bizSavings:10500,notes:"Birungi Liz"},{id:1049,date:"2026-02-11",product:"Valentine flowers",qty:1,unitPrice:200000,total:200000,tithe:20000,restock:80000,bizExpenses:40000,profit:60000,ownerPay:18000,bizSavings:42000,notes:"Chris"},{id:1050,date:"2026-02-11",product:"Necklaces",qty:1,unitPrice:25000,total:25000,tithe:2500,restock:10000,bizExpenses:5000,profit:7500,ownerPay:2250,bizSavings:5250,notes:"Anita Sheraton"},{id:1051,date:"2026-02-11",product:"Earrings",qty:1,unitPrice:15000,total:15000,tithe:1500,restock:6000,bizExpenses:3000,profit:4500,ownerPay:1350,bizSavings:3150,notes:"Anita Sheraton"},{id:1052,date:"2026-02-11",product:"Necklaces",qty:1,unitPrice:30000,total:30000,tithe:3000,restock:12000,bizExpenses:6000,profit:9000,ownerPay:2700,bizSavings:6300,notes:"Langido"},{id:1053,date:"2026-02-14",product:"Valentine Hampers",qty:1,unitPrice:50000,total:50000,tithe:5000,restock:20000,bizExpenses:10000,profit:15000,ownerPay:4500,bizSavings:10500,notes:"Shine"},{id:1054,date:"2026-02-14",product:"Valentine Custom",qty:1,unitPrice:180000,total:180000,tithe:18000,restock:72000,bizExpenses:36000,profit:54000,ownerPay:16200,bizSavings:37800,notes:"Steph"},{id:1055,date:"2026-02-14",product:"Necklaces",qty:1,unitPrice:30000,total:30000,tithe:3000,restock:12000,bizExpenses:6000,profit:9000,ownerPay:2700,bizSavings:6300,notes:"Treasure"},{id:1056,date:"2026-02-14",product:"Earrings",qty:1,unitPrice:15000,total:15000,tithe:1500,restock:6000,bizExpenses:3000,profit:4500,ownerPay:1350,bizSavings:3150,notes:"Diana"},{id:1057,date:"2026-02-14",product:"Flowers and Cake",qty:1,unitPrice:200000,total:200000,tithe:20000,restock:80000,bizExpenses:40000,profit:60000,ownerPay:18000,bizSavings:42000,notes:"Samuel"},{id:1058,date:"2026-02-14",product:"Valentine Custom",qty:1,unitPrice:150000,total:150000,tithe:15000,restock:60000,bizExpenses:30000,profit:45000,ownerPay:13500,bizSavings:31500,notes:"Evans"},{id:1059,date:"2026-02-14",product:"Valentine Hampers",qty:1,unitPrice:60000,total:60000,tithe:6000,restock:24000,bizExpenses:12000,profit:18000,ownerPay:5400,bizSavings:12600,notes:"Keson"},{id:1060,date:"2026-02-18",product:"Watches Angie",qty:2,unitPrice:70000,total:140000,tithe:14000,restock:56000,bizExpenses:28000,profit:42000,ownerPay:12600,bizSavings:29400,notes:""},{id:1061,date:"2026-02-19",product:"Flowers and Chocolate",qty:1,unitPrice:125000,total:125000,tithe:12500,restock:50000,bizExpenses:25000,profit:37500,ownerPay:11250,bizSavings:26250,notes:""},{id:1062,date:"2026-02-24",product:"Bangles",qty:1,unitPrice:20000,total:20000,tithe:2000,restock:8000,bizExpenses:4000,profit:6000,ownerPay:1800,bizSavings:4200,notes:""},{id:1065,date:"2026-03-02",product:"Custom mugs",qty:3,unitPrice:30000,total:90000,tithe:9000,restock:36000,bizExpenses:18000,profit:27000,ownerPay:8100,bizSavings:18900,notes:"Shaun"},{id:1066,date:"2026-03-15",product:"Personalised Necklaces",qty:1,unitPrice:50000,total:50000,tithe:5000,restock:20000,bizExpenses:10000,profit:15000,ownerPay:4500,bizSavings:10500,notes:"Chaka / Ronita"},{id:1067,date:"2026-03-17",product:"Personalised Necklaces",qty:1,unitPrice:60000,total:60000,tithe:6000,restock:24000,bizExpenses:12000,profit:18000,ownerPay:5400,bizSavings:12600,notes:"Bex"}];
const KITO_INVENTORY_SEED=[{id:2000,product:"Earrings",category:"Jewelry",costPrice:5226,sellingPrice:14000,profitPerItem:8774,startingQty:30,soldQty:10,remainingQty:20,reorderLevel:3,supplier:"Local Supplier",notes:"Best seller"},{id:2001,product:"Necklaces",category:"Jewelry",costPrice:13000,sellingPrice:25000,profitPerItem:12000,startingQty:30,soldQty:7,remainingQty:23,reorderLevel:3,supplier:"",notes:""},{id:2002,product:"Card holder Pink",category:"Accessories",costPrice:6256,sellingPrice:20000,profitPerItem:13744,startingQty:2,soldQty:2,remainingQty:0,reorderLevel:3,supplier:"SHEIN",notes:""},{id:2003,product:"Phone Case",category:"Accessories",costPrice:13000,sellingPrice:20000,profitPerItem:7000,startingQty:30,soldQty:1,remainingQty:29,reorderLevel:3,supplier:"",notes:""},{id:2004,product:"Hamper",category:"Gifts",costPrice:13892,sellingPrice:50000,profitPerItem:36108,startingQty:10,soldQty:3,remainingQty:7,reorderLevel:3,supplier:"",notes:""},{id:2005,product:"Keychain",category:"Jewelry",costPrice:15399,sellingPrice:20000,profitPerItem:4601,startingQty:5,soldQty:1,remainingQty:4,reorderLevel:3,supplier:"",notes:""},{id:2006,product:"Watch Strap",category:"Accessories",costPrice:4784,sellingPrice:20000,profitPerItem:15216,startingQty:6,soldQty:1,remainingQty:5,reorderLevel:3,supplier:"",notes:""},{id:2007,product:"Bangles",category:"Jewelry",costPrice:10000,sellingPrice:12000,profitPerItem:2000,startingQty:10,soldQty:2,remainingQty:8,reorderLevel:3,supplier:"",notes:""},{id:2008,product:"Watch and bracelet",category:"Jewelry",costPrice:130000,sellingPrice:160000,profitPerItem:30000,startingQty:10,soldQty:2,remainingQty:8,reorderLevel:3,supplier:"",notes:""},{id:2009,product:"Earring set",category:"Jewelry",costPrice:15000,sellingPrice:20000,profitPerItem:5000,startingQty:10,soldQty:1,remainingQty:9,reorderLevel:3,supplier:"Joselyn",notes:""},{id:2010,product:"Ring set",category:"Jewelry",costPrice:10000,sellingPrice:20000,profitPerItem:10000,startingQty:10,soldQty:1,remainingQty:9,reorderLevel:3,supplier:"Bloom",notes:""},{id:2011,product:"Personalised Necklaces",category:"Jewelry",costPrice:35000,sellingPrice:50000,profitPerItem:15000,startingQty:50,soldQty:4,remainingQty:46,reorderLevel:3,supplier:"",notes:""},{id:2012,product:"Watch: Tiffany blue",category:"Jewelry",costPrice:90000,sellingPrice:130000,profitPerItem:40000,startingQty:3,soldQty:1,remainingQty:2,reorderLevel:3,supplier:"",notes:""},{id:2013,product:"Personalised Anklet",category:"Jewelry",costPrice:16000,sellingPrice:50000,profitPerItem:34000,startingQty:5,soldQty:1,remainingQty:4,reorderLevel:3,supplier:"",notes:""},{id:2014,product:"Lanyards short",category:"Accessories",costPrice:7728,sellingPrice:20000,profitPerItem:12272,startingQty:7,soldQty:7,remainingQty:0,reorderLevel:3,supplier:"SHEIN",notes:""},{id:2015,product:"Lanyards Long",category:"Accessories",costPrice:14720,sellingPrice:25000,profitPerItem:10280,startingQty:5,soldQty:1,remainingQty:4,reorderLevel:3,supplier:"SHEIN",notes:""},{id:2016,product:"Lanyards Long Purse",category:"Accessories",costPrice:16082,sellingPrice:30000,profitPerItem:13918,startingQty:3,soldQty:1,remainingQty:2,reorderLevel:3,supplier:"SHEIN",notes:""},{id:2017,product:"Glitter Hair pins",category:"Accessories",costPrice:3000,sellingPrice:10000,profitPerItem:7000,startingQty:10,soldQty:2,remainingQty:8,reorderLevel:3,supplier:"ALIEXPRESS",notes:""},{id:2018,product:"Valentine Hampers",category:"Gifts",costPrice:27500,sellingPrice:50000,profitPerItem:22500,startingQty:10,soldQty:4,remainingQty:6,reorderLevel:3,supplier:"",notes:""},{id:2019,product:"Valentine Custom",category:"Gifts",costPrice:200000,sellingPrice:243000,profitPerItem:43000,startingQty:2,soldQty:2,remainingQty:0,reorderLevel:3,supplier:"ethan",notes:""},{id:2020,product:"Valentine Custom 2",category:"Gifts",costPrice:200000,sellingPrice:260000,profitPerItem:60000,startingQty:2,soldQty:2,remainingQty:0,reorderLevel:3,supplier:"",notes:""},{id:2021,product:"Valentine flowers",category:"Gifts",costPrice:150000,sellingPrice:200000,profitPerItem:50000,startingQty:2,soldQty:1,remainingQty:0,reorderLevel:3,supplier:"",notes:""},{id:2022,product:"Flowers and Cake",category:"Gifts",costPrice:150000,sellingPrice:200000,profitPerItem:50000,startingQty:2,soldQty:1,remainingQty:1,reorderLevel:3,supplier:"",notes:""},{id:2023,product:"Watches Angie",category:"Jewelry",costPrice:50000,sellingPrice:70000,profitPerItem:20000,startingQty:5,soldQty:2,remainingQty:3,reorderLevel:3,supplier:"Aisha",notes:""},{id:2024,product:"Custom mugs",category:"Gifts",costPrice:15000,sellingPrice:30000,profitPerItem:15000,startingQty:10,soldQty:3,remainingQty:7,reorderLevel:3,supplier:"",notes:""}];
const KITO_EXPENSES_SEED=[{id:3000,date:"2025-12-06",type:"Tithe",amount:22500,bucket:"Tithe Bucket",supplier:"",notes:""},{id:3001,date:"2025-12-06",type:"Stock",amount:20000,bucket:"Restock bucket",supplier:"",notes:""},{id:3002,date:"2025-12-10",type:"Owner Pay",amount:20250,bucket:"Owner Pay",supplier:"",notes:""},{id:3003,date:"2025-12-15",type:"Stock",amount:20000,bucket:"Business Expenses",supplier:"",notes:""},{id:3004,date:"2025-12-23",type:"Earrings from Joselyn",amount:15000,bucket:"Business Expenses",supplier:"Joselyn",notes:""},{id:3005,date:"2025-12-24",type:"Tithe",amount:55400,bucket:"Tithe Bucket",supplier:"",notes:""},{id:3006,date:"2025-12-23",type:"Stock: watch from Vero",amount:80000,bucket:"Business Expenses",supplier:"Vero",notes:""},{id:3007,date:"2025-12-24",type:"Owner Pay",amount:49860,bucket:"Owner Pay",supplier:"",notes:""},{id:3008,date:"2026-01-05",type:"Stock: Personalised",amount:35000,bucket:"Business Expenses",supplier:"",notes:""},{id:3009,date:"2026-01-05",type:"Stock: Angel",amount:14265,bucket:"Business Expenses",supplier:"",notes:""},{id:3010,date:"2026-01-09",type:"Owner pay",amount:15000,bucket:"Owner Pay",supplier:"",notes:""},{id:3011,date:"2026-01-09",type:"Stock: Personalised",amount:15700,bucket:"Business Expenses",supplier:"aliexpress",notes:""},{id:3012,date:"2026-01-26",type:"Packaging valentine",amount:80000,bucket:"Business Expenses",supplier:"Langido",notes:"30pcs"},{id:3013,date:"2026-02-10",type:"Necklaces Joselyn",amount:25000,bucket:"Business Expenses",supplier:"Joselyn",notes:"2pcs"},{id:3014,date:"2026-02-10",type:"Scrunchies",amount:10000,bucket:"Business Expenses",supplier:"Joselyn",notes:"5pcs"},{id:3015,date:"2026-02-10",type:"Packaging Ethan",amount:25000,bucket:"Business Expenses",supplier:"Joselyn",notes:""},{id:3016,date:"2026-02-10",type:"Lingerie",amount:67000,bucket:"Business Expenses",supplier:"Braass",notes:""},{id:3017,date:"2026-02-14",type:"Watch and bracelet",amount:100000,bucket:"Business Expenses",supplier:"Aisha",notes:""},{id:3018,date:"2026-02-15",type:"Necklace / treasure",amount:25000,bucket:"Business Expenses",supplier:"",notes:""},{id:3019,date:"2026-02-15",type:"Earrings / Diana",amount:12000,bucket:"Business Expenses",supplier:"",notes:""},{id:3020,date:"2026-02-15",type:"Flowers / Evans",amount:100000,bucket:"Business Expenses",supplier:"",notes:""},{id:3021,date:"2026-02-14",type:"Wallet, scrunchies / Keson",amount:35000,bucket:"Business Expenses",supplier:"",notes:""},{id:3022,date:"2026-02-10",type:"Valentine cards",amount:5000,bucket:"Business Expenses",supplier:"",notes:""},{id:3023,date:"2026-02-15",type:"Flowers and chocolate / Steph",amount:100000,bucket:"Business Expenses",supplier:"",notes:""},{id:3024,date:"2026-02-15",type:"Emma",amount:50000,bucket:"Business Expenses",supplier:"",notes:""},{id:3025,date:"2026-02-15",type:"Custom mugs",amount:45000,bucket:"Business Expenses",supplier:"",notes:""},{id:3026,date:"2026-03-02",type:"Personalised Necklaces",amount:35000,bucket:"Business Expenses",supplier:"",notes:""}];

const CURRENCIES={KES:{symbol:"KES",name:"Kenyan Shilling",locale:"en-KE"},UGX:{symbol:"UGX",name:"Ugandan Shilling",locale:"en-UG"},USD:{symbol:"USD",name:"US Dollar",locale:"en-US"},TZS:{symbol:"TZS",name:"Tanzanian Shilling",locale:"en-TZ"}};
const PERSONAL_CATEGORIES={needs:["Housing","Food & Groceries","Utilities","Transport","Healthcare","Education","Insurance","Debt Payments"],wants:["Dining Out","Entertainment","Shopping","Travel","Subscriptions","Hobbies","Beauty & Personal Care","Gifts"],savings:["Emergency Fund","Investments","Retirement","Savings Account"],debt:["Credit Card","Loan","Mortgage","Student Loan","Other Debt"]};
const ALL_PERSONAL_CATS=Object.values(PERSONAL_CATEGORIES).flat();
const ACC_COLORS=["#7c9fd4","#7ec8a0","#c9a96e","#a08cbf","#78b8c8","#e8a598","#6db89a","#b0a0d8"];
const ACC_ICONS=["🏦","💳","💰","🏧","📱","💵","🏠","📊"];
const GOAL_ICONS=["🏠","🚗","✈️","🎓","💍","📱","💻","🏋️","👶","🌍","🎯","💎"];
const MONTHS=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const TIPS=["Try the 50/30/20 rule: 50% needs, 30% wants, 20% savings.","Pay yourself first — automate savings before spending.","Review subscriptions monthly. Cancel what you don't use.","An emergency fund covers 3–6 months of expenses.","High-interest debt costs more. Tackle it first.","Separate business and personal finances from day one.","Track every shilling. Awareness is the first step to change.","Set aside 25–30% of business income for taxes.","Pay yourself a consistent salary from your business.","Your net worth = assets minus liabilities. Track it monthly."];
const C={needs:"#c9a96e",wants:"#a08cbf",savings:"#7ec8a0",debt:"#e8a598",income:"#7c9fd4"};
const BUCKET_COLORS={tithe:"#a08cbf",restock:"#7c9fd4",bizExpenses:"#c9a96e",ownerPay:"#7ec8a0",bizSavings:"#6db89a"};

const initPersonalAccounts=[{id:1,name:"Main Account",icon:"🏦",color:"#7c9fd4",balance:120000,type:"Checking"},{id:2,name:"Savings Jar",icon:"💰",color:"#7ec8a0",balance:45000,type:"Savings"},{id:3,name:"Mobile Money",icon:"📱",color:"#c9a96e",balance:18500,type:"Mobile"}];
const initPersonalEntries=[{id:1,type:"income",label:"Salary",amount:120000,category:"Income",classification:"income",date:"2026-03-01",accountId:1},{id:2,type:"expense",label:"Rent",amount:35000,category:"Housing",classification:"needs",date:"2026-03-02",accountId:1},{id:3,type:"expense",label:"Groceries",amount:12000,category:"Food & Groceries",classification:"needs",date:"2026-03-05",accountId:1},{id:4,type:"expense",label:"Netflix",amount:1200,category:"Subscriptions",classification:"wants",date:"2026-03-05",accountId:3},{id:5,type:"expense",label:"Emergency Fund",amount:10000,category:"Emergency Fund",classification:"savings",date:"2026-03-06",accountId:2},{id:6,type:"expense",label:"Credit Card",amount:8000,category:"Credit Card",classification:"debt",date:"2026-03-07",accountId:1},{id:7,type:"expense",label:"Dining Out",amount:6000,category:"Dining Out",classification:"wants",date:"2026-03-10",accountId:3},{id:8,type:"expense",label:"Transport",amount:5000,category:"Transport",classification:"needs",date:"2026-03-10",accountId:3},{id:9,type:"income",label:"Salary",amount:120000,category:"Income",classification:"income",date:"2026-02-01",accountId:1},{id:10,type:"expense",label:"Rent",amount:35000,category:"Housing",classification:"needs",date:"2026-02-02",accountId:1},{id:11,type:"expense",label:"Groceries",amount:14500,category:"Food & Groceries",classification:"needs",date:"2026-02-05",accountId:1},{id:13,type:"income",label:"Salary",amount:120000,category:"Income",classification:"income",date:"2026-01-01",accountId:1},{id:14,type:"expense",label:"Rent",amount:35000,category:"Housing",classification:"needs",date:"2026-01-02",accountId:1},{id:15,type:"expense",label:"Groceries",amount:11000,category:"Food & Groceries",classification:"needs",date:"2026-01-05",accountId:1}];

export default function App() {
  const [mode,setMode]=useLocalStorage("fv5_mode","personal");
  const [currency,setCurrency]=useLocalStorage("fv5_currency","UGX");
  const [pAccounts,setPAccounts]=useLocalStorage("fv5_pacc",initPersonalAccounts);
  const [pEntries,setPEntries]=useLocalStorage("fv5_pent",initPersonalEntries);
  const [debtList,setDebtList]=useLocalStorage("fv5_debts",[{id:1,name:"Credit Card",balance:45000,rate:24,minPayment:2000},{id:2,name:"Car Loan",balance:320000,rate:14,minPayment:8000}]);
  const [assets,setAssets]=useLocalStorage("fv5_assets",[{id:1,name:"Land / Property",value:2500000,type:"Real Estate"},{id:2,name:"Investment Portfolio",value:180000,type:"Investments"}]);
  const [budgets,setBudgets]=useLocalStorage("fv5_budgets",[{id:1,category:"Food & Groceries",limit:15000},{id:2,category:"Dining Out",limit:8000},{id:3,category:"Transport",limit:7000},{id:4,category:"Entertainment",limit:5000}]);
  const [goals,setGoals]=useLocalStorage("fv5_goals",[{id:1,name:"New Laptop",icon:"💻",color:"#7c9fd4",target:150000,saved:45000,deadline:"2026-12-01",note:"Work from home setup"},{id:2,name:"Holiday Trip",icon:"✈️",color:"#7ec8a0",target:300000,saved:80000,deadline:"2026-08-01",note:"Family holiday"}]);
  const [incomeSources,setIncomeSources]=useLocalStorage("fv5_income",[{id:1,name:"Main Job",type:"Salary",monthly:120000,taxable:true}]);
  // KITO business data
  const [kitoSales,setKitoSales]=useLocalStorage("fv5_ksales",KITO_SALES_SEED);
  const [kitoInventory,setKitoInventory]=useLocalStorage("fv5_kinv",KITO_INVENTORY_SEED);
  const [kitoExpenses,setKitoExpenses]=useLocalStorage("fv5_kexp",KITO_EXPENSES_SEED);

  const [view,setView]=useState("dashboard");
  const [showCurrencyMenu,setShowCurrencyMenu]=useState(false);
  const [tipIdx]=useState(()=>Math.floor(Math.random()*TIPS.length));
  // Personal UI state
  const [editingAccount,setEditingAccount]=useState(null);
  const [showAddAccount,setShowAddAccount]=useState(false);
  const [newAccount,setNewAccount]=useState({name:"",icon:"🏦",color:"#7c9fd4",balance:"",type:"Checking"});
  const [pForm,setPForm]=useState({type:"expense",label:"",amount:"",category:"Housing",classification:"needs",date:new Date().toISOString().slice(0,10),accountId:1});
  const [debtForm,setDebtForm]=useState({name:"",balance:"",rate:"",minPayment:""});
  const [showDebtForm,setShowDebtForm]=useState(false);
  const [editingDebt,setEditingDebt]=useState(null);
  const [assetForm,setAssetForm]=useState({name:"",value:"",type:"Real Estate"});
  const [showAssetForm,setShowAssetForm]=useState(false);
  const [editingAsset,setEditingAsset]=useState(null);
  const [budgetForm,setBudgetForm]=useState({category:"Housing",limit:""});
  const [showBudgetForm,setShowBudgetForm]=useState(false);
  const [editingBudget,setEditingBudget]=useState(null);
  const [goalForm,setGoalForm]=useState({name:"",icon:"🎯",color:"#7c9fd4",target:"",saved:"",deadline:"",note:""});
  const [showGoalForm,setShowGoalForm]=useState(false);
  const [editingGoal,setEditingGoal]=useState(null);
  const [contributingGoal,setContributingGoal]=useState(null);
  const [contributeAmt,setContributeAmt]=useState("");
  const [showIncomeForm,setShowIncomeForm]=useState(false);
  const [incomeSourceForm,setIncomeSourceForm]=useState({name:"",type:"Salary",monthly:"",taxable:true});
  // KITO UI state
  const [saleForm,setSaleForm]=useState({date:new Date().toISOString().slice(0,10),product:"",qty:1,unitPrice:""});
  const [expForm,setExpForm]=useState({date:new Date().toISOString().slice(0,10),type:"",amount:"",bucket:"Business Expenses",supplier:"",notes:""});
  const [showExpForm,setShowExpForm]=useState(false);
  const [invForm,setInvForm]=useState({product:"",category:"Jewelry",costPrice:"",sellingPrice:"",startingQty:"",remainingQty:"",reorderLevel:3,supplier:"",notes:""});
  const [showInvForm,setShowInvForm]=useState(false);
  const [editingInv,setEditingInv]=useState(null);
  const [invSearch,setInvSearch]=useState("");
  const [salesSearch,setSalesSearch]=useState("");
  const [filterMonth,setFilterMonth]=useState("all");

  const isPersonal=mode==="personal";
  const fmt=(n)=>`${CURRENCIES[currency].symbol} ${Number(n||0).toLocaleString(CURRENCIES[currency].locale,{minimumFractionDigits:0})}`;
  const pct=(a,b)=>(b>0?((a/b)*100).toFixed(1):"0.0");

  // Personal calculations
  const pIncome=useMemo(()=>pEntries.filter(e=>e.type==="income").reduce((s,e)=>s+e.amount,0),[pEntries]);
  const pExpenses=useMemo(()=>pEntries.filter(e=>e.type==="expense"),[pEntries]);
  const pTotalExp=useMemo(()=>pExpenses.reduce((s,e)=>s+e.amount,0),[pExpenses]);
  const byClass=useMemo(()=>({needs:pExpenses.filter(e=>e.classification==="needs").reduce((s,e)=>s+e.amount,0),wants:pExpenses.filter(e=>e.classification==="wants").reduce((s,e)=>s+e.amount,0),savings:pExpenses.filter(e=>e.classification==="savings").reduce((s,e)=>s+e.amount,0),debt:pExpenses.filter(e=>e.classification==="debt").reduce((s,e)=>s+e.amount,0)}),[pExpenses]);
  const spentByCat=useMemo(()=>{const m={};pExpenses.forEach(e=>{m[e.category]=(m[e.category]||0)+e.amount;});return m;},[pExpenses]);
  const pByCat=useMemo(()=>{const m={};pExpenses.forEach(e=>{m[e.category]=(m[e.category]||0)+e.amount;});return Object.entries(m).sort((a,b)=>b[1]-a[1]);},[pExpenses]);
  const pRemaining=pIncome-pTotalExp;
  const pMonthly=useMemo(()=>{
    const now=new Date();
    return Array.from({length:4},(_,i)=>{
      const d=new Date(now.getFullYear(),now.getMonth()-(3-i),1);
      const yr=d.getFullYear(),mo=d.getMonth();
      const me=pEntries.filter(e=>{const ed=new Date(e.date);return ed.getFullYear()===yr&&ed.getMonth()===mo;});
      return{label:MONTHS[mo],revenue:me.filter(e=>e.type==="income").reduce((s,e)=>s+e.amount,0),profit:me.filter(e=>e.type==="expense").reduce((s,e)=>s+e.amount,0)};
    });
  },[pEntries]);
  const pAccBal=pAccounts.reduce((s,a)=>s+a.balance,0);
  const totalAssetVal=assets.reduce((s,a)=>s+a.value,0)+pAccBal;
  const totalDebt=debtList.reduce((s,d)=>s+d.balance,0);
  const netWorth=totalAssetVal-totalDebt;
  const totalMonthlyIncome=incomeSources.reduce((s,i)=>s+(parseFloat(i.monthly)||0),0);
  const estimateTax=(m)=>{const a=m*12;let t=0;if(a<=288000)t=a*0.1;else if(a<=388000)t=28800+(a-288000)*0.25;else if(a<=6000000)t=53800+(a-388000)*0.3;else t=53800+1683600+(a-6000000)*0.325;return Math.round(t/12);};
  const estTax=estimateTax(totalMonthlyIncome);
  const takeHome=totalMonthlyIncome-estTax;

  // KITO calculations
  const filteredSales=useMemo(()=>{
    let s=kitoSales;
    if(filterMonth!=="all")s=s.filter(sale=>sale.date.startsWith(filterMonth));
    if(salesSearch)s=s.filter(sale=>sale.product.toLowerCase().includes(salesSearch.toLowerCase())||sale.notes.toLowerCase().includes(salesSearch.toLowerCase()));
    return s.sort((a,b)=>new Date(b.date)-new Date(a.date));
  },[kitoSales,filterMonth,salesSearch]);

  const kitoTotals=useMemo(()=>({revenue:filteredSales.reduce((s,e)=>s+e.total,0),tithe:filteredSales.reduce((s,e)=>s+e.tithe,0),restock:filteredSales.reduce((s,e)=>s+e.restock,0),bizExpenses:filteredSales.reduce((s,e)=>s+e.bizExpenses,0),profit:filteredSales.reduce((s,e)=>s+e.profit,0),ownerPay:filteredSales.reduce((s,e)=>s+e.ownerPay,0),bizSavings:filteredSales.reduce((s,e)=>s+e.bizSavings,0),txns:filteredSales.length}),[filteredSales]);

  const kitoMonthly=useMemo(()=>{
    const now=new Date();
    return Array.from({length:4},(_,i)=>{
      const d=new Date(now.getFullYear(),now.getMonth()-(3-i),1);
      const key=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;
      const ms=kitoSales.filter(s=>s.date.startsWith(key));
      return{label:MONTHS[d.getMonth()],revenue:ms.reduce((s,e)=>s+e.total,0),profit:ms.reduce((s,e)=>s+e.profit,0),txns:ms.length};
    });
  },[kitoSales]);

  const topProducts=useMemo(()=>{
    const m={};
    kitoSales.forEach(s=>{if(!m[s.product])m[s.product]={product:s.product,qty:0,revenue:0,profit:0};m[s.product].qty+=s.qty;m[s.product].revenue+=s.total;m[s.product].profit+=s.profit;});
    return Object.values(m).sort((a,b)=>b.revenue-a.revenue).slice(0,8);
  },[kitoSales]);

  const needsReorder=kitoInventory.filter(i=>i.remainingQty<=i.reorderLevel);
  const filteredInv=kitoInventory.filter(i=>i.product.toLowerCase().includes(invSearch.toLowerCase()));

  const allMonths=useMemo(()=>{
    const s=new Set(kitoSales.map(s=>s.date.slice(0,7)));
    return["all",...Array.from(s).sort().reverse()];
  },[kitoSales]);

  // Personal actions
  const addPersonalEntry=()=>{if(!pForm.label||!pForm.amount)return;const e={...pForm,id:Date.now(),amount:parseFloat(pForm.amount)};if(pForm.type==="income"){e.classification="income";e.category="Income";}setPEntries(p=>[e,...p]);setPForm(f=>({...f,label:"",amount:""}));};
  const addSale=()=>{
    if(!saleForm.product||!saleForm.unitPrice)return;
    const total=saleForm.qty*parseFloat(saleForm.unitPrice);
    const tithe=total*0.1,restock=total*0.4,bizExpenses=total*0.2,profit=total*0.3,ownerPay=profit*0.3,bizSavings=profit*0.7;
    setKitoSales(p=>[{id:Date.now(),...saleForm,qty:parseInt(saleForm.qty),unitPrice:parseFloat(saleForm.unitPrice),total,tithe,restock,bizExpenses,profit,ownerPay,bizSavings,notes:""},...p]);
    setSaleForm(f=>({...f,product:"",qty:1,unitPrice:""}));
  };
  const addExpense=()=>{if(!expForm.type||!expForm.amount)return;setKitoExpenses(p=>[{...expForm,id:Date.now(),amount:parseFloat(expForm.amount)},...p]);setExpForm(f=>({...f,type:"",amount:"",supplier:"",notes:""}));setShowExpForm(false);};
  const addInventory=()=>{if(!invForm.product||!invForm.sellingPrice)return;setKitoInventory(p=>[{...invForm,id:Date.now(),costPrice:parseFloat(invForm.costPrice)||0,sellingPrice:parseFloat(invForm.sellingPrice),startingQty:parseInt(invForm.startingQty)||0,remainingQty:parseInt(invForm.remainingQty)||parseInt(invForm.startingQty)||0,soldQty:0,reorderLevel:parseInt(invForm.reorderLevel)||3,profitPerItem:(parseFloat(invForm.sellingPrice)||0)-(parseFloat(invForm.costPrice)||0)},...p]);setInvForm({product:"",category:"Jewelry",costPrice:"",sellingPrice:"",startingQty:"",remainingQty:"",reorderLevel:3,supplier:"",notes:""});setShowInvForm(false);};
  const saveInv=(u)=>{setKitoInventory(p=>p.map(i=>i.id===u.id?{...u,costPrice:parseFloat(u.costPrice)||0,sellingPrice:parseFloat(u.sellingPrice),remainingQty:parseInt(u.remainingQty)||0,reorderLevel:parseInt(u.reorderLevel)||3,profitPerItem:(parseFloat(u.sellingPrice)||0)-(parseFloat(u.costPrice)||0)}:i));setEditingInv(null);};
  const addDebt=()=>{if(!debtForm.name||!debtForm.balance)return;setDebtList(p=>[...p,{...debtForm,id:Date.now(),balance:parseFloat(debtForm.balance),rate:parseFloat(debtForm.rate)||0,minPayment:parseFloat(debtForm.minPayment)||0}]);setDebtForm({name:"",balance:"",rate:"",minPayment:""});setShowDebtForm(false);};
  const saveDebt=(u)=>{setDebtList(p=>p.map(d=>d.id===u.id?{...u,balance:parseFloat(u.balance),rate:parseFloat(u.rate)||0,minPayment:parseFloat(u.minPayment)||0}:d));setEditingDebt(null);};
  const deleteDebt=(id)=>setDebtList(p=>p.filter(d=>d.id!==id));
  const addAsset=()=>{if(!assetForm.name||!assetForm.value)return;setAssets(p=>[...p,{...assetForm,id:Date.now(),value:parseFloat(assetForm.value)}]);setAssetForm({name:"",value:"",type:"Real Estate"});setShowAssetForm(false);};
  const saveAsset=(u)=>{setAssets(p=>p.map(a=>a.id===u.id?{...u,value:parseFloat(u.value)}:a));setEditingAsset(null);};
  const addBudget=()=>{if(!budgetForm.category||!budgetForm.limit)return;if(budgets.find(b=>b.category===budgetForm.category)){alert("Budget exists.");return;}setBudgets(p=>[...p,{...budgetForm,id:Date.now(),limit:parseFloat(budgetForm.limit)}]);setBudgetForm({category:"Housing",limit:""});setShowBudgetForm(false);};
  const saveBudget=(u)=>{setBudgets(p=>p.map(b=>b.id===u.id?{...u,limit:parseFloat(u.limit)}:b));setEditingBudget(null);};
  const addGoal=()=>{if(!goalForm.name||!goalForm.target)return;setGoals(p=>[...p,{...goalForm,id:Date.now(),target:parseFloat(goalForm.target),saved:parseFloat(goalForm.saved)||0}]);setGoalForm({name:"",icon:"🎯",color:"#7c9fd4",target:"",saved:"",deadline:"",note:""});setShowGoalForm(false);};
  const saveGoal=(u)=>{setGoals(p=>p.map(g=>g.id===u.id?{...u,target:parseFloat(u.target),saved:parseFloat(u.saved)||0}:g));setEditingGoal(null);};
  const contributeToGoal=(id)=>{const a=parseFloat(contributeAmt);if(!a||a<=0)return;setGoals(p=>p.map(g=>g.id===id?{...g,saved:Math.min(g.target,g.saved+a)}:g));setContributingGoal(null);setContributeAmt("");};
  const debtAdvice=(d)=>{const m=d.rate/100/12;const extra=Math.round(d.balance*0.1);const mo=m>0?Math.ceil(Math.log(d.minPayment/(d.minPayment-d.balance*m))/Math.log(1+m)):Math.ceil(d.balance/d.minPayment);const ti=Math.round(d.minPayment*mo-d.balance);return{extra,monthsMin:isFinite(mo)?mo:"∞",totalInterest:isFinite(ti)?ti:"–"};};
  const daysUntil=(s)=>{if(!s)return null;return Math.ceil((new Date(s)-new Date())/86400000);};
  const monthsUntil=(s)=>{const d=daysUntil(s);return d!==null?Math.max(1,Math.ceil(d/30)):null;};

  const clearAll=()=>{if(!window.confirm("Reset ALL data?"))return;["fv5_mode","fv5_currency","fv5_pacc","fv5_pent","fv5_debts","fv5_assets","fv5_budgets","fv5_goals","fv5_income","fv5_ksales","fv5_kinv","fv5_kexp"].forEach(k=>localStorage.removeItem(k));window.location.reload();};
  const exportData=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify({version:5,exportedAt:new Date().toISOString(),mode,currency,pAccounts,pEntries,debtList,assets,budgets,goals,incomeSources,kitoSales,kitoInventory,kitoExpenses},null,2)],{type:"application/json"}));a.download=`finaura-backup-${new Date().toISOString().slice(0,10)}.json`;a.click();};
  const importData=(e)=>{const file=e.target.files[0];if(!file)return;const r=new FileReader();r.onload=(ev)=>{try{const d=JSON.parse(ev.target.result);if(!window.confirm("Replace all data?"))return;if(d.currency)setCurrency(d.currency);if(d.pAccounts)setPAccounts(d.pAccounts);if(d.pEntries)setPEntries(d.pEntries);if(d.debtList)setDebtList(d.debtList);if(d.assets)setAssets(d.assets);if(d.budgets)setBudgets(d.budgets);if(d.goals)setGoals(d.goals);if(d.incomeSources)setIncomeSources(d.incomeSources);if(d.kitoSales)setKitoSales(d.kitoSales);if(d.kitoInventory)setKitoInventory(d.kitoInventory);if(d.kitoExpenses)setKitoExpenses(d.kitoExpenses);alert("✅ Imported!");}catch{alert("Invalid file.");}};r.readAsText(file);e.target.value="";};

  const personalNav=[{id:"dashboard",label:"Dashboard",icon:"✦"},{id:"accounts",label:"Accounts",icon:"🏦"},{id:"income",label:"Income",icon:"💸"},{id:"goals",label:"Goals",icon:"🎯"},{id:"budgets",label:"Budgets",icon:"📐"},{id:"entries",label:"Transactions",icon:"📋"},{id:"report",label:"Reports",icon:"📊"},{id:"debt",label:"Debt Planner",icon:"💳"}];
  const bizNav=[{id:"dashboard",label:"Overview",icon:"✦"},{id:"sales",label:"Sales Log",icon:"🛍"},{id:"inventory",label:"Inventory",icon:"📦"},{id:"expenses",label:"Expenses",icon:"🧾"},{id:"report",label:"Reports",icon:"📊"}];
  const navItems=isPersonal?personalNav:bizNav;
  const lbl={fontSize:10,color:"#8a9a8a",marginBottom:4,fontWeight:600,textTransform:"uppercase",letterSpacing:0.5};

  const BarChart=({data,height=140,keyA="revenue",keyB="profit",colA="#7ec8a0",colB="#a08cbf"})=>{
    const max=Math.max(...data.flatMap(d=>[d[keyA]||0,d[keyB]||0]),1);
    return(
      <div style={{display:"flex",alignItems:"flex-end",gap:10,height,padding:"0 4px"}}>
        {data.map((d,i)=>(
          <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4,height:"100%"}}>
            <div style={{flex:1,display:"flex",alignItems:"flex-end",gap:3,width:"100%"}}>
              <div style={{flex:1,background:`${colA}88`,borderRadius:"4px 4px 0 0",height:`${((d[keyA]||0)/max)*100}%`,minHeight:(d[keyA]||0)>0?4:0,transition:"height .6s ease"}} title={fmt(d[keyA]||0)} />
              <div style={{flex:1,background:`${colB}88`,borderRadius:"4px 4px 0 0",height:`${((d[keyB]||0)/max)*100}%`,minHeight:(d[keyB]||0)>0?4:0,transition:"height .6s ease"}} title={fmt(d[keyB]||0)} />
            </div>
            <div style={{fontSize:10,color:"#9aaa9a",fontWeight:600}}>{d.label}</div>
          </div>
        ))}
      </div>
    );
  };

  const DonutChart=({segments,size=160,label,sublabel})=>{
    const total=segments.reduce((s,sg)=>s+sg.value,0);
    let angle=-90;
    return(
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {segments.filter(sg=>sg.value>0).map((sg,i)=>{
          const sweep=(sg.value/total)*360;
          const r=size*0.38,cx=size/2,cy=size/2;
          const rad=a=>a*Math.PI/180;
          const x1=cx+r*Math.cos(rad(angle)),y1=cy+r*Math.sin(rad(angle));
          const x2=cx+r*Math.cos(rad(angle+sweep)),y2=cy+r*Math.sin(rad(angle+sweep));
          const large=sweep>180?1:0;
          const path=`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
          angle+=sweep;
          return <path key={i} d={path} fill={sg.color} opacity={0.82}/>;
        })}
        <circle cx={size/2} cy={size/2} r={size*0.26} fill="white"/>
        <text x={size/2} y={size/2-6} textAnchor="middle" dominantBaseline="middle" fill="#4a5a4a" fontSize={size*0.072} fontWeight={700}>{label}</text>
        <text x={size/2} y={size/2+11} textAnchor="middle" dominantBaseline="middle" fill="#9aaa9a" fontSize={size*0.053}>{sublabel}</text>
      </svg>
    );
  };

  return (
    <div style={{minHeight:"100vh",background:"#f0f4ef",color:"#3a4a3a",fontFamily:"'DM Sans', sans-serif",display:"flex"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Cormorant+Garamond:wght@600;700&family=Caveat:wght@500;600;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{width:4px;}::-webkit-scrollbar-track{background:#e8ede7;}::-webkit-scrollbar-thumb{background:#c5d4c2;border-radius:4px;}
        input,select{background:white;border:1.5px solid #d8e4d6;color:#3a4a3a;padding:9px 13px;border-radius:10px;font-family:'DM Sans',sans-serif;font-size:13px;outline:none;width:100%;transition:border .2s,box-shadow .2s;}
        input:focus,select:focus{border-color:#7ec8a0;box-shadow:0 0 0 3px #7ec8a020;}
        button{cursor:pointer;font-family:'DM Sans',sans-serif;}
        .nav-item{display:flex;align-items:center;gap:9px;padding:9px 13px;border-radius:12px;transition:all .2s;font-size:13px;font-weight:500;border:none;background:none;color:#7a8a7a;width:100%;text-align:left;}
        .nav-item:hover{background:#e4ede2;color:#4a6a4a;}
        .nav-item.active{background:linear-gradient(135deg,#7ec8a0,#6db89a);color:white;box-shadow:0 4px 14px #7ec8a040;}
        .card{background:white;border:1.5px solid #e4ede2;border-radius:18px;padding:22px;box-shadow:0 2px 10px #3a4a3a07;}
        .stat-card{background:white;border:1.5px solid #e4ede2;border-radius:18px;padding:22px 26px;box-shadow:0 2px 10px #3a4a3a07;}
        .btn-primary{background:linear-gradient(135deg,#7ec8a0,#6db89a);color:white;border:none;padding:10px 20px;border-radius:12px;font-weight:600;font-size:13px;transition:opacity .2s;box-shadow:0 4px 12px #7ec8a035;}
        .btn-primary:hover{opacity:.88;}
        .btn-sm{background:#f0f4ef;color:#7a8a7a;border:1.5px solid #d8e4d6;padding:5px 11px;border-radius:8px;font-size:12px;font-weight:500;}
        .btn-sm:hover{background:#e4ede2;color:#4a6a4a;}
        .btn-danger:hover{background:#fdf0ee!important;color:#c87060!important;border-color:#e8c0b8!important;}
        .tag{display:inline-block;padding:3px 9px;border-radius:20px;font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.5px;}
        .bar-wrap{background:#eef3ed;border-radius:8px;overflow:hidden;}
        .bar-fill{border-radius:8px;transition:width .6s ease;}
        .tip-box{background:linear-gradient(135deg,#f5faf4,#eef6f0);border:1.5px solid #c8e4cc;border-radius:16px;padding:14px 18px;display:flex;align-items:center;gap:12px;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:none;}}
        .fade-up{animation:fadeUp .35s ease both;}
        .trow{display:grid;align-items:center;padding:11px 14px;border-bottom:1.5px solid #eef3ed;gap:8px;}
        .trow:hover{background:#fafcf9;}
        .currency-menu{position:absolute;top:46px;right:0;background:white;border:1.5px solid #d8e4d6;border-radius:14px;padding:8px;z-index:100;min-width:200px;box-shadow:0 8px 24px #3a4a3a12;}
        .currency-opt{padding:8px 13px;border-radius:8px;cursor:pointer;font-size:13px;display:flex;justify-content:space-between;align-items:center;}
        .currency-opt:hover{background:#f0f4ef;}
        .mode-pill{display:flex;background:#e8ede7;border-radius:12px;padding:3px;gap:2px;}
        .mode-btn{border:none;padding:7px 14px;border-radius:10px;font-size:12px;font-weight:600;transition:all .2s;cursor:pointer;}
        h1{font-family:'Cormorant Garamond',serif;}
        .handwrite{font-family:'Caveat',cursive;}
        .bucket-badge{display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:14px;padding:14px 10px;text-align:center;}
      `}</style>

      {/* ── Sidebar ── */}
      <div style={{width:218,background:"white",borderRight:"1.5px solid #e4ede2",padding:"22px 13px",display:"flex",flexDirection:"column",gap:2,flexShrink:0,boxShadow:"2px 0 10px #3a4a3a05"}}>
        <div style={{padding:"0 5px 16px",borderBottom:"1.5px solid #eef3ed",marginBottom:10}}>
          <div className="handwrite" style={{fontSize:24,fontWeight:700,color:"#4a7a5a",letterSpacing:0.5}}>Finaura ✦</div>
          <div style={{fontSize:11,color:"#9aaa9a",marginTop:1}}>Your Financial Story</div>
        </div>
        <div className="mode-pill" style={{marginBottom:10}}>
          <button className="mode-btn" onClick={()=>{setMode("personal");setView("dashboard");}} style={{flex:1,background:isPersonal?"white":"transparent",color:isPersonal?"#4a7a5a":"#9aaa9a",boxShadow:isPersonal?"0 2px 6px #3a4a3a12":"none"}}>Personal</button>
          <button className="mode-btn" onClick={()=>{setMode("business");setView("dashboard");}} style={{flex:1,background:!isPersonal?"white":"transparent",color:!isPersonal?"#4a7a5a":"#9aaa9a",boxShadow:!isPersonal?"0 2px 6px #3a4a3a12":"none"}}>Kito ✦</button>
        </div>
        {navItems.map(n=>(
          <button key={n.id} className={`nav-item ${view===n.id?"active":""}`} onClick={()=>setView(n.id)}>
            <span>{n.icon}</span>{n.label}
          </button>
        ))}
        <div style={{marginTop:"auto",padding:"13px 5px 0",borderTop:"1.5px solid #eef3ed"}}>
          {isPersonal?(
            <>
              <div className="handwrite" style={{fontSize:13,color:"#9aaa9a",fontWeight:600}}>Net Worth</div>
              <div className="handwrite" style={{fontSize:26,fontWeight:700,color:netWorth>=0?"#5a9a6a":"#c87060"}}>{fmt(netWorth)}</div>
              <div className="handwrite" style={{fontSize:12,color:"#9aaa9a",marginTop:6,fontWeight:600}}>Monthly Remaining</div>
              <div className="handwrite" style={{fontSize:20,fontWeight:700,color:pRemaining>=0?"#5a9a6a":"#c87060"}}>{fmt(pRemaining)}</div>
            </>
          ):(
            <>
              <div className="handwrite" style={{fontSize:13,color:"#9aaa9a",fontWeight:600}}>Total Revenue</div>
              <div className="handwrite" style={{fontSize:22,fontWeight:700,color:"#6db89a"}}>{fmt(kitoSales.reduce((s,e)=>s+e.total,0))}</div>
              <div className="handwrite" style={{fontSize:12,color:"#9aaa9a",marginTop:6,fontWeight:600}}>Total Profit</div>
              <div className="handwrite" style={{fontSize:20,fontWeight:700,color:"#a08cbf"}}>{fmt(kitoSales.reduce((s,e)=>s+e.profit,0))}</div>
            </>
          )}
          <div style={{display:"flex",flexDirection:"column",gap:5,marginTop:12}}>
            <button onClick={exportData} style={{background:"#f0faf4",border:"1.5px solid #b8dcc4",color:"#5a9a6a",padding:"7px",borderRadius:8,fontSize:11,fontWeight:600}}>⬇ Export Backup</button>
            <label style={{background:"#f4f0fa",border:"1.5px solid #c8b8dc",color:"#7a60aa",padding:"7px",borderRadius:8,fontSize:11,fontWeight:600,textAlign:"center",cursor:"pointer",display:"block"}}>⬆ Import Backup<input type="file" accept=".json" onChange={importData} style={{display:"none"}}/></label>
            <button onClick={clearAll} style={{background:"transparent",border:"1.5px solid #e4dede",color:"#b0a0a0",padding:"6px",borderRadius:8,fontSize:11}}>🗑 Reset</button>
          </div>
        </div>
      </div>

      {/* ── Main ── */}
      <div style={{flex:1,overflowY:"auto",padding:"26px 32px"}}>
        {/* Top bar */}
        <div style={{display:"flex",justifyContent:"flex-end",marginBottom:20,gap:10,position:"relative"}}>
          <div style={{background:"#e8f5ee",border:"1.5px solid #b8dcc4",borderRadius:10,padding:"6px 13px",fontSize:12,fontWeight:600,color:"#5a7a6a"}}>{isPersonal?"👤 Personal":"💎 Kito Business"}</div>
          <button onClick={()=>setShowCurrencyMenu(p=>!p)} style={{background:"white",border:"1.5px solid #d8e4d6",color:"#3a4a3a",padding:"6px 13px",borderRadius:10,fontSize:12,fontWeight:600,boxShadow:"0 2px 8px #3a4a3a08"}}>🌍 {CURRENCIES[currency].symbol} ▾</button>
          {showCurrencyMenu&&(
            <div className="currency-menu">
              <div style={{fontSize:10,color:"#9aaa9a",padding:"3px 13px 7px",textTransform:"uppercase",letterSpacing:1,fontWeight:700}}>Currency</div>
              {Object.entries(CURRENCIES).map(([code,c])=>(
                <div key={code} className="currency-opt" onClick={()=>{setCurrency(code);setShowCurrencyMenu(false);}}>
                  <span style={{color:code===currency?"#5a9a6a":"#5a6a5a"}}>{c.name}</span>
                  <span style={{fontWeight:700,color:code===currency?"#5a9a6a":"#9aaa9a",fontSize:12}}>{code}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ════════════════════════════════════════
            PERSONAL — DASHBOARD
        ════════════════════════════════════════ */}
        {isPersonal&&view==="dashboard"&&(
          <div className="fade-up">
            <h1 style={{fontSize:30,color:"#3a4a3a",marginBottom:4}}>My Dashboard</h1>
            <div style={{color:"#9aaa9a",fontSize:13,marginBottom:22}}>March 2026</div>
            <div className="tip-box" style={{marginBottom:22}}>
              <span style={{fontSize:20}}>✨</span>
              <div><div style={{fontSize:10,color:"#7ec8a0",fontWeight:700,textTransform:"uppercase",letterSpacing:1}}>Daily Tip</div><div style={{fontSize:13,color:"#5a6a5a",marginTop:2}}>{TIPS[tipIdx]}</div></div>
            </div>
            {/* Net worth hero */}
            <div className="card" style={{marginBottom:22,background:"linear-gradient(135deg,#f5faf7,#f0f5fc)",border:"1.5px solid #c8d8e8"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:18}}>
                <div>
                  <div className="handwrite" style={{fontSize:14,color:"#7c9fd4",fontWeight:600}}>Net Worth</div>
                  <div className="handwrite" style={{fontSize:38,fontWeight:700,color:netWorth>=0?"#5a9a6a":"#c87060",lineHeight:1.1}}>{fmt(netWorth)}</div>
                  <div style={{fontSize:12,color:"#9aaa9a",marginTop:4}}>Assets minus all liabilities</div>
                </div>
                <button className="btn-sm" onClick={()=>setView("accounts")}>Manage Assets</button>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>
                {[{label:"Cash & Accounts",val:fmt(pAccBal),color:"#7ec8a0",bg:"#f0faf4"},{label:"Other Assets",val:fmt(assets.reduce((s,a)=>s+a.value,0)),color:"#7c9fd4",bg:"#f0f5fc"},{label:"Total Debt",val:"-"+fmt(totalDebt),color:"#c87060",bg:"#fdf0ee"}].map(s=>(
                  <div key={s.label} style={{background:s.bg,borderRadius:12,padding:"12px 14px"}}>
                    <div style={{fontSize:10,color:"#9aaa9a",fontWeight:600,marginBottom:4}}>{s.label}</div>
                    <div className="handwrite" style={{fontSize:18,fontWeight:700,color:s.color}}>{s.val}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Stats */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:22}}>
              {[{label:"Monthly Income",value:fmt(pIncome),sub:`${incomeSources.length} source${incomeSources.length!==1?"s":""}`,color:"#7c9fd4",bg:"#f0f5fc",icon:"📈"},{label:"Total Expenses",value:fmt(pTotalExp),sub:`${pExpenses.length} transactions`,color:"#c9a96e",bg:"#fdf8f0",icon:"📉"},{label:"Remaining",value:fmt(pRemaining),sub:pRemaining>=0?"On track ✓":"Over budget ✗",color:pRemaining>=0?"#7ec8a0":"#c87060",bg:pRemaining>=0?"#f0faf4":"#fdf0ee",icon:"💰"},{label:"Savings Rate",value:`${pct(byClass.savings,pIncome)}%`,sub:"of monthly income",color:"#a08cbf",bg:"#f6f0fc",icon:"🏦"}].map(s=>(
                <div key={s.label} className="stat-card" style={{background:s.bg,border:`1.5px solid ${s.color}28`}}>
                  <div style={{fontSize:20,marginBottom:8}}>{s.icon}</div>
                  <div style={lbl}>{s.label}</div>
                  <div className="handwrite" style={{fontSize:28,fontWeight:700,color:s.color,lineHeight:1,marginBottom:5}}>{s.value}</div>
                  <div style={{fontSize:11,color:"#9aaa9a"}}>{s.sub}</div>
                </div>
              ))}
            </div>
            {/* Charts row */}
            <div style={{display:"grid",gridTemplateColumns:"1.3fr 1fr",gap:18,marginBottom:22}}>
              <div className="card">
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
                  <div><div style={{fontWeight:700,fontSize:14}}>Month-over-Month</div><div style={{fontSize:11,color:"#9aaa9a",marginTop:2}}>Income vs Expenses, last 4 months</div></div>
                  <div style={{display:"flex",gap:12,fontSize:11,color:"#9aaa9a"}}>
                    <span style={{display:"flex",alignItems:"center",gap:4}}><span style={{width:10,height:10,borderRadius:2,background:"#7ec8a0",display:"inline-block"}}/> Income</span>
                    <span style={{display:"flex",alignItems:"center",gap:4}}><span style={{width:10,height:10,borderRadius:2,background:"#e8a598",display:"inline-block"}}/> Expenses</span>
                  </div>
                </div>
                <BarChart data={pMonthly} keyA="revenue" keyB="profit" colA="#7ec8a0" colB="#e8a598" height={140}/>
              </div>
              <div className="card">
                <div style={{fontWeight:700,fontSize:14,marginBottom:14}}>Budget Health</div>
                {budgets.slice(0,4).map(b=>{const spent=spentByCat[b.category]||0;const over=spent>b.limit;const p=Math.min(100,(spent/b.limit)*100);return(
                  <div key={b.id} style={{marginBottom:12}}>
                    <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}><span style={{color:"#5a6a5a"}}>{b.category}</span><span style={{color:over?"#c87060":"#5a9a6a",fontWeight:700}}>{pct(spent,b.limit)}%</span></div>
                    <div className="bar-wrap" style={{height:7}}><div className="bar-fill" style={{height:7,width:`${p}%`,background:over?"linear-gradient(90deg,#e8b0a0,#c87060)":"linear-gradient(90deg,#a0d8b8,#7ec8a0)"}}/></div>
                    <div style={{fontSize:10,color:"#9aaa9a",marginTop:2}}>{fmt(spent)} of {fmt(b.limit)}</div>
                  </div>
                );})}
                {budgets.length===0&&<div style={{color:"#9aaa9a",fontSize:13}}>No budgets set yet.</div>}
                <button className="btn-sm" onClick={()=>setView("budgets")} style={{marginTop:8,width:"100%",textAlign:"center"}}>Manage Budgets →</button>
              </div>
            </div>
            {/* 50/30/20 + donut */}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18,marginBottom:22}}>
              <div className="card" style={{display:"flex",gap:20,alignItems:"center"}}>
                <DonutChart size={150} segments={Object.entries(byClass).filter(([,v])=>v>0).map(([k,v])=>({value:v,color:C[k]}))} label={fmt(pTotalExp).split(" ")[1]} sublabel="spent"/>
                <div style={{flex:1}}>
                  <div style={{fontWeight:700,fontSize:13,marginBottom:12}}>Expense Split</div>
                  {Object.entries(byClass).map(([cls,amt])=>(
                    <div key={cls} style={{marginBottom:9}}>
                      <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:3}}><span style={{display:"flex",alignItems:"center",gap:5}}><span style={{width:7,height:7,borderRadius:"50%",background:C[cls],display:"inline-block"}}/><span style={{textTransform:"capitalize",color:"#5a6a5a"}}>{cls}</span></span><span style={{color:C[cls],fontWeight:700}}>{pct(amt,pTotalExp)}%</span></div>
                      <div className="bar-wrap" style={{height:5}}><div className="bar-fill" style={{height:5,width:`${pct(amt,pTotalExp)}%`,background:C[cls]}}/></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="card">
                <div style={{fontWeight:700,fontSize:13,marginBottom:14}}>50/30/20 Rule Check</div>
                {[{label:"Needs (≤50%)",actual:pct(byClass.needs,pIncome),target:50,color:C.needs,ok:parseFloat(pct(byClass.needs,pIncome))<=50},{label:"Wants (≤30%)",actual:pct(byClass.wants,pIncome),target:30,color:C.wants,ok:parseFloat(pct(byClass.wants,pIncome))<=30},{label:"Savings (≥20%)",actual:pct(byClass.savings,pIncome),target:20,color:C.savings,ok:parseFloat(pct(byClass.savings,pIncome))>=20}].map(r=>(
                  <div key={r.label} style={{marginBottom:14}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:5,fontSize:12}}><span style={{color:"#7a8a7a"}}>{r.label}</span><span style={{color:r.ok?"#5a9a6a":"#c87060",fontWeight:700}}>{r.actual}% {r.ok?"✓":"✗"}</span></div>
                    <div className="bar-wrap" style={{height:7}}><div className="bar-fill" style={{height:7,width:`${Math.min(100,r.actual)}%`,background:r.ok?r.color:"#e8a598"}}/></div>
                  </div>
                ))}
              </div>
            </div>
            {/* Quick add */}
            <div className="card">
              <div style={{fontWeight:700,fontSize:13,marginBottom:14}}>Quick Add Transaction</div>
              <div style={{display:"grid",gridTemplateColumns:"100px 1fr 120px 150px 150px 130px auto",gap:9,alignItems:"end"}}>
                <div><div style={lbl}>Type</div><select value={pForm.type} onChange={e=>setPForm(f=>({...f,type:e.target.value}))}><option value="income">Income</option><option value="expense">Expense</option></select></div>
                <div><div style={lbl}>Description</div><input placeholder="e.g. Salary, Rent…" value={pForm.label} onChange={e=>setPForm(f=>({...f,label:e.target.value}))}/></div>
                <div><div style={lbl}>Amount</div><input type="number" placeholder="0" value={pForm.amount} onChange={e=>setPForm(f=>({...f,amount:e.target.value}))}/></div>
                <div><div style={lbl}>Account</div><select value={pForm.accountId} onChange={e=>setPForm(f=>({...f,accountId:parseInt(e.target.value)}))}>{pAccounts.map(a=><option key={a.id} value={a.id}>{a.icon} {a.name}</option>)}</select></div>
                {pForm.type==="expense"&&<>
                  <div><div style={lbl}>Category</div><select value={pForm.category} onChange={e=>{const cls=Object.entries(PERSONAL_CATEGORIES).find(([,v])=>v.includes(e.target.value))?.[0]||"needs";setPForm(f=>({...f,category:e.target.value,classification:cls}));}}>{Object.entries(PERSONAL_CATEGORIES).map(([cls,cats])=><optgroup key={cls} label={cls.toUpperCase()}>{cats.map(c=><option key={c}>{c}</option>)}</optgroup>)}</select></div>
                  <div><div style={lbl}>Type</div><select value={pForm.classification} onChange={e=>setPForm(f=>({...f,classification:e.target.value}))}><option value="needs">Need</option><option value="wants">Want</option><option value="savings">Savings</option><option value="debt">Debt</option></select></div>
                </>}
                <button className="btn-primary" onClick={addPersonalEntry} style={{height:40}}>+ Add</button>
              </div>
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════
            KITO — OVERVIEW DASHBOARD
        ════════════════════════════════════════ */}
        {!isPersonal&&view==="dashboard"&&(
          <div className="fade-up">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:22}}>
              <div>
                <h1 style={{fontSize:30,color:"#3a4a3a"}}>Kito Overview</h1>
                <div style={{color:"#9aaa9a",fontSize:13,marginTop:3}}>Jewellery & Accessories Business · UGX</div>
              </div>
              <div style={{display:"flex",gap:10,alignItems:"center"}}>
                <select value={filterMonth} onChange={e=>setFilterMonth(e.target.value)} style={{width:"auto",padding:"7px 12px",fontSize:12}}>
                  {allMonths.map(m=><option key={m} value={m}>{m==="all"?"All Time":m}</option>)}
                </select>
              </div>
            </div>
            {/* Bucket system hero */}
            <div className="card" style={{marginBottom:22,background:"linear-gradient(135deg,#f5faf7,#faf5fc)",border:"1.5px solid #c8e0d0"}}>
              <div style={{marginBottom:14}}>
                <div className="handwrite" style={{fontSize:18,color:"#4a7a5a",fontWeight:600}}>Revenue Bucket System</div>
                <div style={{fontSize:12,color:"#9aaa9a"}}>Every sale is automatically split across 5 buckets</div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:10}}>
                {[{key:"revenue",label:"Total Revenue",val:kitoTotals.revenue,pct:100,color:"#7c9fd4",bg:"#f0f5fc",icon:"💰",desc:"All sales"},{key:"tithe",label:"Tithe 10%",val:kitoTotals.tithe,pct:10,color:"#a08cbf",bg:"#f6f0fc",icon:"🙏",desc:"Set aside"},{key:"restock",label:"Restock 40%",val:kitoTotals.restock,pct:40,color:"#7c9fd4",bg:"#f0f5fc",icon:"📦",desc:"Buy more stock"},{key:"bizExpenses",label:"Biz Expenses 20%",val:kitoTotals.bizExpenses,pct:20,color:"#c9a96e",bg:"#fdf8f0",icon:"🧾",desc:"Running costs"},{key:"profit",label:"Profit 30%",val:kitoTotals.profit,pct:30,color:"#7ec8a0",bg:"#f0faf4",icon:"✨",desc:"Your earnings"}].map(b=>(
                  <div key={b.key} className="bucket-badge" style={{background:b.bg,border:`1.5px solid ${b.color}30`}}>
                    <div style={{fontSize:22,marginBottom:6}}>{b.icon}</div>
                    <div className="handwrite" style={{fontSize:16,fontWeight:700,color:b.color}}>{fmt(b.val)}</div>
                    <div style={{fontSize:10,color:"#9aaa9a",marginTop:3,fontWeight:600,textTransform:"uppercase",letterSpacing:0.5}}>{b.label}</div>
                    <div style={{fontSize:10,color:"#bbb",marginTop:2}}>{b.desc}</div>
                  </div>
                ))}
              </div>
              {/* Profit split */}
              <div style={{marginTop:16,padding:"12px 14px",background:"#f8faf7",borderRadius:12,display:"flex",gap:20,alignItems:"center"}}>
                <div style={{fontSize:12,color:"#7a8a7a",fontWeight:600}}>Profit split:</div>
                {[{label:"Owner Pay (30%)",val:kitoTotals.ownerPay,color:"#7ec8a0"},{label:"Biz Savings (70%)",val:kitoTotals.bizSavings,color:"#6db89a"}].map(s=>(
                  <div key={s.label} style={{display:"flex",alignItems:"center",gap:8}}>
                    <span style={{width:8,height:8,borderRadius:"50%",background:s.color,display:"inline-block"}}/>
                    <span style={{fontSize:12,color:"#7a8a7a"}}>{s.label}</span>
                    <span className="handwrite" style={{fontSize:15,fontWeight:700,color:s.color}}>{fmt(s.val)}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Stats row */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:22}}>
              {[{label:"Transactions",value:kitoTotals.txns,sub:"sales logged",color:"#7c9fd4",bg:"#f0f5fc",icon:"🛍"},{label:"Avg Sale Value",value:fmt(kitoTotals.txns>0?Math.round(kitoTotals.revenue/kitoTotals.txns):0),sub:"per transaction",color:"#c9a96e",bg:"#fdf8f0",icon:"💵"},{label:"Profit Margin",value:`${pct(kitoTotals.profit,kitoTotals.revenue)}%`,sub:"of revenue",color:"#7ec8a0",bg:"#f0faf4",icon:"📈"},{label:"Owner Earnings",value:fmt(kitoTotals.ownerPay),sub:"your take-home",color:"#a08cbf",bg:"#f6f0fc",icon:"💎"}].map(s=>(
                <div key={s.label} className="stat-card" style={{background:s.bg,border:`1.5px solid ${s.color}28`}}>
                  <div style={{fontSize:20,marginBottom:8}}>{s.icon}</div>
                  <div style={lbl}>{s.label}</div>
                  <div className="handwrite" style={{fontSize:26,fontWeight:700,color:s.color,lineHeight:1,marginBottom:5}}>{s.value}</div>
                  <div style={{fontSize:11,color:"#9aaa9a"}}>{s.sub}</div>
                </div>
              ))}
            </div>
            {/* Charts */}
            <div style={{display:"grid",gridTemplateColumns:"1.3fr 1fr",gap:18,marginBottom:22}}>
              <div className="card">
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
                  <div><div style={{fontWeight:700,fontSize:14}}>Monthly Revenue vs Profit</div><div style={{fontSize:11,color:"#9aaa9a",marginTop:2}}>Last 4 months</div></div>
                  <div style={{display:"flex",gap:10,fontSize:11,color:"#9aaa9a"}}>
                    <span style={{display:"flex",alignItems:"center",gap:4}}><span style={{width:9,height:9,borderRadius:2,background:"#7ec8a0",display:"inline-block"}}/> Revenue</span>
                    <span style={{display:"flex",alignItems:"center",gap:4}}><span style={{width:9,height:9,borderRadius:2,background:"#a08cbf",display:"inline-block"}}/> Profit</span>
                  </div>
                </div>
                <BarChart data={kitoMonthly} keyA="revenue" keyB="profit" colA="#7ec8a0" colB="#a08cbf" height={140}/>
                <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginTop:14}}>
                  {kitoMonthly.map((d,i)=>(
                    <div key={i} style={{background:"#f8faf7",borderRadius:10,padding:"8px 10px"}}>
                      <div style={{fontSize:10,color:"#9aaa9a",fontWeight:700,marginBottom:3}}>{d.label}</div>
                      <div style={{fontSize:11,color:"#7ec8a0",fontWeight:700}}>{fmt(d.revenue)}</div>
                      <div style={{fontSize:11,color:"#a08cbf",fontWeight:700}}>{fmt(d.profit)}</div>
                      <div style={{fontSize:10,color:"#9aaa9a"}}>{d.txns} sales</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="card">
                <div style={{fontWeight:700,fontSize:14,marginBottom:14}}>Top Products</div>
                {topProducts.slice(0,6).map((p,i)=>(
                  <div key={p.product} style={{marginBottom:10}}>
                    <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:3}}>
                      <span style={{color:"#5a6a5a",display:"flex",alignItems:"center",gap:6}}><span style={{fontSize:10,color:"#9aaa9a",fontWeight:700,width:14}}>#{i+1}</span>{p.product}</span>
                      <span style={{color:"#6db89a",fontWeight:700}}>{fmt(p.revenue)}</span>
                    </div>
                    <div className="bar-wrap" style={{height:5}}><div className="bar-fill" style={{height:5,width:`${pct(p.revenue,topProducts[0].revenue)}%`,background:`linear-gradient(90deg,#a0d8c0,#6db89a)`}}/></div>
                  </div>
                ))}
              </div>
            </div>
            {/* Reorder alerts */}
            {needsReorder.length>0&&(
              <div className="card" style={{border:"1.5px solid #e8d4a8",background:"#fdf8f0"}}>
                <div style={{fontWeight:700,fontSize:13,marginBottom:14,color:"#c9a96e"}}>⚠ Restock Alerts — {needsReorder.length} item{needsReorder.length!==1?"s":""} low</div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:10}}>
                  {needsReorder.map(i=>(
                    <div key={i.id} style={{background:"white",borderRadius:12,padding:"12px 14px",border:"1.5px solid #e8d4a8"}}>
                      <div style={{fontWeight:600,fontSize:13}}>{i.product}</div>
                      <div style={{fontSize:12,color:"#9aaa9a",marginTop:2}}>{i.category}</div>
                      <div style={{display:"flex",justifyContent:"space-between",marginTop:8,fontSize:12}}>
                        <span style={{color:i.remainingQty===0?"#c87060":"#c9a96e",fontWeight:700}}>{i.remainingQty===0?"OUT OF STOCK":`${i.remainingQty} left`}</span>
                        <span style={{color:"#9aaa9a"}}>Min: {i.reorderLevel}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ════════════════════════════════════════
            KITO — SALES LOG
        ════════════════════════════════════════ */}
        {!isPersonal&&view==="sales"&&(
          <div className="fade-up">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:22}}>
              <div><h1 style={{fontSize:28}}>Sales Log</h1><div style={{color:"#9aaa9a",fontSize:13,marginTop:3}}>{kitoSales.length} sales · {fmt(kitoSales.reduce((s,e)=>s+e.total,0))} total</div></div>
            </div>
            {/* Quick add sale */}
            <div className="card" style={{marginBottom:20,border:"1.5px solid #b8dcc4"}}>
              <div style={{fontWeight:700,fontSize:13,marginBottom:14,color:"#5a9a6a"}}>Record a Sale</div>
              <div style={{display:"grid",gridTemplateColumns:"130px 1fr 80px 140px auto",gap:10,alignItems:"end"}}>
                <div><div style={lbl}>Date</div><input type="date" value={saleForm.date} onChange={e=>setSaleForm(f=>({...f,date:e.target.value}))}/></div>
                <div><div style={lbl}>Product</div><input placeholder="Product name" value={saleForm.product} onChange={e=>setSaleForm(f=>({...f,product:e.target.value}))}/></div>
                <div><div style={lbl}>Qty</div><input type="number" min="1" value={saleForm.qty} onChange={e=>setSaleForm(f=>({...f,qty:e.target.value}))}/></div>
                <div><div style={lbl}>Unit Price (UGX)</div><input type="number" placeholder="0" value={saleForm.unitPrice} onChange={e=>setSaleForm(f=>({...f,unitPrice:e.target.value}))}/></div>
                <button className="btn-primary" onClick={addSale} style={{height:40}}>+ Add Sale</button>
              </div>
              {saleForm.unitPrice&&saleForm.qty&&(
                <div style={{marginTop:12,padding:"10px 14px",background:"#f8faf7",borderRadius:10,display:"flex",gap:20,flexWrap:"wrap",fontSize:12,color:"#7a8a7a"}}>
                  {[["Total",saleForm.qty*parseFloat(saleForm.unitPrice||0)],["Tithe 10%",saleForm.qty*parseFloat(saleForm.unitPrice||0)*0.1],["Restock 40%",saleForm.qty*parseFloat(saleForm.unitPrice||0)*0.4],["Profit 30%",saleForm.qty*parseFloat(saleForm.unitPrice||0)*0.3],["Your Pay",saleForm.qty*parseFloat(saleForm.unitPrice||0)*0.3*0.3]].map(([l,v])=>(
                    <div key={l}><span style={{color:"#9aaa9a"}}>{l}: </span><span style={{fontWeight:700,color:"#5a6a5a"}}>{fmt(Math.round(v))}</span></div>
                  ))}
                </div>
              )}
            </div>
            {/* Filters */}
            <div style={{display:"flex",gap:10,marginBottom:16,alignItems:"center"}}>
              <input placeholder="Search product or customer…" value={salesSearch} onChange={e=>setSalesSearch(e.target.value)} style={{maxWidth:280}}/>
              <select value={filterMonth} onChange={e=>setFilterMonth(e.target.value)} style={{width:"auto",padding:"7px 12px",fontSize:12}}>
                {allMonths.map(m=><option key={m} value={m}>{m==="all"?"All Months":m}</option>)}
              </select>
              <span style={{fontSize:12,color:"#9aaa9a"}}>{filteredSales.length} results</span>
            </div>
            <div className="card">
              <div className="trow" style={{gridTemplateColumns:"100px 1fr 50px 120px 100px 100px 100px",color:"#9aaa9a",fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1,paddingBottom:8,borderBottom:"1.5px solid #eef3ed"}}>
                <span>Date</span><span>Product</span><span>Qty</span><span>Total</span><span>Restock</span><span>Profit</span><span>Owner Pay</span>
              </div>
              {filteredSales.map(s=>(
                <div key={s.id} className="trow" style={{gridTemplateColumns:"100px 1fr 50px 120px 100px 100px 100px"}}>
                  <div style={{fontSize:12,color:"#9aaa9a"}}>{s.date}</div>
                  <div><div style={{fontSize:13,fontWeight:600}}>{s.product}</div>{s.notes&&<div style={{fontSize:11,color:"#9aaa9a"}}>{s.notes}</div>}</div>
                  <div style={{fontSize:13,color:"#7a8a7a"}}>{s.qty}</div>
                  <div className="handwrite" style={{fontSize:14,fontWeight:700,color:"#5a9a6a"}}>{fmt(s.total)}</div>
                  <div style={{fontSize:12,color:"#7c9fd4"}}>{fmt(s.restock)}</div>
                  <div style={{fontSize:12,color:"#6db89a"}}>{fmt(s.profit)}</div>
                  <div style={{fontSize:12,color:"#a08cbf"}}>{fmt(s.ownerPay)}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════
            KITO — INVENTORY
        ════════════════════════════════════════ */}
        {!isPersonal&&view==="inventory"&&(
          <div className="fade-up">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:22}}>
              <div><h1 style={{fontSize:28}}>Inventory</h1><div style={{color:"#9aaa9a",fontSize:13,marginTop:3}}>{kitoInventory.length} products · {needsReorder.length} need reorder</div></div>
              <button className="btn-primary" onClick={()=>setShowInvForm(p=>!p)}>{showInvForm?"Cancel":"+ Add Product"}</button>
            </div>
            {showInvForm&&(
              <div className="card" style={{marginBottom:18,border:"1.5px solid #b8dcc4"}}>
                <div style={{fontWeight:700,marginBottom:12,color:"#5a9a6a",fontSize:13}}>New Product</div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:10}}>
                  <div><div style={lbl}>Product Name</div><input value={invForm.product} onChange={e=>setInvForm(p=>({...p,product:e.target.value}))}/></div>
                  <div><div style={lbl}>Category</div><select value={invForm.category} onChange={e=>setInvForm(p=>({...p,category:e.target.value}))}><option>Jewelry</option><option>Accessories</option><option>Gifts</option><option>Other</option></select></div>
                  <div><div style={lbl}>Cost Price</div><input type="number" value={invForm.costPrice} onChange={e=>setInvForm(p=>({...p,costPrice:e.target.value}))}/></div>
                  <div><div style={lbl}>Selling Price</div><input type="number" value={invForm.sellingPrice} onChange={e=>setInvForm(p=>({...p,sellingPrice:e.target.value}))}/></div>
                  <div><div style={lbl}>Starting Qty</div><input type="number" value={invForm.startingQty} onChange={e=>setInvForm(p=>({...p,startingQty:e.target.value}))}/></div>
                  <div><div style={lbl}>Current Stock</div><input type="number" value={invForm.remainingQty} onChange={e=>setInvForm(p=>({...p,remainingQty:e.target.value}))}/></div>
                  <div><div style={lbl}>Reorder At</div><input type="number" value={invForm.reorderLevel} onChange={e=>setInvForm(p=>({...p,reorderLevel:e.target.value}))}/></div>
                  <div><div style={lbl}>Supplier</div><input value={invForm.supplier} onChange={e=>setInvForm(p=>({...p,supplier:e.target.value}))}/></div>
                </div>
                <button className="btn-primary" onClick={addInventory} style={{marginTop:12}}>Add Product</button>
              </div>
            )}
            <input placeholder="Search products…" value={invSearch} onChange={e=>setInvSearch(e.target.value)} style={{marginBottom:14,maxWidth:300}}/>
            <div className="card">
              <div className="trow" style={{gridTemplateColumns:"1fr 100px 100px 100px 70px 70px 80px 60px 60px",color:"#9aaa9a",fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1,paddingBottom:8,borderBottom:"1.5px solid #eef3ed"}}>
                <span>Product</span><span>Category</span><span>Cost</span><span>Price</span><span>Profit</span><span>Stock</span><span>Status</span><span>Supplier</span><span></span>
              </div>
              {filteredInv.map(item=>{
                const low=item.remainingQty<=item.reorderLevel;
                const out=item.remainingQty===0;
                return editingInv===item.id?(
                  <div key={item.id} style={{padding:"14px",borderBottom:"1.5px solid #eef3ed",background:"#fafcf9"}}>
                    <InvEditor item={item} onSave={saveInv} onCancel={()=>setEditingInv(null)} lbl={lbl}/>
                  </div>
                ):(
                  <div key={item.id} className="trow" style={{gridTemplateColumns:"1fr 100px 100px 100px 70px 70px 80px 60px 60px"}}>
                    <div><div style={{fontSize:13,fontWeight:600}}>{item.product}</div>{item.notes&&<div style={{fontSize:10,color:"#9aaa9a"}}>{item.notes}</div>}</div>
                    <div style={{fontSize:12,color:"#9aaa9a"}}>{item.category}</div>
                    <div style={{fontSize:12,color:"#9aaa9a"}}>{fmt(item.costPrice)}</div>
                    <div style={{fontSize:12,fontWeight:600}}>{fmt(item.sellingPrice)}</div>
                    <div style={{fontSize:12,color:"#6db89a",fontWeight:600}}>{fmt(item.profitPerItem)}</div>
                    <div style={{fontSize:13,fontWeight:700,color:out?"#c87060":low?"#c9a96e":"#5a9a6a"}}>{item.remainingQty}</div>
                    <div><span className="tag" style={{background:out?"#fdf0ee":low?"#fdf8f0":"#f0faf4",color:out?"#c87060":low?"#c9a96e":"#5a9a6a"}}>{out?"Out":"Low stock"&&low?"Low":"In stock"}</span></div>
                    <div style={{fontSize:11,color:"#9aaa9a"}}>{item.supplier}</div>
                    <div style={{display:"flex",gap:5}}>
                      <button className="btn-sm" onClick={()=>setEditingInv(item.id)}>✏</button>
                      <button className="btn-sm btn-danger" onClick={()=>setKitoInventory(p=>p.filter(i=>i.id!==item.id))}>✕</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════
            KITO — EXPENSES
        ════════════════════════════════════════ */}
        {!isPersonal&&view==="expenses"&&(
          <div className="fade-up">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:22}}>
              <div><h1 style={{fontSize:28}}>Business Expenses</h1><div style={{color:"#9aaa9a",fontSize:13,marginTop:3}}>{kitoExpenses.length} entries · {fmt(kitoExpenses.reduce((s,e)=>s+e.amount,0))} total</div></div>
              <button className="btn-primary" onClick={()=>setShowExpForm(p=>!p)}>{showExpForm?"Cancel":"+ Add Expense"}</button>
            </div>
            {showExpForm&&(
              <div className="card" style={{marginBottom:18,border:"1.5px solid #e8d4a8"}}>
                <div style={{fontWeight:700,marginBottom:12,color:"#c9a96e",fontSize:13}}>New Expense</div>
                <div style={{display:"grid",gridTemplateColumns:"120px 1fr 130px 160px 130px auto",gap:10,alignItems:"end"}}>
                  <div><div style={lbl}>Date</div><input type="date" value={expForm.date} onChange={e=>setExpForm(f=>({...f,date:e.target.value}))}/></div>
                  <div><div style={lbl}>Description</div><input placeholder="What was it for?" value={expForm.type} onChange={e=>setExpForm(f=>({...f,type:e.target.value}))}/></div>
                  <div><div style={lbl}>Amount (UGX)</div><input type="number" placeholder="0" value={expForm.amount} onChange={e=>setExpForm(f=>({...f,amount:e.target.value}))}/></div>
                  <div><div style={lbl}>Bucket</div><select value={expForm.bucket} onChange={e=>setExpForm(f=>({...f,bucket:e.target.value}))}>{["Tithe Bucket","Restock bucket","Business Expenses","Owner Pay"].map(b=><option key={b}>{b}</option>)}</select></div>
                  <div><div style={lbl}>Supplier</div><input placeholder="optional" value={expForm.supplier} onChange={e=>setExpForm(f=>({...f,supplier:e.target.value}))}/></div>
                  <button className="btn-primary" onClick={addExpense} style={{height:40}}>Add</button>
                </div>
              </div>
            )}
            <div className="card">
              <div className="trow" style={{gridTemplateColumns:"100px 1fr 130px 130px 100px",color:"#9aaa9a",fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1,paddingBottom:8,borderBottom:"1.5px solid #eef3ed"}}>
                <span>Date</span><span>Description</span><span>Amount</span><span>Bucket</span><span>Supplier</span>
              </div>
              {[...kitoExpenses].sort((a,b)=>new Date(b.date)-new Date(a.date)).map(e=>(
                <div key={e.id} className="trow" style={{gridTemplateColumns:"100px 1fr 130px 130px 100px"}}>
                  <div style={{fontSize:12,color:"#9aaa9a"}}>{e.date}</div>
                  <div style={{fontSize:13,fontWeight:500}}>{e.type}{e.notes&&<span style={{color:"#9aaa9a",fontSize:11}}> · {e.notes}</span>}</div>
                  <div className="handwrite" style={{fontSize:14,fontWeight:700,color:"#c87060"}}>{fmt(e.amount)}</div>
                  <div><span className="tag" style={{background:"#f8f4e8",color:"#c9a96e"}}>{e.bucket}</span></div>
                  <div style={{fontSize:11,color:"#9aaa9a"}}>{e.supplier}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════
            KITO — REPORTS
        ════════════════════════════════════════ */}
        {!isPersonal&&view==="report"&&(
          <div className="fade-up">
            <h1 style={{fontSize:28,marginBottom:4}}>Business Reports</h1>
            <div style={{color:"#9aaa9a",fontSize:13,marginBottom:22}}>All-time KITO performance</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18,marginBottom:20}}>
              <div className="card">
                <div style={{fontWeight:700,fontSize:14,marginBottom:16}}>Monthly Revenue vs Profit</div>
                <BarChart data={kitoMonthly} keyA="revenue" keyB="profit" colA="#7ec8a0" colB="#a08cbf" height={160}/>
                <div style={{display:"flex",gap:16,marginTop:12,justifyContent:"center",fontSize:12,color:"#9aaa9a"}}>
                  <span style={{display:"flex",alignItems:"center",gap:5}}><span style={{width:10,height:10,borderRadius:2,background:"#7ec8a0",display:"inline-block"}}/> Revenue</span>
                  <span style={{display:"flex",alignItems:"center",gap:5}}><span style={{width:10,height:10,borderRadius:2,background:"#a08cbf",display:"inline-block"}}/> Profit</span>
                </div>
              </div>
              <div className="card">
                <div style={{fontWeight:700,fontSize:14,marginBottom:16}}>Bucket Split (All Time)</div>
                <DonutChart size={160} segments={[{value:kitoSales.reduce((s,e)=>s+e.tithe,0),color:"#a08cbf"},{value:kitoSales.reduce((s,e)=>s+e.restock,0),color:"#7c9fd4"},{value:kitoSales.reduce((s,e)=>s+e.bizExpenses,0),color:"#c9a96e"},{value:kitoSales.reduce((s,e)=>s+e.ownerPay,0),color:"#7ec8a0"},{value:kitoSales.reduce((s,e)=>s+e.bizSavings,0),color:"#6db89a"}]} label="Split" sublabel="buckets"/>
                <div style={{display:"flex",gap:10,flexWrap:"wrap",justifyContent:"center",marginTop:10}}>
                  {[["Tithe","#a08cbf"],["Restock","#7c9fd4"],["BizExp","#c9a96e"],["OwnerPay","#7ec8a0"],["BizSave","#6db89a"]].map(([l,c])=>(
                    <span key={l} style={{display:"flex",alignItems:"center",gap:4,fontSize:11}}><span style={{width:8,height:8,borderRadius:"50%",background:c,display:"inline-block"}}/><span style={{color:"#7a8a7a"}}>{l}</span></span>
                  ))}
                </div>
              </div>
            </div>
            <div className="card">
              <div style={{fontWeight:700,fontSize:14,marginBottom:16}}>Top Products by Revenue</div>
              {topProducts.map((p,i)=>(
                <div key={p.product} style={{marginBottom:12}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:4,fontSize:13}}>
                    <span style={{color:"#5a6a5a",display:"flex",alignItems:"center",gap:7}}><span style={{fontSize:11,color:"#9aaa9a",fontWeight:700,width:18}}>#{i+1}</span>{p.product}</span>
                    <span style={{display:"flex",gap:14}}><span style={{color:"#6db89a",fontWeight:700}}>{fmt(p.revenue)}</span><span style={{color:"#9aaa9a",fontSize:12}}>{p.qty} sold</span></span>
                  </div>
                  <div className="bar-wrap" style={{height:6}}><div className="bar-fill" style={{height:6,width:`${pct(p.revenue,topProducts[0].revenue)}%`,background:`linear-gradient(90deg,#a0d8c0,#6db89a)`}}/></div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════
            PERSONAL — remaining views (accounts, income, goals, budgets, entries, report, debt)
            Kept compact below — same logic as v4
        ════════════════════════════════════════ */}
        {isPersonal&&view==="accounts"&&(<PersonalAccounts pAccounts={pAccounts} setPAccounts={setPAccounts} pEntries={pEntries} assets={assets} showAddAccount={showAddAccount} setShowAddAccount={setShowAddAccount} newAccount={newAccount} setNewAccount={setNewAccount} editingAccount={editingAccount} setEditingAccount={setEditingAccount} showAssetForm={showAssetForm} setShowAssetForm={setShowAssetForm} assetForm={assetForm} setAssetForm={setAssetForm} editingAsset={editingAsset} setEditingAsset={setEditingAsset} addAccount={()=>{if(!newAccount.name)return;setPAccounts(p=>[...p,{...newAccount,id:Date.now(),balance:parseFloat(newAccount.balance)||0}]);setNewAccount({name:"",icon:"🏦",color:"#7c9fd4",balance:"",type:"Checking"});setShowAddAccount(false);}} saveAccount={(acc)=>{setPAccounts(p=>p.map(a=>a.id===acc.id?acc:a));setEditingAccount(null);}} deleteAccount={(id)=>{setPAccounts(p=>p.filter(a=>a.id!==id));setPEntries(p=>p.filter(e=>e.accountId!==id));}} addAsset={addAsset} saveAsset={saveAsset} deleteAsset={(id)=>setAssets(p=>p.filter(a=>a.id!==id))} fmt={fmt} lbl={lbl} currency={currency} colors={ACC_COLORS} icons={ACC_ICONS}/>)}
        {isPersonal&&view==="income"&&(<PersonalIncome incomeSources={incomeSources} setIncomeSources={setIncomeSources} showIncomeForm={showIncomeForm} setShowIncomeForm={setShowIncomeForm} incomeSourceForm={incomeSourceForm} setIncomeSourceForm={setIncomeSourceForm} totalMonthlyIncome={totalMonthlyIncome} estTax={estTax} takeHome={takeHome} fmt={fmt} lbl={lbl} currency={currency} pct={pct}/>)}
        {isPersonal&&view==="goals"&&(<PersonalGoals goals={goals} setGoals={setGoals} goalForm={goalForm} setGoalForm={setGoalForm} showGoalForm={showGoalForm} setShowGoalForm={setShowGoalForm} editingGoal={editingGoal} setEditingGoal={setEditingGoal} contributingGoal={contributingGoal} setContributingGoal={setContributingGoal} contributeAmt={contributeAmt} setContributeAmt={setContributeAmt} addGoal={addGoal} saveGoal={saveGoal} deleteGoal={deleteGoal} contributeToGoal={contributeToGoal} daysUntil={daysUntil} monthsUntil={monthsUntil} fmt={fmt} lbl={lbl} currency={currency} icons={GOAL_ICONS} colors={GOAL_COLORS}/>)}
        {isPersonal&&view==="budgets"&&(<PersonalBudgets budgets={budgets} setBudgets={setBudgets} budgetForm={budgetForm} setBudgetForm={setBudgetForm} showBudgetForm={showBudgetForm} setShowBudgetForm={setShowBudgetForm} editingBudget={editingBudget} setEditingBudget={setEditingBudget} addBudget={addBudget} saveBudget={saveBudget} deleteBudget={deleteBudget} spentByCat={spentByCat} ALL_PERSONAL_CATS={ALL_PERSONAL_CATS} fmt={fmt} lbl={lbl} currency={currency} pct={pct}/>)}
        {isPersonal&&view==="entries"&&(<PersonalEntries pEntries={pEntries} setPEntries={setPEntries} pAccounts={pAccounts} pForm={pForm} setPForm={setPForm} addPersonalEntry={addPersonalEntry} PERSONAL_CATEGORIES={PERSONAL_CATEGORIES} fmt={fmt} lbl={lbl} currency={currency} C={C}/>)}
        {isPersonal&&view==="report"&&(<PersonalReport pEntries={pEntries} pAccounts={pAccounts} byClass={byClass} pByCat={pByCat} pTotalExp={pTotalExp} pct={pct} fmt={fmt} ACC_COLORS={ACC_COLORS} C={C} lbl={lbl} MONTHS={MONTHS}/>)}
        {isPersonal&&view==="debt"&&(<PersonalDebt debtList={debtList} debtForm={debtForm} setDebtForm={setDebtForm} showDebtForm={showDebtForm} setShowDebtForm={setShowDebtForm} editingDebt={editingDebt} setEditingDebt={setEditingDebt} addDebt={addDebt} saveDebt={saveDebt} deleteDebt={deleteDebt} debtAdvice={debtAdvice} fmt={fmt} lbl={lbl} currency={currency}/>)}
      </div>
    </div>
  );
}

// ── Inventory inline editor ──
function InvEditor({item,onSave,onCancel,lbl}){
  const[local,setLocal]=useState({...item});
  return(
    <div>
      <div style={{fontWeight:600,fontSize:12,color:"#5a9a6a",marginBottom:10}}>Editing: {item.product}</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:9,marginBottom:10}}>
        <div><div style={lbl}>Product</div><input value={local.product} onChange={e=>setLocal(p=>({...p,product:e.target.value}))}/></div>
        <div><div style={lbl}>Category</div><input value={local.category} onChange={e=>setLocal(p=>({...p,category:e.target.value}))}/></div>
        <div><div style={lbl}>Cost Price</div><input type="number" value={local.costPrice} onChange={e=>setLocal(p=>({...p,costPrice:e.target.value}))}/></div>
        <div><div style={lbl}>Selling Price</div><input type="number" value={local.sellingPrice} onChange={e=>setLocal(p=>({...p,sellingPrice:e.target.value}))}/></div>
        <div><div style={lbl}>Stock Qty</div><input type="number" value={local.remainingQty} onChange={e=>setLocal(p=>({...p,remainingQty:e.target.value}))}/></div>
        <div><div style={lbl}>Reorder Level</div><input type="number" value={local.reorderLevel} onChange={e=>setLocal(p=>({...p,reorderLevel:e.target.value}))}/></div>
        <div><div style={lbl}>Supplier</div><input value={local.supplier} onChange={e=>setLocal(p=>({...p,supplier:e.target.value}))}/></div>
      </div>
      <div style={{display:"flex",gap:8}}>
        <button onClick={()=>onSave(local)} style={{background:"linear-gradient(135deg,#7ec8a0,#6db89a)",color:"white",border:"none",padding:"8px 16px",borderRadius:10,fontWeight:600,fontSize:13,cursor:"pointer"}}>Save</button>
        <button onClick={onCancel} style={{background:"#f0f4ef",color:"#9aaa9a",border:"1.5px solid #d8e4d6",padding:"8px 13px",borderRadius:10,cursor:"pointer",fontSize:13}}>Cancel</button>
      </div>
    </div>
  );
}

// ── Personal section components ──
function PersonalAccounts({pAccounts,setPAccounts,pEntries,assets,showAddAccount,setShowAddAccount,newAccount,setNewAccount,editingAccount,setEditingAccount,showAssetForm,setShowAssetForm,assetForm,setAssetForm,editingAsset,setEditingAsset,addAccount,saveAccount,deleteAccount,addAsset,saveAsset,deleteAsset,fmt,lbl,currency,colors,icons}){
  return(
    <div className="fade-up">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:22}}>
        <div><h1 style={{fontSize:28}}>Accounts & Assets</h1><div style={{color:"#9aaa9a",fontSize:13,marginTop:3}}>Manage accounts and assets for net worth</div></div>
        <button className="btn-primary" onClick={()=>setShowAddAccount(p=>!p)}>{showAddAccount?"Cancel":"+ New Account"}</button>
      </div>
      {showAddAccount&&(
        <div className="card" style={{marginBottom:18,border:"1.5px solid #b8dcc4"}}>
          <div style={{fontWeight:700,marginBottom:12,color:"#5a9a6a",fontSize:13}}>New Account</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(155px,1fr))",gap:10}}>
            <div><div style={lbl}>Name</div><input placeholder="Account name" value={newAccount.name} onChange={e=>setNewAccount(p=>({...p,name:e.target.value}))}/></div>
            <div><div style={lbl}>Type</div><select value={newAccount.type} onChange={e=>setNewAccount(p=>({...p,type:e.target.value}))}>{["Checking","Savings","Mobile","Investment","Cash","Other"].map(t=><option key={t}>{t}</option>)}</select></div>
            <div><div style={lbl}>Balance ({currency})</div><input type="number" value={newAccount.balance} onChange={e=>setNewAccount(p=>({...p,balance:e.target.value}))}/></div>
            <div><div style={lbl}>Icon</div><div style={{display:"flex",gap:5,flexWrap:"wrap"}}>{icons.map(ic=><button key={ic} onClick={()=>setNewAccount(p=>({...p,icon:ic}))} style={{fontSize:16,background:newAccount.icon===ic?"#e8f5ee":"transparent",border:newAccount.icon===ic?"2px solid #7ec8a0":"2px solid #e4ede2",borderRadius:7,padding:"3px 7px",cursor:"pointer"}}>{ic}</button>)}</div></div>
            <div><div style={lbl}>Color</div><div style={{display:"flex",gap:6,flexWrap:"wrap"}}>{colors.map(c=><button key={c} onClick={()=>setNewAccount(p=>({...p,color:c}))} style={{width:22,height:22,borderRadius:"50%",background:c,border:newAccount.color===c?"3px solid #3a4a3a":"3px solid transparent",cursor:"pointer"}}/>)}</div></div>
          </div>
          <button className="btn-primary" onClick={addAccount} style={{marginTop:12}}>Create</button>
        </div>
      )}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:16,marginBottom:22}}>
        {pAccounts.map(acc=>(
          <AccountCard key={acc.id} acc={acc} pEntries={pEntries} saveAccount={saveAccount} deleteAccount={deleteAccount} fmt={fmt} lbl={lbl}/>
        ))}
      </div>
      <div className="card">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <div><div style={{fontWeight:700,fontSize:14}}>Other Assets</div><div style={{fontSize:12,color:"#9aaa9a",marginTop:2}}>Counted in your net worth</div></div>
          <button className="btn-primary" onClick={()=>setShowAssetForm(p=>!p)} style={{padding:"8px 14px"}}>{showAssetForm?"Cancel":"+ Add Asset"}</button>
        </div>
        {showAssetForm&&(
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr auto",gap:10,marginBottom:16,alignItems:"end"}}>
            <div><div style={lbl}>Asset Name</div><input placeholder="e.g. Land" value={assetForm.name} onChange={e=>setAssetForm(p=>({...p,name:e.target.value}))}/></div>
            <div><div style={lbl}>Value ({currency})</div><input type="number" value={assetForm.value} onChange={e=>setAssetForm(p=>({...p,value:e.target.value}))}/></div>
            <div><div style={lbl}>Type</div><select value={assetForm.type} onChange={e=>setAssetForm(p=>({...p,type:e.target.value}))}>{["Real Estate","Investments","Vehicle","Business","Equipment","Other"].map(t=><option key={t}>{t}</option>)}</select></div>
            <button className="btn-primary" onClick={addAsset} style={{height:40}}>Add</button>
          </div>
        )}
        {assets.map(a=>(
          <div key={a.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"11px 0",borderBottom:"1.5px solid #eef3ed"}}>
            <div><div style={{fontWeight:600,fontSize:13}}>{a.name}</div><div style={{fontSize:11,color:"#9aaa9a"}}>{a.type}</div></div>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <div style={{fontSize:16,fontWeight:700,color:"#7c9fd4",fontFamily:"'Caveat',cursive"}}>{fmt(a.value)}</div>
              <button className="btn-sm" onClick={()=>setEditingAsset(a.id)}>✏</button>
              <button className="btn-sm btn-danger" onClick={()=>deleteAsset(a.id)}>✕</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PersonalIncome({incomeSources,setIncomeSources,showIncomeForm,setShowIncomeForm,incomeSourceForm,setIncomeSourceForm,totalMonthlyIncome,estTax,takeHome,fmt,lbl,currency,pct}){
  return(
    <div className="fade-up">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:22}}>
        <div><h1 style={{fontSize:28}}>Income Manager</h1><div style={{color:"#9aaa9a",fontSize:13,marginTop:3}}>Track all sources and estimate tax</div></div>
        <button className="btn-primary" onClick={()=>setShowIncomeForm(p=>!p)}>{showIncomeForm?"Cancel":"+ Add Source"}</button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginBottom:22}}>
        {[{l:"Gross Monthly",v:fmt(totalMonthlyIncome),sub:`${incomeSources.length} sources`,c:"#7c9fd4",bg:"#f0f5fc"},{l:"Est. Tax (PAYE)",v:fmt(estTax),sub:`~${pct(estTax,totalMonthlyIncome)}% rate`,c:"#e8a598",bg:"#fdf0ee"},{l:"Est. Take-Home",v:fmt(takeHome),sub:"after tax",c:"#7ec8a0",bg:"#f0faf4"}].map(s=>(
          <div key={s.l} className="stat-card" style={{background:s.bg,border:`1.5px solid ${s.c}28`}}>
            <div style={lbl}>{s.l}</div>
            <div className="handwrite" style={{fontSize:28,fontWeight:700,color:s.c,marginBottom:4}}>{s.v}</div>
            <div style={{fontSize:11,color:"#9aaa9a"}}>{s.sub}</div>
          </div>
        ))}
      </div>
      <div className="card" style={{marginBottom:22,background:"linear-gradient(135deg,#f5faf7,#f0f5fc)",border:"1.5px solid #c8d8e8"}}>
        <div style={{fontWeight:700,fontSize:14,marginBottom:14}}>💸 Pay Yourself First</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12}}>
          {[10,15,20,25].map(p=>(
            <div key={p} style={{background:"white",borderRadius:14,padding:"14px",border:"1.5px solid #d8e4d6",textAlign:"center"}}>
              <div className="handwrite" style={{fontSize:24,fontWeight:700,color:"#7ec8a0"}}>{p}%</div>
              <div style={{fontSize:11,color:"#9aaa9a",margin:"3px 0 7px"}}>of take-home</div>
              <div className="handwrite" style={{fontSize:17,fontWeight:700,color:"#5a7a6a"}}>{fmt(Math.round(takeHome*p/100))}</div>
              <div style={{fontSize:10,color:"#9aaa9a",marginTop:2}}>/ month</div>
              <div style={{fontSize:11,color:"#a08cbf",marginTop:5,fontWeight:600}}>{fmt(Math.round(takeHome*p/100*12))}/yr</div>
            </div>
          ))}
        </div>
      </div>
      {showIncomeForm&&(
        <div className="card" style={{marginBottom:18,border:"1.5px solid #b8dcc4"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr auto",gap:10,alignItems:"end"}}>
            <div><div style={lbl}>Source Name</div><input placeholder="e.g. Freelance" value={incomeSourceForm.name} onChange={e=>setIncomeSourceForm(p=>({...p,name:e.target.value}))}/></div>
            <div><div style={lbl}>Type</div><select value={incomeSourceForm.type} onChange={e=>setIncomeSourceForm(p=>({...p,type:e.target.value}))}>{["Salary","Business","Freelance","Rental","Investment","Side Hustle","Other"].map(t=><option key={t}>{t}</option>)}</select></div>
            <div><div style={lbl}>Monthly ({currency})</div><input type="number" value={incomeSourceForm.monthly} onChange={e=>setIncomeSourceForm(p=>({...p,monthly:e.target.value}))}/></div>
            <div><div style={lbl}>Taxable?</div><select value={incomeSourceForm.taxable?"yes":"no"} onChange={e=>setIncomeSourceForm(p=>({...p,taxable:e.target.value==="yes"}))}><option value="yes">Yes</option><option value="no">No</option></select></div>
            <button className="btn-primary" onClick={()=>{if(!incomeSourceForm.name||!incomeSourceForm.monthly)return;setIncomeSources(p=>[...p,{...incomeSourceForm,id:Date.now(),monthly:parseFloat(incomeSourceForm.monthly)}]);setIncomeSourceForm({name:"",type:"Salary",monthly:"",taxable:true});setShowIncomeForm(false);}} style={{height:40}}>Add</button>
          </div>
        </div>
      )}
      <div className="card">
        {incomeSources.map(s=>(
          <div key={s.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"13px 0",borderBottom:"1.5px solid #eef3ed"}}>
            <div><div style={{fontWeight:600,fontSize:14}}>{s.name}</div><div style={{fontSize:12,color:"#9aaa9a",marginTop:2}}>{s.type} · {s.taxable?"Taxable":"Non-taxable"}</div></div>
            <div style={{display:"flex",alignItems:"center",gap:12}}>
              <div style={{textAlign:"right"}}><div className="handwrite" style={{fontSize:18,fontWeight:700,color:"#7c9fd4"}}>{fmt(s.monthly)}</div><div style={{fontSize:11,color:"#9aaa9a"}}>{fmt(s.monthly*12)}/yr</div></div>
              <button className="btn-sm btn-danger" onClick={()=>setIncomeSources(p=>p.filter(i=>i.id!==s.id))}>✕</button>
            </div>
          </div>
        ))}
        {incomeSources.length===0&&<div style={{color:"#9aaa9a",textAlign:"center",padding:"30px 0"}}>No income sources added yet.</div>}
      </div>
    </div>
  );
}

function PersonalGoals({goals,setGoals,goalForm,setGoalForm,showGoalForm,setShowGoalForm,editingGoal,setEditingGoal,contributingGoal,setContributingGoal,contributeAmt,setContributeAmt,addGoal,saveGoal,deleteGoal,contributeToGoal,daysUntil,monthsUntil,fmt,lbl,currency,icons,colors}){
  return(
    <div className="fade-up">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:22}}>
        <div><h1 style={{fontSize:28}}>Savings Goals</h1><div style={{color:"#9aaa9a",fontSize:13,marginTop:3}}>Dream it. Save for it. Celebrate it.</div></div>
        <button className="btn-primary" onClick={()=>setShowGoalForm(p=>!p)}>{showGoalForm?"Cancel":"+ New Goal"}</button>
      </div>
      {showGoalForm&&(
        <div className="card" style={{marginBottom:20,border:"1.5px solid #b8dcc4"}}>
          <div style={{fontWeight:700,marginBottom:12,color:"#5a9a6a",fontSize:13}}>New Goal</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(175px,1fr))",gap:10}}>
            <div><div style={lbl}>Goal Name</div><input placeholder="e.g. New Car" value={goalForm.name} onChange={e=>setGoalForm(p=>({...p,name:e.target.value}))}/></div>
            <div><div style={lbl}>Target ({currency})</div><input type="number" value={goalForm.target} onChange={e=>setGoalForm(p=>({...p,target:e.target.value}))}/></div>
            <div><div style={lbl}>Already Saved</div><input type="number" value={goalForm.saved} onChange={e=>setGoalForm(p=>({...p,saved:e.target.value}))}/></div>
            <div><div style={lbl}>Target Date</div><input type="date" value={goalForm.deadline} onChange={e=>setGoalForm(p=>({...p,deadline:e.target.value}))}/></div>
            <div><div style={lbl}>Note</div><input placeholder="What is this for?" value={goalForm.note} onChange={e=>setGoalForm(p=>({...p,note:e.target.value}))}/></div>
            <div><div style={lbl}>Icon</div><div style={{display:"flex",gap:5,flexWrap:"wrap"}}>{icons.map(ic=><button key={ic} onClick={()=>setGoalForm(p=>({...p,icon:ic}))} style={{fontSize:16,background:goalForm.icon===ic?"#e8f5ee":"transparent",border:goalForm.icon===ic?"2px solid #7ec8a0":"2px solid #e4ede2",borderRadius:7,padding:"3px 6px",cursor:"pointer"}}>{ic}</button>)}</div></div>
            <div><div style={lbl}>Color</div><div style={{display:"flex",gap:6,flexWrap:"wrap"}}>{colors.map(c=><button key={c} onClick={()=>setGoalForm(p=>({...p,color:c}))} style={{width:22,height:22,borderRadius:"50%",background:c,border:goalForm.color===c?"3px solid #3a4a3a":"3px solid transparent",cursor:"pointer"}}/>)}</div></div>
          </div>
          <button className="btn-primary" onClick={addGoal} style={{marginTop:12}}>Create Goal</button>
        </div>
      )}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:16}}>
        {goals.map(g=>{
          const progress=Math.min(100,(g.saved/g.target)*100);
          const left=g.target-g.saved;
          const months=monthsUntil(g.deadline);
          const monthlyNeeded=months?Math.ceil(left/months):null;
          const days=daysUntil(g.deadline);
          const done=g.saved>=g.target;
          return(
            <div key={g.id} style={{background:"white",border:`1.5px solid ${done?"#b8dcc4":g.color+"38"}`,borderRadius:18,padding:20,boxShadow:"0 2px 10px #3a4a3a06"}}>
              {editingGoal===g.id?(
                <GoalEd goal={g} onSave={saveGoal} onCancel={()=>setEditingGoal(null)} currency={currency} lbl={lbl}/>
              ):(
                <>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
                    <div style={{display:"flex",alignItems:"center",gap:9}}><div style={{width:44,height:44,borderRadius:13,background:g.color+"20",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>{g.icon}</div><div><div style={{fontWeight:700,fontSize:15}}>{g.name}</div>{g.note&&<div style={{fontSize:11,color:"#9aaa9a",marginTop:1}}>{g.note}</div>}</div></div>
                    <div style={{display:"flex",gap:5}}><button className="btn-sm" onClick={()=>setEditingGoal(g.id)}>✏</button><button className="btn-sm btn-danger" onClick={()=>deleteGoal(g.id)}>✕</button></div>
                  </div>
                  {done&&<div style={{background:"#f0faf4",border:"1.5px solid #b8dcc4",borderRadius:9,padding:"9px 13px",fontSize:13,color:"#5a9a6a",marginBottom:12,fontWeight:600}}>🎉 Goal achieved! Celebrate yourself!</div>}
                  <div style={{marginBottom:12}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:5,fontSize:12}}><span style={{color:"#7a8a7a"}}>{fmt(g.saved)} saved</span><span style={{color:g.color,fontWeight:700}}>{progress.toFixed(0)}%</span></div>
                    <div style={{background:"#eef3ed",borderRadius:7,height:11,overflow:"hidden"}}><div style={{height:11,borderRadius:7,background:done?"#7ec8a0":g.color,width:`${progress}%`,transition:"width .7s ease",opacity:0.8}}/></div>
                    <div style={{fontSize:10,color:"#9aaa9a",marginTop:3,display:"flex",justifyContent:"space-between"}}><span>Target: {fmt(g.target)}</span>{!done&&<span>{fmt(left)} to go</span>}</div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9,marginBottom:12}}>
                    {g.deadline&&<div style={{background:"#f8faf7",borderRadius:9,padding:"9px 11px"}}><div style={{fontSize:9,color:"#9aaa9a",fontWeight:700,marginBottom:2}}>DEADLINE</div><div style={{fontSize:12,fontWeight:600,color:days!==null&&days<30?"#c87060":"#5a6a5a"}}>{g.deadline}</div>{days!==null&&<div style={{fontSize:10,color:"#9aaa9a"}}>{days>0?`${days} days left`:"Overdue"}</div>}</div>}
                    {monthlyNeeded&&!done&&<div style={{background:"#f8faf7",borderRadius:9,padding:"9px 11px"}}><div style={{fontSize:9,color:"#9aaa9a",fontWeight:700,marginBottom:2}}>SAVE MONTHLY</div><div className="handwrite" style={{fontSize:14,fontWeight:700,color:g.color}}>{fmt(monthlyNeeded)}</div></div>}
                  </div>
                  {contributingGoal===g.id?(
                    <div style={{display:"flex",gap:7}}><input type="number" placeholder={`Amount (${currency})`} value={contributeAmt} onChange={e=>setContributeAmt(e.target.value)} style={{flex:1}}/><button className="btn-primary" onClick={()=>contributeToGoal(g.id)} style={{padding:"9px 14px"}}>Add</button><button className="btn-sm" onClick={()=>setContributingGoal(null)}>✕</button></div>
                  ):(
                    !done&&<button onClick={()=>setContributingGoal(g.id)} style={{width:"100%",background:g.color+"15",border:`1.5px solid ${g.color}38`,color:g.color,padding:"9px",borderRadius:9,fontWeight:600,fontSize:13}}>+ Add Contribution</button>
                  )}
                </>
              )}
            </div>
          );
        })}
        {goals.length===0&&<div style={{gridColumn:"1/-1",textAlign:"center",padding:"50px 0",color:"#9aaa9a"}}><div style={{fontSize:36,marginBottom:10}}>🎯</div><div style={{fontSize:15}}>No goals yet</div><div style={{fontSize:12,marginTop:4}}>Add your first savings goal!</div></div>}
      </div>
    </div>
  );
}
function GoalEd({goal,onSave,onCancel,currency,lbl}){
  const[l,setL]=useState({...goal});
  return(
    <div>
      <div style={{fontWeight:600,color:"#5a9a6a",fontSize:12,marginBottom:10}}>✏ {goal.name}</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:8,marginBottom:10}}>
        {[{l:"Name",k:"name",t:"text"},{l:`Target (${currency})`,k:"target",t:"number"},{l:`Saved (${currency})`,k:"saved",t:"number"},{l:"Deadline",k:"deadline",t:"date"},{l:"Note",k:"note",t:"text"}].map(f=>(<div key={f.k}><div style={lbl}>{f.l}</div><input type={f.t} value={l[f.k]} onChange={e=>setL(p=>({...p,[f.k]:e.target.value}))}/></div>))}
      </div>
      <div style={{display:"flex",gap:7}}>
        <button onClick={()=>onSave(l)} style={{background:"linear-gradient(135deg,#7ec8a0,#6db89a)",color:"white",border:"none",padding:"8px 14px",borderRadius:9,fontWeight:600,fontSize:12,cursor:"pointer"}}>Save</button>
        <button onClick={onCancel} style={{background:"#f0f4ef",color:"#9aaa9a",border:"1.5px solid #d8e4d6",padding:"8px 12px",borderRadius:9,cursor:"pointer",fontSize:12}}>Cancel</button>
      </div>
    </div>
  );
}

function PersonalBudgets({budgets,setBudgets,budgetForm,setBudgetForm,showBudgetForm,setShowBudgetForm,editingBudget,setEditingBudget,addBudget,saveBudget,deleteBudget,spentByCat,ALL_PERSONAL_CATS,fmt,lbl,currency,pct}){
  return(
    <div className="fade-up">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:22}}>
        <div><h1 style={{fontSize:28}}>Monthly Budgets</h1><div style={{color:"#9aaa9a",fontSize:13,marginTop:3}}>Set limits per category and track actuals</div></div>
        <button className="btn-primary" onClick={()=>setShowBudgetForm(p=>!p)}>{showBudgetForm?"Cancel":"+ Add Budget"}</button>
      </div>
      {showBudgetForm&&(
        <div className="card" style={{marginBottom:16,border:"1.5px solid #b8dcc4"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr auto",gap:10,alignItems:"end"}}>
            <div><div style={lbl}>Category</div><select value={budgetForm.category} onChange={e=>setBudgetForm(p=>({...p,category:e.target.value}))}>{ALL_PERSONAL_CATS.map(c=><option key={c}>{c}</option>)}</select></div>
            <div><div style={lbl}>Monthly Limit ({currency})</div><input type="number" value={budgetForm.limit} onChange={e=>setBudgetForm(p=>({...p,limit:e.target.value}))}/></div>
            <button className="btn-primary" onClick={addBudget} style={{height:40}}>Add</button>
          </div>
        </div>
      )}
      <div style={{display:"grid",gap:12}}>
        {budgets.map(b=>(
          <BudgetCard key={b.id} b={b} spentByCat={spentByCat} saveBudget={saveBudget} deleteBudget={deleteBudget} ALL_PERSONAL_CATS={ALL_PERSONAL_CATS} fmt={fmt} lbl={lbl} currency={currency}/>
        ))}
        {budgets.length===0&&<div style={{textAlign:"center",padding:"50px 0",color:"#9aaa9a"}}><div style={{fontSize:36,marginBottom:10}}>📐</div><div>No budgets yet</div></div>}
      </div>
    </div>
  );
}

function PersonalEntries({pEntries,setPEntries,pAccounts,pForm,setPForm,addPersonalEntry,PERSONAL_CATEGORIES,fmt,lbl,currency,C}){
  return(
    <div className="fade-up">
      <h1 style={{fontSize:28,marginBottom:4}}>Personal Transactions</h1>
      <div style={{color:"#9aaa9a",fontSize:13,marginBottom:18}}>{pEntries.length} entries · personal finances only</div>
      <div className="card" style={{marginBottom:16}}>
        <div style={{fontWeight:700,marginBottom:12,fontSize:13}}>Add Transaction</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:10}}>
          <div><div style={lbl}>Type</div><select value={pForm.type} onChange={e=>setPForm(f=>({...f,type:e.target.value}))}><option value="income">Income</option><option value="expense">Expense</option></select></div>
          <div><div style={lbl}>Description</div><input placeholder="Label…" value={pForm.label} onChange={e=>setPForm(f=>({...f,label:e.target.value}))}/></div>
          <div><div style={lbl}>Amount ({currency})</div><input type="number" value={pForm.amount} onChange={e=>setPForm(f=>({...f,amount:e.target.value}))}/></div>
          <div><div style={lbl}>Date</div><input type="date" value={pForm.date} onChange={e=>setPForm(f=>({...f,date:e.target.value}))}/></div>
          <div><div style={lbl}>Account</div><select value={pForm.accountId} onChange={e=>setPForm(f=>({...f,accountId:parseInt(e.target.value)}))}>{pAccounts.map(a=><option key={a.id} value={a.id}>{a.icon} {a.name}</option>)}</select></div>
          {pForm.type==="expense"&&<>
            <div><div style={lbl}>Category</div><select value={pForm.category} onChange={e=>{const cls=Object.entries(PERSONAL_CATEGORIES).find(([,v])=>v.includes(e.target.value))?.[0]||"needs";setPForm(f=>({...f,category:e.target.value,classification:cls}));}}>{Object.entries(PERSONAL_CATEGORIES).map(([cls,cats])=><optgroup key={cls} label={cls.toUpperCase()}>{cats.map(c=><option key={c}>{c}</option>)}</optgroup>)}</select></div>
            <div><div style={lbl}>Type</div><select value={pForm.classification} onChange={e=>setPForm(f=>({...f,classification:e.target.value}))}><option value="needs">Need</option><option value="wants">Want</option><option value="savings">Savings</option><option value="debt">Debt</option></select></div>
          </>}
        </div>
        <button className="btn-primary" onClick={addPersonalEntry} style={{marginTop:12}}>+ Add</button>
      </div>
      <div className="card">
        <div className="trow" style={{gridTemplateColumns:"100px 1fr 130px 110px 90px 40px",color:"#9aaa9a",fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:1,paddingBottom:8,borderBottom:"1.5px solid #eef3ed"}}><span>Date</span><span>Description</span><span>Amount</span><span>Account</span><span>Type</span><span></span></div>
        {[...pEntries].sort((a,b)=>new Date(b.date)-new Date(a.date)).map(e=>{const acc=pAccounts.find(a=>a.id===e.accountId);return(
          <div key={e.id} className="trow" style={{gridTemplateColumns:"100px 1fr 130px 110px 90px 40px"}}>
            <div style={{fontSize:12,color:"#9aaa9a"}}>{e.date}</div>
            <div style={{fontSize:13,fontWeight:500}}>{e.label}</div>
            <div className="handwrite" style={{fontSize:14,fontWeight:700,color:e.type==="income"?"#5a9a6a":"#3a4a3a"}}>{e.type==="income"?"+":"−"}{fmt(e.amount)}</div>
            <div style={{fontSize:11,color:acc?.color||"#9aaa9a"}}>{acc?`${acc.icon} ${acc.name}`:"—"}</div>
            <div><span className="tag" style={{background:e.type==="income"?"#e8f5ee":"#f5f0f8",color:e.type==="income"?"#5a9a6a":"#8a6aaa",fontSize:9}}>{e.type==="income"?"income":e.classification||"exp"}</span></div>
            <button className="btn-sm btn-danger" onClick={()=>setPEntries(p=>p.filter(x=>x.id!==e.id))}>✕</button>
          </div>
        );})}
      </div>
    </div>
  );
}

function PersonalReport({pEntries,pAccounts,byClass,pByCat,pTotalExp,pct,fmt,ACC_COLORS,C,lbl,MONTHS}){
  const monthly=useMemo(()=>{const now=new Date();return Array.from({length:4},(_,i)=>{const d=new Date(now.getFullYear(),now.getMonth()-(3-i),1);const yr=d.getFullYear(),mo=d.getMonth();const me=pEntries.filter(e=>{const ed=new Date(e.date);return ed.getFullYear()===yr&&ed.getMonth()===mo;});return{label:MONTHS[mo],revenue:me.filter(e=>e.type==="income").reduce((s,e)=>s+e.amount,0),profit:me.filter(e=>e.type==="expense").reduce((s,e)=>s+e.amount,0)};});},[pEntries,MONTHS]);
  const maxBar=Math.max(...monthly.flatMap(d=>[d.revenue,d.profit]),1);
  return(
    <div className="fade-up">
      <h1 style={{fontSize:28,marginBottom:4}}>Personal Reports</h1>
      <div style={{color:"#9aaa9a",fontSize:13,marginBottom:18}}>Your personal finances — separate from business</div>
      <div className="card" style={{marginBottom:18}}>
        <div style={{fontWeight:700,fontSize:14,marginBottom:14}}>Monthly Comparison</div>
        <div style={{display:"flex",alignItems:"flex-end",gap:10,height:150,padding:"0 4px"}}>
          {monthly.map((d,i)=>(
            <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4,height:"100%"}}>
              <div style={{flex:1,display:"flex",alignItems:"flex-end",gap:3,width:"100%"}}>
                <div style={{flex:1,background:"#7ec8a088",borderRadius:"4px 4px 0 0",height:`${(d.revenue/maxBar)*100}%`,minHeight:d.revenue>0?4:0,transition:"height .6s ease"}}/>
                <div style={{flex:1,background:"#e8a59888",borderRadius:"4px 4px 0 0",height:`${(d.profit/maxBar)*100}%`,minHeight:d.profit>0?4:0,transition:"height .6s ease"}}/>
              </div>
              <div style={{fontSize:10,color:"#9aaa9a",fontWeight:600}}>{d.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
        <div className="card" style={{display:"flex",gap:18,alignItems:"center"}}>
          <svg width={150} height={150} viewBox="0 0 160 160">
            {(()=>{const segs=Object.entries(byClass).filter(([,v])=>v>0);const tot=segs.reduce((s,[,v])=>s+v,0);let a=-90;return segs.map(([k,v],i)=>{const sw=(v/tot)*360;const r=58,cx=80,cy=80;const rad=x=>x*Math.PI/180;const x1=cx+r*Math.cos(rad(a)),y1=cy+r*Math.sin(rad(a));const x2=cx+r*Math.cos(rad(a+sw)),y2=cy+r*Math.sin(rad(a+sw));const large=sw>180?1:0;const path=`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;a+=sw;return<path key={k} d={path} fill={C[k]} opacity={0.8}/>;})})()}
            <circle cx={80} cy={80} r={40} fill="white"/>
            <text x={80} y={78} textAnchor="middle" dominantBaseline="middle" fill="#4a5a4a" fontSize={11} fontWeight={700}>{fmt(pTotalExp).split(" ")[1]}</text>
            <text x={80} y={93} textAnchor="middle" dominantBaseline="middle" fill="#9aaa9a" fontSize={9}>spent</text>
          </svg>
          <div style={{flex:1}}>
            <div style={{fontWeight:700,fontSize:13,marginBottom:10}}>Expense Split</div>
            {Object.entries(byClass).map(([cls,amt])=>(
              <div key={cls} style={{marginBottom:8}}>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:11,marginBottom:3}}><span style={{display:"flex",alignItems:"center",gap:5}}><span style={{width:7,height:7,borderRadius:"50%",background:C[cls],display:"inline-block"}}/><span style={{textTransform:"capitalize",color:"#5a6a5a"}}>{cls}</span></span><span style={{color:C[cls],fontWeight:700}}>{pct(amt,pTotalExp)}%</span></div>
                <div className="bar-wrap" style={{height:5}}><div className="bar-fill" style={{height:5,width:`${pct(amt,pTotalExp)}%`,background:C[cls]}}/></div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div style={{fontWeight:700,fontSize:13,marginBottom:12}}>Top Categories</div>
          {pByCat.slice(0,7).map(([cat,amt],i)=>(
            <div key={cat} style={{marginBottom:10}}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:3}}><span style={{color:"#5a6a5a"}}>{cat}</span><span style={{fontWeight:700,color:"#5a6a5a"}}>{fmt(amt)} <span style={{color:"#9aaa9a",fontSize:10}}>({pct(amt,pTotalExp)}%)</span></span></div>
              <div className="bar-wrap" style={{height:5}}><div className="bar-fill" style={{height:5,width:`${pct(amt,pTotalExp)}%`,background:ACC_COLORS[i%ACC_COLORS.length]}}/></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PersonalDebt({debtList,debtForm,setDebtForm,showDebtForm,setShowDebtForm,editingDebt,setEditingDebt,addDebt,saveDebt,deleteDebt,debtAdvice,fmt,lbl,currency}){
  return(
    <div className="fade-up">
      <h1 style={{fontSize:28,marginBottom:4}}>Debt Planner</h1>
      <div style={{color:"#9aaa9a",fontSize:13,marginBottom:18}}>Track and eliminate personal debts</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:18}}>
        {[{l:"Total Debt",v:fmt(debtList.reduce((s,d)=>s+d.balance,0)),c:"#e8a598",bg:"#fdf0ee"},{l:"Monthly Payments",v:fmt(debtList.reduce((s,d)=>s+d.minPayment,0)),c:"#c9a96e",bg:"#fdf8f0"},{l:"Debts",v:debtList.length,c:"#7c9fd4",bg:"#f0f5fc"}].map(s=>(
          <div key={s.l} className="stat-card" style={{background:s.bg,border:`1.5px solid ${s.c}28`}}><div style={lbl}>{s.l}</div><div className="handwrite" style={{fontSize:28,fontWeight:700,color:s.c}}>{s.v}</div></div>
        ))}
      </div>
      <div style={{display:"grid",gap:12,marginBottom:16}}>
        {[...debtList].sort((a,b)=>b.rate-a.rate).map(debt=>(
          <DebtCard key={debt.id} debt={debt} saveDebt={saveDebt} deleteDebt={deleteDebt} debtAdvice={debtAdvice} fmt={fmt} lbl={lbl} currency={currency}/>
        ))}
      </div>
      <div className="card">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:showDebtForm?14:0}}>
          <div style={{fontWeight:700,fontSize:13}}>Add a Debt</div>
          <button className="btn-primary" onClick={()=>setShowDebtForm(f=>!f)} style={{padding:"7px 14px"}}>{showDebtForm?"Cancel":"+ Add Debt"}</button>
        </div>
        {showDebtForm&&(
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))",gap:10}}>
            {[{l:"Debt Name",k:"name",t:"text",ph:"e.g. HELB"},{l:`Balance (${currency})`,k:"balance",t:"number",ph:"0"},{l:"Rate (% p.a.)",k:"rate",t:"number",ph:"0"},{l:`Min. Payment (${currency})`,k:"minPayment",t:"number",ph:"0"}].map(f=>(
              <div key={f.k}><div style={lbl}>{f.l}</div><input type={f.t} placeholder={f.ph} value={debtForm[f.k]} onChange={e=>setDebtForm(p=>({...p,[f.k]:e.target.value}))}/></div>
            ))}
            <div style={{alignSelf:"flex-end"}}><button className="btn-primary" onClick={addDebt} style={{width:"100%",padding:10}}>Save</button></div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── AccountCard sub-component ──
function AccountCard({acc, pEntries, saveAccount, deleteAccount, fmt, lbl}) {
  const [editing, setEditing] = useState(false);
  const [local, setLocal] = useState({...acc});
  const accIn = pEntries.filter(e=>e.accountId===acc.id&&e.type==="income").reduce((s,e)=>s+e.amount,0);
  const accOut = pEntries.filter(e=>e.accountId===acc.id&&e.type==="expense").reduce((s,e)=>s+e.amount,0);
  return (
    <div style={{background:"white",border:`1.5px solid ${acc.color}38`,borderRadius:18,padding:20,boxShadow:"0 2px 10px #3a4a3a06"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:42,height:42,borderRadius:12,background:acc.color+"20",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>{acc.icon}</div>
          <div><div style={{fontWeight:700}}>{acc.name}</div><div style={{fontSize:11,color:"#9aaa9a"}}>{acc.type}</div></div>
        </div>
        <div style={{display:"flex",gap:6}}>
          <button className="btn-sm" onClick={()=>setEditing(e=>!e)}>✏</button>
          <button className="btn-sm btn-danger" onClick={()=>deleteAccount(acc.id)}>✕</button>
        </div>
      </div>
      <div style={{fontSize:26,fontWeight:700,color:acc.color,marginBottom:12,fontFamily:"'Caveat',cursive"}}>{fmt(acc.balance)}</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:7}}>
        {[{l:"Txns",v:pEntries.filter(e=>e.accountId===acc.id).length,c:"#9aaa9a"},{l:"In",v:fmt(accIn),c:"#5a9a6a"},{l:"Out",v:fmt(accOut),c:"#c87060"}].map(s=>(
          <div key={s.l} style={{background:"#f8faf7",borderRadius:8,padding:"7px 9px"}}><div style={{fontSize:9,color:"#9aaa9a",fontWeight:700,marginBottom:2}}>{s.l}</div><div style={{fontSize:12,fontWeight:700,color:s.c}}>{s.v}</div></div>
        ))}
      </div>
      {editing&&(
        <div style={{background:"#f8faf7",border:"1.5px solid #d8e4d6",borderRadius:10,padding:13,marginTop:12}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:10}}>
            <div><div style={lbl}>Name</div><input value={local.name} onChange={e=>setLocal(p=>({...p,name:e.target.value}))}/></div>
            <div><div style={lbl}>Balance</div><input type="number" value={local.balance} onChange={e=>setLocal(p=>({...p,balance:parseFloat(e.target.value)||0}))}/></div>
          </div>
          <div style={{display:"flex",gap:7}}>
            <button onClick={()=>{saveAccount(local);setEditing(false);}} style={{background:"linear-gradient(135deg,#7ec8a0,#6db89a)",color:"white",border:"none",padding:"8px 14px",borderRadius:9,fontWeight:600,fontSize:12,cursor:"pointer"}}>Save</button>
            <button onClick={()=>setEditing(false)} style={{background:"#f0f4ef",color:"#9aaa9a",border:"1.5px solid #d8e4d6",padding:"8px 12px",borderRadius:9,cursor:"pointer",fontSize:12}}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── BudgetCard sub-component ──
function BudgetCard({b, spentByCat, saveBudget, deleteBudget, ALL_PERSONAL_CATS, fmt, lbl, currency}) {
  const [editing, setEditing] = useState(false);
  const [local, setLocal] = useState({...b});
  const spent = spentByCat[b.category]||0;
  const over = spent > b.limit;
  const p = Math.min(110,(spent/b.limit)*100);
  return (
    <div className="card" style={{border:over?"1.5px solid #e8c0b8":"1.5px solid #e4ede2"}}>
      {editing ? (
        <div style={{display:"flex",gap:9,alignItems:"flex-end",flexWrap:"wrap"}}>
          <div style={{flex:2,minWidth:150}}><div style={lbl}>Category</div><select value={local.category} onChange={e=>setLocal(p=>({...p,category:e.target.value}))}>{ALL_PERSONAL_CATS.map(c=><option key={c}>{c}</option>)}</select></div>
          <div style={{flex:1,minWidth:130}}><div style={lbl}>Limit ({currency})</div><input type="number" value={local.limit} onChange={e=>setLocal(p=>({...p,limit:e.target.value}))}/></div>
          <button onClick={()=>{saveBudget(local);setEditing(false);}} style={{background:"linear-gradient(135deg,#7ec8a0,#6db89a)",color:"white",border:"none",padding:"9px 14px",borderRadius:9,fontWeight:600,fontSize:12,cursor:"pointer"}}>Save</button>
          <button onClick={()=>setEditing(false)} style={{background:"#f0f4ef",color:"#9aaa9a",border:"1.5px solid #d8e4d6",padding:"9px 12px",borderRadius:9,cursor:"pointer",fontSize:12}}>Cancel</button>
        </div>
      ) : (
        <div style={{display:"grid",gridTemplateColumns:"1fr auto",gap:14,alignItems:"start"}}>
          <div>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:7}}><div style={{fontWeight:700,fontSize:14}}>{b.category}</div><div style={{fontWeight:700,fontSize:14,color:over?"#c87060":"#5a9a6a"}}>{fmt(spent)} <span style={{color:"#9aaa9a",fontWeight:400,fontSize:12}}>/ {fmt(b.limit)}</span></div></div>
            <div className="bar-wrap" style={{height:9,marginBottom:7}}><div className="bar-fill" style={{height:9,width:`${p}%`,background:over?"linear-gradient(90deg,#e8b0a0,#c87060)":"linear-gradient(90deg,#a0d8b8,#7ec8a0)"}}/></div>
            <div style={{fontSize:11,color:over?"#c87060":"#9aaa9a"}}>{over?`⚠ Over by ${fmt(Math.abs(b.limit-spent))}`:`${fmt(b.limit-spent)} remaining · ${p.toFixed(0)}% used`}</div>
          </div>
          <div style={{display:"flex",gap:7}}><button className="btn-sm" onClick={()=>setEditing(true)}>✏</button><button className="btn-sm btn-danger" onClick={()=>deleteBudget(b.id)}>✕</button></div>
        </div>
      )}
    </div>
  );
}

// ── DebtCard sub-component ──
function DebtCard({debt, saveDebt, deleteDebt, debtAdvice, fmt, lbl, currency}) {
  const [editing, setEditing] = useState(false);
  const [local, setLocal] = useState({...debt});
  const adv = debtAdvice(debt);
  return (
    <div className="card">
      {editing ? (
        <div>
          <div style={{fontWeight:600,color:"#c9a96e",fontSize:12,marginBottom:10}}>✏ {debt.name}</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:8,marginBottom:10}}>
            <div><div style={lbl}>Debt Name</div><input value={local.name} onChange={e=>setLocal(p=>({...p,name:e.target.value}))}/></div>
            <div><div style={lbl}>Balance ({currency})</div><input type="number" value={local.balance} onChange={e=>setLocal(p=>({...p,balance:e.target.value}))}/></div>
            <div><div style={lbl}>Rate (% p.a.)</div><input type="number" value={local.rate} onChange={e=>setLocal(p=>({...p,rate:e.target.value}))}/></div>
            <div><div style={lbl}>Min. Payment ({currency})</div><input type="number" value={local.minPayment} onChange={e=>setLocal(p=>({...p,minPayment:e.target.value}))}/></div>
          </div>
          <div style={{display:"flex",gap:7}}>
            <button onClick={()=>{saveDebt(local);setEditing(false);}} style={{background:"linear-gradient(135deg,#7ec8a0,#6db89a)",color:"white",border:"none",padding:"8px 14px",borderRadius:9,fontWeight:600,fontSize:12,cursor:"pointer"}}>Save</button>
            <button onClick={()=>setEditing(false)} style={{background:"#f0f4ef",color:"#9aaa9a",border:"1.5px solid #d8e4d6",padding:"8px 12px",borderRadius:9,cursor:"pointer",fontSize:12}}>Cancel</button>
          </div>
        </div>
      ) : (
        <>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
            <div><div style={{fontWeight:700,fontSize:15}}>{debt.name}</div><div style={{fontSize:11,color:"#9aaa9a",marginTop:2}}>Interest: <span style={{color:"#c87060",fontWeight:700}}>{debt.rate}% p.a.</span></div></div>
            <div style={{display:"flex",alignItems:"center",gap:9}}>
              <div style={{textAlign:"right"}}><div className="handwrite" style={{fontSize:20,fontWeight:700,color:"#c87060"}}>{fmt(debt.balance)}</div><div style={{fontSize:10,color:"#9aaa9a"}}>outstanding</div></div>
              <button className="btn-sm" onClick={()=>setEditing(true)}>✏ Edit</button>
              <button className="btn-sm btn-danger" onClick={()=>deleteDebt(debt.id)}>✕</button>
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:9,marginBottom:12}}>
            {[{l:"Min. Monthly",v:fmt(debt.minPayment),c:"#c9a96e",bg:"#fdf8f0"},{l:"Est. Months",v:adv.monthsMin,c:"#7c9fd4",bg:"#f0f5fc"},{l:"Total Interest",v:typeof adv.totalInterest==="number"?fmt(adv.totalInterest):"–",c:"#c87060",bg:"#fdf0ee"}].map(s=>(
              <div key={s.l} style={{background:s.bg,borderRadius:10,padding:"10px 12px"}}><div style={{fontSize:9,color:"#9aaa9a",fontWeight:700,marginBottom:3}}>{s.l}</div><div className="handwrite" style={{fontSize:15,fontWeight:700,color:s.c}}>{s.v}</div></div>
            ))}
          </div>
          <div style={{background:"#fdf8f0",border:"1.5px solid #e8d4a8",borderRadius:10,padding:"10px 13px",fontSize:12,color:"#7a6a5a"}}>
            💡 Pay extra <b style={{color:"#c9a96e"}}>{fmt(adv.extra)}/month</b> to clear ~40% faster and save significantly on interest.
          </div>
        </>
      )}
    </div>
  );
}