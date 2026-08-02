// ============================================
// Krishi OS — Demo Data
// Realistic data for all dashboard modules
// ============================================

// --- Villages ---
export const villages = [
  { id: 1, name: 'Shirpur', taluka: 'Latur', district: 'Latur' },
  { id: 2, name: 'Ausa', taluka: 'Ausa', district: 'Latur' },
  { id: 3, name: 'Nilanga', taluka: 'Nilanga', district: 'Latur' },
  { id: 4, name: 'Udgir', taluka: 'Udgir', district: 'Latur' },
  { id: 5, name: 'Chakur', taluka: 'Chakur', district: 'Latur' },
  { id: 6, name: 'Renapur', taluka: 'Renapur', district: 'Latur' },
  { id: 7, name: 'Jalkot', taluka: 'Jalkot', district: 'Latur' },
  { id: 8, name: 'Deoni', taluka: 'Deoni', district: 'Latur' },
];

// --- Staff ---
export const staff = [
  { id: 1, name: 'Nishant Kumar', role: 'CEO' },
  { id: 2, name: 'Suresh Jadhav', role: 'Manager' },
  { id: 3, name: 'Priya Deshmukh', role: 'Accountant' },
  { id: 4, name: 'Anil Shinde', role: 'Field Officer' },
  { id: 5, name: 'Manoj Kulkarni', role: 'Field Officer' },
  { id: 6, name: 'Ganesh Waghmare', role: 'Store Keeper' },
];

