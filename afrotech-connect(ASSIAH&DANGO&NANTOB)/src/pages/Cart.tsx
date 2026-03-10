import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Cart = () => {
  const { cart, removeFromCart, cartTotal, cartCount } = useAppContext();
  const navigate = useNavigate();

  if (cartCount === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <ShoppingBag size={64} className="text-slate-300 mb-6" />
        <h2 className="text-2xl font-bold text-primary mb-4">Votre panier est vide</h2>
        <p className="text-slate-500 mb-8">Découvrez nos produits et trouvez votre bonheur.</p>
        <Link to="/" className="bg-secondary text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/30">
          Continuer vos achats
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-primary mb-8">Votre Panier ({cartCount} articles)</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-1">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <ul className="divide-y divide-slate-100">
              {cart.map((item) => (
                <li key={item.id} className="p-6 flex flex-col sm:flex-row items-center gap-6">
                  <div className="w-24 h-24 bg-slate-50 rounded-lg flex-shrink-0 flex items-center justify-center p-2">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="max-w-full max-h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  <div className="flex-1 flex flex-col sm:flex-row justify-between w-full">
                    <div>
                      <h3 className="text-lg font-bold text-primary mb-1">
                        <Link to={`/product/${item.id}`} className="hover:text-secondary transition-colors">
                          {item.name}
                        </Link>
                      </h3>
                      <p className="text-sm text-slate-500 mb-2">{item.desc}</p>
                      <div className="text-sm font-medium text-slate-700">
                        Quantité: {item.quantity}
                      </div>
                    </div>
                    
                    <div className="flex sm:flex-col items-center sm:items-end justify-between mt-4 sm:mt-0">
                      <span className="text-xl font-bold text-secondary">{item.price}</span>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 flex items-center text-sm font-medium mt-2 transition-colors"
                      >
                        <Trash2 size={16} className="mr-1" />
                        Supprimer
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-96">
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 sticky top-24">
            <h2 className="text-xl font-bold text-primary mb-6">Résumé de la commande</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-slate-600">
                <span>Sous-total</span>
                <span className="font-medium">{cartTotal.toLocaleString('fr-FR')} FCFA</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Livraison (Lomé)</span>
                <span className="font-medium text-green-600">Gratuite</span>
              </div>
              <div className="border-t border-slate-200 pt-4 flex justify-between items-center">
                <span className="text-lg font-bold text-primary">Total</span>
                <span className="text-2xl font-bold text-secondary">{cartTotal.toLocaleString('fr-FR')} FCFA</span>
              </div>
            </div>

            <button 
              onClick={() => navigate('/checkout')}
              className="w-full bg-secondary hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition-colors flex justify-center items-center shadow-lg shadow-orange-500/30"
            >
              Passer à la caisse
              <ArrowRight size={20} className="ml-2" />
            </button>
            
            <div className="mt-6 text-center text-xs text-slate-500">
              <p>Paiement 100% sécurisé via T-Money, Flooz ou Carte Bancaire.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
