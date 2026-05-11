/* ========================================== 1. GLOBAL VARIABLES & DATA ========================================= */
let generatedOTP = null;
let selectedPrice = "all";
let currentCar = null;
let compareList = [];


//============================================ 2. CAR'S ARRAY ====================================================== //

const cars = [
  
  // TATA (5 Cars Updated)
  { 
    name: "Tata Nexon", brand: "Tata", price: "8 - 14 Lakh", engine: "1199cc", mileage: "17 km/l", fuel: "Petrol", img: "images/car1.jpg", status: "Available", rating: 4.5,
    safety: "5 Star (GNCAP)", airbags: "6 Airbags", bootSpace: "350L", transmission: "Manual/AMT",
    variants: [{name: "XE", price: 8, stock: 5}, {name: "XM", price: 10, stock: 2}, {name: "XZ", price: 12, stock: 0}, {name: "XZA+", price: 14, stock: 3}] 
  },
  { 
    name: "Tata Punch", brand: "Tata", price: "6 - 9 Lakh", engine: "1199cc", mileage: "20 km/l", fuel: "Petrol", img: "images/car2.jpg", status: "Available", rating: 4.3,
    safety: "5 Star (GNCAP)", airbags: "2 Airbags", bootSpace: "366L", transmission: "Manual/AMT",
    variants: [{name: "Pure", price: 6, stock: 10}, {name: "Adventure", price: 7, stock: 4}, {name: "Accomplished", price: 8, stock: 1}, {name: "Creative", price: 9, stock: 0}] 
  },
  
  { 
    name: "Tata Harrier", brand: "Tata", price: "15 - 22 Lakh", engine: "1956cc", mileage: "14 km/l", fuel: "Diesel", img: "images/car3.jpg", status: "Available", rating: 4.6,
    safety: "5 Star (GNCAP)", airbags: "6 Airbags", bootSpace: "445L", transmission: "Manual/Automatic",
    variants: [
        {name: "XE", price: 15, stock: 0}, 
        {name: "XM", price: 18, stock: 0}, 
        {name: "XZ", price: 20, stock: 0}, 
        {name: "XZA+", price: 22, stock: 0}
    ]  
  },

  { 
    name: "Tata Safari", brand: "Tata", price: "18 - 25 Lakh", engine: "1956cc", mileage: "14 km/l", fuel: "Diesel", img: "images/car5.jpg", status: "Available", rating: 4.6,
    safety: "5 Star (GNCAP)", airbags: "6 Airbags", bootSpace: "447L", transmission: "Manual/Automatic",
    variants: [
        {name: "XE", price: 18, stock: 0}, 
        {name: "XM", price: 21, stock: 0}, 
        {name: "XZ", price: 23, stock: 0}, 
        {name: "XZA+", price: 25, stock: 0}
    ] 
  },

  { 
    name: "Tata Altroz", brand: "Tata", price: "7 - 11 Lakh", engine: "1199cc", mileage: "19 km/l", fuel: "Petrol", img: "images/car22.jpg", status: "Available", rating: 4.4,
    safety: "5 Star (GNCAP)", airbags: "2 Airbags", bootSpace: "345L", transmission: "Manual/DCA",
    variants: [
        {name: "XE", price: 7, stock: 0}, 
        {name: "XM", price: 8.5, stock: 0}, 
        {name: "XZ", price: 10, stock: 0}, 
        {name: "XZ+", price: 11, stock: 0}
    ] 
  },
 // MARUTI (5 Cars Updated)
  { 
    name: "Maruti Swift", brand: "Maruti", price: "6 - 9 Lakh", engine: "1197cc", mileage: "22 km/l", fuel: "Petrol", img: "images/car6.jpg", status: "Available", rating: 4.4,
    safety: "1 Star (GNCAP)", airbags: "6 Airbags", bootSpace: "265L", transmission: "Manual/AMT",
    variants: [
        {name: "LXI", price: 6, stock: 0}, 
        {name: "VXI", price: 7, stock: 0}, 
        {name: "ZXI", price: 8, stock: 0}, 
        {name: "ZXI+", price: 9, stock: 0}
    ] 
  },

  { 
    name: "Maruti Baleno", brand: "Maruti", price: "7 - 11 Lakh", engine: "1197cc", mileage: "22 km/l", fuel: "Petrol", img: "images/car7.jpg", status: "Available", rating: 4.5,
    safety: "0 Star (GNCAP)", airbags: "6 Airbags", bootSpace: "318L", transmission: "Manual/AMT",
    variants: [
        {name: "Sigma", price: 7, stock: 0}, 
        {name: "Delta", price: 8.5, stock: 0}, 
        {name: "Zeta", price: 10, stock: 0}, 
        {name: "Alpha", price: 11, stock: 0}
    ] 
  },

  { 
    name: "Maruti Brezza", brand: "Maruti", price: "9 - 14 Lakh", engine: "1462cc", mileage: "19 km/l", fuel: "Petrol", img: "images/car8.jpg", status: "Available", rating: 4.4,
    safety: "4 Star (GNCAP)", airbags: "6 Airbags", bootSpace: "328L", transmission: "Manual/Automatic",
    variants: [
        {name: "LXI", price: 9, stock: 0}, 
        {name: "VXI", price: 11, stock: 0}, 
        {name: "ZXI", price: 13, stock: 0}, 
        {name: "ZXI+", price: 14, stock: 0}
    ]
  },

  { 
    name: "Maruti Ertiga", brand: "Maruti", price: "10 - 15 Lakh", engine: "1462cc", mileage: "20 km/l", fuel: "Petrol", img: "images/car10.jpg", status: "Available", rating: 4.3,
    safety: "3 Star (GNCAP)", airbags: "4 Airbags", bootSpace: "209L (All Rows Up)", transmission: "Manual/Automatic",
    variants: [
        {name: "LXI", price: 10, stock: 0}, 
        {name: "VXI", price: 12, stock: 0}, 
        {name: "ZXI", price: 14, stock: 0}, 
        {name: "ZXI+", price: 15, stock: 0}
    ]
  },

  { 
    name: "Maruti Dzire", brand: "Maruti", price: "7 - 10 Lakh", engine: "1197cc", mileage: "23 km/l", fuel: "Petrol", img: "images/car24.jpg", status: "Available", rating: 4.5,
    safety: "5 Star (GNCAP - New Gen)", airbags: "6 Airbags", bootSpace: "382L", transmission: "Manual/AMT",
    variants: [
        {name: "LXI", price: 7, stock: 0}, 
        {name: "VXI", price: 8.5, stock: 0}, 
        {name: "ZXI", price: 9.5, stock: 0}, 
        {name: "ZXI+", price: 10, stock: 0}
    ] 
  },
    // HYUNDAI (5 Cars Updated)
  { 
    name: "Hyundai i20", brand: "Hyundai", price: "7 - 11 Lakh", engine: "1197cc", mileage: "20 km/l", fuel: "Petrol", img: "images/car11.jpg", status: "Available", rating: 4.4,
    safety: "3 Star (GNCAP)", airbags: "6 Airbags", bootSpace: "311L", transmission: "Manual/IVT",
    variants: [
        {name: "Sportz", price: 7, stock: 0}, 
        {name: "Asta", price: 9, stock: 0}, 
        {name: "Asta(O)", price: 11, stock: 0}
    ] 
  },

  { 
    name: "Hyundai Creta", brand: "Hyundai", price: "11 - 18 Lakh", engine: "1497cc", mileage: "16 km/l", fuel: "Petrol", img: "images/car12.jpg", status: "Available", rating: 4.6,
    safety: "3 Star (GNCAP)", airbags: "6 Airbags", bootSpace: "433L", transmission: "Manual/IVT/AT",
    variants: [
        {name: "E", price: 11, stock: 0}, 
        {name: "EX", price: 13, stock: 0}, 
        {name: "SX", price: 15, stock: 0}, 
        {name: "SX(O)", price: 18, stock: 0}
    ] 
  },

  { 
    name: "Hyundai Verna", brand: "Hyundai", price: "11 - 17 Lakh", engine: "1497cc", mileage: "18 km/l", fuel: "Petrol", img: "images/car13.jpg", status: "Available", rating: 4.5,
    safety: "5 Star (GNCAP)", airbags: "6 Airbags", bootSpace: "528L", transmission: "Manual/IVT/DCT",
    variants: [
        {name: "EX", price: 11, stock: 0}, 
        {name: "SX", price: 14, stock: 0}, 
        {name: "SX(O)", price: 17, stock: 0}
    ] 
  },

  { 
    name: "Hyundai Venue", brand: "Hyundai", price: "9 - 13 Lakh", engine: "1197cc", mileage: "17 km/l", fuel: "Petrol", img: "images/car14.jpg", status: "Available", rating: 4.4,
    safety: "4 Star (Expected)", airbags: "6 Airbags", bootSpace: "350L", transmission: "Manual/iMT/DCT",
    variants: [
        {name: "E", price: 9, stock: 0}, 
        {name: "S", price: 11, stock: 0}, 
        {name: "SX", price: 13, stock: 0}
    ] 
  },

  { 
    name: "Hyundai Aura", brand: "Hyundai", price: "6 - 9 Lakh", engine: "1197cc", mileage: "20 km/l", fuel: "Petrol", img: "images/car25.jpg", status: "Available", rating: 4.3,
    safety: "2 Star (GNCAP)", airbags: "4 Airbags", bootSpace: "402L", transmission: "Manual/AMT",
    variants: [
        {name: "E", price: 6, stock: 0}, 
        {name: "S", price: 7.5, stock: 0}, 
        {name: "SX", price: 9, stock: 0}
    ]  
  },
    // KIA (5 Cars Updated)
  { 
    name: "Kia Seltos", brand: "Kia", price: "11 - 19 Lakh", engine: "1497cc", mileage: "16 km/l", fuel: "Petrol", img: "images/car16.jpg", status: "Available", rating: 4.5,
    safety: "3 Star (GNCAP)", airbags: "6 Airbags", bootSpace: "433L", transmission: "Manual/iMT/IVT/AT",
    variants: [
        {name: "HTE", price: 11, stock: 0}, 
        {name: "HTK", price: 14, stock: 0}, 
        {name: "HTX", price: 17, stock: 0}, 
        {name: "GTX+", price: 19, stock: 0}
    ] 
  },

  { 
    name: "Kia Sonet", brand: "Kia", price: "8 - 13 Lakh", engine: "1197cc", mileage: "18 km/l", fuel: "Petrol", img: "images/car17.jpg", status: "Available", rating: 4.4,
    safety: "3 Star (Expected)", airbags: "6 Airbags", bootSpace: "392L", transmission: "Manual/iMT/DCT/AT",
    variants: [
        {name: "HTE", price: 8, stock: 0}, 
        {name: "HTK", price: 10, stock: 0}, 
        {name: "HTX", price: 12, stock: 0}, 
        {name: "GTX+", price: 13, stock: 0}
    ] 
  },

  { 
    name: "Kia Carens", brand: "Kia", price: "10 - 18 Lakh", engine: "1497cc", mileage: "16 km/l", fuel: "Petrol", img: "images/car27.jpg", status: "Available", rating: 4.5,
    safety: "3 Star (GNCAP)", airbags: "6 Airbags", bootSpace: "216L (All Rows Up)", transmission: "Manual/iMT/DCT/AT",
    variants: [
        {name: "Premium", price: 10, stock: 0}, 
        {name: "Prestige", price: 13, stock: 0}, 
        {name: "Luxury", price: 16, stock: 0}, 
        {name: "Luxury+", price: 18, stock: 0}
    ] 
  },

  { 
    name: "Kia Carnival", brand: "Kia", price: "25 - 35 Lakh", engine: "2199cc", mileage: "13 km/l", fuel: "Diesel", img: "images/car28.jpg", status: "Discontinued", rating: 4.6,
    safety: "5 Star (ANCAP)", airbags: "7 Airbags", bootSpace: "540L", transmission: "Automatic",
    variants: [
        {name: "Premium", price: 25, stock: 0}, 
        {name: "Prestige", price: 30, stock: 0}, 
        {name: "Limousine", price: 35, stock: 0}
    ] 
  },

  { 
    name: "Kia EV6", brand: "Kia", price: "60 - 65 Lakh", engine: "Electric", mileage: "528 km/charge", fuel: "Electric", img: "images/car15.jpg", status: "Available", rating: 4.7,
    safety: "5 Star (Euro NCAP)", airbags: "8 Airbags", bootSpace: "520L", transmission: "Automatic",
    variants: [
        {name: "GT Line", price: 60, stock: 0}, 
        {name: "GT Line AWD", price: 65, stock: 0}
    ] 
  },
    // HONDA & TOYOTA (5 Cars Updated)
  { 
    name: "Honda City", brand: "Honda", price: "12 - 16 Lakh", engine: "1498cc", mileage: "17 km/l", fuel: "Petrol", img: "images/car17.jpg", status: "Available", rating: 4.7,
    safety: "5 Star (ASEAN NCAP)", airbags: "6 Airbags", bootSpace: "506L", transmission: "Manual/CVT",
    variants: [
        {name: "V", price: 12, stock: 0}, 
        {name: "VX", price: 14, stock: 0}, 
        {name: "ZX", price: 16, stock: 0}
    ] 
  },

  { 
    name: "Honda Amaze", brand: "Honda", price: "7 - 10 Lakh", engine: "1199cc", mileage: "18 km/l", fuel: "Petrol", img: "images/car18.jpg", status: "Available", rating: 4.4,
    safety: "4 Star (Global NCAP)", airbags: "2 Airbags", bootSpace: "420L", transmission: "Manual/CVT",
    variants: [
        {name: "E", price: 7, stock: 0}, 
        {name: "S", price: 8.5, stock: 0}, 
        {name: "VX", price: 10, stock: 0}
    ] 
  },

  { 
    name: "Toyota Fortuner", brand: "Toyota", price: "32 - 45 Lakh", engine: "2694cc", mileage: "10 km/l", fuel: "Diesel", img: "images/car19.jpg", status: "Available", rating: 4.8,
    safety: "5 Star (ANCAP)", airbags: "7 Airbags", bootSpace: "296L", transmission: "Manual/Automatic",
    variants: [
        {name: "4x2", price: 32, stock: 0}, 
        {name: "4x4", price: 38, stock: 0}, 
        {name: "Legender", price: 45, stock: 0}
    ] 
  },

  { 
    name: "Toyota Innova Crysta", brand: "Toyota", price: "19 - 26 Lakh", engine: "2393cc", mileage: "12 km/l", fuel: "Diesel", img: "images/car20.jpg", status: "Available", rating: 4.7,
    safety: "5 Star (ASEAN NCAP)", airbags: "7 Airbags", bootSpace: "300L (All Rows Up)", transmission: "Manual/Automatic",
    variants: [
        {name: "GX", price: 19, stock: 0}, 
        {name: "VX", price: 23, stock: 0}, 
        {name: "ZX", price: 26, stock: 0}
    ] 
  },

  { 
    name: "Toyota Glanza", brand: "Toyota", price: "7 - 11 Lakh", engine: "1197cc", mileage: "22 km/l", fuel: "Petrol", img: "images/car25.jpg", status: "Available", rating: 4.4,
    safety: "0 Star (Global NCAP)", airbags: "6 Airbags", bootSpace: "318L", transmission: "Manual/AMT",
    variants: [
        {name: "G", price: 7, stock: 0}, 
        {name: "V", price: 9, stock: 0}, 
        {name: "VX", price: 11, stock: 0}
    ] 
  },
  // AUDI (5 Cars) 
  { 
    name: "Audi Q7", brand: "Audi", price: "85 - 95 Lakh", engine: "2995cc", mileage: "11 km/l", fuel: "Petrol", img: "images/audi_q7.jpg", status: "Available", rating: 4.8,
    safety: "5 Star (Euro NCAP)", airbags: "8 Airbags", bootSpace: "295L", transmission: "Automatic",
    variants: [
        {name: "Premium Plus", price: 85, stock: 0}, 
        {name: "Technology", price: 95, stock: 0}
    ] 
  },

  { 
    name: "Audi A4", brand: "Audi", price: "45 - 52 Lakh", engine: "1984cc", mileage: "17 km/l", fuel: "Petrol", img: "images/audi_a4.jpg", status: "Available", rating: 4.6,
    safety: "5 Star (Euro NCAP)", airbags: "8 Airbags", bootSpace: "460L", transmission: "Automatic",
    variants: [
        {name: "Premium", price: 45, stock: 0}, 
        {name: "Premium Plus", price: 48, stock: 0}, 
        {name: "Technology", price: 52, stock: 0}
    ] 
  },

  { 
    name: "Audi Q3", brand: "Audi", price: "42 - 50 Lakh", engine: "1984cc", mileage: "15 km/l", fuel: "Petrol", img: "images/audi_q3.jpg", status: "Available", rating: 4.5,
    safety: "5 Star (Euro NCAP)", airbags: "6 Airbags", bootSpace: "530L", transmission: "Automatic",
    variants: [
        {name: "Premium", price: 42, stock: 0}, 
        {name: "Premium Plus", price: 46, stock: 0}, 
        {name: "Technology", price: 50, stock: 0}
    ] 
  },

  { 
    name: "Audi A6", brand: "Audi", price: "61 - 70 Lakh", engine: "1984cc", mileage: "14 km/l", fuel: "Petrol", img: "images/audi_a6.jpg", status: "Available", rating: 4.7,
    safety: "5 Star (Euro NCAP)", airbags: "8 Airbags", bootSpace: "530L", transmission: "Automatic",
    variants: [
        {name: "Premium Plus", price: 61, stock: 0}, 
        {name: "Technology", price: 70, stock: 0}
    ] 
  },

  { 
    name: "Audi e-tron", brand: "Audi", price: "102 - 125 Lakh", engine: "Electric", mileage: "400 km/charge", fuel: "Electric", img: "images/audi_etron.jpg", status: "Available", rating: 4.9,
    safety: "5 Star (Euro NCAP)", airbags: "8 Airbags", bootSpace: "660L", transmission: "Automatic",
    variants: [
        {name: "e-tron 50", price: 102, stock: 0}, 
        {name: "e-tron 55", price: 125, stock: 0}
    ] 
  },

  // BMW (5 Cars) 
  { 
    name: "BMW X5", brand: "BMW", price: "95 - 110 Lakh", engine: "2998cc", mileage: "12 km/l", fuel: "Petrol/Diesel", img: "images/bmw_x5.jpg", status: "Available", rating: 4.9,
    safety: "5 Star (Euro NCAP)", airbags: "7 Airbags", bootSpace: "650L", transmission: "Automatic",
    variants: [
        {name: "xDrive40i", price: 95, stock: 0}, 
        {name: "xDrive30d", price: 105, stock: 0}, 
        {name: "M Sport", price: 110, stock: 0}
    ] 
  },

  { 
    name: "BMW 3 Series", brand: "BMW", price: "60 - 72 Lakh", engine: "1998cc", mileage: "13 km/l", fuel: "Petrol", img: "images/bmw_3series.jpg", status: "Available", rating: 4.7,
    safety: "5 Star (Euro NCAP)", airbags: "6 Airbags", bootSpace: "480L", transmission: "Automatic",
    variants: [
        {name: "330Li M Sport", price: 60, stock: 0}, 
        {name: "M340i", price: 72, stock: 0}
    ] 
  },

  { 
    name: "BMW X1", brand: "BMW", price: "45 - 52 Lakh", engine: "1499cc", mileage: "16 km/l", fuel: "Petrol/Diesel", img: "images/bmw_x1.jpg", status: "Available", rating: 4.4,
    safety: "5 Star (Euro NCAP)", airbags: "6 Airbags", bootSpace: "476L", transmission: "Automatic",
    variants: [
        {name: "sDrive18i xLine", price: 45, stock: 0}, 
        {name: "sDrive18d M Sport", price: 52, stock: 0}
    ] 
  },

  { 
    name: "BMW Z4", brand: "BMW", price: "89 - 92 Lakh", engine: "2998cc", mileage: "12 km/l", fuel: "Petrol", img: "images/bmw_z4.jpg", status: "Available", rating: 4.8,
    safety: "5 Star (Euro NCAP)", airbags: "4 Airbags", bootSpace: "281L", transmission: "Automatic",
    variants: [
        {name: "M40i", price: 89, stock: 0}, 
        {name: "Premium Edition", price: 92, stock: 0}
    ] 
  },

  { 
    name: "BMW i7", brand: "BMW", price: "203 - 250 Lakh", engine: "Electric", mileage: "625 km/charge", fuel: "Electric", img: "images/bmw_i7.jpg", status: "Available", rating: 5.0,
    safety: "5 Star (Euro NCAP)", airbags: "8 Airbags", bootSpace: "500L", transmission: "Automatic",
    variants: [
        {name: "xDrive60", price: 203, stock: 0}, 
        {name: "M70 xDrive", price: 250, stock: 0}
    ] 
  },

  // MERCEDES-BENZ (5 Cars) 
  { 
    name: "Mercedes-Benz E-Class", brand: "Mercedes", price: "75 - 88 Lakh", engine: "1991cc", mileage: "15 km/l", fuel: "Petrol/Diesel", img: "images/merc_eclass.jpg", status: "Available", rating: 4.8,
    safety: "5 Star (Euro NCAP)", airbags: "9 Airbags", bootSpace: "540L", transmission: "Automatic",
    variants: [
        {name: "E 200", price: 75, stock: 0}, 
        {name: "E 220d", price: 78, stock: 0}, 
        {name: "E 350d", price: 88, stock: 0}
    ] 
  },

  { 
    name: "Mercedes-Benz GLA", brand: "Mercedes", price: "50 - 58 Lakh", engine: "1332cc", mileage: "17 km/l", fuel: "Petrol/Diesel", img: "images/merc_gla.jpg", status: "Available", rating: 4.5,
    safety: "5 Star (Euro NCAP)", airbags: "7 Airbags", bootSpace: "435L", transmission: "Automatic",
    variants: [
        {name: "200", price: 50, stock: 0}, 
        {name: "220d 4MATIC", price: 55, stock: 0}, 
        {name: "AMG Line", price: 58, stock: 0}
    ] 
  },

  { 
    name: "Mercedes-Benz S-Class", brand: "Mercedes", price: "171 - 185 Lakh", engine: "2925cc", mileage: "12 km/l", fuel: "Petrol/Diesel", img: "images/merc_sclass.jpg", status: "Available", rating: 5.0,
    safety: "5 Star (Euro NCAP)", airbags: "10 Airbags", bootSpace: "550L", transmission: "Automatic",
    variants: [
        {name: "S 350d", price: 171, stock: 0}, 
        {name: "S 450 4MATIC", price: 185, stock: 0}
    ] 
  },

  { 
    name: "Mercedes-Benz G-Wagon", brand: "Mercedes", price: "255 - 400 Lakh", engine: "3982cc", mileage: "6 km/l", fuel: "Petrol", img: "images/merc_gwagon.jpg", status: "Available", rating: 4.9,
    safety: "5 Star (Euro NCAP)", airbags: "9 Airbags", bootSpace: "480L", transmission: "Automatic",
    variants: [
        {name: "G 400d", price: 255, stock: 0}, 
        {name: "AMG G 63", price: 400, stock: 0}
    ] 
  },

  { 
    name: "Mercedes-Benz EQE", brand: "Mercedes", price: "91 - 100 Lakh", engine: "Electric", mileage: "550 km/charge", fuel: "Electric", img: "images/merc_eqe.jpg", status: "Available", rating: 4.7,
    safety: "5 Star (Euro NCAP)", airbags: "9 Airbags", bootSpace: "430L", transmission: "Automatic",
    variants: [
        {name: "EQE 500 4MATIC", price: 91, stock: 0}, 
        {name: "Exclusive Plus", price: 100, stock: 0}
    ] 
  }

]

