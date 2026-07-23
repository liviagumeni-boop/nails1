const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const services = [
  // Manicure
  { category: "Manicure", name: "Classic Manicure", description: "Shape, cuticle care, hand massage, polish of your choice.", price: 28, durationMin: 30 },
  { category: "Manicure", name: "Gel Manicure", description: "Classic manicure finished with long-lasting gel polish.", price: 40, durationMin: 45 },
  { category: "Manicure", name: "Builder Gel Overlay", description: "Strengthening gel overlay on natural nails for extra durability.", price: 48, durationMin: 60 },
  // Pedicure
  { category: "Pedicure", name: "Classic Pedicure", description: "Soak, shape, cuticle care, callus treatment, polish.", price: 38, durationMin: 45 },
  { category: "Pedicure", name: "Spa Pedicure", description: "Classic pedicure plus exfoliating scrub and hot towel wrap.", price: 52, durationMin: 60 },
  { category: "Pedicure", name: "Gel Pedicure", description: "Classic pedicure finished with long-lasting gel polish.", price: 48, durationMin: 50 },
  // Enhancements
  { category: "Enhancements", name: "Full Set — Acrylic", description: "Sculpted acrylic extensions, shaped and polished.", price: 65, durationMin: 90 },
  { category: "Enhancements", name: "Full Set — Soft Gel Tips", description: "Lightweight soft gel tip extensions, natural finish.", price: 70, durationMin: 90 },
  { category: "Enhancements", name: "Fill / Rebalance", description: "Maintenance fill for existing acrylic or gel extensions.", price: 45, durationMin: 60 },
  // Add-ons
  { category: "Add-ons", name: "Nail Art (per hand)", description: "Hand-painted design, from simple accent to full detail.", price: 10, durationMin: 15 },
  { category: "Add-ons", name: "Chrome / Cat Eye Finish", description: "Specialty topcoat finish applied over gel polish.", price: 8, durationMin: 10 },
  { category: "Add-ons", name: "Paraffin Hand Treatment", description: "Warm paraffin dip for deep hydration.", price: 15, durationMin: 15 },
];

const gallery = [
  { name: "Milk Bath French", description: "Soft milky base with a barely-there sheer tip line.", imageUrl: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600", tag: "French" },
  { name: "Mirror Chrome", description: "High-shine silver chrome finish over a gel base.", imageUrl: "https://images.unsplash.com/photo-1636018983255-9af73a935e6c?w=600", tag: "Chrome" },
  { name: "Terracotta Swirl", description: "Warm terracotta base with hand-painted abstract swirls.", imageUrl: "https://images.unsplash.com/photo-1610992015732-2449b0dd2b8f?w=600", tag: "Nail Art" },
  { name: "Sage Minimalist", description: "Muted sage green with a single fine gold line accent.", imageUrl: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=600", tag: "Minimal" },
  { name: "Almond Chrome Fade", description: "Almond-shaped tips with a rose-to-champagne chrome fade.", imageUrl: "https://images.unsplash.com/photo-1607779097040-26e80aa4576b?w=600", tag: "Chrome" },
  { name: "Classic Red Coffin", description: "Coffin-shaped tips in a timeless glossy red.", imageUrl: "https://images.unsplash.com/photo-1607779097040-26e80aa4576b?w=600", tag: "Classic" },
];

async function main() {
  await prisma.booking.deleteMany();
  await prisma.service.deleteMany();
  await prisma.galleryItem.deleteMany();
  await prisma.service.createMany({ data: services });
  await prisma.galleryItem.createMany({ data: gallery });
  console.log(`Seeded ${services.length} services and ${gallery.length} gallery items.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
