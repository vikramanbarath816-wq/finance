import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const properties = [
  { title: "Marina Heights Tower", location: "Dubai Marina", type: "Apartment", bedrooms: 2, bathrooms: 2, sizeSqft: 1350, price: 2100000, monthlyRent: 11000, lat: 25.0806, lng: 55.1403, compsPsqft: JSON.stringify([1555,1600,1520,1580,1620]) },
  { title: "Downtown Views", location: "Downtown Dubai", type: "Apartment", bedrooms: 1, bathrooms: 1, sizeSqft: 980, price: 1700000, monthlyRent: 9500, lat: 25.1972, lng: 55.2744, compsPsqft: JSON.stringify([1730,1750,1690,1770,1710]) },
  { title: "Arabian Ranches Villa", location: "Arabian Ranches", type: "Villa", bedrooms: 3, bathrooms: 3, sizeSqft: 2500, price: 3800000, monthlyRent: 18000, lat: 25.045, lng: 55.256, compsPsqft: JSON.stringify([1520,1500,1540,1510,1490]) },
  { title: "Palm Jumeirah Frond Villa", location: "Palm Jumeirah", type: "Villa", bedrooms: 4, bathrooms: 5, sizeSqft: 4200, price: 12000000, monthlyRent: 55000, lat: 25.1124, lng: 55.139, compsPsqft: JSON.stringify([2850,2900,2820,2880,2910]) },
  { title: "JBR Beach Residence", location: "JBR", type: "Apartment", bedrooms: 2, bathrooms: 2, sizeSqft: 1400, price: 2300000, monthlyRent: 12000, lat: 25.076, lng: 55.133, compsPsqft: JSON.stringify([1640,1655,1630,1660,1645]) },
  { title: "Business Bay Executive Tower", location: "Business Bay", type: "Apartment", bedrooms: 1, bathrooms: 1, sizeSqft: 850, price: 1400000, monthlyRent: 8000, lat: 25.186, lng: 55.263, compsPsqft: JSON.stringify([1645,1660,1630,1650,1670]) },
  { title: "Emirates Hills Mansion", location: "Emirates Hills", type: "Villa", bedrooms: 5, bathrooms: 6, sizeSqft: 6500, price: 25000000, monthlyRent: 110000, lat: 25.076, lng: 55.164, compsPsqft: JSON.stringify([3840,3860,3820,3850,3870]) },
  { title: "JLT Apartment", location: "JLT", type: "Apartment", bedrooms: 2, bathrooms: 2, sizeSqft: 1250, price: 1800000, monthlyRent: 9500, lat: 25.074, lng: 55.145, compsPsqft: JSON.stringify([1440,1460,1430,1450,1470]) },
  { title: "Dubai Hills Estate Villa", location: "Dubai Hills Estate", type: "Villa", bedrooms: 3, bathrooms: 3, sizeSqft: 2800, price: 4200000, monthlyRent: 21000, lat: 25.102, lng: 55.237, compsPsqft: JSON.stringify([1500,1510,1490,1520,1505]) },
  { title: "City Walk Residence", location: "City Walk", type: "Apartment", bedrooms: 2, bathrooms: 2, sizeSqft: 1450, price: 2700000, monthlyRent: 13500, lat: 25.205, lng: 55.275, compsPsqft: JSON.stringify([1860,1875,1845,1880,1855]) },
  { title: "Mirdif Townhouse", location: "Mirdif", type: "Townhouse", bedrooms: 3, bathrooms: 3, sizeSqft: 2200, price: 2800000, monthlyRent: 14000, lat: 25.226, lng: 55.424, compsPsqft: JSON.stringify([1270,1285,1260,1290,1275]) },
  { title: "Marina Walk Tower", location: "Dubai Marina", type: "Apartment", bedrooms: 1, bathrooms: 1, sizeSqft: 750, price: 1200000, monthlyRent: 6500, lat: 25.081, lng: 55.138, compsPsqft: JSON.stringify([1600,1615,1585,1620,1595]) },
  { title: "The Greens Community", location: "The Greens", type: "Apartment", bedrooms: 2, bathrooms: 2, sizeSqft: 1100, price: 1550000, monthlyRent: 8200, lat: 25.092, lng: 55.172, compsPsqft: JSON.stringify([1410,1425,1400,1430,1415]) },
  { title: "Palm Jumeirah Shoreline", location: "Palm Jumeirah", type: "Apartment", bedrooms: 3, bathrooms: 3, sizeSqft: 1850, price: 4500000, monthlyRent: 22000, lat: 25.109, lng: 55.138, compsPsqft: JSON.stringify([2430,2445,2420,2450,2435]) },
  { title: "Jumeirah Village Circle", location: "JVC", type: "Apartment", bedrooms: 1, bathrooms: 1, sizeSqft: 700, price: 750000, monthlyRent: 4500, lat: 25.046, lng: 55.218, compsPsqft: JSON.stringify([1070,1085,1060,1090,1075]) },
  { title: "Bluewaters Residences", location: "Bluewaters Island", type: "Apartment", bedrooms: 2, bathrooms: 2, sizeSqft: 1600, price: 3800000, monthlyRent: 16000, lat: 25.0815, lng: 55.1266, compsPsqft: JSON.stringify([2375,2390,2360,2400,2380]) },
  { title: "Damac Hills Villa", location: "Damac Hills", type: "Villa", bedrooms: 4, bathrooms: 4, sizeSqft: 3200, price: 5500000, monthlyRent: 26000, lat: 25.031, lng: 55.182, compsPsqft: JSON.stringify([1718,1725,1705,1730,1710]) },
  { title: "JBR Rimal Tower", location: "JBR", type: "Apartment", bedrooms: 1, bathrooms: 1, sizeSqft: 820, price: 1450000, monthlyRent: 7500, lat: 25.0765, lng: 55.1325, compsPsqft: JSON.stringify([1768,1780,1755,1775,1760]) },
  { title: "Al Barsha South Villa", location: "Al Barsha South", type: "Villa", bedrooms: 3, bathrooms: 3, sizeSqft: 2400, price: 3200000, monthlyRent: 15000, lat: 25.066, lng: 55.234, compsPsqft: JSON.stringify([1333,1340,1320,1335,1325]) },
  { title: "Dubai Silicon Oasis Apt", location: "Silicon Oasis", type: "Apartment", bedrooms: 2, bathrooms: 2, sizeSqft: 1200, price: 1100000, monthlyRent: 6000, lat: 25.112, lng: 55.388, compsPsqft: JSON.stringify([916,925,905,920,915]) },
  { title: "Meydan One Tower", location: "Meydan", type: "Apartment", bedrooms: 2, bathrooms: 2, sizeSqft: 1300, price: 1900000, monthlyRent: 10000, lat: 25.156, lng: 55.291, compsPsqft: JSON.stringify([1461,1470,1450,1465,1455]) },
  { title: "Emaar Beachfront", location: "Dubai Harbour", type: "Apartment", bedrooms: 3, bathrooms: 3, sizeSqft: 2000, price: 5200000, monthlyRent: 25000, lat: 25.086, lng: 55.131, compsPsqft: JSON.stringify([2600,2610,2580,2595,2605]) },
  { title: "Town Square Townhouse", location: "Town Square", type: "Townhouse", bedrooms: 3, bathrooms: 3, sizeSqft: 1900, price: 2200000, monthlyRent: 11000, lat: 25.022, lng: 55.247, compsPsqft: JSON.stringify([1157,1165,1145,1155,1140]) },
  { title: "The Springs Villa", location: "The Springs", type: "Villa", bedrooms: 2, bathrooms: 2, sizeSqft: 1800, price: 2600000, monthlyRent: 13000, lat: 25.068, lng: 55.198, compsPsqft: JSON.stringify([1444,1450,1435,1440,1430]) },
  { title: "Burj Khalifa Residences", location: "Downtown Dubai", type: "Apartment", bedrooms: 1, bathrooms: 1, sizeSqft: 900, price: 2500000, monthlyRent: 12000, lat: 25.1976, lng: 55.2741, compsPsqft: JSON.stringify([2777,2790,2765,2780,2770]) },
  { title: "Al Furjan Villa", location: "Al Furjan", type: "Villa", bedrooms: 4, bathrooms: 4, sizeSqft: 2900, price: 3600000, monthlyRent: 17500, lat: 25.028, lng: 55.147, compsPsqft: JSON.stringify([1241,1250,1230,1245,1235]) },
  { title: "Sobha Hartland Apartment", location: "Sobha Hartland", type: "Apartment", bedrooms: 2, bathrooms: 2, sizeSqft: 1150, price: 2050000, monthlyRent: 11800, lat: 25.181, lng: 55.257, compsPsqft: JSON.stringify([1783,1795,1770,1790,1780]) },
  { title: "DIFC Executive Suite", location: "DIFC", type: "Apartment", bedrooms: 1, bathrooms: 2, sizeSqft: 1050, price: 2400000, monthlyRent: 13500, lat: 25.212, lng: 55.279, compsPsqft: JSON.stringify([2285,2300,2270,2295,2280]) },
  { title: "Reem Community Townhouse", location: "Arabian Ranches 2", type: "Townhouse", bedrooms: 3, bathrooms: 4, sizeSqft: 2100, price: 2450000, monthlyRent: 12800, lat: 25.038, lng: 55.271, compsPsqft: JSON.stringify([1166,1175,1155,1170,1160]) },
  { title: "Jumeirah Golf Estates Villa", location: "Jumeirah Golf Estates", type: "Villa", bedrooms: 5, bathrooms: 5, sizeSqft: 4800, price: 8200000, monthlyRent: 38000, lat: 25.043, lng: 55.213, compsPsqft: JSON.stringify([1708,1720,1695,1715,1705]) },
];

async function main() {
  await prisma.analysis.deleteMany();
  await prisma.property.deleteMany();
  for (const p of properties) {
    await prisma.property.create({ data: p });
  }
  console.log(`Database seeded with ${properties.length} properties.`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