/* ================================================= 3. ELEMENTS ====================================== */

const carContainer = document.getElementById("carContainer");
const searchInput = document.getElementById("searchInput");
const priceBtn = document.getElementById("priceBtn");
const priceMenu = document.getElementById("priceMenu");
const carModal = document.getElementById("carModal");
const bookingModal = document.getElementById("bookingModal");
const bookMsg = document.getElementById("bookMsg");
const bookingTable = document.getElementById("bookingTable");



//================================================== 4. DISPLAY CARS ====================================//

function displayCars(data) {
    const container = document.getElementById("carContainer");
    container.innerHTML = "";
    data.forEach(car => {
        container.innerHTML += `
            <div class="car-card">
                <img src="${car.img}">
                <h3>${car.name}</h3>
                <p>${car.price}</p>
                <button class="btn-details" onclick="openCarModal('${car.name}')">Details</button>
                <button class="btn-compare" onclick="addToCompare('${car.name}')">Compare</button>
            </div>
        `;
    });
}

// SEARCH
document.getElementById("searchInput").addEventListener("input", (e) => {
    const val = e.target.value.toLowerCase();
    const filtered = cars.filter(c => c.name.toLowerCase().includes(val));
    displayCars(filtered);
});

//========================================= 5. ADMIN LOGIN & DATA ======================================//