// --- Farmers ---
export const farmers = [
  { id: 1, name: 'Ramesh Bhosle', phone: '9823456701', village_id: 1, total_land_acres: 5.5, irrigation: 'Well', status: 'Active', join_date: '2023-06-15' },
  { id: 2, name: 'Shankar More', phone: '9823456702', village_id: 1, total_land_acres: 3.0, irrigation: 'Rainfed', status: 'Active', join_date: '2023-06-20' },
  { id: 3, name: 'Vitthal Gaikwad', phone: '9823456703', village_id: 1, total_land_acres: 8.0, irrigation: 'Borewell', status: 'Active', join_date: '2023-07-01' },
  { id: 4, name: 'Dattatray Pawar', phone: '9823456704', village_id: 2, total_land_acres: 4.5, irrigation: 'Rainfed', status: 'Active', join_date: '2023-07-10' },
  { id: 5, name: 'Baburao Kamble', phone: '9823456705', village_id: 2, total_land_acres: 6.0, irrigation: 'Well', status: 'Active', join_date: '2023-07-15' },
  { id: 6, name: 'Tanaji Salunkhe', phone: '9823456706', village_id: 2, total_land_acres: 2.5, irrigation: 'Rainfed', status: 'Active', join_date: '2023-08-01' },
  { id: 7, name: 'Shivaji Nikam', phone: '9823456707', village_id: 3, total_land_acres: 7.0, irrigation: 'Canal', status: 'Active', join_date: '2023-08-10' },
  { id: 8, name: 'Prakash Yadav', phone: '9823456708', village_id: 3, total_land_acres: 4.0, irrigation: 'Rainfed', status: 'Active', join_date: '2023-08-15' },
  { id: 9, name: 'Mahadev Rathod', phone: '9823456709', village_id: 3, total_land_acres: 5.0, irrigation: 'Borewell', status: 'Active', join_date: '2023-09-01' },
  { id: 10, name: 'Namdeo Suryawanshi', phone: '9823456710', village_id: 4, total_land_acres: 3.5, irrigation: 'Rainfed', status: 'Active', join_date: '2023-09-10' },
  { id: 11, name: 'Balaji Dhage', phone: '9823456711', village_id: 4, total_land_acres: 6.5, irrigation: 'Well', status: 'Active', join_date: '2023-09-15' },
  { id: 12, name: 'Sanjay Mane', phone: '9823456712', village_id: 4, total_land_acres: 4.0, irrigation: 'Rainfed', status: 'Active', join_date: '2023-10-01' },
  { id: 13, name: 'Vishnu Shete', phone: '9823456713', village_id: 5, total_land_acres: 5.0, irrigation: 'Drip', status: 'Active', join_date: '2023-10-10' },
  { id: 14, name: 'Govind Kadam', phone: '9823456714', village_id: 5, total_land_acres: 3.0, irrigation: 'Rainfed', status: 'Active', join_date: '2023-10-15' },
  { id: 15, name: 'Balu Thorat', phone: '9823456715', village_id: 5, total_land_acres: 8.5, irrigation: 'Borewell', status: 'Active', join_date: '2023-11-01' },
  { id: 16, name: 'Sambhaji Ghorpade', phone: '9823456716', village_id: 6, total_land_acres: 4.5, irrigation: 'Well', status: 'Active', join_date: '2023-11-10' },
  { id: 17, name: 'Raghunath Desai', phone: '9823456717', village_id: 6, total_land_acres: 6.0, irrigation: 'Rainfed', status: 'Active', join_date: '2023-11-15' },
  { id: 18, name: 'Kashinath Londhe', phone: '9823456718', village_id: 6, total_land_acres: 3.5, irrigation: 'Rainfed', status: 'Inactive', join_date: '2023-12-01' },
  { id: 19, name: 'Yashwant Kale', phone: '9823456719', village_id: 7, total_land_acres: 5.0, irrigation: 'Canal', status: 'Active', join_date: '2023-12-10' },
  { id: 20, name: 'Pandurang Deshpande', phone: '9823456720', village_id: 7, total_land_acres: 7.0, irrigation: 'Borewell', status: 'Active', join_date: '2023-12-15' },
  { id: 21, name: 'Laxman Chavan', phone: '9823456721', village_id: 7, total_land_acres: 4.0, irrigation: 'Rainfed', status: 'Active', join_date: '2024-01-05' },
  { id: 22, name: 'Tukaram Wagh', phone: '9823456722', village_id: 8, total_land_acres: 3.5, irrigation: 'Rainfed', status: 'Active', join_date: '2024-01-10' },
  { id: 23, name: 'Dashrath Ingale', phone: '9823456723', village_id: 8, total_land_acres: 5.5, irrigation: 'Well', status: 'Active', join_date: '2024-01-15' },
  { id: 24, name: 'Narayan Birajdar', phone: '9823456724', village_id: 8, total_land_acres: 6.0, irrigation: 'Borewell', status: 'Active', join_date: '2024-02-01' },
  { id: 25, name: 'Arjun Mokashi', phone: '9823456725', village_id: 1, total_land_acres: 4.0, irrigation: 'Rainfed', status: 'Active', join_date: '2024-02-10' },
  { id: 26, name: 'Hanuman Bhise', phone: '9823456726', village_id: 1, total_land_acres: 7.5, irrigation: 'Drip', status: 'Active', join_date: '2024-02-15' },
  { id: 27, name: 'Eknath Jogdand', phone: '9823456727', village_id: 2, total_land_acres: 3.0, irrigation: 'Rainfed', status: 'Active', join_date: '2024-03-01' },
  { id: 28, name: 'Bhimrao Gaikwad', phone: '9823456728', village_id: 2, total_land_acres: 5.0, irrigation: 'Well', status: 'Active', join_date: '2024-03-10' },
  { id: 29, name: 'Sopan Khedkar', phone: '9823456729', village_id: 3, total_land_acres: 4.5, irrigation: 'Rainfed', status: 'Active', join_date: '2024-03-15' },
  { id: 30, name: 'Dagadu Sonawane', phone: '9823456730', village_id: 3, total_land_acres: 6.0, irrigation: 'Borewell', status: 'Dormant', join_date: '2024-04-01' },
  { id: 31, name: 'Maruti Thombre', phone: '9823456731', village_id: 4, total_land_acres: 3.5, irrigation: 'Rainfed', status: 'Active', join_date: '2024-04-10' },
  { id: 32, name: 'Keshav Phalke', phone: '9823456732', village_id: 4, total_land_acres: 5.0, irrigation: 'Well', status: 'Active', join_date: '2024-04-15' },
  { id: 33, name: 'Chandrakant Sawant', phone: '9823456733', village_id: 5, total_land_acres: 4.0, irrigation: 'Rainfed', status: 'Active', join_date: '2024-05-01' },
  { id: 34, name: 'Dnyaneshwar Lokhande', phone: '9823456734', village_id: 5, total_land_acres: 6.5, irrigation: 'Canal', status: 'Active', join_date: '2024-05-10' },
  { id: 35, name: 'Vitthal Bansode', phone: '9823456735', village_id: 6, total_land_acres: 3.0, irrigation: 'Rainfed', status: 'Active', join_date: '2024-05-15' },
  { id: 36, name: 'Ananda Shinde', phone: '9823456736', village_id: 6, total_land_acres: 5.5, irrigation: 'Borewell', status: 'Active', join_date: '2024-06-01' },
  { id: 37, name: 'Tulshidas Jagtap', phone: '9823456737', village_id: 7, total_land_acres: 4.5, irrigation: 'Rainfed', status: 'Active', join_date: '2024-06-10' },
  { id: 38, name: 'Parshuram Gavali', phone: '9823456738', village_id: 7, total_land_acres: 7.0, irrigation: 'Well', status: 'Inactive', join_date: '2024-06-15' },
  { id: 39, name: 'Namdev Raut', phone: '9823456739', village_id: 8, total_land_acres: 3.5, irrigation: 'Rainfed', status: 'Active', join_date: '2024-07-01' },
  { id: 40, name: 'Bhagwan Kolhe', phone: '9823456740', village_id: 8, total_land_acres: 5.0, irrigation: 'Drip', status: 'Active', join_date: '2024-07-10' },
  { id: 41, name: 'Rama Bhoite', phone: '9823456741', village_id: 1, total_land_acres: 4.0, irrigation: 'Rainfed', status: 'Active', join_date: '2024-07-15' },
  { id: 42, name: 'Sadashiv Pise', phone: '9823456742', village_id: 2, total_land_acres: 6.0, irrigation: 'Well', status: 'Active', join_date: '2024-08-01' },
  { id: 43, name: 'Nagnath Gund', phone: '9823456743', village_id: 3, total_land_acres: 3.5, irrigation: 'Rainfed', status: 'Active', join_date: '2024-08-10' },
  { id: 44, name: 'Devidas Waghchaure', phone: '9823456744', village_id: 4, total_land_acres: 5.5, irrigation: 'Borewell', status: 'Active', join_date: '2024-08-15' },
  { id: 45, name: 'Ganpat Shelke', phone: '9823456745', village_id: 5, total_land_acres: 4.0, irrigation: 'Rainfed', status: 'Active', join_date: '2024-09-01' },
  { id: 46, name: 'Raosaheb Mundhe', phone: '9823456746', village_id: 6, total_land_acres: 7.5, irrigation: 'Canal', status: 'Active', join_date: '2024-09-10' },
  { id: 47, name: 'Bapurao Kharat', phone: '9823456747', village_id: 7, total_land_acres: 3.0, irrigation: 'Rainfed', status: 'Active', join_date: '2024-09-15' },
  { id: 48, name: 'Trimbak Tupe', phone: '9823456748', village_id: 8, total_land_acres: 5.0, irrigation: 'Well', status: 'Active', join_date: '2024-10-01' },
  { id: 49, name: 'Ankush Bhalerao', phone: '9823456749', village_id: 1, total_land_acres: 6.0, irrigation: 'Borewell', status: 'Active', join_date: '2024-10-10' },
  { id: 50, name: 'Manikrao Dhawale', phone: '9823456750', village_id: 2, total_land_acres: 4.5, irrigation: 'Rainfed', status: 'Active', join_date: '2024-10-15' },
];

