import fs from 'fs';
import path from 'path';

const laptops = [
  { id: "lap_1", name: "HP EliteBook 840 G3", desc: "Core i5 6ème Gén, 8GB RAM, 256GB SSD", price: "180.000 FCFA", image: "", stock: "En Stock", badge: "Occasion", category: "laptops" },
  { id: "lap_2", name: "Dell Latitude E5470", desc: "Core i5 6ème Gén, 8GB RAM, 256GB SSD", price: "175.000 FCFA", image: "", stock: "En Stock", badge: "Occasion", category: "laptops" },
  { id: "lap_3", name: "Lenovo ThinkPad T460", desc: "Core i5 6ème Gén, 8GB RAM, 256GB SSD", price: "185.000 FCFA", image: "", stock: "En Stock", badge: "Robuste", category: "laptops" },
  { id: "lap_4", name: "MacBook Air 13", desc: "Core i5, 8GB RAM, 128GB SSD", price: "250.000 FCFA", image: "", stock: "En Stock", badge: "Populaire", category: "laptops" },
  { id: "lap_5", name: "MacBook Pro 13", desc: "Core i5, 8GB RAM, 256GB SSD", price: "320.000 FCFA", image: "", stock: "Sur Commande", badge: "Premium", category: "laptops" },
  { id: "lap_6", name: "HP ProBook 450", desc: "Core i5 8ème Gén, 8GB RAM, 256GB SSD", price: "220.000 FCFA", image: "", stock: "En Stock", badge: "15 pouces", category: "laptops" },
  { id: "lap_7", name: "Dell Inspiron 15", desc: "Core i3 10ème Gén, 4GB RAM, 1TB HDD", price: "210.000 FCFA", image: "", stock: "En Stock", badge: "Neuf", category: "laptops" },
  { id: "lap_8", name: "Lenovo IdeaPad 3", desc: "Celeron N4020, 4GB RAM, 1TB HDD", price: "160.000 FCFA", image: "", stock: "En Stock", badge: "Abordable", category: "laptops" },
  { id: "lap_9", name: "ASUS VivoBook 15", desc: "Core i3 11ème Gén, 8GB RAM, 256GB SSD", price: "240.000 FCFA", image: "", stock: "Sur Commande", badge: "Neuf", category: "laptops" },
  { id: "lap_10", name: "Acer Aspire 3", desc: "Ryzen 3 3250U, 8GB RAM, 256GB SSD", price: "230.000 FCFA", image: "", stock: "En Stock", badge: "Neuf", category: "laptops" },
  { id: "lap_11", name: "HP Pavilion Gaming 15", desc: "Core i5 9ème Gén, GTX 1650, 8GB RAM", price: "450.000 FCFA", image: "", stock: "En Stock", badge: "Gamer", category: "laptops" },
  { id: "lap_12", name: "Acer Nitro 5", desc: "Core i5 10ème Gén, GTX 1650, 8GB RAM", price: "480.000 FCFA", image: "", stock: "En Stock", badge: "Gamer", category: "laptops" },
  { id: "lap_13", name: "Lenovo Legion Y540", desc: "Core i7 9ème Gén, GTX 1660 Ti, 16GB RAM", price: "550.000 FCFA", image: "", stock: "En Stock", badge: "Gamer", category: "laptops" },
  { id: "lap_14", name: "ASUS TUF Gaming F15", desc: "Core i5 10ème Gén, GTX 1650, 8GB RAM", price: "460.000 FCFA", image: "", stock: "En Stock", badge: "Populaire", category: "laptops" },
  { id: "lap_15", name: "MSI GF63 Thin", desc: "Core i5 10ème Gén, GTX 1650 Max-Q, 8GB RAM", price: "470.000 FCFA", image: "", stock: "En Stock", badge: "", category: "laptops" },
  { id: "lap_16", name: "Dell G3 15", desc: "Core i5 9ème Gén, GTX 1050, 8GB RAM", price: "400.000 FCFA", image: "", stock: "Sur Commande", badge: "Entrée Gamer", category: "laptops" },
  { id: "lap_17", name: "HP Omen 15", desc: "Ryzen 7 4800H, RTX 2060, 16GB RAM", price: "650.000 FCFA", image: "", stock: "Sur Commande", badge: "Performant", category: "laptops" },
  { id: "lap_18", name: "ASUS ROG Strix G15", desc: "Core i7 10ème Gén, RTX 2060, 16GB RAM", price: "700.000 FCFA", image: "", stock: "En Stock", badge: "Robuste", category: "laptops" },
  { id: "lap_19", name: "Lenovo Ideapad Gaming 3", desc: "Ryzen 5 4600H, GTX 1650, 8GB RAM", price: "440.000 FCFA", image: "", stock: "En Stock", badge: "", category: "laptops" },
  { id: "lap_20", name: "Acer Predator Helios 300", desc: "Core i7 10ème Gén, RTX 2060, 16GB RAM", price: "750.000 FCFA", image: "", stock: "En Stock", badge: "Premium Gamer", category: "laptops" }
];