// Admin Login
function adminLogin() {
    const user = document.getElementById("adminUser").value;
    const pass = document.getElementById("adminPass").value;

    if (user === "admin" && pass === "1234") {
        document.getElementById("adminModal").style.display = "none";
        document.getElementById("dashboardModal").style.display = "flex";
    
        const stockSection = document.getElementById("stockManager");
        if(stockSection) stockSection.style.display = "block";

    
        setupStockManager(); 
        
        loadBookings();
        loadAdminData();
    } else {
        alert("Wrong Credentials!");
    }
}


// Load Bookings
function loadBookings() {
    const table = document.getElementById("bookingTable");
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    
    table.innerHTML = bookings.map((b, i) => `
        <tr>
            <td>${b.userName}</td>
            <td>${b.phone}</td>
            <td><b>${b.car || b.carName}</b></td>
            <td style="color:${b.status === 'Approved' ? '#28a745' : '#ffa500'}">● ${b.status || 'Pending'}</td>
            <td>
    ${b.status === 'Approved' ? 
    `<button onclick="generateInvoice(${i})" style="background:#007bff; color:white; border:none; padding:5px 10px; cursor:pointer; border-radius:3px;">📄 Invoice</button>` : 
    `<button onclick="updateBookingStatus(${i},'Approved')" style="background:green; color:white; border:none; padding:5px; cursor:pointer;">Approve</button>`}
    
    <button onclick="updateBookingStatus(${i},'Cancelled')" style="background:red; color:white; border:none; padding:5px; cursor:pointer;">Cancel</button>
</td>
        </tr>
    `).join('');
}

