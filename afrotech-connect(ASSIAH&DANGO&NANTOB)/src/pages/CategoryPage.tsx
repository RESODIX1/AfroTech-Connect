import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { allProducts } from '../data/products';
import { ShoppingCart } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const categoryTitles: Record<string, string> = {
  laptops: 'PC Portables',
  desktops: 'PC Bureau',
  printers: 'Imprimantes',
  networking: 'Serveurs & Réseaux',
  accessories: 'Accessoires',
  promotions: 'Promotions',
};

const categoryDescriptions: Record<string, string> = {
  laptops: 'Découvrez notre sélection de PC portables pour le travail et le gaming.',
  desktops: 'Des ordinateurs de bureau performants pour toutes vos tâches.',
  printers: 'Imprimantes multifonctions, jet d\'encre et laser.',
  networking: 'Serveurs, routeurs, switchs et équipements réseau.',
  accessories: 'Clés USB, disques durs (HDD, SSD) et autres accessoires.',
  promotions: 'Profitez de nos meilleures réductions sur des équipements premium.',
};

const CategoryPage = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const { addToCart } = useAppContext();

  const title = categoryId ? categoryTitles[categoryId] : 'Catégorie';
  const description = categoryId ? categoryDescriptions[categoryId] : '';
  
  const products = allProducts.filter(p => p.category === categoryId);

  return (
    <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">{title}</h1>
        <p className="text-slate-500 max-w-2xl">{description}</p>
        <p className="text-sm text-secondary font-semibold mt-2">{products.length} produits disponibles</p>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-500">Aucun produit trouvé dans cette catégorie.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow group flex flex-col">
              <Link to={`/product/${product.id}`} className="relative block flex-1">
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-secondary text-white text-[10px] font-bold px-2 py-1 rounded uppercase z-10">
                    {product.badge}
                  </span>
                )}
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-48 object-contain bg-white p-4 group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </Link>
              <div className="p-5 flex flex-col justify-end">
                <Link to={`/product/${product.id}`} className="block mb-2">
                  <h3 className="font-bold text-primary text-lg leading-tight hover:text-secondary transition-colors line-clamp-2">{product.name}</h3>
                </Link>
                <p className="text-xs text-slate-500 mb-4 line-clamp-2">{product.desc}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-lg text-primary">{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-xs text-slate-400 line-through">{product.originalPrice}</span>
                    )}
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                    product.stock === 'En Stock' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                  }`}>
                    {product.stock || 'En Stock'}
                  </span>
                </div>
                
                <button 
                  onClick={() => addToCart(product)}
                  className="w-full bg-primary hover:bg-slate-800 text-white font-medium py-2.5 rounded-md transition-colors flex justify-center items-center"
                >
                  <ShoppingCart size={16} className="mr-2" />
                  Ajouter au panier
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