const desktops = [
  { id: "desk_1", name: "Dell OptiPlex 3020", desc: "Core i5 4ème Gén, 4GB RAM, 500GB HDD", price: "65.000 FCFA", image: "", stock: "En Stock", badge: "Occasion", category: "desktops" },
  { id: "desk_2", name: "HP ProDesk 600 G1", desc: "Core i5 4ème Gén, 8GB RAM, 500GB HDD", price: "75.000 FCFA", image: "", stock: "En Stock", badge: "Bureau", category: "desktops" },
  { id: "desk_3", name: "Lenovo ThinkCentre M73", desc: "Core i3 4ème Gén, 4GB RAM, 500GB HDD", price: "55.000 FCFA", image: "", stock: "En Stock", badge: "Compact", category: "desktops" },
  { id: "desk_4", name: "Dell OptiPlex 3040", desc: "Core i5 6ème Gén, 8GB RAM, 256GB SSD", price: "110.000 FCFA", image: "", stock: "En Stock", badge: "Populaire", category: "desktops" },
  { id: "desk_5", name: "HP EliteDesk 800 G2", desc: "Core i7 6ème Gén, 8GB RAM, 256GB SSD", price: "135.000 FCFA", image: "", stock: "En Stock", badge: "Performant", category: "desktops" },
  { id: "desk_6", name: "Lenovo ThinkCentre M900", desc: "Core i5 6ème Gén, 8GB RAM, 256GB SSD", price: "115.000 FCFA", image: "", stock: "En Stock", badge: "", category: "desktops" },
  { id: "desk_7", name: "Dell OptiPlex 5050", desc: "Core i5 7ème Gén, 8GB RAM, 256GB SSD", price: "140.000 FCFA", image: "", stock: "En Stock", badge: "Occasion", category: "desktops" },
  { id: "desk_8", name: "HP ProDesk 400 G4", desc: "Core i3 7ème Gén, 8GB RAM, 256GB SSD", price: "120.000 FCFA", image: "", stock: "En Stock", badge: "", category: "desktops" },
  { id: "desk_9", name: "Apple iMac 21.5", desc: "Core i5, 8GB RAM, 1TB HDD", price: "250.000 FCFA", image: "", stock: "En Stock", badge: "Tout-en-un", category: "desktops" },
  { id: "desk_10", name: "Apple Mac mini", desc: "Core i5, 8GB RAM, 500GB HDD", price: "180.000 FCFA", image: "", stock: "Sur Commande", badge: "Compact", category: "desktops" },
  { id: "desk_11", name: "PC Gamer Custom GTX 1650", desc: "Core i5 4ème Gén, GTX 1650 4GB, 8GB RAM, 500GB HDD", price: "220.000 FCFA", image: "", stock: "En Stock", badge: "Entrée Gamer", category: "desktops" },
  { id: "desk_12", name: "PC Gamer Custom GTX 1060", desc: "Core i5 6ème Gén, GTX 1060 3GB, 16GB RAM, 256GB SSD", price: "280.000 FCFA", image: "", stock: "En Stock", badge: "Populaire", category: "desktops" },
  { id: "desk_13", name: "PC Gamer Custom GTX 1660 Super", desc: "Core i7 4ème Gén, GTX 1660S 6GB, 16GB RAM, 512GB SSD", price: "350.000 FCFA", image: "", stock: "En Stock", badge: "Performant", category: "desktops" },
  { id: "desk_14", name: "PC Gamer Custom RTX 2060", desc: "Ryzen 5 2600, RTX 2060 6GB, 16GB RAM, 512GB SSD", price: "450.000 FCFA", image: "", stock: "Sur Commande", badge: "Ultra", category: "desktops" },
  { id: "desk_15", name: "HP Omen Obelisk", desc: "Core i5 8ème Gén, GTX 1060, 16GB RAM, 256GB SSD", price: "380.000 FCFA", image: "", stock: "En Stock", badge: "Marque", category: "desktops" },
  { id: "desk_16", name: "Lenovo Legion T530", desc: "Core i5 8ème Gén, GTX 1650, 8GB RAM, 1TB HDD", price: "320.000 FCFA", image: "", stock: "En Stock", badge: "", category: "desktops" },
  { id: "desk_17", name: "Acer Nitro 50", desc: "Core i5 9ème Gén, GTX 1660, 8GB RAM, 512GB SSD", price: "400.000 FCFA", image: "", stock: "En Stock", badge: "", category: "desktops" },
  { id: "desk_18", name: "ASUS ROG G11", desc: "Core i7 7ème Gén, GTX 1060, 16GB RAM, 1TB HDD", price: "370.000 FCFA", image: "", stock: "En Stock", badge: "", category: "desktops" },
  { id: "desk_19", name: "PC Gamer Custom RX 570", desc: "Core i5 3ème Gén, RX 570 4GB, 8GB RAM, 500GB HDD", price: "180.000 FCFA", image: "", stock: "En Stock", badge: "Budget", category: "desktops" },
  { id: "desk_20", name: "PC Gamer Custom RX 580", desc: "Core i5 4ème Gén, RX 580 8GB, 16GB RAM, 256GB SSD", price: "240.000 FCFA", image: "", stock: "En Stock", badge: "AMD", category: "desktops" }
];