// Upadate Booking Status
function updateBookingStatus(index, newStatus) {
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    
    if (newStatus === 'Cancelled') {
        
        if (confirm("Do you want to delete this booking completely?")) {
            bookings.splice(index, 1); 
            alert("Booking Deleted Successfully!");
        }
    } else {
        bookings[index].status = newStatus;
        alert("Booking Approved!");
    }
    
    localStorage.setItem("bookings", JSON.stringify(bookings));
    loadBookings(); 
}

// Load Admin Data
function loadAdminData() {
    const table = document.getElementById("testDriveTableBody");
    let requests = JSON.parse(localStorage.getItem("testDriveRequests")) || [];
    table.innerHTML = requests.map((r, i) => `
        <tr>
            <td>${r.name}</td><td>${r.phone}</td><td><b>${r.car}</b></td>
            <td style="color:${r.status==='Approved'?'#28a745':'#ffa500'}">● ${r.status || 'Pending'}</td>
            <td>
                <button onclick="updateTDStatus(${i},'Approved')" style="background:green;color:white;border:none;padding:5px;cursor:pointer;">Approve</button>
                <button onclick="updateTDStatus(${i},'Cancelled')" style="background:red;color:white;border:none;padding:5px;cursor:pointer;">Cancel</button>
            </td>
        </tr>
    `).join('');
}