// --- Crops ---
export const crops = [
  { farmer_id: 1, crop_name: 'Soybean', season: 'Kharif', area_acres: 3.5, expected_yield: 35, actual_yield: 32.5 },
  { farmer_id: 1, crop_name: 'Wheat', season: 'Rabi', area_acres: 2.0, expected_yield: 24, actual_yield: 22 },
  { farmer_id: 2, crop_name: 'Soybean', season: 'Kharif', area_acres: 2.0, expected_yield: 20, actual_yield: 18.5 },
  { farmer_id: 3, crop_name: 'Cotton', season: 'Kharif', area_acres: 5.0, expected_yield: 40, actual_yield: 38 },
  { farmer_id: 4, crop_name: 'Soybean', season: 'Kharif', area_acres: 3.0, expected_yield: 30, actual_yield: 28 },
  { farmer_id: 5, crop_name: 'Tur', season: 'Kharif', area_acres: 4.0, expected_yield: 24, actual_yield: 22 },
  { farmer_id: 7, crop_name: 'Cotton', season: 'Kharif', area_acres: 4.0, expected_yield: 32, actual_yield: 30 },
  { farmer_id: 9, crop_name: 'Moong', season: 'Kharif', area_acres: 3.0, expected_yield: 12, actual_yield: 11 },
  { farmer_id: 11, crop_name: 'Tur', season: 'Kharif', area_acres: 4.5, expected_yield: 27, actual_yield: 25.5 },
  { farmer_id: 13, crop_name: 'Sugarcane', season: 'Kharif', area_acres: 3.0, expected_yield: 300, actual_yield: 280 },
  { farmer_id: 15, crop_name: 'Cotton', season: 'Kharif', area_acres: 6.0, expected_yield: 48, actual_yield: 45 },
  { farmer_id: 19, crop_name: 'Soybean', season: 'Kharif', area_acres: 3.0, expected_yield: 30, actual_yield: 27.5 },
  { farmer_id: 20, crop_name: 'Cotton', season: 'Kharif', area_acres: 5.0, expected_yield: 40, actual_yield: 37 },
  { farmer_id: 23, crop_name: 'Soybean', season: 'Kharif', area_acres: 3.5, expected_yield: 35, actual_yield: 33 },
  { farmer_id: 26, crop_name: 'Cotton', season: 'Kharif', area_acres: 5.0, expected_yield: 40, actual_yield: 38.5 },
];

