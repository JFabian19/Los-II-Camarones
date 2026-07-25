import React, { useState, useMemo, useEffect } from 'react';
import { ShoppingBag, Plus, Minus, ChevronRight, X, Trash2, Utensils, Facebook, MapPin, Loader2, Gift, Star, Compass, PhoneCall, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { fetchSheetData, submitSheetData, SheetDish, SheetCategory, SHEET_ID } from './services/googleSheets';
import { DEFAULT_MENU_DATA } from './data/menuData';

// ==========================================
// 📋 CONFIGURACIÓN DE LOS II CAMARONES
// ==========================================
const RESTAURANTE_NAME = "Los II Camarones";
const RESTAURANTE_SLOGAN = "¡Alegrar corazones por medio de nuestra comida es nuestro propósito de vida!";
const WHATSAPP_NUMBER = "51900000000"; // Número de WhatsApp para pedidos
const FACEBOOK_URL = "";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Diego+Ferr%C3%A9+Sur+351+Jayanca";
const LOGO_FOOTER_PATH = "/logo.png"; 
const BANNER_PATH = "/hero.png"; 
const MARQUEE_TEXT = "🦐 SABOR MARINO, NORTEÑO Y SELVÁTICO • CEVICHES, CHUPES, RONDAS Y PLATOS BIEN SERVIDOS • ¡ALEGRAMOS CORAZONES CON NUESTRA COMIDA! 🌴🐟";
const BIRTHDAY_COPY = "🎉 ¡Registra tu cumpleaños y recibe una deliciosa sorpresa de Los II Camarones! 🦐🌴🎁";
// ==========================================

const LOCAL_IMAGES: Record<string, string> = {};

interface Dish {
  nombre: string;
  descripcion?: string;
  imagen?: string;
  precio: string;
}

interface Category {
  id: string;
  nombre: string;
  items: Dish[];
}

interface CartItem {
  nombre: string;
  precio: string;
  cantidad: number;
}

interface PriceOption {
  label: string;
  price: string;
  fullPriceStr: string;
}

function parsePriceOptions(priceStr: string): PriceOption[] {
  if (!priceStr) return [];
  const parts = priceStr.split('|').map(s => s.trim());
  return parts.map(part => {
    const sub = part.split(':');
    if (sub.length > 1) {
      return { label: sub[0].trim(), price: sub[1].trim(), fullPriceStr: part };
    }
    return { label: '', price: part.trim(), fullPriceStr: part };
  });
}

export default function App() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showSummary, setShowSummary] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Selected portion per dish index string (e.g., "catId-dishIdx": optionIndex)
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});

  // States for Birthday Form
  const [showBirthdayForm, setShowBirthdayForm] = useState(false);
  const [isSubmittingBirthday, setIsSubmittingBirthday] = useState(false);
  const [birthdaySuccess, setBirthdaySuccess] = useState(false);
  const [birthdayData, setBirthdayData] = useState({
    nombre: '',
    telefono: '',
    fechaNacimiento: '',
    distrito: '',
    correo: ''
  });

  // States for Review Form
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [reviewData, setReviewData] = useState({
    estrellasMozo: 0,
    estrellasComida: 0,
    comentario: ''
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        if (!SHEET_ID) {
          setCategories(DEFAULT_MENU_DATA);
          if (DEFAULT_MENU_DATA.length > 0) {
            setActiveCategory(DEFAULT_MENU_DATA[0].id);
          }
          return;
        }

        const [cats, dishes] = await Promise.all([
          fetchSheetData<SheetCategory>('Categorías'),
          fetchSheetData<SheetDish>('Platos')
        ]);

        if (cats.length === 0 && dishes.length === 0) {
          setCategories(DEFAULT_MENU_DATA);
          if (DEFAULT_MENU_DATA.length > 0) {
            setActiveCategory(DEFAULT_MENU_DATA[0].id);
          }
          return;
        }

        const formattedCategories: Category[] = cats.map(c => ({
          id: c.nombre.toLowerCase().replace(/\s+/g, '-'),
          nombre: c.nombre,
          items: dishes
            .filter(d => d.categoría === c.nombre)
            .map(d => ({
              nombre: d['nombre del plato'],
              descripcion: d.descripción,
              precio: d.precio,
              imagen: LOCAL_IMAGES[d['nombre del plato']] || d['URL de imagen'] || null
            }))
        }));

        setCategories(formattedCategories);
        if (formattedCategories.length > 0) {
          setActiveCategory(formattedCategories[0].id);
        }
      } catch (error) {
        console.error("Error loading data:", error);
        setCategories(DEFAULT_MENU_DATA);
        if (DEFAULT_MENU_DATA.length > 0) {
          setActiveCategory(DEFAULT_MENU_DATA[0].id);
        }
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.cantidad, 0), [cart]);

  const addToCartWithOption = (dishName: string, selectedOption: PriceOption) => {
    const displayName = selectedOption.label ? `${dishName} (${selectedOption.label})` : dishName;
    const itemPrice = selectedOption.price;

    setCart(prev => {
      const existing = prev.find(i => i.nombre === displayName && i.precio === itemPrice);
      if (existing) {
        return prev.map(i =>
          (i.nombre === displayName && i.precio === itemPrice)
            ? { ...i, cantidad: i.cantidad + 1 }
            : i
        );
      }
      return [...prev, { nombre: displayName, precio: itemPrice, cantidad: 1 }];
    });
  };

  const updateQuantity = (nombre: string, precio: string, delta: number) => {
    setCart(prev =>
      prev
        .map(i => {
          if (i.nombre === nombre && i.precio === precio) {
            const newQty = i.cantidad + delta;
            return newQty > 0 ? { ...i, cantidad: newQty } : null;
          }
          return i;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const calculateTotal = () => {
    return cart.reduce((acc, item) => {
      const cleanPrice = item.precio.replace(/^[^\d.]*/, '');
      const num = parseFloat(cleanPrice) || 0;
      return acc + num * item.cantidad;
    }, 0);
  };

  const sendToWhatsApp = () => {
    const total = calculateTotal();
    let message = `*¡Hola ${RESTAURANTE_NAME}! Deseo realizar un pedido:*\n\n`;
    cart.forEach(item => {
      message += `• ${item.cantidad}x ${item.nombre} - ${item.precio}\n`;
    });
    message += `\n*TOTAL: S/.${total.toFixed(2)}*\n\n📍 Pedido enviado desde la carta digital.`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const scrollToCategory = (catId: string) => {
    setActiveCategory(catId);
    const el = document.getElementById(`cat-${catId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBirthdaySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingBirthday(true);
    const success = await submitSheetData('Cumpleaños', {
      timestamp: new Date().toLocaleString('es-PE'),
      nombre: birthdayData.nombre,
      telefono: birthdayData.telefono,
      fechaNacimiento: birthdayData.fechaNacimiento,
      distrito: birthdayData.distrito,
      correo: birthdayData.correo || 'No indicado'
    });
    
    setIsSubmittingBirthday(false);
    if (success) {
      setBirthdaySuccess(true);
      setTimeout(() => {
        setShowBirthdayForm(false);
        setBirthdaySuccess(false);
        setBirthdayData({ nombre: '', telefono: '', fechaNacimiento: '', distrito: '', correo: '' });
      }, 3000);
    } else {
      alert("Hubo un error al enviar tus datos. Por favor, inténtalo de nuevo.");
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewData.estrellasMozo === 0 || reviewData.estrellasComida === 0) {
      alert("Por favor califica ambas opciones con estrellas.");
      return;
    }

    setIsSubmittingReview(true);
    const success = await submitSheetData('Reseñas', {
      timestamp: new Date().toLocaleString('es-PE'),
      estrellasMozo: reviewData.estrellasMozo,
      estrellasComida: reviewData.estrellasComida,
      comentario: reviewData.comentario || 'Sin comentarios'
    });
    
    setIsSubmittingReview(false);
    if (success) {
      setReviewSuccess(true);
      setTimeout(() => {
        setShowReviewForm(false);
        setReviewSuccess(false);
        setReviewData({ estrellasMozo: 0, estrellasComida: 0, comentario: '' });
      }, 3000);
    } else {
      alert("Hubo un error al enviar tu reseña. Por favor, inténtalo de nuevo.");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#FFF6DD]">
        <div className="relative">
          <div className="w-16 h-16 rounded-full border-4 border-[#58CFC5] border-t-[#E84A2A] animate-spin mb-4"></div>
          <span className="absolute inset-0 flex items-center justify-center text-xl">🦐</span>
        </div>
        <p className="font-lilita text-[#E84A2A] text-xl tracking-wide uppercase">Cargando la carta...</p>
        <p className="font-nunito text-[#173D34] text-xs font-semibold mt-1">¡Preparando el verdadero sabor marina y norteño!</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-[#FFF6DD] min-h-screen relative shadow-2xl overflow-hidden flex flex-col font-nunito">
      
      {/* HEADER PRINCIPAL */}
      <header className="sticky top-0 bg-[#FFF6DD]/95 backdrop-blur-md z-50 px-4 py-3 flex justify-between items-center border-b border-[#58CFC5]/30 shadow-xs">
        <div className="flex items-center gap-2.5">
          <img 
            src={LOGO_FOOTER_PATH} 
            alt="Los II Camarones Logo" 
            className="w-10 h-10 object-contain rounded-full bg-[#58CFC5]/15 p-0.5 border border-[#58CFC5]/40"
            onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
          />
          <div className="flex flex-col">
            <h1 className="font-lilita text-[26px] text-[#E84A2A] leading-none tracking-wide text-stroke-turquoise drop-shadow-sm">
              {RESTAURANTE_NAME}
            </h1>
            <span className="font-nunito text-[10px] text-[#173D34] font-extrabold tracking-tight mt-0.5 max-w-[210px] line-clamp-1">
              {RESTAURANTE_SLOGAN}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {FACEBOOK_URL && (
            <motion.a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 bg-[#E84A2A]/10 rounded-full flex items-center justify-center text-[#E84A2A] cursor-pointer hover:bg-[#E84A2A]/20 transition-colors"
            >
              <Facebook size={18} />
            </motion.a>
          )}
          {MAPS_URL && (
            <motion.a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 bg-[#58CFC5]/20 rounded-full flex items-center justify-center text-[#173D34] cursor-pointer hover:bg-[#58CFC5]/30 transition-colors"
              title="Ubicación en Maps"
            >
              <MapPin size={18} />
            </motion.a>
          )}
          <motion.div
            onClick={() => cartCount > 0 && setShowSummary(true)}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 bg-[#E84A2A] rounded-full flex items-center justify-center relative cursor-pointer shadow-md shadow-[#E84A2A]/30"
          >
            <ShoppingBag size={20} className="text-white" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 bg-[#58CFC5] text-[#173D34] rounded-full text-[11px] font-black flex items-center justify-center px-1 shadow-xs border border-white">
                {cartCount}
              </span>
            )}
          </motion.div>
        </div>
      </header>

      {/* BANNER CINTAL MARQUEE */}
      <div className="w-full bg-[#E84A2A] py-2 overflow-hidden flex items-center border-y border-[#173D34]/10 shadow-xs">
        <div className="animate-marquee flex gap-6 text-white font-nunito font-extrabold text-[11px] tracking-wider uppercase whitespace-nowrap">
          {[...Array(10)].map((_, i) => (
            <span key={i}>{MARQUEE_TEXT}</span>
          ))}
        </div>
      </div>

      {/* BOTÓN CUMPLEAÑOS PROMO */}
      <div className="px-4 pt-3">
        <motion.button 
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.96 }}
          animate={{ 
            boxShadow: [
              "0px 0px 0px 0px rgba(232,74,42,0.5)", 
              "0px 0px 16px 4px rgba(88,207,197,0.6)", 
              "0px 0px 0px 0px rgba(232,74,42,0.5)"
            ] 
          }}
          transition={{ repeat: Infinity, duration: 2 }}
          onClick={() => setShowBirthdayForm(true)}
          className="w-full bg-gradient-to-r from-[#E84A2A] via-[#f77559] to-[#58CFC5] text-white py-3 px-4 rounded-2xl flex items-center justify-between gap-3 font-extrabold text-[11px] uppercase tracking-wide border border-white/40 relative overflow-hidden group shadow-md"
        >
          <div className="absolute inset-0 shimmer opacity-25 mix-blend-overlay"></div>
          <div className="flex items-center gap-2 text-left">
            <Gift size={22} className="animate-bounce text-yellow-300 shrink-0" />
            <span className="leading-snug">
              {BIRTHDAY_COPY}
            </span>
          </div>
          <ChevronRight size={18} className="shrink-0 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>

      {/* HERO BANNER ILUSTRATIVO */}
      <div className="px-4 pt-3 pb-1">
        <div 
          onClick={() => setSelectedImage(BANNER_PATH)}
          className="relative w-full rounded-3xl overflow-hidden shadow-lg aspect-[21/9] bg-gradient-to-br from-[#E84A2A]/10 via-[#58CFC5]/20 to-[#173D34]/10 border border-[#58CFC5]/40 flex items-center justify-center cursor-pointer group"
        >
          <img 
            src={BANNER_PATH} 
            alt="Los II Camarones - Especialidades Marinas y Norteñas" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#173D34]/80 via-transparent to-transparent flex flex-col justify-end p-3 text-white">
            <div className="flex items-center gap-1.5 text-xs text-yellow-300 font-bold uppercase tracking-wider">
              <Sparkles size={14} />
              <span>Sabor Campestre & Tropical</span>
            </div>
            <p className="font-lilita text-lg text-white leading-tight">Jayanca • Pescados, Mariscos y Comida Criolla</p>
          </div>
        </div>
      </div>

      {/* BARRA NAVEGACIÓN CATEGORÍAS */}
      <div className="px-4 py-2 sticky top-[57px] bg-[#FFF6DD]/95 backdrop-blur-md z-40 border-b border-[#58CFC5]/20">
        <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => scrollToCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-lilita tracking-wide whitespace-nowrap transition-all duration-200 border shadow-xs
                ${activeCategory === cat.id
                  ? 'bg-[#E84A2A] text-white border-[#E84A2A] shadow-md shadow-[#E84A2A]/20 scale-105'
                  : 'bg-white text-[#173D34] border-[#58CFC5]/40 hover:border-[#E84A2A]/60 hover:text-[#E84A2A]'
                }`}
            >
              {cat.nombre}
            </button>
          ))}
        </div>
      </div>

      {/* MENÚ DE PLATOS */}
      <main className="flex-1 overflow-y-auto pb-36 px-4 pt-3">
        {categories.map(cat => (
          <section key={cat.id} id={`cat-${cat.id}`} className="mb-8 scroll-mt-28">
            <div className="mb-4 pt-1 flex items-center justify-between border-b border-[#58CFC5]/30 pb-2">
              <div className="flex items-center gap-2">
                <Utensils className="text-[#E84A2A] wave-icon" size={20} />
                <h3 className="font-lilita text-[#E84A2A] text-[24px] sm:text-[28px] leading-none tracking-wide text-stroke-turquoise">
                  {cat.nombre}
                </h3>
              </div>
              <span className="text-[10px] font-extrabold text-[#173D34]/60 uppercase bg-[#58CFC5]/20 px-2 py-0.5 rounded-full">
                {cat.items.length} {cat.items.length === 1 ? 'opción' : 'opciones'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {cat.items.map((dish, idx) => {
                const itemKey = `${cat.id}-${idx}`;
                const priceOptions = parsePriceOptions(dish.precio);
                const selectedOptIdx = selectedOptions[itemKey] || 0;
                const currentOpt = priceOptions[selectedOptIdx] || priceOptions[0];
                const isInfoCategory = cat.id === 'informacion-del-negocio';

                if (isInfoCategory) {
                  return (
                    <div 
                      key={idx}
                      className="col-span-2 bg-white rounded-2xl p-4 border border-[#58CFC5]/40 shadow-sm flex items-start gap-3 bg-gradient-to-r from-white to-[#FFF6DD]"
                    >
                      <div className="w-10 h-10 bg-[#E84A2A]/10 rounded-full flex items-center justify-center text-[#E84A2A] shrink-0 mt-0.5">
                        <MapPin size={22} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-nunito font-black text-[#173D34] text-base mb-1">
                          {dish.nombre}
                        </h4>
                        <p className="text-xs text-[#486259] leading-relaxed mb-3">
                          {dish.descripcion}
                        </p>
                        {MAPS_URL && (
                          <a 
                            href={MAPS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-black text-white bg-[#E84A2A] px-3.5 py-2 rounded-xl shadow-xs hover:bg-[#d03d1f] transition-colors"
                          >
                            <Compass size={14} />
                            Ver en Google Maps
                          </a>
                        )}
                      </div>
                    </div>
                  );
                }

                return (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -3 }}
                    className="bg-white rounded-2xl overflow-hidden flex flex-col shadow-xs border border-[#58CFC5]/30 hover:border-[#E84A2A]/40 hover:shadow-md transition-all duration-200"
                  >
                    {/* CONTENEDOR DE IMAGEN 1X1 (ASPECT-SQUARE) */}
                    <div 
                      onClick={() => dish.imagen && setSelectedImage(dish.imagen)}
                      className="bg-[#E84A2A]/5 aspect-square flex items-center justify-center relative overflow-hidden p-3 border-b border-[#58CFC5]/20 group/img cursor-pointer"
                    >
                      {dish.imagen ? (
                        <img 
                          src={dish.imagen} 
                          alt={dish.nombre} 
                          className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-300 rounded-xl" 
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-center p-1">
                          <Utensils className="text-[#E84A2A]/40 mb-1" size={20} />
                          <span className="font-nunito font-bold text-[10px] text-[#E84A2A] uppercase tracking-wider leading-tight">
                            aca va a imagen
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-3 flex flex-col flex-1">
                      <h4 className="font-nunito font-extrabold text-[#173D34] text-[13px] leading-snug tracking-tight mb-1">
                        {dish.nombre}
                      </h4>

                      {dish.descripcion && (
                        <p className="text-[10px] font-normal text-[#486259] leading-tight mb-2 line-clamp-2">
                          {dish.descripcion}
                        </p>
                      )}

                      {/* SELECTOR DE PRESENTACIONES / TAMAÑOS */}
                      {priceOptions.length > 1 && (
                        <div className="flex flex-col gap-1 mb-2 mt-auto">
                          <span className="text-[9px] font-extrabold text-[#173D34]/70 uppercase">Tamaño:</span>
                          <div className="flex gap-1 flex-wrap">
                            {priceOptions.map((opt, oIdx) => (
                              <button
                                key={oIdx}
                                onClick={() => setSelectedOptions(prev => ({ ...prev, [itemKey]: oIdx }))}
                                className={`px-2 py-0.5 rounded-lg text-[9px] font-bold transition-all duration-150 border ${
                                  selectedOptIdx === oIdx
                                    ? 'bg-[#58CFC5] text-[#173D34] border-[#58CFC5] shadow-xs'
                                    : 'bg-[#58CFC5]/15 text-[#173D34]/80 border-[#58CFC5]/30 hover:bg-[#58CFC5]/30'
                                }`}
                              >
                                {opt.label || opt.price}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="mt-auto pt-2 flex items-center justify-between border-t border-gray-100">
                        <span className="font-nunito font-black text-[#E84A2A] text-[14px]">
                          {currentOpt?.price || dish.precio}
                        </span>
                        <motion.button
                          whileTap={{ scale: 0.85 }}
                          onClick={() => currentOpt && addToCartWithOption(dish.nombre, currentOpt)}
                          className="w-7 h-7 bg-[#E84A2A] text-white rounded-xl flex items-center justify-center shadow-xs shadow-[#E84A2A]/30 hover:bg-[#d43d1f] transition-colors shrink-0"
                          title="Agregar al pedido"
                        >
                          <Plus size={15} strokeWidth={3} />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </section>
        ))}

        {/* SECCIÓN RESEÑAS */}
        <section className="mt-8 mb-4 border border-[#58CFC5]/40 bg-gradient-to-b from-white to-[#FFF6DD] rounded-3xl p-5 text-center shadow-sm">
          <div className="w-12 h-12 bg-[#58CFC5]/20 rounded-full flex items-center justify-center mx-auto mb-2 text-[#173D34]">
            <Star size={24} className="fill-[#E84A2A] text-[#E84A2A]" />
          </div>
          <h3 className="font-lilita text-[#E84A2A] text-[24px] leading-tight mb-1">¿Cómo estuvo tu experiencia?</h3>
          <p className="text-[12px] text-[#486259] mb-4 px-2">Nos encanta saber si disfrutaste nuestra sazón y atención en Los II Camarones</p>
          <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowReviewForm(true)}
            className="bg-[#E84A2A] text-white px-6 py-3 rounded-2xl font-black text-sm shadow-md shadow-[#E84A2A]/20 flex items-center justify-center gap-2 mx-auto w-full tracking-wide uppercase"
          >
            <Star size={18} className="fill-white" />
            Dejar una reseña
          </motion.button>
        </section>

        {/* FOOTER */}
        <footer className="mt-8 pt-6 pb-6 border-t border-[#58CFC5]/30 flex flex-col items-center justify-center text-center">
          <img 
            src={LOGO_FOOTER_PATH} 
            alt="Logo Los II Camarones" 
            className="w-16 h-16 object-contain mb-3 rounded-full bg-white p-1 border border-[#58CFC5]/40 shadow-xs"
            onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
          />
          <p className="font-lilita text-2xl text-[#E84A2A] tracking-wide mb-1">{RESTAURANTE_NAME}</p>
          <p className="text-xs text-[#173D34] font-semibold max-w-xs mb-3">{RESTAURANTE_SLOGAN}</p>
          <p className="text-[11px] text-[#486259] font-medium">📍 Diego Ferré Sur 351, Jayanca</p>
          <p className="text-[10px] text-gray-400 font-medium mt-3">© 2026 Todos los derechos reservados.</p>
        </footer>

        {/* CRÉDITOS */}
        <div className="bg-[#173D34] -mx-4 -mb-36 py-4 flex flex-col items-center justify-center text-center">
          <p className="text-[9px] font-extrabold tracking-[0.2em] uppercase mb-1 opacity-60 text-white">Digital Menu Experience</p>
          <motion.a 
            href="https://tymasolutions.lat/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 font-extrabold text-xs tracking-tight group cursor-pointer"
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-white group-hover:text-[#58CFC5] transition-colors duration-200">Hecho por Tyma</span>
            <span className="text-[#58CFC5] group-hover:text-white transition-colors duration-200">Solutions</span>
          </motion.a>
        </div>
      </main>

      {/* BARRA DE PEDIDO FLOTANTE */}
      <AnimatePresence>
        {cartCount > 0 && !showSummary && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 w-full max-w-md p-4 z-40"
          >
            <div className="glass rounded-3xl p-3.5 flex items-center justify-between border border-[#58CFC5]/50 shadow-2xl bg-[#FFF6DD]/95 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-[#E84A2A] rounded-2xl flex items-center justify-center relative overflow-hidden shadow-md shadow-[#E84A2A]/30">
                  <div className="shimmer absolute inset-0 opacity-20"></div>
                  <ShoppingBag size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-[#173D34]/60 uppercase tracking-widest">Tu Pedido</p>
                  <p className="font-black text-[#173D34] text-base leading-tight">
                    {cartCount} {cartCount === 1 ? 'item' : 'items'} • S/.{calculateTotal().toFixed(2)}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowSummary(true)}
                className="bg-[#E84A2A] text-white px-5 py-2.5 rounded-2xl flex items-center gap-1.5 shadow-lg shadow-[#E84A2A]/30 font-black text-xs uppercase tracking-wider hover:bg-[#d23d1f] transition-colors"
              >
                Ver Pedido
                <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL RESUMEN PEDIDO */}
      <AnimatePresence>
        {showSummary && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-end justify-center p-4 lg:p-0"
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="bg-[#FFF6DD] w-full max-w-md rounded-t-[2.5rem] p-6 max-h-[85vh] overflow-y-auto border-t-2 border-[#58CFC5]"
            >
              <div className="flex justify-between items-center mb-5 pb-3 border-b border-[#58CFC5]/30">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="text-[#E84A2A]" size={24} />
                  <h2 className="font-lilita text-2xl text-[#E84A2A] tracking-wide">Tu Pedido</h2>
                </div>
                <button
                  onClick={() => setShowSummary(false)}
                  className="w-9 h-9 bg-white rounded-full flex items-center justify-center border border-gray-200 text-gray-500 shadow-xs"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-3 mb-6">
                {cart.map(item => (
                  <div
                    key={`${item.nombre}-${item.precio}`}
                    className="flex items-center gap-3 bg-white p-3.5 rounded-2xl border border-[#58CFC5]/30 shadow-xs"
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="font-nunito font-extrabold text-[#173D34] text-sm truncate">{item.nombre}</h4>
                      <p className="font-nunito text-xs text-[#E84A2A] font-black">{item.precio}</p>
                    </div>
                    <div className="flex items-center gap-2.5 bg-[#FFF6DD] px-2.5 py-1 rounded-xl border border-[#58CFC5]/30">
                      <button onClick={() => updateQuantity(item.nombre, item.precio, -1)} className="text-[#173D34] hover:text-[#E84A2A]">
                        <Minus size={15} />
                      </button>
                      <span className="font-nunito font-black text-sm w-4 text-center text-[#173D34]">{item.cantidad}</span>
                      <button onClick={() => updateQuantity(item.nombre, item.precio, 1)} className="text-[#E84A2A]">
                        <Plus size={15} />
                      </button>
                    </div>
                    <button
                      onClick={() => updateQuantity(item.nombre, item.precio, -item.cantidad)}
                      className="text-red-400 hover:text-red-600 p-1"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="border-t border-dashed border-[#58CFC5]/60 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-nunito text-lg font-black text-[#173D34]">Total estimado</h3>
                  <h3 className="font-lilita text-2xl text-[#E84A2A]">S/.{calculateTotal().toFixed(2)}</h3>
                </div>
              </div>

              <button
                onClick={sendToWhatsApp}
                className="w-full bg-[#25D366] text-white py-3.5 rounded-2xl flex items-center justify-center gap-2.5 shadow-lg shadow-green-600/20 hover:scale-[1.01] transition-transform font-black text-sm tracking-wide uppercase"
              >
                <PhoneCall size={18} />
                Enviar Pedido a WhatsApp
                <ChevronRight size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL VISUALIZAR IMAGEN */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
            >
              <X size={24} />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={selectedImage}
              alt="Plato Los II Camarones"
              className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl border border-white/20"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL CUMPLEAÑOS */}
      <AnimatePresence>
        {showBirthdayForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#FFF6DD] w-full max-w-sm rounded-3xl p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto border-2 border-[#58CFC5]"
            >
              <button
                onClick={() => setShowBirthdayForm(false)}
                className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-xs text-gray-500"
              >
                <X size={18} />
              </button>

              <div className="flex flex-col items-center text-center mb-4 mt-1">
                <div className="w-12 h-12 bg-[#E84A2A]/10 rounded-full flex items-center justify-center mb-2 text-[#E84A2A]">
                  <Gift size={26} />
                </div>
                <h2 className="font-lilita text-2xl text-[#E84A2A] leading-none mb-1">¡Tu Cumpleaños! 🎉</h2>
                <p className="text-xs text-[#486259] font-medium">Déjanos tus datos para enviarte una deliciosa sorpresa en tu día especial.</p>
              </div>

              {birthdaySuccess ? (
                <div className="bg-green-50 text-green-700 p-4 rounded-2xl text-center text-xs font-extrabold border border-green-200">
                  ¡Genial! Guardamos tus datos. Te contactaremos en tu cumpleaños. 🦐🎂
                </div>
              ) : (
                <form onSubmit={handleBirthdaySubmit} className="space-y-3">
                  <div>
                    <label className="text-[10px] font-black text-[#173D34]/70 uppercase ml-1">Nombre Completo</label>
                    <input required type="text" value={birthdayData.nombre} onChange={e => setBirthdayData({...birthdayData, nombre: e.target.value})} className="w-full bg-white border border-[#58CFC5]/40 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-[#E84A2A] transition-colors" placeholder="Ej. Juan Pérez" />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-[#173D34]/70 uppercase ml-1">Teléfono WhatsApp</label>
                    <input required type="tel" minLength={9} maxLength={11} pattern="[0-9]*" value={birthdayData.telefono} onChange={e => {
                      const val = e.target.value.replace(/\D/g, '');
                      setBirthdayData({...birthdayData, telefono: val});
                    }} className="w-full bg-white border border-[#58CFC5]/40 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-[#E84A2A] transition-colors" placeholder="Ej. 987654321" />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-[#173D34]/70 uppercase ml-1">Fecha de Nacimiento</label>
                    <input required type="date" value={birthdayData.fechaNacimiento} onChange={e => setBirthdayData({...birthdayData, fechaNacimiento: e.target.value})} className="w-full bg-white border border-[#58CFC5]/40 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-[#E84A2A] transition-colors text-gray-700" />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-[#173D34]/70 uppercase ml-1">Distrito / Ciudad</label>
                    <input required type="text" value={birthdayData.distrito} onChange={e => setBirthdayData({...birthdayData, distrito: e.target.value})} className="w-full bg-white border border-[#58CFC5]/40 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-[#E84A2A] transition-colors" placeholder="Ej. Jayanca" />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-[#173D34]/70 uppercase ml-1">Correo Electrónico (Opcional)</label>
                    <input type="email" value={birthdayData.correo} onChange={e => setBirthdayData({...birthdayData, correo: e.target.value})} className="w-full bg-white border border-[#58CFC5]/40 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-[#E84A2A] transition-colors" placeholder="correo@ejemplo.com" />
                  </div>
                  
                  <button disabled={isSubmittingBirthday} type="submit" className="w-full bg-[#E84A2A] text-white py-3 rounded-xl font-black text-sm shadow-md shadow-[#E84A2A]/20 mt-2 disabled:opacity-70 flex justify-center items-center uppercase tracking-wider">
                    {isSubmittingBirthday ? <Loader2 size={18} className="animate-spin" /> : "Guardar mis datos"}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL RESEÑAS */}
      <AnimatePresence>
        {showReviewForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#FFF6DD] w-full max-w-sm rounded-3xl p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto border-2 border-[#58CFC5]"
            >
              <button
                onClick={() => setShowReviewForm(false)}
                className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-xs text-gray-500"
              >
                <X size={18} />
              </button>

              <div className="flex flex-col items-center text-center mb-4 mt-1">
                <div className="w-12 h-12 bg-[#58CFC5]/20 rounded-full flex items-center justify-center mb-2 text-[#E84A2A]">
                  <Star size={26} className="fill-[#E84A2A]" />
                </div>
                <h2 className="font-lilita text-2xl text-[#E84A2A] leading-none mb-1">¡Califícanos!</h2>
                <p className="text-xs text-[#486259]">Tu opinión en Los II Camarones nos impulsa a dar lo mejor.</p>
              </div>

              {reviewSuccess ? (
                <div className="bg-green-50 text-green-700 p-4 rounded-2xl text-center text-xs font-extrabold border border-green-200">
                  ¡Gracias por tu reseña! Nos llena de alegría recibir tu opinión. 🦐✨
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  
                  <div className="bg-white p-3.5 rounded-2xl border border-[#58CFC5]/40 flex flex-col items-center">
                    <p className="text-xs font-extrabold text-[#173D34] mb-1.5">Atención del Personal</p>
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map(star => (
                        <button 
                          key={star} type="button" 
                          onClick={() => setReviewData({...reviewData, estrellasMozo: star})}
                          className="p-1 transition-transform hover:scale-110"
                        >
                          <Star size={26} className={reviewData.estrellasMozo >= star ? "text-amber-400 fill-amber-400" : "text-gray-200"} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white p-3.5 rounded-2xl border border-[#58CFC5]/40 flex flex-col items-center">
                    <p className="text-xs font-extrabold text-[#173D34] mb-1.5">Sabor y Calidad de la Comida</p>
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map(star => (
                        <button 
                          key={star} type="button" 
                          onClick={() => setReviewData({...reviewData, estrellasComida: star})}
                          className="p-1 transition-transform hover:scale-110"
                        >
                          <Star size={26} className={reviewData.estrellasComida >= star ? "text-amber-400 fill-amber-400" : "text-gray-200"} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-black text-[#173D34]/70 uppercase ml-1">Comentario (Opcional)</label>
                    <textarea 
                      rows={3} 
                      value={reviewData.comentario} 
                      onChange={e => setReviewData({...reviewData, comentario: e.target.value})} 
                      className="w-full bg-white border border-[#58CFC5]/40 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#E84A2A] transition-colors resize-none mt-1" 
                      placeholder="Cuéntanos más sobre tu plato favorito o sugerencia..." 
                    />
                  </div>
                  
                  <button disabled={isSubmittingReview} type="submit" className="w-full bg-[#E84A2A] text-white py-3 rounded-xl font-black text-sm shadow-md shadow-[#E84A2A]/20 mt-1 disabled:opacity-70 flex justify-center items-center uppercase tracking-wider">
                    {isSubmittingReview ? <Loader2 size={18} className="animate-spin" /> : "Enviar Reseña"}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