// update TD Status
function updateTDStatus(index, status) {
    let requests = JSON.parse(localStorage.getItem("testDriveRequests")) || [];
    if (status === 'Cancelled') requests.splice(index, 1);
    else requests[index].status = status;
    localStorage.setItem("testDriveRequests", JSON.stringify(requests));
    loadAdminData();
}

//===================================================== 6. ADD TO COMPARE ==============================================//


function addToCompare(name) {
    const car = cars.find(c => c.name === name);
    
    
    if (compareList.find(c => c.name === name)) {
        alert("This car has already been chosen!");
        return;
    }

    if (compareList.length < 2) {
        compareList.push(car);
        updateFloatingBar(); 
    }

    
    if (compareList.length === 2) {
        document.getElementById("compareModal").style.display = "flex";
        const [c1, c2] = compareList;
        
        document.getElementById("compareContent").innerHTML = `
            <div style="overflow-x:auto;">
                <table class="premium-compare-table">
                    <thead>
                        <tr>
                            <th>SPECIFICATIONS</th>
                            <th>
                                <img src="${c1.img}" alt="${c1.name}" style="width:150px; border-radius:10px; margin-bottom:10px;"><br>
                                ${c1.name.toUpperCase()}
                            </th>
                            <th>
                                <img src="${c2.img}" alt="${c2.name}" style="width:150px; border-radius:10px; margin-bottom:10px;"><br>
                                ${c2.name.toUpperCase()}
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td>💰 Price Range</td><td>₹ ${c1.price}</td><td>₹ ${c2.price}</td></tr>
                        <tr><td>⚙️ Engine</td><td>${c1.engine}</td><td>${c2.engine}</td></tr>
                        <tr><td>⛽ Mileage</td><td>${c1.mileage}</td><td>${c2.mileage}</td></tr>
                        <tr><td>🛡️ Safety Rating</td><td>${c1.safety || 'N/A'}</td><td>${c2.safety || 'N/A'}</td></tr>
                        <tr><td>🎈 Airbags</td><td>${c1.airbags || 'N/A'}</td><td>${c2.airbags || 'N/A'}</td></tr>
                        <tr><td>👜 Boot Space</td><td>${c1.bootSpace || 'N/A'}</td><td>${c2.bootSpace || 'N/A'}</td></tr>
                        <tr><td>🕹️ Transmission</td><td>${c1.transmission || 'Manual'}</td><td>${c2.transmission || 'Manual'}</td></tr>
                        <tr><td>⛽ Fuel Type</td><td>${c1.fuel}</td><td>${c2.fuel}</td></tr>
                        <tr><td>⭐ Rating</td><td>${c1.rating} / 5</td><td>${c2.rating} / 5</td></tr>
                    </tbody>
                </table>
            </div>
            <div style="text-align:center; margin-top:20px;">
                <button onclick="closeCompareModal()" style="background:#ff9800; color:black; border:none; padding:10px 30px; font-weight:bold; cursor:pointer; border-radius:5px;">CLOSE COMPARISON</button>
            </div>
        `;
    }
}

function updateFloatingBar() {
    const bar = document.getElementById("floatingCompareBar");
    const itemsDiv = document.getElementById("compareItems");
    
    if (compareList.length > 0) {
        bar.style.display = "flex";
        itemsDiv.innerHTML = compareList.map(car => `
            <div class="compare-thumb">
                <img src="${car.img}" style="width:50px; height:35px; border-radius:5px; border:1px solid #ff9800;">
            </div>
        `).join("");
    } else {
        bar.style.display = "none";
    }
}

function closeCompareModal() {
    compareList = []; 
    document.getElementById("compareModal").style.display = "none";
    updateFloatingBar(); 
}

function clearCompare() {
    compareList = [];
    updateFloatingBar();
}

function closeCompare() { compareList = []; document.getElementById("compareModal").style.display = "none"; }
function openAdminLogin() { document.getElementById("adminModal").style.display = "flex"; }
function closeAdmin() { document.getElementById("adminModal").style.display = "none"; }




//=================================================== 7. Price Filter =============================================//
function filterByPrice() {
    const selectedRange = document.getElementById("priceSelect").value;
    
    const filteredCars = cars.filter(car => {
        const priceValue = parseInt(car.price.split(" ")[0]);

        if (selectedRange === "all") return true;
        if (selectedRange === "under10") return priceValue < 10;
        if (selectedRange === "10to20") return priceValue >= 10 && priceValue <= 20;
        if (selectedRange === "above20") return priceValue > 20;
    });

    displayCars(filteredCars);
}

/* ================================================   8. CAR MODAL (Professional Details) =========================================== */

// Open car Model
function openCarModal(name) {
    const car = cars.find(c => c.name === name);
    currentCar = car;
    const modal = document.getElementById("carModal");
    const content = document.getElementById("carDetailsContent");

    content.innerHTML = `
        <div style="display: flex; flex-wrap: wrap; gap: 20px; align-items: start;">
            <div style="flex: 1; min-width: 300px;">
                <img src="${car.img}" style="width: 100%; border-radius: 10px; border: 1px solid #ff9800;">
            </div>
            <div style="flex: 1; min-width: 300px;">
                <h2 style="color: #ff9800;">${car.name} <span style="font-size: 16px; color: #aaa;">(${car.brand})</span></h2>
                <p style="font-size: 18px; font-weight: bold; margin: 10px 0;">Price: ${car.price}</p>
                <hr style="border: 0.5px solid #333; margin: 15px 0;">
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 14px;">
                    <p><b>⛽ Fuel:</b> ${car.fuel}</p>
                    <p><b>⚙️ Engine:</b> ${car.engine}</p>
                    <p><b>🛣️ Mileage:</b> ${car.mileage}</p>
                    <p><b>🛡️ Safety:</b> ${car.safety}</p>
                    <p><b>🎈 Airbags:</b> ${car.airbags}</p>
                    <p><b>📦 Boot Space:</b> ${car.bootSpace}</p>
                    <p><b>🕹️ Transmission:</b> ${car.transmission}</p>
                    <p><b>⭐ Rating:</b> ${car.rating}/5</p>
                </div>

                <h4 style="margin-top: 20px; color: #ff9800;">Available Variants & Stock Status:</h4>
                <ul style="list-style: none; padding: 0; font-size: 14px;">
                    ${car.variants.map(v => {
                       
                        const currentStock = parseInt(v.stock) || 0;
                        
                        let stockColor = "";
                        let stockText = "";

                       
                        if (currentStock > 5) {
                            stockColor = "#28a745"; //  (In Stock)
                            stockText = `In Stock (${currentStock})`;
                        } else if (currentStock > 0) {
                            stockColor = "#ffa500"; //  (Low Stock)
                            stockText = `Only ${currentStock} Left!`;
                        } else {
                            stockColor = "#ff4d4d"; //  (No Stock)
                            stockText = "Waiting List";
                        }

                        return `
                        <li style="display: flex; justify-content: space-between; margin-bottom: 8px; padding: 5px; border-bottom: 1px solid #222; background: rgba(255,255,255,0.05); border-radius: 4px;">
                            <span>🔹 ${v.name}: ₹${v.price} Lakh*</span>
                            <b style="color: ${stockColor};">${stockText}</b>
                        </li>`;
                    }).join('')}
                </ul>

                <div style="display: flex; gap: 10px; margin-top: 20px;">
                    <button onclick="openBookingForm()" style="flex: 1; background: #ff9800; color: black; padding: 12px; border: none; border-radius: 5px; font-weight: bold; cursor: pointer;">🚀 Book Now</button>
                    <button onclick="openTestDriveForm()" style="flex: 1; background: transparent; color: #ff9800; border: 2px solid #ff9800; padding: 12px; border-radius: 5px; font-weight: bold; cursor: pointer;">🏎️ Test Drive</button>
                </div>
            </div>
        </div>
    `;
    modal.style.display = "flex";
}

