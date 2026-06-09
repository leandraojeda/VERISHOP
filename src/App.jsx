import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  BadgePercent,
  BadgeAlert,
  Bell,
  Building2,
  BadgeCheck,
  Heart,
  LockKeyhole,
  Mail,
  MessageCircle,
  Mic,
  PackageCheck,
  Phone,
  Play,
  Search,
  Send,
  ShoppingBag,
  Sparkles,
  Star,
  StopCircle,
  Truck,
  UserRound,
  Video,
  WalletCards
} from "lucide-react";
import "./styles.css";

const products = [
  {
    owner: "AmiguMaya",
    name: "Kit amigurumi conejo",
    tag: "Artesania",
    price: 29.99,
    oldPrice: 44.99,
    rating: 4.8,
    sold: "2.1k",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80"
  },
  {
    owner: "Luna Joyeria",
    name: "Collar estrella plata",
    tag: "Accesorios",
    price: 18.5,
    oldPrice: 32.0,
    rating: 4.7,
    sold: "980",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80"
  },
  {
    owner: "Candle Nest",
    name: "Vela aromatica vainilla",
    tag: "Decoracion",
    price: 36.75,
    oldPrice: 59.9,
    rating: 4.9,
    sold: "4.4k",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Burning_candle.jpg"
  },
  {
    owner: "Nova Tech",
    name: "Audifonos bluetooth",
    tag: "Tecnologia",
    price: 24.0,
    oldPrice: 39.5,
    rating: 4.6,
    sold: "713",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80"
  },
  {
    owner: "Moka Corner",
    name: "Cappuccino artesanal",
    tag: "Cafe",
    price: 12.0,
    oldPrice: 16.0,
    rating: 4.9,
    sold: "1.6k",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Coffee_shop_%2851408223215%29.jpg"
  },
  {
    owner: "Vale Store",
    name: "Mochila urbana 18L",
    tag: "Moda",
    price: 24.0,
    oldPrice: 39.5,
    rating: 4.6,
    sold: "713",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80"
  }
];

const catalogProductSeeds = [
  ["Artesania", "Set tejido mini", "Amigurumi", "AmiguMaya"],
  ["Artesania", "Bolso tejido", "Hecho a mano", "AmiguMaya"],
  ["Artesania", "Llavero conejito", "Detalle", "AmiguMaya"],
  ["Accesorios", "Aretes luna", "Brillo", "Luna Joyeria"],
  ["Accesorios", "Anillo acero", "Minimal", "Luna Joyeria"],
  ["Accesorios", "Pulsera fina", "Delicado", "Luna Joyeria"],
  ["Decoracion", "Vela canela", "Hogar", "Candle Nest"],
  ["Decoracion", "Difusor floral", "Relax", "Candle Nest"],
  ["Decoracion", "Lampara calida", "Ambiente", "Candle Nest"],
  ["Tecnologia", "Audifonos pro", "Audio", "Nova Tech"],
  ["Tecnologia", "Mouse ergonomico", "Accesorio", "Nova Tech"],
  ["Tecnologia", "Teclado mecanico", "Gaming", "Nova Tech"],
  ["Cafe", "Cold brew", "Bebida", "Moka Corner"],
  ["Cafe", "Granos premium", "Seleccion", "Moka Corner"],
  ["Cafe", "Vaso termico", "Cafe", "Moka Corner"],
  ["Moda", "Camisa oversize", "Ropa", "Vale Store"],
  ["Moda", "Pantalon cargo", "Ropa", "Vale Store"],
  ["Moda", "Bolso urbano", "Ropa", "Vale Store"]
];

const catalogExtras = Array.from({ length: 32 }, (_, index) => {
  const seed = catalogProductSeeds[index % catalogProductSeeds.length];
  const [tag, name, subtitle, owner] = seed;
  const price = 12 + ((index * 3) % 27) + (index % 2 ? 0.5 : 0);
  const oldPrice = price + 11 + (index % 5);
  const imageIndex = (index % 12) + 1;
  return {
    owner,
    name: `${name} ${index + 1}`,
    tag,
    subtitle,
    price,
    oldPrice,
    rating: 4.5 + (index % 5) * 0.1,
    sold: `${420 + index * 17}`,
    image: `https://picsum.photos/seed/verishop-${imageIndex}/900/900`
  };
});