const printers = [
  { id: "print_1", name: "HP LaserJet Pro MFP M28w", desc: "Multifonction Laser monochrome, Wi-Fi", price: "85.000 FCFA", image: "", stock: "En Stock", badge: "Populaire", category: "printers" },
  { id: "print_2", name: "HP Deskjet 3050", desc: "Multifonction jet d'encre couleur, Wi-Fi", price: "35.000 FCFA", image: "", stock: "En Stock", badge: "Maison", category: "printers" },
  { id: "print_3", name: "Canon PIXMA TS5380", desc: "Multifonction jet d'encre couleur", price: "45.000 FCFA", image: "", stock: "En Stock", badge: "Abordable", category: "printers" },
  { id: "print_4", name: "Brother HL-2270DW", desc: "Imprimante Laser monochrome, Recto-verso, Wi-Fi", price: "75.000 FCFA", image: "", stock: "En Stock", badge: "Bureau", category: "printers" },
  { id: "print_5", name: "Epson EcoTank L210", desc: "Multifonction couleur, Réservoirs d'encre", price: "95.000 FCFA", image: "", stock: "En Stock", badge: "Économique", category: "printers" },
  { id: "print_6", name: "HP Color LaserJet CP1515n", desc: "Imprimante Laser couleur Réseau", price: "110.000 FCFA", image: "", stock: "En Stock", badge: "Couleur Pro", category: "printers" },
  { id: "print_7", name: "Epson WorkForce Pro WP-4535", desc: "Multifonction jet d'encre couleur Pro, Wi-Fi", price: "125.000 FCFA", image: "", stock: "En Stock", badge: "Pro", category: "printers" },
  { id: "print_8", name: "Canon i-SENSYS MF4150", desc: "Multifonction Laser monochrome, Fax", price: "90.000 FCFA", image: "", stock: "En Stock", badge: "Robuste", category: "printers" },
  { id: "print_9", name: "HP Officejet Pro 8600 Plus", desc: "Multifonction jet d'encre couleur Pro", price: "85.000 FCFA", image: "", stock: "En Stock", badge: "Complet", category: "printers" },
  { id: "print_10", name: "Brother MFC-7360N", desc: "Multifonction Laser monochrome Réseau", price: "105.000 FCFA", image: "", stock: "En Stock", badge: "Entreprise", category: "printers" },
  { id: "print_11", name: "HP LaserJet 1020", desc: "Imprimante Laser monochrome basique", price: "45.000 FCFA", image: "", stock: "En Stock", badge: "Occasion", category: "printers" },
  { id: "print_12", name: "Samsung ML-2010R", desc: "Imprimante Laser monochrome compacte", price: "40.000 FCFA", image: "", stock: "En Stock", badge: "Compacte", category: "printers" },
  { id: "print_13", name: "Canon SELPHY CP750", desc: "Imprimante photo compacte", price: "65.000 FCFA", image: "", stock: "Sur Commande", badge: "Photo", category: "printers" },
  { id: "print_14", name: "Xerox Phaser 6120", desc: "Imprimante Laser couleur", price: "130.000 FCFA", image: "", stock: "Sur Commande", badge: "Haute Capacité", category: "printers" },
  { id: "print_15", name: "Brother DCP-115C", desc: "Multifonction jet d'encre couleur", price: "30.000 FCFA", image: "", stock: "En Stock", badge: "Occasion", category: "printers" },
  { id: "print_16", name: "Kyocera FS-1020D", desc: "Imprimante Laser monochrome", price: "55.000 FCFA", image: "", stock: "En Stock", badge: "Robuste", category: "printers" },
  { id: "print_17", name: "Dell 1320c", desc: "Imprimante Laser couleur", price: "95.000 FCFA", image: "", stock: "En Stock", badge: "Occasion", category: "printers" },
  { id: "print_18", name: "Epson Stylus Photo R2880", desc: "Imprimante photo professionnelle A3", price: "250.000 FCFA", image: "", stock: "Sur Commande", badge: "Format A3", category: "printers" },
  { id: "print_19", name: "Lexmark Z600", desc: "Imprimante jet d'encre couleur basique", price: "15.000 FCFA", image: "", stock: "En Stock", badge: "Occasion", category: "printers" },
  { id: "print_20", name: "HP LaserJet 4250", desc: "Imprimante Laser monochrome Entreprise", price: "150.000 FCFA", image: "", stock: "Sur Commande", badge: "Entreprise", category: "printers" }
];

