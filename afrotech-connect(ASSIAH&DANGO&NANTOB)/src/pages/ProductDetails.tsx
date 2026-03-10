import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { allProducts } from '../data/products';
import { ShoppingCart, ArrowLeft, ShieldCheck, Truck } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useAppContext();

  // Find product by id (handle both string and number ids)
  const product = allProducts.find(p => p.id.toString() === id);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-2xl font-bold text-primary mb-4">Produit introuvable</h2>
        <p className="text-slate-500 mb-6">Désolé, le produit que vous recherchez n'existe pas ou a été retiré.</p>
        <button onClick={() => navigate('/')} className="bg-secondary text-white px-6 py-2 rounded-md hover:bg-orange-600 transition-colors">
          Retour à l'accueil
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center text-slate-500 hover:text-secondary mb-8 transition-colors"
      >
        <ArrowLeft size={20} className="mr-2" />
        Retour
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
          {/* Product Image */}
          <div className="flex items-center justify-center bg-slate-50 rounded-xl p-8 relative">
            {product.badge && (
              <span className="absolute top-4 left-4 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full uppercase z-10">
                {product.badge}
              </span>
            )}
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full max-h-[400px] object-contain"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">{product.name}</h1>
            <p className="text-lg text-slate-600 mb-6">{product.desc}</p>
            
            <div className="flex items-center gap-4 mb-8">
              <div className="flex flex-col">
                <span className="text-4xl font-bold text-secondary">{product.price}</span>
                {product.originalPrice && (
                  <span className="text-lg text-slate-400 line-through">{product.originalPrice}</span>
                )}
              </div>
              <span className={`text-sm font-bold px-3 py-1 rounded-full ${
                product.stock === 'En Stock' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
              }`}>
                {product.stock || 'En Stock'}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button 
                onClick={() => {
                  addToCart(product);
                  navigate('/cart');
                }}
                className="flex-1 bg-secondary hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-xl transition-colors flex justify-center items-center shadow-lg shadow-orange-500/30"
              >
                Acheter maintenant
              </button>
              <button 
                onClick={() => addToCart(product)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-primary font-bold py-4 px-8 rounded-xl transition-colors flex justify-center items-center"
              >
                <ShoppingCart size={20} className="mr-2" />
                Ajouter au panier
              </button>
            </div>

            {/* Features list */}
            <div className="border-t border-slate-100 pt-6 mt-2 space-y-4">
              <div className="flex items-center text-slate-600">
                <ShieldCheck size={24} className="text-green-500 mr-3" />
                <span>Garantie constructeur 1 an incluse</span>
              </div>
              <div className="flex items-center text-slate-600">
                <Truck size={24} className="text-blue-500 mr-3" />
                <span>Livraison gratuite à Lomé (24-48h)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