const catalogProducts = [
  ...products.map((product) => ({ ...product, subtitle: "Destacado" })),
  ...catalogExtras
];

const catalogTypes = ["Todo", ...new Set(catalogProducts.map((product) => product.tag))];

const baseComments = [
  ["Luna", "Ese outfit esta en oferta?"],
  ["Marco", "Quiero ver la prenda en detalle"],
  ["Nati", "Ya agregue el set al carrito"],
  ["Alex", "Envian a todo el pais?"]
];

const storefronts = [
  {
    name: "AmiguMaya",
    city: "La Paz",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "Luna Joyeria",
    city: "Santa Cruz",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "Candle Nest",
    city: "Sucre",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Burning_candle.jpg"
  },
  {
    name: "Nova Tech",
    city: "Cochabamba",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "Moka Corner",
    city: "Tarija",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Coffee_shop_%2851408223215%29.jpg"
  },
  {
    name: "Vale Store",
    city: "El Alto",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80"
  }
];

const verifiedStores = [
  {
    name: "AmiguMaya",
    city: "La Paz",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "Luna Joyeria",
    city: "Santa Cruz",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "Candle Nest",
    city: "Sucre",
    verified: true,
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Burning_candle.jpg"
  },
  {
    name: "Nova Tech",
    city: "Cochabamba",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name: "Moka Corner",
    city: "Tarija",
    verified: true,
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Coffee_shop_%2851408223215%29.jpg"
  }
];

const liveRails = [
  {
    title: "Moda urbana live",
    badge: "Ropa",
    viewers: "12.8k",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
    video: "/videos/live.mp4"
  },
  {
    title: "Streetwear live",
    badge: "Ropa",
    viewers: "9.1k",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
    video: "/videos/live2.mp4"
  },
  {
    title: "Outfit casual live",
    badge: "Ropa",
    viewers: "6.1k",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80",
    video: "/videos/live.mp4"
  },
  {
    title: "Noche elegante live",
    badge: "Ropa",
    viewers: "9.4k",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
    video: "/videos/live2.mp4"
  }
];

const orderTimeline = [
  { step: "Pedido creado", status: "Completado" },
  { step: "Preparando", status: "En proceso" },
  { step: "En ruta", status: "Pendiente" },
  { step: "Entregado", status: "Pendiente" }
];