const networking = [
  { id: "net_1", name: "Serveur Dell PowerEdge T320", desc: "Xeon E5-2420, 16GB RAM, 2TB HDD", price: "250.000 FCFA", image: "", stock: "Sur Commande", badge: "Occasion", category: "networking" },
  { id: "net_2", name: "Serveur HP ProLiant ML310e Gen8", desc: "Xeon E3-1220v2, 8GB RAM, 1TB HDD", price: "180.000 FCFA", image: "", stock: "Sur Commande", badge: "Occasion", category: "networking" },
  { id: "net_3", name: "Serveur Dell PowerEdge R420", desc: "2x Xeon E5-2430, 32GB RAM, 2TB HDD Rack 1U", price: "350.000 FCFA", image: "", stock: "Sur Commande", badge: "Occasion", category: "networking" },
  { id: "net_4", name: "Routeur TP-Link TL-WR840N", desc: "Routeur Wi-Fi N 300Mbps", price: "12.000 FCFA", image: "", stock: "En Stock", badge: "Basique", category: "networking" },
  { id: "net_5", name: "Routeur TP-Link Archer C20", desc: "Routeur Wi-Fi AC750 Double Bande", price: "22.000 FCFA", image: "", stock: "En Stock", badge: "Populaire", category: "networking" },
  { id: "net_6", name: "Routeur Cisco RV130W", desc: "Routeur VPN Wi-Fi N Multifonction", price: "65.000 FCFA", image: "", stock: "Sur Commande", badge: "Pro", category: "networking" },
  { id: "net_7", name: "Switch TP-Link TL-SF1005D", desc: "Switch 5 ports 10/100Mbps", price: "6.000 FCFA", image: "", stock: "En Stock", badge: "Basique", category: "networking" },
  { id: "net_8", name: "Switch TP-Link TL-SG1008D", desc: "Switch 8 ports Gigabit", price: "15.000 FCFA", image: "", stock: "En Stock", badge: "", category: "networking" },
  { id: "net_9", name: "Switch Cisco Catalyst 2960", desc: "Switch 24 ports 10/100Mbps manageable", price: "45.000 FCFA", image: "", stock: "Sur Commande", badge: "Occasion", category: "networking" },
  { id: "net_10", name: "Switch PoE TP-Link TL-SF1008P", desc: "Switch 8 ports 10/100Mbps dont 4 PoE", price: "25.000 FCFA", image: "", stock: "En Stock", badge: "PoE", category: "networking" },
  { id: "net_11", name: "Répéteur TP-Link TL-WA850RE", desc: "Répéteur Wi-Fi N 300Mbps", price: "15.000 FCFA", image: "", stock: "En Stock", badge: "Populaire", category: "networking" },
  { id: "net_12", name: "Répéteur Xiaomi Mi Wi-Fi Range Extender Pro", desc: "Répéteur Wi-Fi N 300Mbps", price: "12.000 FCFA", image: "", stock: "En Stock", badge: "", category: "networking" },
  { id: "net_13", name: "Point d'accès Ubiquiti UniFi AP AC Lite", desc: "Point d'accès Wi-Fi AC1200, PoE", price: "65.000 FCFA", image: "", stock: "En Stock", badge: "Pro", category: "networking" },
  { id: "net_14", name: "Point d'accès TP-Link EAP110", desc: "Point d'accès Plafond Wi-Fi N 300Mbps, PoE", price: "25.000 FCFA", image: "", stock: "En Stock", badge: "", category: "networking" },
  { id: "net_15", name: "Carte Réseau TP-Link TG-3468", desc: "Carte Réseau PCIe Gigabit", price: "8.000 FCFA", image: "", stock: "En Stock", badge: "Gigabit", category: "networking" },
  { id: "net_16", name: "Clé Wi-Fi TP-Link TL-WN725N", desc: "Clé USB Wi-Fi N 150Mbps Nano", price: "5.000 FCFA", image: "", stock: "En Stock", badge: "", category: "networking" },
  { id: "net_17", name: "Câble Réseau RJ45 Cat6 305m", desc: "Bobine de câble réseau Catégorie 6 UTP", price: "35.000 FCFA", image: "", stock: "En Stock", badge: "Bobine", category: "networking" },
  { id: "net_18", name: "Câble Réseau RJ45 Cat6 5m", desc: "Câble réseau patch Catégorie 6", price: "2.000 FCFA", image: "", stock: "En Stock", badge: "", category: "networking" },
  { id: "net_19", name: "Baie de Brassage 9U", desc: "Coffret mural 19 pouces 9U", price: "35.000 FCFA", image: "", stock: "En Stock", badge: "", category: "networking" },
  { id: "net_20", name: "Panneau de Brassage 24 ports", desc: "Panneau de brassage RJ45 Cat6 24 ports", price: "12.000 FCFA", image: "", stock: "En Stock", badge: "", category: "networking" }
];

