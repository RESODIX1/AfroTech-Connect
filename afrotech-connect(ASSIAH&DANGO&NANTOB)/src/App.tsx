import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { 
  Search, ShoppingCart, User, Menu, X, 
  MessageCircle, MapPin, Phone, Mail, Sparkles,
  Facebook, Instagram, Twitter
} from 'lucide-react';
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

import { AppProvider, useAppContext } from './context/AppContext';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import CategoryPage from './pages/CategoryPage';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount, user, logout } = useAppContext();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      {/* Top bar */}
      <div className="bg-primary text-white text-xs py-2 px-4 text-center">
        Livraison gratuite à Lomé pour toute commande supérieure à 100.000 FCFA !
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold text-primary tracking-tight">
              AfroTech <span className="text-secondary">Connect</span>
            </Link>
          </div>

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <input 
                type="text" 
                placeholder="Rechercher un PC, une imprimante..." 
                className="w-full bg-slate-100 border-transparent focus:bg-white focus:border-secondary focus:ring-2 focus:ring-secondary rounded-full py-2 pl-5 pr-10 outline-none transition-all"
              />
              <button className="absolute right-0 top-0 mt-2 mr-4 text-slate-400 hover:text-secondary">
                <Search size={20} />
              </button>
            </div>
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center space-x-6">
            {user ? (
              <div className="relative group cursor-pointer text-slate-600 hover:text-secondary flex flex-col items-center transition-colors">
                <User size={24} />
                <span className="text-[10px] mt-1 font-medium uppercase truncate max-w-[60px]">{user.name}</span>
                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 hidden group-hover:block border border-slate-100">
                  <div className="px-4 py-2 text-xs text-slate-500 border-b border-slate-100 truncate">{user.email}</div>
                  <button onClick={logout} className="block w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Déconnexion</button>
                </div>
              </div>
            ) : (
              <Link to="/checkout" className="text-slate-600 hover:text-secondary flex flex-col items-center transition-colors">
                <User size={24} />
                <span className="text-[10px] mt-1 font-medium uppercase">Compte</span>
              </Link>
            )}
            
            <Link to="/cart" className="text-slate-600 hover:text-secondary flex flex-col items-center transition-colors relative">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-secondary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
              <span className="text-[10px] mt-1 font-medium uppercase">Panier</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <Link to="/cart" className="text-slate-600 hover:text-secondary relative">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-secondary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-600 hover:text-primary focus:outline-none"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation (Desktop) */}
      <nav className="hidden md:block border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="flex space-x-8 py-3 text-sm font-medium text-slate-700">
            <li><Link to="/category/laptops" className="hover:text-secondary transition-colors">PC Portables</Link></li>
            <li><Link to="/category/desktops" className="hover:text-secondary transition-colors">PC Bureau</Link></li>
            <li><Link to="/category/printers" className="hover:text-secondary transition-colors">Imprimantes</Link></li>
            <li><Link to="/category/networking" className="hover:text-secondary transition-colors">Serveurs & Réseaux</Link></li>
            <li><Link to="/category/accessories" className="hover:text-secondary transition-colors">Accessoires</Link></li>
            <li><Link to="/category/promotions" className="text-secondary font-bold hover:text-orange-600 transition-colors">Promotions</Link></li>
          </ul>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute w-full left-0 shadow-lg">
          <div className="px-4 pt-4 pb-6 space-y-4">
            <div className="relative w-full mb-4">
              <input 
                type="text" 
                placeholder="Rechercher..." 
                className="w-full bg-slate-100 rounded-full py-2 pl-4 pr-10 outline-none"
              />
              <Search className="absolute right-3 top-2.5 text-slate-400" size={18} />
            </div>
            <ul className="space-y-3 text-base font-medium text-slate-700">
              <li><Link to="/category/laptops" onClick={() => setIsMenuOpen(false)} className="block hover:text-secondary">PC Portables</Link></li>
              <li><Link to="/category/desktops" onClick={() => setIsMenuOpen(false)} className="block hover:text-secondary">PC Bureau</Link></li>
              <li><Link to="/category/printers" onClick={() => setIsMenuOpen(false)} className="block hover:text-secondary">Imprimantes</Link></li>
              <li><Link to="/category/networking" onClick={() => setIsMenuOpen(false)} className="block hover:text-secondary">Serveurs & Réseaux</Link></li>
              <li><Link to="/category/accessories" onClick={() => setIsMenuOpen(false)} className="block hover:text-secondary">Accessoires</Link></li>
              <li><Link to="/category/promotions" onClick={() => setIsMenuOpen(false)} className="block text-secondary font-bold">Promotions</Link></li>
            </ul>
            <div className="flex space-x-6 pt-4 border-t border-slate-100">
              {user ? (
                <button onClick={() => { logout(); setIsMenuOpen(false); }} className="flex items-center text-slate-600">
                  <User size={20} className="mr-2" /> Déconnexion
                </button>
              ) : (
                <Link to="/checkout" onClick={() => setIsMenuOpen(false)} className="flex items-center text-slate-600">
                  <User size={20} className="mr-2" /> Mon Compte
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-primary text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white tracking-tight mb-4">
              AfroTech <span className="text-secondary">Connect</span>
            </h3>
            <p className="text-sm mb-6 text-slate-400">
              La référence du matériel informatique au Togo et en Afrique de l'Ouest. Qualité, garantie et service client irréprochable.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                <Twitter size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Liens Rapides</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-secondary transition-colors">Boutique en ligne</Link></li>
              <li><Link to="/" className="hover:text-secondary transition-colors">Promotions du mois</Link></li>
              <li><Link to="/" className="hover:text-secondary transition-colors">Demander un devis B2B</Link></li>
              <li><Link to="/" className="hover:text-secondary transition-colors">Suivre ma commande</Link></li>
              <li><Link to="/" className="hover:text-secondary transition-colors">Service Après-Vente</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <MapPin size={18} className="mr-2 text-secondary shrink-0 mt-0.5" />
                <span>Boulevard du 13 Janvier, Deckon<br/>Lomé, Togo</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-2 text-secondary shrink-0" />
                <span>+228 92 47 82 51 / 71 42 22 33</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-2 text-secondary shrink-0" />
                <span>contact@afrotech-connect.tg</span>
              </li>
            </ul>
          </div>

          {/* Payment Methods */}
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Paiement Accepté</h4>
            <p className="text-sm text-slate-400 mb-4">Payez en toute sécurité avec vos moyens préférés.</p>
            <div className="flex flex-wrap gap-3 items-center">
              {/* T-Money */}
              <div className="bg-[#ffcc00] px-3 rounded-md h-9 flex items-center justify-center shadow-sm border border-yellow-400 hover:scale-105 transition-transform cursor-default">
                <span className="text-black font-extrabold text-sm italic tracking-tighter">T-Money</span>
              </div>
              
              {/* Flooz */}
              <div className="bg-[#0055a4] px-3 rounded-md h-9 flex items-center justify-center shadow-sm border border-blue-600 hover:scale-105 transition-transform cursor-default">
                <span className="text-white font-bold text-sm tracking-wide">flooz</span>
              </div>
              
              {/* Wave */}
              <div className="bg-[#1dc5ce] px-3 rounded-md h-9 flex items-center justify-center shadow-sm border border-cyan-400 hover:scale-105 transition-transform cursor-default gap-1.5">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm.083 13.318c-2.314 0-4.19-1.876-4.19-4.19s1.876-4.19 4.19-4.19 4.19 1.876 4.19 4.19-1.876 4.19-4.19 4.19z"/>
                </svg>
                <span className="text-white font-bold text-sm tracking-tight">Wave</span>
              </div>

              {/* MTN Mobile Money */}
              <div className="bg-[#ffcc00] px-3 rounded-md h-9 flex items-center justify-center shadow-sm border border-yellow-400 hover:scale-105 transition-transform cursor-default gap-1.5">
                <div className="bg-black text-[#ffcc00] text-[7px] font-black px-1 rounded-sm leading-none py-0.5">MTN</div>
                <span className="text-[#004f71] font-bold text-sm tracking-tight">MoMo</span>
              </div>

              {/* Visa */}
              <div className="bg-white px-3 rounded-md h-9 flex items-center justify-center shadow-sm border border-slate-200 hover:scale-105 transition-transform cursor-default w-14">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/200px-Visa_Inc._logo.svg.png" alt="Visa" className="h-3.5 object-contain" />
              </div>
              
              {/* MasterCard */}
              <div className="bg-white px-3 rounded-md h-9 flex items-center justify-center shadow-sm border border-slate-200 hover:scale-105 transition-transform cursor-default w-14">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/200px-Mastercard-logo.svg.png" alt="MasterCard" className="h-5 object-contain" />
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} AfroTech Connect. Tous droits réservés.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Mentions légales</a>
            <a href="#" className="hover:text-white">Politique de confidentialité</a>
            <a href="#" className="hover:text-white">CGV</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => {
  const message = encodeURIComponent("Bonjour AfroTech, je suis intéressé par vos produits. Pouvez-vous m'aider ?");
  return (
    <a 
      href={`https://wa.me/22892478251?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#128C7E] hover:scale-110 transition-all z-50 flex items-center justify-center group"
      aria-label="Contactez-nous sur WhatsApp"
    >
      <MessageCircle size={28} />
      <span className="absolute right-full mr-4 bg-white text-slate-800 text-xs font-bold py-1.5 px-3 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Besoin d'aide ?
      </span>
    </a>
  );
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'model', text: string}[]>([
    { role: 'model', text: 'Bonjour ! Je suis l\'assistant IA d\'AfroTech Connect. Comment puis-je vous aider à choisir votre matériel aujourd\'hui ?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: userMsg,
        config: {
          systemInstruction: "Tu es un assistant virtuel expert en matériel informatique pour la boutique AfroTech Connect basée au Togo. Tu aides les clients à choisir des PC, MacBooks, imprimantes, et accessoires. Tu connais les réalités locales (livraison en Afrique de l'Ouest, paiements par Mobile Money comme T-Money et Flooz). Sois poli, professionnel et concis.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH }
        }
      });
      
      setMessages(prev => [...prev, { role: 'model', text: response.text || 'Désolé, je n\'ai pas pu répondre.' }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: 'Une erreur est survenue lors de la communication avec l\'IA.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-24 right-6 bg-primary text-white p-4 rounded-full shadow-lg hover:bg-slate-800 transition-all z-50 ${isOpen ? 'hidden' : 'flex'} items-center justify-center group`}
        aria-label="Discuter avec notre IA"
      >
        <Sparkles size={28} className="text-secondary" />
        <span className="absolute right-full mr-4 bg-white text-slate-800 text-xs font-bold py-1.5 px-3 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Assistant IA
        </span>
      </button>

      {isOpen && (
        <div className="fixed bottom-6 right-6 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 flex flex-col overflow-hidden" style={{ height: '500px', maxHeight: '80vh' }}>
          <div className="bg-primary text-white p-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Sparkles size={20} className="text-secondary" />
              <h3 className="font-bold">Assistant AfroTech (IA)</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-300 hover:text-white">
              <X size={20} />
            </button>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto bg-slate-50 flex flex-col gap-3">
            {messages.map((msg, idx) => (
              <div key={idx} className={`max-w-[85%] p-3 rounded-2xl ${msg.role === 'user' ? 'bg-secondary text-white self-end rounded-tr-none' : 'bg-white border border-slate-200 text-slate-800 self-start rounded-tl-none'}`}>
                <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
              </div>
            ))}
            {isLoading && (
              <div className="bg-white border border-slate-200 text-slate-800 self-start rounded-2xl rounded-tl-none p-3 max-w-[85%]">
                <div className="flex gap-1 items-center h-5">
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          
          <div className="p-3 bg-white border-t border-slate-200 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Posez votre question..."
              className="flex-1 bg-slate-100 rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-secondary/50"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="bg-secondary text-white p-2 rounded-full hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen flex flex-col font-sans">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/category/:categoryId" element={<CategoryPage />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </main>
          <Footer />
          <WhatsAppButton />
          <Chatbot />
        </div>
      </Router>
    </AppProvider>
  );
}