// --- Product Categories ---
export const productCategories = [
  { id: 1, name: 'Seeds' },
  { id: 2, name: 'Fertilizers' },
  { id: 3, name: 'Pesticides' },
  { id: 4, name: 'Micronutrients' },
  { id: 5, name: 'Equipment' },
];

// --- Products ---
export const products = [
  { id: 1, name: 'Soybean Seed (JS-335)', category_id: 1, unit: 'Kg', price: 85, brand: 'Mahyco' },
  { id: 2, name: 'Soybean Seed (MAUS-71)', category_id: 1, unit: 'Kg', price: 90, brand: 'VNMKV' },
  { id: 3, name: 'Cotton Seed (BT-2)', category_id: 1, unit: 'Packet', price: 767, brand: 'Rasi Seeds' },
  { id: 4, name: 'Tur Seed (BDN-716)', category_id: 1, unit: 'Kg', price: 120, brand: 'MPKV' },
  { id: 5, name: 'Wheat Seed (HD-2967)', category_id: 1, unit: 'Kg', price: 35, brand: 'NSC' },
  { id: 6, name: 'Gram Seed (Vijay)', category_id: 1, unit: 'Kg', price: 65, brand: 'ICRISAT' },
  { id: 7, name: 'Moong Seed (BM-4)', category_id: 1, unit: 'Kg', price: 110, brand: 'MPKV' },
  { id: 8, name: 'DAP (18-46-0)', category_id: 2, unit: 'Bag', price: 1350, brand: 'IFFCO' },
  { id: 9, name: 'Urea (46-0-0)', category_id: 2, unit: 'Bag', price: 267, brand: 'NFL' },
  { id: 10, name: 'MOP (0-0-60)', category_id: 2, unit: 'Bag', price: 1700, brand: 'IPL' },
  { id: 11, name: 'SSP (16% P)', category_id: 2, unit: 'Bag', price: 450, brand: 'Paradeep' },
  { id: 12, name: '10-26-26 Complex', category_id: 2, unit: 'Bag', price: 1470, brand: 'RCF' },
  { id: 13, name: '20-20-0-13 Complex', category_id: 2, unit: 'Bag', price: 1200, brand: 'Zuari' },
  { id: 14, name: 'Imidacloprid 17.8% SL', category_id: 3, unit: 'Litre', price: 480, brand: 'Bayer' },
  { id: 15, name: 'Chlorpyrifos 20% EC', category_id: 3, unit: 'Litre', price: 320, brand: 'Gharda' },
  { id: 16, name: 'Mancozeb 75% WP', category_id: 3, unit: 'Kg', price: 450, brand: 'Indofil' },
  { id: 17, name: 'Glyphosate 41% SL', category_id: 3, unit: 'Litre', price: 380, brand: 'Excel' },
  { id: 18, name: 'Profenophos 50% EC', category_id: 3, unit: 'Litre', price: 520, brand: 'Syngenta' },
  { id: 19, name: 'Lambda Cyhalothrin 5% EC', category_id: 3, unit: 'Litre', price: 580, brand: 'PI Industries' },
  { id: 20, name: 'Thiamethoxam 25% WG', category_id: 3, unit: '100g', price: 280, brand: 'Syngenta' },
  { id: 21, name: 'Zinc Sulphate 21%', category_id: 4, unit: 'Kg', price: 55, brand: 'Aries' },
  { id: 22, name: 'Boron 20%', category_id: 4, unit: 'Kg', price: 320, brand: 'Multiplex' },
  { id: 23, name: 'Sulphur 80% WDG', category_id: 4, unit: 'Kg', price: 180, brand: 'UPL' },
  { id: 24, name: 'Knapsack Sprayer (16L)', category_id: 5, unit: 'Piece', price: 1800, brand: 'Aspee' },
  { id: 25, name: 'Nozzle Set (4 types)', category_id: 5, unit: 'Set', price: 250, brand: 'Aspee' },
];