// Close Model
function closeModal() {
    document.getElementById("carModal").style.display = "none";
}

/* ======================================== 9.REAL SHOWROOM BOOKING FORM =========================================== */

//Open Booking Form
function openBookingForm() {
    document.getElementById("carModal").style.display = "none";
    document.getElementById("bookingModal").style.display = "flex";
    
    if (currentCar) {
    
        document.getElementById("bookingCarName").innerText = "Booking For: " + currentCar.name;

        const varSelect = document.getElementById("bookVariant");
        if (currentCar.variants && currentCar.variants.length > 0) {
            varSelect.innerHTML = currentCar.variants.map(v => 
                `<option value="${v.name}">${v.name} - ₹${v.price}L</option>`
            ).join('');
        } else {
            varSelect.innerHTML = `<option value="Standard">Standard Variant</option>`;
        }
    }
}

// Save Booking
function saveBooking(event) {
    event.preventDefault();

    const enteredOTP = document.getElementById("bookOTP").value;
    if(enteredOTP != generatedOTP) {
        alert("Invalid OTP!");
        return;
    }

    const bookingData = {
        userName: document.getElementById("bookName").value,
        email: document.getElementById("bookEmail").value,
        phone: document.getElementById("bookPhone").value,
        carName: currentCar.name, 
        variant: document.getElementById("bookVariant").value,
        color: document.getElementById("bookColor").value,
        payment: document.getElementById("paymentType").value,
        status: "Pending",
        date: new Date().toLocaleDateString()
    };

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    bookings.push(bookingData);
    localStorage.setItem("bookings", JSON.stringify(bookings));

    alert("Booking Success for " + currentCar.name);
    document.getElementById("bookingModal").style.display = "none";
    
    if(typeof loadBookings === 'function') loadBookings();
}

function toggleEMI() {
    const payType = document.getElementById("paymentType").value;
    const emiSec = document.getElementById("emiSection");
    if (payType === "EMI") {
        emiSec.style.display = "block";
        calculateEMI();
    } else {
        emiSec.style.display = "none";
    }
}
 

function updateEMI() {
    const loan = parseFloat(document.getElementById("loanAmount").value);
    const rate = parseFloat(document.getElementById("interestRate").value) / 12 / 100;
    const months = parseInt(document.getElementById("loanTenure").value);

    if (loan && rate && months) {
        const emi = (loan * rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1);
        const totalPayment = emi * months;
        const totalInterest = totalPayment - loan;

        document.getElementById("emiResult").innerText = `Monthly EMI: ₹${Math.round(emi).toLocaleString()}`;

        
        showEMIChart(loan, totalInterest);
    }
}

function showEMIChart(principal, interest) {
    const ctx = document.getElementById('emiChart').getContext('2d');
    
    if (myChart) {
        myChart.destroy();
    }

    myChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Principal Amount', 'Total Interest'],
            datasets: [{
                data: [principal, interest],
                backgroundColor: ['#ff9800', '#444444'], // Orange for Principal, Dark for Interest
                borderColor: '#ffffff',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: 'white' }
                }
            }
        }
    });
}
// Close Booking MOdel
function closeBookingModal() {
    document.getElementById("bookingModal").style.display = "none";
}

function toggleEMI() {
    const payType = document.getElementById("paymentType").value;
    const emiSec = document.getElementById("emiSection");
    if (payType === "EMI") {
        emiSec.style.display = "block";
        calculateEMI();
    } else {
        emiSec.style.display = "none";
    }
}

function closeBookingModal() {
    document.getElementById("bookingModal").style.display = "none";
}

function saveBooking(event) {
    event.preventDefault();

    if(document.getElementById("bookOTP").value != generatedOTP) {
        alert("Invalid OTP !");
        return;
    }

    const bookingData = {
        userName: document.getElementById("bookName").value,
        email: document.getElementById("bookEmail").value,
        phone: document.getElementById("bookPhone").value,
        carName: currentCar ? currentCar.name : "Unknown Car",
        variant: document.getElementById("bookVariant").value,
        color: document.getElementById("bookColor").value,
        address: `${document.getElementById("bookCity").value}, ${document.getElementById("bookDistrict").value}, ${document.getElementById("bookState").value}`,
        payment: document.getElementById("paymentType").value,
        status: "Pending",
        date: new Date().toLocaleDateString()
    };

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    bookings.push(bookingData);
    localStorage.setItem("bookings", JSON.stringify(bookings));

    alert("Booking Success!");
    document.getElementById("bookingModal").style.display = "none";
    if(typeof loadBookings === 'function') loadBookings(); 
}

function openTestDriveForm() {
    document.getElementById("carModal").style.display = "none";
    document.getElementById("testDriveModal").style.display = "flex";
    document.getElementById("tdCarNameDisplay").innerText = "Car: " + currentCar.name;
}


function saveTestDrive(event) {
    event.preventDefault();
    const newTD = {
        name: document.getElementById("tdUser").value,
        phone: document.getElementById("tdPhone").value,
        car: currentCar.name,
        date: document.getElementById("tdDate").value,
        status: "Pending"
    };
    let requests = JSON.parse(localStorage.getItem("testDriveRequests")) || [];
    requests.push(newTD);
    localStorage.setItem("testDriveRequests", JSON.stringify(requests));
    alert("Test Drive Request Sent!");
    document.getElementById("testDriveModal").style.display = "none";
    if(typeof loadAdminData === 'function') loadAdminData(); 
}

function sendOTP() {
    generatedOTP = Math.floor(1000 + Math.random() * 9000);
    alert(" BOOKING FORM OTP : " + generatedOTP);
}


function loadDistricts() {
    const dist = document.getElementById("bookDistrict");
    dist.innerHTML = '<option value="Ahmednagar">Ahmednagar</option><option value="Chhatrapati Sambhajinagar">Chhatrapati Sambhajinagar</option><option value="Jalgaon">Jalgaon</option><option value="Mumbai">Mumbai</option><option value="Nashik">Nashik</option><option value="Pune">Pune</option>';
}


