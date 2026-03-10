import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { CheckCircle, CreditCard, Lock, User as UserIcon } from 'lucide-react';

const Checkout = () => {
  const { user, login, cart, cartTotal, clearCart, cartCount } = useAppContext();
  const navigate = useNavigate();
  
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isLogin, setIsLogin] = useState(false);
  
  const [paymentMethod, setPaymentMethod] = useState('tmoney');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentStep, setPaymentStep] = useState<'idle' | 'processing' | 'awaiting_ussd'>('idle');

  const [emailError, setEmailError] = useState<string | null>(null);

  // If cart is empty, redirect to home
  if (cartCount === 0 && !isSuccess) {
    navigate('/');
    return null;
  }

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && (name || isLogin)) {
      login({ email, name: isLogin ? 'Utilisateur' : name });
    }
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setPaymentStep('processing');
    setEmailError(null);
    
    try {
      // Simulate USSD push for mobile money
      if (paymentMethod === 'tmoney' || paymentMethod === 'flooz') {
        setPaymentStep('awaiting_ussd');
        // Wait 4 seconds to simulate the user typing their PIN on their phone
        await new Promise(resolve => setTimeout(resolve, 4000));
        setPaymentStep('processing');
      }

      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: user?.email,
          name: user?.name,
          total: cartTotal,
          items: cart.map(item => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price
          }))
        }),
      });
      
      const data = await response.json();
      
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Erreur lors du paiement');
      }
      
      if (data.emailError) {
        setEmailError(data.emailError);
      }
      
      setIsProcessing(false);
      setPaymentStep('idle');
      setIsSuccess(true);
      clearCart();
    } catch (error) {
      console.error("Payment error:", error);
      setIsProcessing(false);
      setPaymentStep('idle');
      alert("Une erreur est survenue lors du paiement. Veuillez réessayer.");
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <CheckCircle size={80} className="text-green-500 mb-6" />
        <h2 className="text-3xl font-bold text-primary mb-4">Paiement Réussi !</h2>
        <p className="text-lg text-slate-600 mb-4 max-w-md">
          Merci pour votre commande, {user?.name}.
        </p>
        
        {emailError ? (
          <div className="bg-orange-50 text-orange-800 p-4 rounded-lg mb-8 max-w-md text-sm text-left border border-orange-200">
            <p className="font-bold mb-1">Note concernant l'email de confirmation :</p>
            <p>Le paiement a bien été validé, mais l'email n'a pas pu être envoyé à <strong>{user?.email}</strong>.</p>
            <p className="mt-2 text-xs opacity-80">Raison technique : {emailError}</p>
          </div>
        ) : (
          <p className="text-lg text-slate-600 mb-8 max-w-md">
            Un email de confirmation a été envoyé à {user?.email}.
          </p>
        )}

        <button 
          onClick={() => navigate('/')} 
          className="bg-secondary text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/30"
        >
          Retour à l'accueil
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-primary mb-8 text-center">Finaliser la commande</h1>

      {!user ? (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 max-w-md mx-auto">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-primary">
              <UserIcon size={32} />
            </div>
          </div>
          <h2 className="text-xl font-bold text-center mb-6">
            {isLogin ? 'Connectez-vous pour payer' : 'Créez un compte pour payer'}
          </h2>
          
          <form onSubmit={handleAuth} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nom complet</label>
                <input 
                  type="text" 
                  required 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all"
                  placeholder="Jean Dupont"
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input 
                type="email" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all"
                placeholder="jean@exemple.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Mot de passe</label>
              <input 
                type="password" 
                required 
                className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
            <button 
              type="submit" 
              className="w-full bg-primary hover:bg-slate-800 text-white font-bold py-3 rounded-xl transition-colors mt-6"
            >
              {isLogin ? 'Se connecter' : 'Créer mon compte'}
            </button>
          </form>
          
          <div className="mt-6 text-center">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-secondary hover:underline text-sm font-medium"
            >
              {isLogin ? "Je n'ai pas de compte ? S'inscrire" : "J'ai déjà un compte ? Se connecter"}
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-100">
            <div>
              <h2 className="text-xl font-bold text-primary">Paiement Sécurisé</h2>
              <p className="text-sm text-slate-500 mt-1">Connecté en tant que {user.email}</p>
            </div>
            <div className="flex items-center text-green-600 bg-green-50 px-3 py-1 rounded-full text-sm font-medium">
              <Lock size={16} className="mr-2" />
              SSL 256-bit
            </div>
          </div>

          <form onSubmit={handlePayment}>
            <div className="space-y-6 mb-8">
              <h3 className="text-lg font-semibold text-slate-800">Choisissez votre moyen de paiement</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* T-Money */}
                <label className={`relative flex cursor-pointer rounded-xl border p-4 shadow-sm focus:outline-none ${paymentMethod === 'tmoney' ? 'border-secondary ring-1 ring-secondary bg-orange-50/30' : 'border-slate-200 hover:bg-slate-50'}`}>
                  <input type="radio" name="payment" value="tmoney" className="sr-only" checked={paymentMethod === 'tmoney'} onChange={() => setPaymentMethod('tmoney')} />
                  <span className="flex flex-1">
                    <span className="flex flex-col">
                      <span className="block text-sm font-medium text-slate-900">T-Money</span>
                      <span className="mt-1 flex items-center text-xs text-slate-500">Paiement mobile rapide</span>
                    </span>
                  </span>
                  <div className="ml-4 flex items-center justify-center">
                    <div className="bg-[#FBE106] w-16 h-10 rounded flex items-center justify-center relative shadow-sm border border-yellow-400 overflow-hidden">
                      <span className="text-[#003876] font-black text-xl italic tracking-tighter">mixx</span>
                      <div className="absolute bottom-0 right-0 bg-[#003876] text-[#FBE106] text-[5px] font-bold px-1 py-0.5 rounded-tl-lg">
                        By yas
                      </div>
                    </div>
                  </div>
                </label>

                {/* Flooz */}
                <label className={`relative flex cursor-pointer rounded-xl border p-4 shadow-sm focus:outline-none ${paymentMethod === 'flooz' ? 'border-secondary ring-1 ring-secondary bg-orange-50/30' : 'border-slate-200 hover:bg-slate-50'}`}>
                  <input type="radio" name="payment" value="flooz" className="sr-only" checked={paymentMethod === 'flooz'} onChange={() => setPaymentMethod('flooz')} />
                  <span className="flex flex-1">
                    <span className="flex flex-col">
                      <span className="block text-sm font-medium text-slate-900">Flooz</span>
                      <span className="mt-1 flex items-center text-xs text-slate-500">Paiement mobile Moov</span>
                    </span>
                  </span>
                  <div className="ml-4 flex items-center justify-center">
                    <div className="bg-[#0055A4] w-16 h-10 rounded flex items-center justify-center shadow-sm border border-blue-700">
                      <span className="text-white font-bold text-sm tracking-widest">flooz</span>
                    </div>
                  </div>
                </label>

                {/* Carte Bancaire */}
                <label className={`relative flex cursor-pointer rounded-xl border p-4 shadow-sm focus:outline-none ${paymentMethod === 'card' ? 'border-secondary ring-1 ring-secondary bg-orange-50/30' : 'border-slate-200 hover:bg-slate-50'}`}>
                  <input type="radio" name="payment" value="card" className="sr-only" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} />
                  <span className="flex flex-1">
                    <span className="flex flex-col">
                      <span className="block text-sm font-medium text-slate-900">Carte Bancaire</span>
                      <span className="mt-1 flex items-center text-xs text-slate-500">Visa, Mastercard</span>
                    </span>
                  </span>
                  <CreditCard className="text-slate-400 ml-4" size={24} />
                </label>

                {/* PayPal */}
                <label className={`relative flex cursor-pointer rounded-xl border p-4 shadow-sm focus:outline-none ${paymentMethod === 'paypal' ? 'border-secondary ring-1 ring-secondary bg-orange-50/30' : 'border-slate-200 hover:bg-slate-50'}`}>
                  <input type="radio" name="payment" value="paypal" className="sr-only" checked={paymentMethod === 'paypal'} onChange={() => setPaymentMethod('paypal')} />
                  <span className="flex flex-1">
                    <span className="flex flex-col">
                      <span className="block text-sm font-medium text-slate-900">PayPal</span>
                      <span className="mt-1 flex items-center text-xs text-slate-500">Paiement sécurisé en ligne</span>
                    </span>
                  </span>
                  <div className="bg-[#003087] px-2 rounded h-6 flex items-center justify-center ml-4">
                    <span className="text-white font-bold text-[12px] italic">PayPal</span>
                  </div>
                </label>
              </div>

              {/* Payment Details Form (Simulated) */}
              {paymentMethod === 'card' ? (
                <div className="mt-6 space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Numéro de carte</label>
                    <input type="text" placeholder="0000 0000 0000 0000" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-secondary" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Date d'expiration</label>
                      <input type="text" placeholder="MM/AA" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-secondary" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">CVC</label>
                      <input type="text" placeholder="123" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-secondary" />
                    </div>
                  </div>
                </div>
              ) : paymentMethod === 'paypal' ? (
                <div className="mt-6 bg-slate-50 p-6 rounded-xl border border-slate-200 text-center">
                  <p className="text-sm text-slate-700 mb-4">Vous serez redirigé vers l'interface sécurisée de PayPal pour finaliser votre paiement.</p>
                  <div className="inline-block bg-[#ffc439] text-[#003087] font-bold px-6 py-2 rounded-full text-sm">
                    Payer avec PayPal
                  </div>
                </div>
              ) : (
                <div className="mt-6 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <label className="block text-xs font-medium text-slate-700 mb-1">Numéro de téléphone ({paymentMethod === 'tmoney' ? 'Togocel' : 'Moov'})</label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-slate-300 bg-slate-100 text-slate-500 text-sm">
                      +228
                    </span>
                    <input type="text" placeholder="9X XX XX XX" className="flex-1 border border-slate-300 rounded-r-lg px-3 py-2 text-sm outline-none focus:border-secondary" />
                  </div>
                  <p className="text-xs text-slate-500 mt-2">Vous recevrez une notification sur votre téléphone pour valider le paiement.</p>
                </div>
              )}
            </div>

            <div className="border-t border-slate-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <p className="text-sm text-slate-500">Total à payer</p>
                <p className="text-2xl font-bold text-primary">{cartTotal.toLocaleString('fr-FR')} FCFA</p>
              </div>
              <button 
                type="submit" 
                disabled={isProcessing}
                className="w-full sm:w-auto bg-secondary hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-xl transition-colors flex justify-center items-center shadow-lg shadow-orange-500/30 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {paymentStep === 'awaiting_ussd' ? 'Veuillez valider sur votre téléphone...' : 'Traitement...'}
                  </span>
                ) : (
                  `Payer ${cartTotal.toLocaleString('fr-FR')} FCFA`
                )}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Checkout;