const accessories = [
  { id: "acc_1", name: "Clé USB SanDisk Cruzer Blade 16GB", desc: "Clé USB 2.0 compacte", price: "3.000 FCFA", image: "", stock: "En Stock", badge: "Populaire", category: "accessories" },
  { id: "acc_2", name: "Clé USB SanDisk Ultra Flair 32GB", desc: "Clé USB 3.0 en métal", price: "5.000 FCFA", image: "", stock: "En Stock", badge: "", category: "accessories" },
  { id: "acc_3", name: "Clé USB Kingston DataTraveler 64GB", desc: "Clé USB 3.2 Gen 1", price: "7.000 FCFA", image: "", stock: "En Stock", badge: "", category: "accessories" },
  { id: "acc_4", name: "Disque Dur Externe Seagate Expansion 500GB", desc: "HDD Externe 2.5\" USB 3.0", price: "20.000 FCFA", image: "", stock: "En Stock", badge: "Occasion", category: "accessories" },
  { id: "acc_5", name: "Disque Dur Externe WD Elements 1TB", desc: "HDD Externe 2.5\" USB 3.0", price: "30.000 FCFA", image: "", stock: "En Stock", badge: "", category: "accessories" },
  { id: "acc_6", name: "Disque Dur Externe Toshiba Canvio 2TB", desc: "HDD Externe 2.5\" USB 3.0", price: "45.000 FCFA", image: "", stock: "En Stock", badge: "Grande Capacité", category: "accessories" },
  { id: "acc_7", name: "SSD Externe Samsung T5 500GB", desc: "SSD Portable USB 3.1", price: "45.000 FCFA", image: "", stock: "En Stock", badge: "Ultra Rapide", category: "accessories" },
  { id: "acc_8", name: "SSD Externe SanDisk Extreme 500GB", desc: "SSD Portable Robuste USB-C", price: "55.000 FCFA", image: "", stock: "En Stock", badge: "Pro", category: "accessories" },
  { id: "acc_9", name: "SSD Interne Kingston A400 120GB", desc: "SSD SATA 2.5\"", price: "12.000 FCFA", image: "", stock: "En Stock", badge: "Mise à niveau", category: "accessories" },
  { id: "acc_10", name: "SSD Interne Crucial BX500 240GB", desc: "SSD SATA 2.5\"", price: "18.000 FCFA", image: "", stock: "En Stock", badge: "", category: "accessories" },
  { id: "acc_11", name: "SSD NVMe Kingston NV1 250GB", desc: "SSD M.2 PCIe 3.0", price: "22.000 FCFA", image: "", stock: "En Stock", badge: "NVMe", category: "accessories" },
  { id: "acc_12", name: "SSD NVMe WD Blue SN550 500GB", desc: "SSD M.2 PCIe 3.0", price: "35.000 FCFA", image: "", stock: "En Stock", badge: "Rapide", category: "accessories" },
  { id: "acc_13", name: "Souris Filaire HP X1000", desc: "Souris optique filaire USB", price: "3.500 FCFA", image: "", stock: "En Stock", badge: "", category: "accessories" },
  { id: "acc_14", name: "Souris Gamer Logitech G203", desc: "Souris filaire 8000 DPI RGB", price: "18.000 FCFA", image: "", stock: "En Stock", badge: "Gamer", category: "accessories" },
  { id: "acc_15", name: "Clavier Filaire Dell KB216", desc: "Clavier multimédia USB", price: "6.000 FCFA", image: "", stock: "En Stock", badge: "", category: "accessories" },
  { id: "acc_16", name: "Clavier Mécanique Redragon Kumara", desc: "Clavier Gamer RGB TKL", price: "25.000 FCFA", image: "", stock: "En Stock", badge: "Gamer", category: "accessories" },
  { id: "acc_17", name: "Casque Gamer HyperX Cloud Stinger", desc: "Casque filaire stéréo", price: "35.000 FCFA", image: "", stock: "En Stock", badge: "Populaire", category: "accessories" },
  { id: "acc_18", name: "Casque Bluetooth JBL Tune 510BT", desc: "Casque supra-aural sans fil", price: "30.000 FCFA", image: "", stock: "En Stock", badge: "Audio", category: "accessories" },
  { id: "acc_19", name: "Écran Dell 19", desc: "Moniteur HD", price: "25.000 FCFA", image: "", stock: "En Stock", badge: "Occasion", category: "accessories" },
  { id: "acc_20", name: "Écran HP 22", desc: "Moniteur 1080p 60Hz", price: "55.000 FCFA", image: "", stock: "En Stock", badge: "Bureau", category: "accessories" }
];