// --- Inventory ---
export const inventory = [
  { id: 1, product_id: 1, quantity: 850, batch_no: 'SB-2025-001', expiry_date: '2026-02-28', warehouse: 'Main' },
  { id: 2, product_id: 2, quantity: 420, batch_no: 'SB-2025-002', expiry_date: '2026-03-14', warehouse: 'Main' },
  { id: 3, product_id: 3, quantity: 200, batch_no: 'CT-2025-001', expiry_date: '2026-03-31', warehouse: 'Main' },
  { id: 4, product_id: 4, quantity: 180, batch_no: 'TR-2025-001', expiry_date: '2026-04-30', warehouse: 'Main' },
  { id: 5, product_id: 5, quantity: 1200, batch_no: 'WH-2025-001', expiry_date: '2026-08-31', warehouse: 'Main' },
  { id: 6, product_id: 6, quantity: 350, batch_no: 'GM-2025-001', expiry_date: '2026-09-14', warehouse: 'Main' },
  { id: 7, product_id: 7, quantity: 120, batch_no: 'MG-2025-001', expiry_date: '2026-03-31', warehouse: 'Main' },
  { id: 8, product_id: 8, quantity: 85, batch_no: 'DAP-2025-Q2', expiry_date: '2027-03-31', warehouse: 'Main' },
  { id: 9, product_id: 9, quantity: 150, batch_no: 'UREA-2025-Q2', expiry_date: '2027-04-14', warehouse: 'Main' },
  { id: 10, product_id: 10, quantity: 30, batch_no: 'MOP-2025-Q2', expiry_date: '2027-04-30', warehouse: 'Main' },
  { id: 11, product_id: 11, quantity: 45, batch_no: 'SSP-2025-Q2', expiry_date: '2027-05-14', warehouse: 'Main' },
  { id: 12, product_id: 12, quantity: 60, batch_no: 'CPX-2025-Q2', expiry_date: '2027-05-31', warehouse: 'Main' },
  { id: 13, product_id: 13, quantity: 25, batch_no: 'CPX2-2025-Q2', expiry_date: '2027-06-14', warehouse: 'Main' },
  { id: 14, product_id: 14, quantity: 35, batch_no: 'IMD-2025-Q2', expiry_date: '2027-03-31', warehouse: 'Main' },
  { id: 15, product_id: 15, quantity: 20, batch_no: 'CHP-2025-Q2', expiry_date: '2027-04-14', warehouse: 'Main' },
  { id: 16, product_id: 16, quantity: 40, batch_no: 'MNC-2025-Q2', expiry_date: '2027-04-30', warehouse: 'Main' },
  { id: 17, product_id: 17, quantity: 15, batch_no: 'GLY-2025-Q2', expiry_date: '2027-05-14', warehouse: 'Main' },
  { id: 18, product_id: 18, quantity: 18, batch_no: 'PRF-2025-Q2', expiry_date: '2027-05-31', warehouse: 'Main' },
  { id: 19, product_id: 19, quantity: 22, batch_no: 'LMB-2025-Q2', expiry_date: '2027-06-14', warehouse: 'Main' },
  { id: 20, product_id: 20, quantity: 50, batch_no: 'THX-2025-Q2', expiry_date: '2027-06-30', warehouse: 'Main' },
  { id: 21, product_id: 21, quantity: 100, batch_no: 'ZN-2025-Q2', expiry_date: '2027-03-31', warehouse: 'Main' },
  { id: 22, product_id: 22, quantity: 25, batch_no: 'BR-2025-Q2', expiry_date: '2027-04-14', warehouse: 'Main' },
  { id: 23, product_id: 23, quantity: 60, batch_no: 'SL-2025-Q2', expiry_date: '2027-04-30', warehouse: 'Main' },
  { id: 24, product_id: 24, quantity: 8, batch_no: 'SPR-2025-Q1', expiry_date: '2028-01-14', warehouse: 'Main' },
  { id: 25, product_id: 25, quantity: 15, batch_no: 'NZL-2025-Q1', expiry_date: '2030-01-14', warehouse: 'Main' },
  // Near expiry / dead stock
  { id: 26, product_id: 1, quantity: 50, batch_no: 'SB-2024-OLD', expiry_date: '2025-08-30', warehouse: 'Main' },
  { id: 27, product_id: 8, quantity: 5, batch_no: 'DAP-2024-OLD', expiry_date: '2025-12-31', warehouse: 'Main' },
];