function openBookingForm() {
    document.getElementById("carModal").style.display = "none";
    document.getElementById("testDriveModal").style.display = "none";
    document.getElementById("bookingModal").style.display = "flex";
    document.getElementById("bookingCarName").innerText = currentCar.name;

    const varSelect = document.getElementById("bookVariant");
    
    if (currentCar.variants && currentCar.variants.length > 0) {
        varSelect.innerHTML = currentCar.variants.map(v => 
            `<option value="${v.name}">${v.name} - ₹${v.price} Lakh</option>`
        ).join('');
    } else {
        varSelect.innerHTML = `<option value="Base">Standard Variant</option>`;
    }
}


function toggleEMI() {
    const payType = document.getElementById("paymentType").value;
    const emiSec = document.getElementById("emiSection");
    emiSec.style.display = (payType === "EMI") ? "block" : "none";
    if(payType === "EMI") calculateEMI();
}

// Calculate EMI
let myChart = null; 

function calculateEMI() {
    if(!currentCar) return;

    const carPrice = parseInt(currentCar.price.split(" ")[0]) * 100000; 
    const downPay = parseInt(document.getElementById("downPayment").value) || 0;
    const loanAmt = carPrice - downPay;
    const interestRate = 8.5; 
    const monthlyRate = interestRate / 12 / 100;
    const months = parseInt(document.getElementById("tenure").value);

    if (loanAmt > 0) {
        
        const emi = (loanAmt * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
        const totalPayment = emi * months;
        const totalInterest = totalPayment - loanAmt;

        document.getElementById("emiResult").innerText = `Monthly EMI: ₹${Math.round(emi).toLocaleString()}`;

        
        drawEMIChart(loanAmt, totalInterest);
    } else {
        document.getElementById("emiResult").innerText = "EMI not applicable";
        if (myChart) myChart.destroy(); 
    }
}

function drawEMIChart(principal, interest) {
    const ctx = document.getElementById('emiChart').getContext('2d');
    
    
    if (myChart) {
        myChart.destroy();
    }

    myChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Loan Amount', 'Total Interest'],
            datasets: [{
                data: [principal, interest],
                backgroundColor: ['#ff9800', '#444444'], // Orange and Dark Grey
                borderWidth: 1,
                borderColor: '#1a1a1a'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: 'white', font: { size: 10 } }
                }
            }
        }
    });
}
// Save Booking
function saveBooking(event) {
    event.preventDefault();
    if(document.getElementById("bookOTP").value != generatedOTP) {
        alert("INCORRECT OTP !");
        return;
    }

    const bookingData = {
        userName: document.getElementById("bookName").value,
        email: document.getElementById("bookEmail").value,
        phone: document.getElementById("bookPhone").value,
        address: `${document.getElementById("bookCity").value}, ${document.getElementById("bookDistrict").value}, ${document.getElementById("bookState").value}`,
        car: currentCar.name,
        variant: document.getElementById("bookVariant").value,
        color: document.getElementById("bookColor").value,
        payment: document.getElementById("paymentType").value,
        status: "Pending"
    };

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    bookings.push(bookingData);
    localStorage.setItem("bookings", JSON.stringify(bookings));

    alert("Booking Success! Our sales representatives will contact you soon.");
    document.getElementById("bookingModal").style.display = "none";
}


