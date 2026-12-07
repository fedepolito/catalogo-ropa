// Carga productos de ejemplo: npm run seed
require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");
const User = require("./models/User");

if (!process.env.MONGODB_URI) {
  console.error("Falta la variable MONGODB_URI. Copia .env.example como .env y configura la conexion.");
  process.exit(1);
}

const products = [
  { name: "Saco sastrero azul marino", category: "Sastreros", price: 189000, stock: 6, description: "Saco de corte slim en lana fría, forro interior y dos botones.", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&auto=format&fit=crop&q=80" },
  { name: "Saco sastrero gris Oxford", category: "Sastreros", price: 195000, stock: 4, description: "Corte clásico, ideal para oficina y eventos formales.", image: "/catálogo de ropa/Saco sastrero gris Oxford.jpg" },
  { name: "Traje completo negro", category: "Sastreros", price: 320000, stock: 3, description: "Saco y pantalón a tono, tela con ligero stretch.", image: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=600&auto=format&fit=crop&q=80" },
  { name: "Chomba piqué blanca", category: "Chombas", price: 42000, stock: 15, description: "Algodón piqué, cuello clásico y tres botones.", image: "/catálogo de ropa/Chomba piqué blanca.jpg" },
  { name: "Chomba piqué azul petróleo", category: "Chombas", price: 42000, stock: 12, description: "Ajuste regular, terminación premium.", image: "/catálogo de ropa/Chomba pique azul.jpg" },
  { name: "Chomba lisa gris melange", category: "Chombas", price: 39000, stock: 10, description: "Suave al tacto, perfecta para combinar con saco.", image: "/catálogo de ropa/Chomba lisa gris melange.jpg" },
  { name: "Pantalón de vestir negro", category: "Pantalones de vestir", price: 78000, stock: 14, description: "Corte recto, tela gabardina con caída elegante.", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&auto=format&fit=crop&q=80" },
  { name: "Pantalón de vestir gris", category: "Pantalones de vestir", price: 78000, stock: 9, description: "Corte slim, cintura con pinzas.", image: "/catálogo de ropa/Pantalón de vestir gris.jpg" },
  { name: "Pantalón chino beige", category: "Pantalones de vestir", price: 69000, stock: 11, description: "Estilo smart casual, algodón con elastano.", image: "/catálogo de ropa/Pantalón chino beige.jpg" },
  { name: "Camisa blanca clásica", category: "Camisas", price: 54000, stock: 20, description: "Algodón popelín, cuello italiano, puño doble.", image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&auto=format&fit=crop&q=80" },
  { name: "Camisa celeste rayada", category: "Camisas", price: 56000, stock: 13, description: "Rayas finas, corte slim.", image: "/catálogo de ropa/Camisa celeste rayada.jpg" },
  { name: "Camisa de lino arena", category: "Camisas", price: 61000, stock: 8, description: "Liviana y fresca, ideal para verano.", image: "/catálogo de ropa/Camisa de lino arena.jpg" },
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log(`Se cargaron ${products.length} productos`);

    // Crear (o recrear) el usuario admin
    await User.deleteMany({ role: "admin" });
    const admin = await User.create({
      name: "Admin Atelier",
      email: "admin@atelier.com",
      password: "admin123",
      role: "admin",
    });
    console.log(`Admin creado: ${admin.email} / admin123`);
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();