const promotions = [
  { id: "promo_1", name: "MacBook Pro 13 (2017)", desc: "Core i5, 8GB RAM, 256GB SSD", price: "380.000 FCFA", originalPrice: "450.000 FCFA", image: "", stock: "En Stock", badge: "-70.000", category: "promotions" },
  { id: "promo_2", name: "PC Gamer Custom GTX 1660 Ti", desc: "Core i5 9ème Gén, GTX 1660 Ti 6GB, 16GB RAM", price: "420.000 FCFA", originalPrice: "480.000 FCFA", image: "", stock: "En Stock", badge: "-60.000", category: "promotions" },
  { id: "promo_3", name: "Dell Latitude E7470", desc: "Core i5 6ème Gén, 8GB RAM, 256GB SSD", price: "180.000 FCFA", originalPrice: "210.000 FCFA", image: "", stock: "En Stock", badge: "-30.000", category: "promotions" },
  { id: "promo_4", name: "Serveur HP ProLiant DL380 Gen8", desc: "2x Xeon E5-2620, 32GB RAM, 4x 300GB SAS", price: "350.000 FCFA", originalPrice: "450.000 FCFA", image: "", stock: "Sur Commande", badge: "Occasion", category: "promotions" },
  { id: "promo_5", name: "Écran Gamer AOC 24", desc: "Moniteur Full HD 1ms", price: "110.000 FCFA", originalPrice: "140.000 FCFA", image: "", stock: "En Stock", badge: "-30.000", category: "promotions" },
  { id: "promo_6", name: "Imprimante HP LaserJet Pro M402dn", desc: "Laser monochrome Réseau Recto-verso", price: "85.000 FCFA", originalPrice: "110.000 FCFA", image: "", stock: "En Stock", badge: "Occasion", category: "promotions" },
  { id: "promo_7", name: "Routeur ASUS RT-AC68U", desc: "Routeur Wi-Fi AC1900 Double Bande", price: "65.000 FCFA", originalPrice: "85.000 FCFA", image: "", stock: "En Stock", badge: "-20.000", category: "promotions" },
  { id: "promo_8", name: "SSD Externe Samsung T7 1TB", desc: "SSD Portable Ultra Rapide 1050MB/s", price: "85.000 FCFA", originalPrice: "110.000 FCFA", image: "", stock: "En Stock", badge: "-25.000", category: "promotions" },
  { id: "promo_9", name: "Lenovo ThinkPad X1 Carbon Gen 5", desc: "Core i5 7ème Gén, 8GB RAM, 256GB SSD", price: "240.000 FCFA", originalPrice: "280.000 FCFA", image: "", stock: "En Stock", badge: "Occasion", category: "promotions" },
  { id: "promo_10", name: "Apple iMac 27", desc: "Core i5, 16GB RAM, 1TB Fusion Drive, Écran 5K", price: "450.000 FCFA", originalPrice: "550.000 FCFA", image: "", stock: "Sur Commande", badge: "Occasion", category: "promotions" },
  { id: "promo_11", name: "HP EliteBook 840 G5", desc: "Core i5 8ème Gén, 8GB RAM, 256GB SSD", price: "230.000 FCFA", originalPrice: "270.000 FCFA", image: "", stock: "En Stock", badge: "-40.000", category: "promotions" },
  { id: "promo_12", name: "Switch Cisco Catalyst 2960-S", desc: "Switch 48 ports Gigabit PoE+", price: "150.000 FCFA", originalPrice: "200.000 FCFA", image: "", stock: "Sur Commande", badge: "Occasion", category: "promotions" },
  { id: "promo_13", name: "Onduleur APC Back-UPS 650VA", desc: "Onduleur basique", price: "35.000 FCFA", originalPrice: "45.000 FCFA", image: "", stock: "En Stock", badge: "-10.000", category: "promotions" },
  { id: "promo_14", name: "NAS Synology DiskStation DS220j", desc: "Serveur NAS 2 baies (sans disques)", price: "120.000 FCFA", originalPrice: "150.000 FCFA", image: "", stock: "En Stock", badge: "-30.000", category: "promotions" },
  { id: "promo_15", name: "Disque Dur NAS Seagate IronWolf 4TB", desc: "HDD Interne 3.5\" pour NAS", price: "75.000 FCFA", originalPrice: "95.000 FCFA", image: "", stock: "En Stock", badge: "-20.000", category: "promotions" },
  { id: "promo_16", name: "Casque VR Oculus Quest 2 64GB", desc: "Casque de réalité virtuelle autonome", price: "180.000 FCFA", originalPrice: "220.000 FCFA", image: "", stock: "En Stock", badge: "Occasion", category: "promotions" },
  { id: "promo_17", name: "Chaise Gamer DX Racer", desc: "Fauteuil ergonomique", price: "120.000 FCFA", originalPrice: "150.000 FCFA", image: "", stock: "Sur Commande", badge: "-30.000", category: "promotions" },
  { id: "promo_18", name: "Vidéoprojecteur Epson EB-S41", desc: "Projecteur SVGA 3300 Lumens", price: "180.000 FCFA", originalPrice: "220.000 FCFA", image: "", stock: "Sur Commande", badge: "-40.000", category: "promotions" },
  { id: "promo_19", name: "Tablette Graphique Wacom Intuos", desc: "Tablette à stylet basique", price: "45.000 FCFA", originalPrice: "60.000 FCFA", image: "", stock: "En Stock", badge: "-15.000", category: "promotions" },
  { id: "promo_20", name: "Station d'accueil Dell D3100", desc: "Dock USB 3.0", price: "45.000 FCFA", originalPrice: "65.000 FCFA", image: "", stock: "En Stock", badge: "Occasion", category: "promotions" }
];