//=================================================== 10. Generate Invoice ======================================// 
function generateInvoice(index) {
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    let b = bookings[index];

    const invoiceNo = `INV-${new Date().getFullYear()}-${100 + index}`;

    const invoiceHTML = `
        <div id="premium-invoice" style="padding: 50px; background-color: white !important; color: #333 !important; font-family: 'Arial', sans-serif; width: 800px; border: 1px solid #eee;">
            
            <div style="display: flex; justify-content: space-between; border-bottom: 4px solid #ff9800; padding-bottom: 20px;">
                <div>
                    <h1 style="margin: 0; color: #ff9800; font-size: 32px; letter-spacing: 2px;">PREMIUM WHEELS</h1>
                    <p style="margin: 5px 0; font-weight: bold;">Official Sales & Booking Invoice</p>
                    <p style="font-size: 12px; color: #666;">Main Showroom, MG Road, Maharashtra, India</p>
                </div>
                <div style="text-align: right;">
                    <h2 style="margin: 0; color: #444;">INVOICE</h2>
                    <p style="margin: 5px 0;"><b>No:</b> ${invoiceNo}</p>
                    <p style="margin: 5px 0;"><b>Date:</b> ${new Date().toLocaleDateString()}</p>
                </div>
            </div>

            <div style="margin-top: 40px; display: grid; grid-template-columns: 1fr 1fr; gap: 40px;">
                <div style="background: #f9f9f9; padding: 20px; border-radius: 10px;">
                    <h4 style="color: #ff9800; border-bottom: 1px solid #ddd; margin-top: 0;">CUSTOMER INFO</h4>
                    <p><strong>Name:</strong> ${b.userName}</p>
                    <p><strong>Contact:</strong> ${b.phone}</p>
                    <p><strong>Email:</strong> ${b.email || 'N/A'}</p>
                    <p><strong>Address:</strong> ${b.address || 'N/A'}</p>
                </div>
                <div style="background: #f9f9f9; padding: 20px; border-radius: 10px;">
                    <h4 style="color: #ff9800; border-bottom: 1px solid #ddd; margin-top: 0;">BOOKING DETAILS</h4>
                    <p><strong>Car Model:</strong> ${b.car || b.carName}</p>
                    <p><strong>Variant:</strong> ${b.variant || 'Standard'}</p>
                    <p><strong>Color:</strong> ${b.color || 'White'}</p>
                    <p><strong>Payment Type:</strong> ${b.payment}</p>
                </div>
            </div>

            <table style="width: 100%; margin-top: 40px; border-collapse: collapse;">
                <thead>
                    <tr style="background: #333; color: white;">
                        <th style="padding: 15px; text-align: left; border: 1px solid #444;">Description</th>
                        <th style="padding: 15px; text-align: center; border: 1px solid #444;">Booking Amount</th>
                        <th style="padding: 15px; text-align: center; border: 1px solid #444;">Status</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding: 20px; border: 1px solid #ddd;">
                            <b>Vehicle Booking:</b> ${b.car || b.carName}<br>
                            <small style="color: #666;">Variant: ${b.variant} | Color: ${b.color}</small>
                        </td>
                        <td style="padding: 20px; border: 1px solid #ddd; text-align: center;">Token Amount Paid</td>
                        <td style="padding: 20px; border: 1px solid #ddd; text-align: center; font-weight: bold; color: green;">CONFIRMED</td>
                    </tr>
                </tbody>
            </table>

            <div style="margin-top: 50px; display: flex; justify-content: space-between;">
                <div style="width: 60%; font-size: 11px; color: #777;">
                    <h5 style="margin-bottom: 5px; color: #333;">Terms & Conditions:</h5>
                    <ol style="padding-left: 15px; margin: 0;">
                        <li>This booking is subject to vehicle availability.</li>
                        <li>Token amount is non-refundable after 48 hours.</li>
                        <li>Deliveries are based on stock and waiting periods.</li>
                        <li>Original ID proof is required at the time of delivery.</li>
                    </ol>
                </div>
                <div style="text-align: center; width: 30%;">
                    <div style="border-bottom: 1px solid #333; height: 60px;"></div>
                    <p style="margin-top: 5px; font-weight: bold;">Authorized Signatory</p>
                    <p style="font-size: 10px; color: #888;">(Stamp & Signature)</p>
                </div>
            </div>

            <div style="margin-top: 40px; text-align: center; border-top: 1px solid #eee; padding-top: 20px;">
                <h4 style="color: #ff9800; margin: 0;">Congratulations on Your New Drive!</h4>
                <p style="font-size: 12px; color: #999;">Visit us at: www.premiumwheels.com</p>
            </div>
        </div>
    `;

    // PDF generate Option
    const opt = {
        margin: 0.2,
        filename: `Invoice_${b.userName}_${invoiceNo}.pdf`,
        image: { type: 'jpeg', quality: 1 },
        html2canvas: { 
            scale: 2, 
            backgroundColor: "#ffffff",
            useCORS: true 
        },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    html2pdf().from(invoiceHTML).set(opt).save();
}


function saveTestDrive(event) {
    event.preventDefault();
    
    const newTD = {
        name: document.getElementById("tdUser").value,
        phone: document.getElementById("tdPhone").value,
        car: currentCar.name,
        date: document.getElementById("tdDate").value,
        time: document.getElementById("tdTime").value, // नवीन वेळ फील्ड
        status: "Pending"
    };

    let requests = JSON.parse(localStorage.getItem("testDriveRequests")) || [];
    requests.push(newTD);
    localStorage.setItem("testDriveRequests", JSON.stringify(requests));
    
    alert(`Request Sent! We will see you on ${newTD.date} at ${newTD.time}`);
    document.getElementById("testDriveModal").style.display = "none";
    
    if(typeof loadAdminData === 'function') loadAdminData(); 
}


let quizAnswers = {};

function openQuiz() {
    quizAnswers = {};
    document.getElementById("quizModal").style.display = "flex";
    showStep(1);
}

function closeQuiz() {
    document.getElementById("quizModal").style.display = "none";
}

function nextStep(step, key, value) {
    quizAnswers[key] = value;
    
    let content = document.getElementById("quizContent");
    
    if (step === 2) {
        content.innerHTML = `
            <h4>२. How big is your family?</h4>
            <div style="display: grid; gap: 10px; margin-top: 15px;">
                <button class="quiz-btn" onclick="nextStep(3, 'size', 'small')">1–4 People (Hatchback/Sedan)</button>
                <button class="quiz-btn" onclick="nextStep(3, 'size', 'large')">5+ People (SUV/MPV)</button>
            </div>
        `;
    } else if (step === 3) {
        content.innerHTML = `
            <h4>३. Where will it be primarily used?</h4>
            <div style="display: grid; gap: 10px; margin-top: 15px;">
                <button class="quiz-btn" onclick="showRecommendation('city')">In The City (City Driving)</button>
                <button class="quiz-btn" onclick="showRecommendation('highway')">In The Highway (Long Drives)</button>
            </div>
        `;
    }
}

function showRecommendation(usage) {
    quizAnswers['usage'] = usage;
    
    
    let recommendation = cars.filter(car => {
        let price = parseInt(car.price.split(" ")[0]);
        let budgetMatch = (quizAnswers.budget === 'under10' && price < 10) ||
                          (quizAnswers.budget === '10to20' && price >= 10 && price <= 20) ||
                          (quizAnswers.budget === 'above20' && price > 20);
        return budgetMatch;
    });

    let bestCar = recommendation[0] || cars[0]; 

    document.getElementById("quizContent").innerHTML = `
        <h3 style="color: #00ff88;">Our Best Match for You:</h3>
        <img src="${bestCar.img}" style="width: 100%; border-radius: 10px; margin: 15px 0;">
        <h2 style="color: white;">${bestCar.name}</h2>
        <p style="color: #ff9800; font-weight: bold;">Price: ₹ ${bestCar.price}</p>
        <button onclick="closeQuiz(); openModal('${bestCar.name}')" style="background: #ff9800; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer; font-weight: bold; margin-top: 10px;">View Details</button>
    `;
}

function showStep(step) {

    if(step === 1) {
        document.getElementById("quizContent").innerHTML = `
            <div id="step1">
                <h4>१. What is your budget?</h4>
                <div style="display: grid; gap: 10px; margin-top: 15px;">
                    <button class="quiz-btn" onclick="nextStep(2, 'budget', 'under10')">Under 10 Lakh</button>
                    <button class="quiz-btn" onclick="nextStep(2, 'budget', '10to20')">10 - 20 Lakh</button>
                    <button class="quiz-btn" onclick="nextStep(2, 'budget', 'above20')">Above 20 Lakh</button>
                </div>
            </div>
        `;
    }
}


//================================================= STOCK MANAGEMENT SYSTEM ========================================//

function setupStockManager() {
    const carSelect = document.getElementById("adminStockCar");
    if (carSelect) {
        carSelect.innerHTML = '<option value="">Select Car</option>' + 
            cars.map(c => `<option value="${c.name}">${c.name}</option>`).join('');
    }
}

function loadAdminVariants() {
    const carName = document.getElementById("adminStockCar").value;
    const variantSelect = document.getElementById("adminStockVariant");
    const car = cars.find(c => c.name === carName);
    
    if (car && variantSelect) {
        variantSelect.innerHTML = '<option value="">Select Variant</option>' + 
            car.variants.map(v => `<option value="${v.name}">${v.name}</option>`).join('');
    }
}

function showVariantDetails() {
    const carName = document.getElementById("adminStockCar").value;
    const varName = document.getElementById("adminStockVariant").value;
    const detailCard = document.getElementById("adminCarDetailCard");
    
    const car = cars.find(c => c.name === carName);
    const variant = car.variants.find(v => v.name === varName);

    if (car && variant && detailCard) {
        detailCard.style.display = "flex";
        document.getElementById("adminPreviewImg").src = car.img;
        document.getElementById("adminPreviewName").innerText = `${car.name} (${variant.name})`;
        document.getElementById("currentStockDisplay").innerText = variant.stock || 0;
    }
}

function updateStockInSystem() {
    const carName = document.getElementById("adminStockCar").value;
    const varName = document.getElementById("adminStockVariant").value;
    const newVal = parseInt(document.getElementById("newStockValue").value);

    if (isNaN(newVal)) {
        alert("Please drop the valid number!");
        return;
    }

    const car = cars.find(c => c.name === carName);
    const variant = car.variants.find(v => v.name === varName);

    if (variant) {
        variant.stock = newVal;
        alert(`${carName} (${varName}) The stock was updated!`);
        document.getElementById("currentStockDisplay").innerText = newVal;
        displayCars(); 
    }
}


window.onload = () => displayCars(cars);

// develop by @_IMLALIT_77_