// --- Monthly Revenue Data (12 months) ---
export const monthlyRevenue = [
  { month: 'Jul 25', revenue: 82348, sales_count: 40, expenses: 62000 },
  { month: 'Aug 25', revenue: 48960, sales_count: 40, expenses: 35000 },
  { month: 'Sep 25', revenue: 31890, sales_count: 30, expenses: 22000 },
  { month: 'Oct 25', revenue: 17960, sales_count: 16, expenses: 12000 },
  { month: 'Nov 25', revenue: 31424, sales_count: 20, expenses: 21000 },
  { month: 'Dec 25', revenue: 14750, sales_count: 15, expenses: 10000 },
  { month: 'Jan 26', revenue: 22380, sales_count: 15, expenses: 15000 },
  { month: 'Feb 26', revenue: 18601, sales_count: 14, expenses: 12500 },
  { month: 'Mar 26', revenue: 18127, sales_count: 15, expenses: 12000 },
  { month: 'Apr 26', revenue: 14545, sales_count: 15, expenses: 10000 },
  { month: 'May 26', revenue: 13681, sales_count: 15, expenses: 9500 },
  { month: 'Jun 26', revenue: 72878, sales_count: 34, expenses: 55000 },
  { month: 'Jul 26', revenue: 98850, sales_count: 50, expenses: 72000 },
];

// --- Village-wise Sales ---
export const villageSales = [
  { village: 'Shirpur', sales: 145230, farmers: 8 },
  { village: 'Ausa', sales: 98540, farmers: 7 },
  { village: 'Nilanga', sales: 87320, farmers: 6 },
  { village: 'Udgir', sales: 76890, farmers: 6 },
  { village: 'Chakur', sales: 92150, farmers: 6 },
  { village: 'Renapur', sales: 65430, farmers: 5 },
  { village: 'Jalkot', sales: 78960, farmers: 5 },
  { village: 'Deoni', sales: 58740, farmers: 5 },
];

// --- Top Products ---
export const topProducts = [
  { name: 'Soybean Seed (JS-335)', total_sold: 234500, quantity: 2758 },
  { name: 'DAP (18-46-0)', total_sold: 178200, quantity: 132 },
  { name: 'Cotton Seed (BT-2)', total_sold: 156890, quantity: 204 },
  { name: '10-26-26 Complex', total_sold: 98700, quantity: 67 },
  { name: 'Tur Seed (BDN-716)', total_sold: 86400, quantity: 720 },
  { name: 'Imidacloprid 17.8% SL', total_sold: 67200, quantity: 140 },
  { name: 'Urea (46-0-0)', total_sold: 54800, quantity: 205 },
  { name: 'Mancozeb 75% WP', total_sold: 45900, quantity: 102 },
];

// --- Crop Distribution ---
export const cropDistribution = [
  { name: 'Soybean', value: 42, color: '#6366f1' },
  { name: 'Cotton', value: 22, color: '#8b5cf6' },
  { name: 'Tur', value: 14, color: '#10b981' },
  { name: 'Wheat', value: 10, color: '#f59e0b' },
  { name: 'Gram', value: 7, color: '#3b82f6' },
  { name: 'Moong', value: 3, color: '#ec4899' },
  { name: 'Sugarcane', value: 2, color: '#14b8a6' },
];

// --- Recent Transactions ---
export const recentTransactions = [
  { id: 1, farmer: 'Shivaji Nikam', product: 'Lambda Cyhalothrin 5% EC', amount: 1160, date: '2026-07-25', mode: 'Credit' },
  { id: 2, farmer: 'Baburao Kamble', product: 'Mancozeb 75% WP', amount: 900, date: '2026-07-25', mode: 'Cash' },
  { id: 3, farmer: 'Vitthal Gaikwad', product: 'Urea (46-0-0)', amount: 801, date: '2026-07-24', mode: 'Cash' },
  { id: 4, farmer: 'Ramesh Bhosle', product: 'Imidacloprid 17.8% SL', amount: 960, date: '2026-07-24', mode: 'UPI' },
  { id: 5, farmer: 'Ankush Bhalerao', product: 'DAP (18-46-0)', amount: 4050, date: '2026-07-23', mode: 'Cash' },
  { id: 6, farmer: 'Manikrao Dhawale', product: 'Soybean Seed (JS-335)', amount: 2125, date: '2026-07-23', mode: 'Credit' },
  { id: 7, farmer: 'Trimbak Tupe', product: 'Urea (46-0-0)', amount: 801, date: '2026-07-22', mode: 'Cash' },
  { id: 8, farmer: 'Bapurao Kharat', product: 'Soybean Seed (JS-335)', amount: 1700, date: '2026-07-22', mode: 'UPI' },
  { id: 9, farmer: 'Raosaheb Mundhe', product: 'Mancozeb 75% WP', amount: 1350, date: '2026-07-21', mode: 'Credit' },
  { id: 10, farmer: 'Ganpat Shelke', product: 'Soybean Seed (JS-335)', amount: 1870, date: '2026-07-21', mode: 'Cash' },
];