const allProducts = [...laptops, ...desktops, ...printers, ...networking, ...accessories, ...promotions];

async function getImageUrl(query) {
  try {
    const url = `https://en.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrlimit=1&pithumbsize=800`;
    const res = await fetch(url);
    const data = await res.json();
    if (data.query && data.query.pages) {
      const pages = Object.values(data.query.pages);
      if (pages.length > 0 && pages[0].thumbnail) {
        return pages[0].thumbnail.source;
      }
    }
  } catch (e) {
    // Ignore
  }
  
  try {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrlimit=1&iiprop=url`;
    const res = await fetch(url);
    const data = await res.json();
    if (data.query && data.query.pages) {
      const pages = Object.values(data.query.pages);
      if (pages.length > 0 && pages[0].imageinfo && pages[0].imageinfo.length > 0) {
        return pages[0].imageinfo[0].url;
      }
    }
  } catch (e) {
    // Ignore
  }
  return null;
}

async function processProducts() {
  console.log('Fetching real images for 120 products. This may take a minute...');
  for (let i = 0; i < allProducts.length; i++) {
    const p = allProducts[i];
    
    if (p.image && p.image.startsWith('http') && !p.image.includes('No_image_available')) {
        console.log(`[${i+1}/120] ${p.name} -> ${p.image} (Skipped search, using hardcoded)`);
        continue;
    }
    
    let query = p.name;
    
    // Simplify queries to get better hits on Wikipedia/Commons
    if (query.includes('Custom')) query = 'Gaming PC';
    if (query.includes('Baie de Brassage')) query = 'Server Rack';
    if (query.includes('Câble Réseau')) query = 'Ethernet cable';
    if (query.includes('Clé USB')) query = 'USB Flash Drive';
    if (query.includes('Disque Dur Externe')) query = 'External Hard Drive';
    if (query.includes('SSD Interne')) query = 'SATA SSD';
    if (query.includes('SSD NVMe')) query = 'NVMe SSD';
    if (query.includes('Souris')) query = 'Computer mouse';
    if (query.includes('Clavier')) query = 'Computer keyboard';
    if (query.includes('Casque Gamer')) query = 'Gaming headset';
    if (query.includes('Écran Gamer')) query = 'Gaming monitor';
    if (query.includes('Onduleur')) query = 'Uninterruptible power supply';
    if (query.includes('Vidéoprojecteur')) query = 'Video projector';
    if (query.includes('Tablette Graphique')) query = 'Graphics tablet';
    if (query.includes('Répéteur')) query = 'Wi-Fi repeater';
    if (query.includes('Point d\'accès')) query = 'Wireless access point';
    if (query.includes('Carte Réseau')) query = 'Network interface controller';
    if (query.includes('Clé Wi-Fi')) query = 'USB Wi-Fi adapter';
    if (query.includes('Panneau de Brassage')) query = 'Patch panel';
    if (query.includes('Station d\'accueil')) query = 'Laptop docking station';
    if (query.includes('Chaise Gamer')) query = 'Gaming chair';
    if (query.includes('Casque VR')) query = 'Virtual reality headset';
    if (query.includes('Casque Bluetooth')) query = 'Bluetooth headphones';
    
    let imgUrl = await getImageUrl(query);
    
    if (!imgUrl || imgUrl.includes('No_image_available') || imgUrl.includes('No_image_')) {
        // Fallback generic searches if specific model isn't found
        if (p.category === 'laptops') imgUrl = await getImageUrl('Laptop computer');
        else if (p.category === 'desktops') imgUrl = await getImageUrl('Desktop computer');
        else if (p.category === 'printers') imgUrl = await getImageUrl('Computer printer');
        else if (p.category === 'networking') {
            if (p.name.includes('Serveur')) imgUrl = await getImageUrl('Computer server');
            else if (p.name.includes('Routeur')) imgUrl = await getImageUrl('Wireless router');
            else if (p.name.includes('Switch')) imgUrl = await getImageUrl('Network switch');
            else imgUrl = await getImageUrl('Networking hardware');
        }
        else if (p.category === 'accessories') {
            if (p.name.includes('Clé USB')) imgUrl = await getImageUrl('USB flash drive');
            else if (p.name.includes('Disque Dur')) imgUrl = await getImageUrl('External hard drive');
            else if (p.name.includes('SSD')) imgUrl = await getImageUrl('Solid-state drive');
            else if (p.name.includes('Souris')) imgUrl = await getImageUrl('Computer mouse');
            else if (p.name.includes('Clavier')) imgUrl = await getImageUrl('Computer keyboard');
            else if (p.name.includes('Casque')) imgUrl = await getImageUrl('Headphones');
            else if (p.name.includes('Écran')) imgUrl = await getImageUrl('Computer monitor');
            else imgUrl = await getImageUrl('Computer accessory');
        }
        else if (p.category === 'promotions') {
            if (p.name.includes('MacBook')) imgUrl = await getImageUrl('MacBook');
            else if (p.name.includes('PC Gamer')) imgUrl = await getImageUrl('Gaming computer');
            else if (p.name.includes('Serveur')) imgUrl = await getImageUrl('Computer server');
            else if (p.name.includes('Écran')) imgUrl = await getImageUrl('Computer monitor');
            else if (p.name.includes('Imprimante')) imgUrl = await getImageUrl('Computer printer');
            else if (p.name.includes('Routeur')) imgUrl = await getImageUrl('Wireless router');
            else if (p.name.includes('SSD')) imgUrl = await getImageUrl('Solid-state drive');
            else if (p.name.includes('Onduleur')) imgUrl = await getImageUrl('Uninterruptible power supply');
            else if (p.name.includes('NAS')) imgUrl = await getImageUrl('Network-attached storage');
            else if (p.name.includes('Casque VR')) imgUrl = await getImageUrl('Virtual reality headset');
            else if (p.name.includes('Vidéoprojecteur')) imgUrl = await getImageUrl('Video projector');
            else if (p.name.includes('Tablette')) imgUrl = await getImageUrl('Graphics tablet');
            else imgUrl = await getImageUrl('Consumer electronics');
        }
    }
    
    // Ultimate fallback if still missing
    if (!imgUrl || imgUrl.includes('No_image_available') || imgUrl.includes('No_image_')) {
        const fallbacks = {
            laptops: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Laptop_collage.jpg/960px-Laptop_collage.jpg',
            desktops: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Desktop_computer_system_diagram_%28English%29.svg/960px-Desktop_computer_system_diagram_%28English%29.svg.png',
            printers: 'https://upload.wikimedia.org/wikipedia/commons/7/72/HP_Laserjet_5_DN_1.jpg',
            networking: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Cisco_1900_switch_inside.jpg/960px-Cisco_1900_switch_inside.jpg',
            accessories: 'https://upload.wikimedia.org/wikipedia/commons/2/22/3-Tasten-Maus_Microsoft.jpg',
            promotions: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/MSI-Gaming-PC_2024-09-30.png/960px-MSI-Gaming-PC_2024-09-30.png'
        };
        imgUrl = fallbacks[p.category];
    }
    
    p.image = imgUrl;
    console.log(`[${i+1}/120] ${p.name} -> ${p.image}`);
    
    // Sleep to avoid rate limiting
    await new Promise(r => setTimeout(r, 100));
  }
  
  const fileContent = `import { Product } from '../types';

export const allProducts: Product[] = ${JSON.stringify(allProducts, null, 2)};

export const products = allProducts.filter(p => ['laptops', 'desktops', 'printers'].includes(p.category)).slice(0, 8);
export const gamerPCs = allProducts.filter(p => p.name.includes('Gamer')).slice(0, 3);
`;

  fs.writeFileSync(path.join(process.cwd(), 'src', 'data', 'products.ts'), fileContent);
  console.log('Products generated successfully with real images from Wikipedia/Wikimedia Commons');
}

processProducts();