function App() {
  const [isLive, setIsLive] = useState(true);
  const [cart, setCart] = useState(0);
  const [likes, setLikes] = useState(318);
  const [messages, setMessages] = useState(baseComments);
  const [chatText, setChatText] = useState("");
  const [authMode, setAuthMode] = useState(null);
  const [accountType, setAccountType] = useState("comprador");
  const [signedAccount, setSignedAccount] = useState(null);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState("Pendiente");
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [deliveryStatus, setDeliveryStatus] = useState("Preparando");
  const [activeLiveIndex, setActiveLiveIndex] = useState(0);
  const [selectedCatalogType, setSelectedCatalogType] = useState("Todo");
  const liveRailRef = useRef(null);
  const [authData, setAuthData] = useState({
    name: "",
    email: "",
    password: "",
    businessName: "",
    businessCategory: "",
    city: "",
    phone: "",
    description: ""
  });

  const viewers = useMemo(() => (isLive ? "12.8k" : "0"), [isLive]);
  const activeLive = liveRails[activeLiveIndex];
  const filteredCatalog = useMemo(
    () =>
      selectedCatalogType === "Todo"
        ? catalogProducts
        : catalogProducts.filter((product) => product.tag === selectedCatalogType),
    [selectedCatalogType]
  );
  const sellerProducts = useMemo(() => {
    if (!signedAccount || signedAccount.type !== "vendedor") return [];
    const matchesBusiness = catalogProducts.filter(
      (product) => product.owner.toLowerCase() === signedAccount.businessName?.toLowerCase()
    );
    return matchesBusiness.length > 0 ? matchesBusiness : filteredCatalog.slice(0, 6);
  }, [signedAccount, filteredCatalog]);
  const currentLiveComments = [
    [
      ["Sofi", "Ese conjunto deportivo esta brutal"],
      ["Martin", "Quiero ver la falda en detalle"],
      ["Andrea", "Tienen talla M y L?"],
      ["Dani", "Me gusta el color beige"]
    ],
    [
      ["Lili", "Ese hoodie me queda perfecto"],
      ["Joaco", "Quiero ver las mangas"],
      ["Nora", "Hay descuento por 2 prendas?"],
      ["Pao", "Lo quiero en negro"]
    ]
  ][activeLiveIndex % 2];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveLiveIndex((current) => (current + 1) % liveRails.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const rail = liveRailRef.current;
    const cards = rail?.querySelectorAll(".live-rail-card");
    const card = cards?.[activeLiveIndex];
    card?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [activeLiveIndex]);

  function addToCart() {
    setCart((current) => current + 1);
  }

  function toggleLive() {
    setIsLive((current) => !current);
  }

  function openAuth(mode) {
    setAuthMode(mode);
  }

  function closeAuth() {
    setAuthMode(null);
  }

  function signOut() {
    setSignedAccount(null);
  }

  function sendChatMessage() {
    const value = chatText.trim();
    if (!value) return;
    setMessages((current) => [["Tu", value], ...current].slice(0, 12));
    setChatText("");
  }

  function submitAuth() {
    const baseAccount = {
      type: accountType,
      name: authData.name || (accountType === "comprador" ? "Comprador" : "Vendedor"),
      email: authData.email || "sin-correo@verishop.local"
    };

    const account =
      accountType === "vendedor"
        ? {
            ...baseAccount,
            businessName: authData.businessName || "Mi emprendimiento",
            businessCategory: authData.businessCategory || "Categoria por definir",
            city: authData.city || "Ciudad",
            phone: authData.phone || "",
            description: authData.description || ""
          }
        : baseAccount;

    setSignedAccount(account);
    closeAuth();
  }

  function openPayment() {
    setPaymentOpen(true);
    setPaymentStatus("Escanea el QR para pagar");
  }

  function openOrders() {
    setOrdersOpen(true);
  }

  function closeOrders() {
    setOrdersOpen(false);
  }

  function simulatePayment() {
    setPaymentStatus("Pago enviado. Verificando...");
    window.setTimeout(() => {
      setPaymentStatus("Pago confirmado. Pedido creado.");
    }, 1800);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="logo-mark">
            <ShoppingBag size={22} />
          </span>
          <div>
            <strong>Verishop</strong>
            <small>Tienda en vivo</small>
          </div>
        </div>

        <label className="search">
          <Search size={18} />
          <input placeholder="Buscar productos, lives o cupones" />
        </label>

        <nav className="top-actions" aria-label="Acciones">
          {signedAccount && (
            <div className="welcome-pill">
              Bienvenido, <strong>{signedAccount.name}</strong>
            </div>
          )}
          {signedAccount ? (
            <button className="primary-mini" onClick={signOut}>
              <UserRound size={19} />
              Salir
            </button>
          ) : (
            <>
              <button onClick={() => openAuth("login")}>
                <UserRound size={19} />
                Iniciar sesion
              </button>
              <button className="primary-mini" onClick={() => openAuth("register")}>
                Registrarse
              </button>
            </>
          )}
          <button title="Notificaciones">
            <Bell size={19} />
          </button>
          <button title="Mis compras" onClick={openOrders}>
            <BadgeAlert size={19} />
            Mis compras
          </button>
          <button title="Carrito" className="cart-button" onClick={openPayment}>
            <ShoppingBag size={19} />
            <span>{cart}</span>
          </button>
        </nav>
      </header>

      <section className="live-layout">
        <div className="stream-panel">
          <div className="stream-video">
            <video
              className="hero-video"
              autoPlay
              loop
              muted
              playsInline
              poster="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=80"
              key={activeLive.video}
            >
              <source src={activeLive.video} type="video/mp4" />
            </video>
            <div className="video-shade" />
            <div className={`live-badge ${isLive ? "on" : ""}`}>
              <span />
              {isLive ? "EN VIVO" : "OFFLINE"}
            </div>
            <div className="viewer-pill">
              <Video size={16} />
              {viewers} mirando
            </div>
            <div className="host-card">
              <span className="host-avatar">V</span>
              <div>
                <strong>Verishop Live</strong>
                <small>Ofertas flash y productos virales</small>
              </div>
            </div>
            <div className="stream-copy">
              <h1>Verishop</h1>
              <div className="hero-inline-copy">
                <span className="live-chip">Compra en vivo</span>
                <small>Explora, conversa y compra desde la misma pantalla.</small>
              </div>
            </div>
          </div>

        </div>

        <aside className="chat-panel">
          <div className="panel-title">
            <MessageCircle size={19} />
            Chat en vivo - {activeLive?.title}
          </div>
          <div className="chat-list">
            {currentLiveComments.map(([name, text], index) => (
              <div className="comment" key={`${name}-${index}`}>
                <strong>{name}</strong>
                <span>{text}</span>
              </div>
            ))}
          </div>
          <div className="chat-compose">
            <input
              placeholder={`Escribe en ${activeLive?.badge.toLowerCase()}`}
              value={chatText}
              onChange={(e) => setChatText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendChatMessage();
              }}
            />
            <button className="primary" onClick={sendChatMessage}>
              <Send size={16} />
            </button>
          </div>
          <div className="coupon-box">
            <BadgePercent size={22} />
            <div>
              <strong>Cupon LIVE15</strong>
              <span>15% menos en compras durante el streaming.</span>
            </div>
          </div>
        </aside>
      </section>

      <section className="store-scroll">
        <div className="section-heading compact">
          <div>
            <span className="eyebrow">
              <Sparkles size={16} />
              Emprendimientos verificados
            </span>
            <h2>Desliza las tiendas verificadas</h2>
          </div>
        </div>
        <div className="store-rail">
          {verifiedStores.map((store) => (
            <article className="store-rail-card verified" key={store.name}>
              <img src={store.image} alt={store.name} />
              <div className="store-rail-copy">
                <div className="verified-pill">
                  <BadgeCheck size={15} />
                  Verificada
                </div>
                <strong>{store.name}</strong>
                <span>{store.city}</span>
                <small>Verificada</small>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="shop-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              <Sparkles size={16} />
              Catalogo
            </span>
            <h2>Explora productos por tipo</h2>
          </div>
          <div className="delivery">
            <Truck size={18} />
            Envio rapido
          </div>
        </div>

        <div className="catalog-toolbar">
          <div className="catalog-selector">
            {catalogTypes.map((type) => (
              <button
                key={type}
                className={selectedCatalogType === type ? "tab active" : "tab"}
                onClick={() => setSelectedCatalogType(type)}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="product-grid">
          {filteredCatalog.map((product) => (
            <article className="product-card" key={product.name}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <span>{product.tag}</span>
              </div>
              <div className="product-info">
                <small className="seller-badge">{product.owner}</small>
                <h3>{product.name}</h3>
                <span className="product-subtitle">{product.subtitle}</span>
                <div className="rating">
                  <Star size={16} fill="currentColor" />
                  {product.rating}
                  <span>{product.sold} vendidos</span>
                </div>
                <div className="price-row">
                  <strong>${product.price.toFixed(2)}</strong>
                  <s>${product.oldPrice.toFixed(2)}</s>
                </div>
                <button onClick={addToCart}>
                  <PackageCheck size={18} />
                  Agregar
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {signedAccount?.type === "vendedor" && (
        <section className="seller-dashboard">
          <div className="section-heading compact">
            <div>
              <span className="eyebrow">
                <BadgeCheck size={16} />
                Panel de vendedor
              </span>
              <h2>Tus productos y tu live</h2>
            </div>
            <div className="delivery">Solo para vendedores</div>
          </div>

          <div className="seller-layout">
            <div className="seller-live-card">
              <div className="seller-live-header">
                <div>
                  <strong>Inicio de live</strong>
                  <span>Arranca tu transmision cuando quieras</span>
                </div>
                <button className="primary" onClick={toggleLive}>
                  {isLive ? <StopCircle size={18} /> : <Play size={18} />}
                  {isLive ? "Detener live" : "Iniciar live"}
                </button>
              </div>
              <div className="seller-live-preview">
                <video autoPlay loop muted playsInline className="seller-live-video" key={activeLive.video}>
                  <source src={activeLive.video} type="video/mp4" />
                </video>
                <div className="seller-live-copy">
                  <span className="live-chip">Tu espacio de venta</span>
                  <strong>{signedAccount.businessName}</strong>
                  <small>{signedAccount.businessCategory}</small>
                </div>
              </div>
            </div>

            <div className="seller-products-card">
              <div className="seller-products-head">
                <strong>Tus productos</strong>
                <span>{sellerProducts.length} visibles</span>
              </div>
              <div className="seller-products-list">
                {sellerProducts.map((product) => (
                  <article className="seller-product-row" key={product.name}>
                    <img src={product.image} alt={product.name} />
                    <div>
                      <strong>{product.name}</strong>
                      <span>{product.tag}</span>
                    </div>
                    <button onClick={addToCart}>
                      <PackageCheck size={16} />
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="benefit-strip" aria-label="Beneficios">
        <div>
          <WalletCards size={21} />
          Pagos seguros
        </div>
        <div>
          <Truck size={21} />
          Seguimiento de pedidos
        </div>
        <div>
          <BadgePercent size={21} />
          Ofertas flash
        </div>
      </section>

      {authMode && (
        <div className="auth-backdrop" onClick={closeAuth}>
          <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
            <div className="auth-head">
              <div>
                <p className="eyebrow">Verishop Access</p>
                <h2>{authMode === "login" ? "Iniciar sesion" : "Registrarse"}</h2>
              </div>
              <button className="ghost" onClick={closeAuth}>
                Cerrar
              </button>
            </div>

            <div className="auth-switch">
              <button
                className={accountType === "comprador" ? "tab active" : "tab"}
                onClick={() => setAccountType("comprador")}
              >
                Comprador
              </button>
              <button
                className={accountType === "vendedor" ? "tab active" : "tab"}
                onClick={() => setAccountType("vendedor")}
              >
                Vendedor
              </button>
            </div>

            <div className="auth-summary">
              {accountType === "vendedor" ? (
                <>
                  <strong>Perfil vendedor</strong>
                  <span>Acceso a productos, live y datos del negocio.</span>
                </>
              ) : (
                <>
                  <strong>Perfil comprador</strong>
                  <span>Compra, sigue pedidos y usa el carrito.</span>
                </>
              )}
            </div>

            <div className="form-grid">
              <div className="field">
                <UserRound size={16} />
                <input
                  placeholder="Nombre completo"
                  value={authData.name}
                  onChange={(e) => setAuthData((current) => ({ ...current, name: e.target.value }))}
                />
              </div>
              <div className="field">
                <Mail size={16} />
                <input
                  placeholder="Correo electronico"
                  value={authData.email}
                  onChange={(e) => setAuthData((current) => ({ ...current, email: e.target.value }))}
                />
              </div>
              <div className="field">
                <LockKeyhole size={16} />
                <input
                  placeholder="Contraseña"
                  type="password"
                  value={authData.password}
                  onChange={(e) => setAuthData((current) => ({ ...current, password: e.target.value }))}
                />
              </div>

              {accountType === "vendedor" && (
                <>
                  <div className="seller-hint">
                    <BadgeCheck size={16} />
                    Completa estos datos para habilitar tu panel de venta.
                  </div>
                  <div className="field">
                    <Building2 size={16} />
                    <input
                      placeholder="Nombre del negocio"
                      value={authData.businessName}
                      onChange={(e) =>
                        setAuthData((current) => ({ ...current, businessName: e.target.value }))
                      }
                    />
                  </div>
                  <div className="field">
                    <Sparkles size={16} />
                    <input
                      placeholder="Categoria del negocio"
                      value={authData.businessCategory}
                      onChange={(e) =>
                        setAuthData((current) => ({ ...current, businessCategory: e.target.value }))
                      }
                    />
                  </div>
                  <div className="field">
                    <Building2 size={16} />
                    <input
                      placeholder="Ciudad"
                      value={authData.city}
                      onChange={(e) => setAuthData((current) => ({ ...current, city: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <Phone size={16} />
                    <input
                      placeholder="Telefono"
                      value={authData.phone}
                      onChange={(e) => setAuthData((current) => ({ ...current, phone: e.target.value }))}
                    />
                  </div>
                  <textarea
                    rows="4"
                    placeholder="Describe tu negocio"
                    value={authData.description}
                    onChange={(e) =>
                      setAuthData((current) => ({ ...current, description: e.target.value }))
                    }
                  />
                  <div className="seller-form-preview">
                    <strong>Lo que veras al entrar</strong>
                    <span>Tu panel mostrara productos, live y acciones del negocio.</span>
                  </div>
                </>
              )}
            </div>

            <div className="auth-actions">
              <button className="primary" onClick={submitAuth}>
                {authMode === "login" ? "Entrar" : "Crear cuenta"}
              </button>
              <button className="secondary" onClick={closeAuth}>
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {paymentOpen && (
        <div className="auth-backdrop" onClick={() => setPaymentOpen(false)}>
          <div className="auth-modal payment-modal" onClick={(e) => e.stopPropagation()}>
            <div className="auth-head">
              <div>
                <p className="eyebrow">Pago simulado</p>
                <h2>Escanea el QR</h2>
              </div>
              <button className="ghost" onClick={() => setPaymentOpen(false)}>
                Cerrar
              </button>
            </div>

            <div className="payment-grid">
              <div className="payment-qr">
                <img src="/images/qr.png" alt="QR de pago simulado" />
                <strong>QR BNB</strong>
                <span>Paga tu pedido de forma visual dentro del prototipo.</span>
              </div>
              <div className="payment-info">
                <div className="payment-line">
                  <span>Monto</span>
                  <strong>$29.99</strong>
                </div>
                <div className="payment-line">
                  <span>Estado</span>
                  <strong>{paymentStatus}</strong>
                </div>
                <button className="primary" onClick={simulatePayment}>
                  Confirmar pago simulado
                </button>
                <button className="secondary" onClick={() => setPaymentOpen(false)}>
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {ordersOpen && (
        <div className="auth-backdrop" onClick={closeOrders}>
          <div className="auth-modal payment-modal" onClick={(e) => e.stopPropagation()}>
            <div className="auth-head">
              <div>
                <p className="eyebrow">Mis compras</p>
                <h2>Seguimiento del pedido</h2>
              </div>
              <button className="ghost" onClick={closeOrders}>
                Cerrar
              </button>
            </div>

            <div className="tracking-grid">
              <div className="tracking-card">
                <strong>Plazo de entrega</strong>
                <span>Entrega estimada: 24 - 72 horas</span>
                <div className="tracking-status">
                  <BadgeAlert size={16} />
                  Estado actual: {deliveryStatus}
                </div>
                <button className="primary" onClick={() => setDeliveryStatus("En ruta")}>
                  Marcar en ruta
                </button>
              </div>

              <div className="tracking-card">
                <strong>Linea de seguimiento</strong>
                <div className="tracking-steps">
                  {orderTimeline.map((item) => (
                    <div className="tracking-step" key={item.step}>
                      <span>{item.step}</span>
                      <strong>{item.status}</strong>
                    </div>
                  ))}
                </div>
                <button
                  className="secondary"
                  onClick={() => setDeliveryStatus("Retrasado. Reembolso disponible")}
                >
                  Solicitar reembolso
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default App;