// --- Staff Performance ---
export const staffPerformance = [
  { name: 'Anil Shinde', role: 'Field Officer', sales: 285400, transactions: 198, farmers_served: 28 },
  { name: 'Manoj Kulkarni', role: 'Field Officer', sales: 248700, transactions: 182, farmers_served: 25 },
];

// --- Recovery Data ---
export const recoveryData = [
  { id: 1, farmer_id: 1, farmer: 'Ramesh Bhosle', village: 'Shirpur', total_due: 5250, paid: 5250, balance: 0, due_date: '2025-10-15', status: 'Paid' },
  { id: 2, farmer_id: 3, farmer: 'Vitthal Gaikwad', village: 'Shirpur', total_due: 3261, paid: 3261, balance: 0, due_date: '2025-10-15', status: 'Paid' },
  { id: 3, farmer_id: 7, farmer: 'Shivaji Nikam', village: 'Nilanga', total_due: 6968, paid: 6968, balance: 0, due_date: '2025-10-15', status: 'Paid' },
  { id: 4, farmer_id: 15, farmer: 'Balu Thorat', village: 'Chakur', total_due: 8795, paid: 8795, balance: 0, due_date: '2025-10-15', status: 'Paid' },
  { id: 5, farmer_id: 24, farmer: 'Narayan Birajdar', village: 'Deoni', total_due: 5350, paid: 5350, balance: 0, due_date: '2025-12-15', status: 'Paid' },
  { id: 6, farmer_id: 5, farmer: 'Baburao Kamble', village: 'Ausa', total_due: 5850, paid: 3500, balance: 2350, due_date: '2025-10-15', status: 'Partial', last_payment: '2025-11-20' },
  { id: 7, farmer_id: 13, farmer: 'Vishnu Shete', village: 'Chakur', total_due: 11160, paid: 7000, balance: 4160, due_date: '2025-10-15', status: 'Partial', last_payment: '2025-12-05' },
  { id: 8, farmer_id: 17, farmer: 'Raghunath Desai', village: 'Renapur', total_due: 5880, paid: 3000, balance: 2880, due_date: '2025-10-15', status: 'Partial', last_payment: '2025-11-15' },
  { id: 9, farmer_id: 22, farmer: 'Tukaram Wagh', village: 'Deoni', total_due: 4050, paid: 2000, balance: 2050, due_date: '2025-12-15', status: 'Partial', last_payment: '2026-01-10' },
  { id: 10, farmer_id: 32, farmer: 'Keshav Phalke', village: 'Udgir', total_due: 4325, paid: 2500, balance: 1825, due_date: '2025-12-15', status: 'Partial', last_payment: '2026-02-20' },
  { id: 11, farmer_id: 10, farmer: 'Namdeo Suryawanshi', village: 'Udgir', total_due: 4230, paid: 0, balance: 4230, due_date: '2025-10-15', status: 'Overdue' },
  { id: 12, farmer_id: 21, farmer: 'Laxman Chavan', village: 'Jalkot', total_due: 2781, paid: 500, balance: 2281, due_date: '2025-10-15', status: 'Overdue', last_payment: '2025-11-01' },
  { id: 13, farmer_id: 27, farmer: 'Eknath Jogdand', village: 'Ausa', total_due: 1915, paid: 0, balance: 1915, due_date: '2025-10-15', status: 'Overdue' },
  { id: 14, farmer_id: 35, farmer: 'Vitthal Bansode', village: 'Renapur', total_due: 1755, paid: 0, balance: 1755, due_date: '2025-12-15', status: 'Overdue' },
  { id: 15, farmer_id: 39, farmer: 'Namdev Raut', village: 'Deoni', total_due: 2040, paid: 0, balance: 2040, due_date: '2025-12-15', status: 'Overdue' },
  { id: 16, farmer_id: 43, farmer: 'Nagnath Gund', village: 'Nilanga', total_due: 1530, paid: 0, balance: 1530, due_date: '2026-03-15', status: 'Overdue' },
  { id: 17, farmer_id: 50, farmer: 'Manikrao Dhawale', village: 'Ausa', total_due: 4500, paid: 1000, balance: 3500, due_date: '2025-10-15', status: 'Overdue', last_payment: '2025-12-01' },
  { id: 18, farmer_id: 2, farmer: 'Shankar More', village: 'Shirpur', total_due: 2250, paid: 0, balance: 2250, due_date: '2026-08-15', status: 'Pending' },
  { id: 19, farmer_id: 4, farmer: 'Dattatray Pawar', village: 'Ausa', total_due: 2380, paid: 0, balance: 2380, due_date: '2026-08-15', status: 'Pending' },
  { id: 20, farmer_id: 8, farmer: 'Prakash Yadav', village: 'Nilanga', total_due: 1980, paid: 0, balance: 1980, due_date: '2026-08-15', status: 'Pending' },
  { id: 21, farmer_id: 11, farmer: 'Balaji Dhage', village: 'Udgir', total_due: 2700, paid: 0, balance: 2700, due_date: '2026-08-15', status: 'Pending' },
  { id: 22, farmer_id: 16, farmer: 'Sambhaji Ghorpade', village: 'Renapur', total_due: 2125, paid: 0, balance: 2125, due_date: '2026-08-15', status: 'Pending' },
  { id: 23, farmer_id: 26, farmer: 'Hanuman Bhise', village: 'Shirpur', total_due: 3835, paid: 0, balance: 3835, due_date: '2026-08-15', status: 'Pending' },
  { id: 24, farmer_id: 33, farmer: 'Chandrakant Sawant', village: 'Chakur', total_due: 2700, paid: 0, balance: 2700, due_date: '2026-08-15', status: 'Pending' },
  { id: 25, farmer_id: 37, farmer: 'Tulshidas Jagtap', village: 'Jalkot', total_due: 801, paid: 0, balance: 801, due_date: '2026-08-15', status: 'Pending' },
  { id: 26, farmer_id: 42, farmer: 'Sadashiv Pise', village: 'Ausa', total_due: 1440, paid: 0, balance: 1440, due_date: '2026-08-15', status: 'Pending' },
  { id: 27, farmer_id: 44, farmer: 'Devidas Waghchaure', village: 'Udgir', total_due: 2700, paid: 0, balance: 2700, due_date: '2026-08-15', status: 'Pending' },
  { id: 28, farmer_id: 46, farmer: 'Raosaheb Mundhe', village: 'Renapur', total_due: 1350, paid: 0, balance: 1350, due_date: '2026-08-15', status: 'Pending' },
  { id: 29, farmer_id: 49, farmer: 'Ankush Bhalerao', village: 'Shirpur', total_due: 4050, paid: 0, balance: 4050, due_date: '2026-08-15', status: 'Pending' },
];

