import React from 'react';
import { ShieldCheck, Wrench, CreditCard, Truck, ShoppingCart } from 'lucide-react';
import { products, gamerPCs } from '../data/products';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export const Hero = () => {
  return (
    <div className="relative bg-primary h-[400px] md:h-[500px] flex items-center">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Matériel Informatique" 
          className="w-full h-full object-cover opacity-30"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <span className="inline-block py-1 px-3 rounded-full bg-secondary text-white text-xs font-bold tracking-wider mb-4 uppercase shadow-md">
            Nouvel Arrivage
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Le n°1 du Matériel Informatique au Togo
          </h1>
          <p className="text-lg text-slate-300 mb-8 max-w-xl">
            Ordinateurs, serveurs et accessoires pour étudiants et professionnels. Livraison rapide partout en Afrique de l'Ouest.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-secondary hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-md transition-colors shadow-lg">
              Acheter maintenant
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-8 rounded-md backdrop-blur-sm transition-colors border border-white/20">
              Demander un devis
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Reassurance = () => {
  return (
    <div className="bg-white py-8 border-b border-slate-200 shadow-sm relative z-20 -mt-6 mx-4 md:mx-auto max-w-7xl rounded-lg">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center p-2">
            <ShieldCheck className="text-secondary mb-3" size={36} strokeWidth={1.5} />
            <h3 className="font-semibold text-sm text-primary">Garantie 1 an</h3>
            <p className="text-xs text-slate-500 mt-1">Sur tous les produits neufs</p>
          </div>
          <div className="flex flex-col items-center p-2">
            <Wrench className="text-secondary mb-3" size={36} strokeWidth={1.5} />
            <h3 className="font-semibold text-sm text-primary">SAV local à Lomé</h3>
            <p className="text-xs text-slate-500 mt-1">Expertise technique rapide</p>
          </div>
          <div className="flex flex-col items-center p-2">
            <CreditCard className="text-secondary mb-3" size={36} strokeWidth={1.5} />
            <h3 className="font-semibold text-sm text-primary">Paiement Sécurisé</h3>
            <p className="text-xs text-slate-500 mt-1">T-Money, Flooz, Visa</p>
          </div>
          <div className="flex flex-col items-center p-2">
            <Truck className="text-secondary mb-3" size={36} strokeWidth={1.5} />
            <h3 className="font-semibold text-sm text-primary">Livraison Rapide</h3>
            <p className="text-xs text-slate-500 mt-1">Partout en Afrique</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ProductGrid = () => {
  const { addToCart } = useAppContext();
  
  return (
    <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-primary">Notre Catalogue (50+ Produits)</h2>
          <p className="text-slate-500 mt-2">Le meilleur de la technologie sélectionné pour vous.</p>
        </div>
        <Link to="/category/laptops" className="hidden md:block text-secondary font-medium hover:underline">Voir tout →</Link>
      </div>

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
                <h3 className="font-bold text-primary text-lg leading-tight hover:text-secondary transition-colors">{product.name}</h3>
              </Link>
              <p className="text-xs text-slate-500 mb-4">{product.desc}</p>
              
              <div className="flex items-center justify-between mb-4">
                <span className="font-bold text-lg text-primary">{product.price}</span>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                  product.stock === 'En Stock' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                }`}>
                  {product.stock}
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
      <div className="mt-8 text-center md:hidden">
        <Link to="/category/laptops" className="inline-block border border-slate-300 bg-white text-primary font-medium py-2 px-6 rounded-md hover:bg-slate-50">
          Voir tous les produits
        </Link>
      </div>
    </div>
  );
};

export const GamerSection = () => {
  const { addToCart } = useAppContext();
  
  return (
    <div className="py-16 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">L'Élite du Gaming</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Découvrez nos configurations surpuissantes pour une expérience de jeu ultime. Équipés des dernières cartes graphiques RTX série 40.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {gamerPCs.map(pc => (
            <div key={pc.id} className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-secondary transition-colors group flex flex-col">
              <Link to={`/product/${pc.id}`} className="relative h-64 overflow-hidden block">
                {pc.badge && (
                  <span className="absolute top-4 left-4 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                    {pc.badge}
                  </span>
                )}
                <img 
                  src={pc.image} 
                  alt={pc.name} 
                  className="w-full h-full object-contain bg-white p-4 group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-80"></div>
              </Link>
              <div className="p-6 relative -mt-12 bg-slate-800/90 backdrop-blur-sm flex-1 flex flex-col justify-end">
                <Link to={`/product/${pc.id}`}>
                  <h3 className="text-xl font-bold text-white mb-2 hover:text-secondary transition-colors">{pc.name}</h3>
                </Link>
                <p className="text-sm text-slate-400 mb-6">{pc.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-secondary">{pc.price}</span>
                  <button 
                    onClick={() => addToCart(pc)}
                    className="bg-white text-slate-900 hover:bg-secondary hover:text-white p-3 rounded-full transition-colors"
                  >
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const AboutSEO = () => {
  return (
    <div className="bg-white py-12 border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-xl font-bold text-primary mb-4">Votre partenaire Tech en Afrique de l'Ouest</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Bienvenue chez <strong>AfroTech Connect</strong>, votre boutique informatique de référence à Lomé. Que vous cherchiez un <strong>PC portable pas cher à Lomé</strong> pour vos études, ou un <strong>MacBook d'occasion au Togo</strong> en parfait état, nous avons ce qu'il vous faut. Spécialiste de la <strong>vente de matériel informatique au Togo</strong>, nous proposons une large gamme d'équipements allant de l'<strong>achat d'ordinateur à Lomé</strong> jusqu'au déploiement de <strong>serveurs d'entreprise en Afrique de l'Ouest</strong>. Découvrez nos <strong>HP EliteBook reconditionnés au Togo</strong>, nos <strong>imprimantes professionnelles</strong> et tous nos <strong>accessoires informatiques à Lomé</strong>. Profitez de notre service de <strong>réparation de PC à Lomé</strong> et d'une livraison rapide dans toute la sous-région.
        </p>
      </div>
    </div>
  );
};

const Home = () => {
  return (
    <>
      <Hero />
      <Reassurance />
      <ProductGrid />
      <GamerSection />
      <AboutSEO />
    </>
  );
};

export default Home;