// --- Daily Sales for current month ---
export const dailySales = [
  { date: 'Jul 01', amount: 6600, count: 2 },
  { date: 'Jul 02', amount: 6085, count: 2 },
  { date: 'Jul 03', amount: 4540, count: 2 },
  { date: 'Jul 04', amount: 4343, count: 2 },
  { date: 'Jul 05', amount: 2388, count: 2 },
  { date: 'Jul 06', amount: 4570, count: 2 },
  { date: 'Jul 07', amount: 5065, count: 2 },
  { date: 'Jul 08', amount: 6402, count: 2 },
  { date: 'Jul 09', amount: 4270, count: 2 },
  { date: 'Jul 10', amount: 3181, count: 2 },
  { date: 'Jul 11', amount: 3000, count: 2 },
  { date: 'Jul 12', amount: 4825, count: 2 },
  { date: 'Jul 13', amount: 5535, count: 2 },
  { date: 'Jul 14', amount: 3780, count: 2 },
  { date: 'Jul 15', amount: 4230, count: 2 },
  { date: 'Jul 16', amount: 4343, count: 2 },
  { date: 'Jul 17', amount: 2201, count: 2 },
  { date: 'Jul 18', amount: 3565, count: 2 },
  { date: 'Jul 19', amount: 3420, count: 2 },
  { date: 'Jul 20', amount: 4230, count: 2 },
  { date: 'Jul 21', amount: 3220, count: 2 },
  { date: 'Jul 22', amount: 2501, count: 2 },
  { date: 'Jul 23', amount: 6175, count: 2 },
  { date: 'Jul 24', amount: 1761, count: 2 },
  { date: 'Jul 25', amount: 2060, count: 2 },
];

// --- Helper function ---
export function getVillageName(village_id) {
  const v = villages.find(v => v.id === village_id);
  return v ? v.name : 'Unknown';
}

export function formatCurrency(amount) {
  if (amount >= 100000) {
    return '₹' + (amount / 100000).toFixed(2) + 'L';
  }
  return '₹' + amount.toLocaleString('en-IN');
}

export function formatNumber(num) {
  return num.toLocaleString('en-IN');
}
