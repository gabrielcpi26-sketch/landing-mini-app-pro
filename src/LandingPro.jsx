import React, { useEffect } from "react";

const LOGO_URL = "/logo.png";
const DEMO_URL = "/nubias-demo.jpg";
const AVATAR_URL = "/avatar.mp4";

const WHATSAPP_NUMBER = "524872586302";
const WHATSAPP_MESSAGE =
  "Hola Diana, quiero activar mi mini-app para mi restaurante y agendar una demo.";
const whatsapp = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

const demoMenuURL = "/?view=cliente&rest=nubia-s-snack";

const CASES = [
  {
    nombre: "Nubia's Snack",
    resultado: "+27% más pedidos organizados",
    detalle:
      "Antes recibían mensajes confusos. Ahora cada pedido llega como ticket listo para cocina.",
  },
  {
    nombre: "Taquería El Camino",
    resultado: "+32% ventas en fines de semana",
    detalle:
      "Implementaron la mini-app y ahora en horas pico no pierden pedidos por WhatsApp.",
  },
  {
    nombre: "Café La Terraza",
    resultado: "0 errores en cocina",
    detalle:
      "Cada bebida y extra llega detallado. El cliente recibe su orden exactamente como la pidió.",
  },
];

const styles = `
  @keyframes fadeUp {
    from { opacity:0; transform:translateY(20px); }
    to { opacity:1; transform:translateY(0); }
  }

  @keyframes float {
    0% { transform: translateY(0px); }
    50% { transform: translateY(-8px); }
    100% { transform: translateY(0px); }
  }

  @keyframes gridMove {
    0% { background-position: 0 0; }
    100% { background-position: 100px 100px; }
  }

  .parallax-img:hover {
    transform: scale(1.03) rotateX(4deg) rotateY(4deg);
  }

  .float {
    animation: float 3s ease-in-out infinite;
  }

  .hero-layout {
    display: flex;
    flex-direction: column;
    gap: 28px;
  }

  .hero-text {
    text-align: center;
  }

  .hero-avatar {
    max-width: 420px;
    margin: 0 auto;
  }

  @media (min-width: 900px) {
    .hero-layout {
      flex-direction: row;
      align-items: center;
    }
    .hero-text {
      text-align: left;
    }
    .hero-avatar {
      margin: 0;
    }
  }
`;

function LandingPro() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <style>{styles}</style>

      <div
        style={{
          minHeight: "100vh",
          background: "#0b0b0c",
          color: "white",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            animation: "gridMove 18s linear infinite",
          }}
        />

        <header
          style={{
            position: "sticky",
            top: 0,
            backdropFilter: "blur(14px)",
            background: "rgba(0,0,0,0.45)",
            zIndex: 50,
            borderBottom: "1px solid #222",
            padding: "14px 20px",
          }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <img
                src={LOGO_URL}
                alt="logo"
                style={{ width: 42, height: 42, objectFit: "contain" }}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <div style={{ fontSize: 16, fontWeight: 600 }}>Mini-App PRO</div>
            </div>

            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              style={{
                padding: "9px 18px",
                borderRadius: 999,
                border: "1px solid #22c55e",
                color: "#22c55e",
                textDecoration: "none",
                fontSize: 13,
              }}
            >
              Hablar por WhatsApp
            </a>
          </div>
        </header>

        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
            textAlign: "center",
            fontSize: 12,
            padding: "8px 0",
            opacity: 0.8,
          }}
        >
          ✔ Mini-app lista en 24 horas · ✔ Sin comisiones por pedido · ✔ Soporte
          directo con Diana
        </div>

        <section
          style={{
            maxWidth: 1150,
            margin: "60px auto",
            padding: "0 20px",
            position: "relative",
            zIndex: 2,
          }}
        >
          <div className="hero-layout">
            <div className="hero-text">
              <h1
                style={{
                  fontSize: 40,
                  fontWeight: 800,
                  lineHeight: 1.2,
                  marginBottom: 20,
                  animation: "fadeUp 1s ease forwards",
                  opacity: 0,
                }}
              >
                Tu restaurante merece tecnología de verdad.
                <br />
                <span style={{ color: "#22c55e" }}>
                  Y empieza a vender más HOY.
                </span>
              </h1>

              <p
                style={{
                  color: "#ccc",
                  maxWidth: 650,
                  margin: "0 auto 24px",
                  fontSize: 17,
                  animation: "fadeUp 1.4s ease forwards",
                  opacity: 0,
                }}
              >
                Tu mini-app toma pedidos sola, genera tickets automáticos y te
                los manda directo a WhatsApp. Sin comisiones. Sin apps
                intermedias. Sin complicaciones.
              </p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: 12,
                  flexWrap: "wrap",
                }}
              >
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    padding: "14px 26px",
                    background: "#22c55e",
                    color: "black",
                    fontSize: 16,
                    borderRadius: 999,
                    fontWeight: 700,
                    textDecoration: "none",
                  }}
                >
                  🚀 Activar mi mini-app hoy
                </a>

                <a
                  href={demoMenuURL}
                  style={{
                    padding: "14px 26px",
                    borderRadius: 999,
                    border: "1px solid #444",
                    fontSize: 15,
                    textDecoration: "none",
                    color: "white",
                  }}
                >
                  Ver demo real
                </a>
              </div>
            </div>

            <div className="hero-avatar">
              <h2
                style={{
                  fontSize: 20,
                  fontWeight: 600,
                  marginBottom: 6,
                  marginTop: 10,
                  textAlign: "left",
                }}
              >
                Tu anfitriona digital
              </h2>
              <p
                style={{
                  color: "#aaa",
                  fontSize: 13,
                  marginBottom: 8,
                  textAlign: "left",
                }}
              >
                Te explico en 30 segundos cómo tu mini-app puede aumentar tus
                ventas desde hoy.
              </p>
              <video
                src={AVATAR_URL}
                controls
                style={{
                  width: "100%",
                  borderRadius: 20,
                  marginTop: 4,
                  boxShadow: "0 18px 40px rgba(0,0,0,0.7)",
                }}
              />
            </div>
          </div>
        </section>

        <section
          style={{ textAlign: "center", zIndex: 2, position: "relative" }}
        >
          <div
            className="float parallax-img"
            style={{
              width: 270,
              margin: "auto",
              padding: 14,
              borderRadius: 30,
              background: "#111",
              border: "1px solid #333",
              transition: "0.4s",
            }}
          >
            <img
              src={DEMO_URL}
              alt="demo mini-app"
              style={{ width: "100%", borderRadius: 22 }}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
        </section>

        <section
          style={{
            maxWidth: 1100,
            position: "relative",
            zIndex: 2,
            margin: "30px auto",
            padding: "0 20px",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16 }}>
            Restaurantes que ya confían en Mini-App PRO
          </h2>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: 22,
              opacity: 0.85,
            }}
          >
            <div
              style={{
                background: "#111",
                padding: "10px 18px",
                borderRadius: 12,
                border: "1px solid #222",
              }}
            >
              Nubia's Snack
            </div>
            <div
              style={{
                background: "#111",
                padding: "10px 18px",
                borderRadius: 12,
                border: "1px solid #222",
              }}
            >
              Taquería El Camino
            </div>
            <div
              style={{
                background: "#111",
                padding: "10px 18px",
                borderRadius: 12,
                border: "1px solid #222",
              }}
            >
              Café La Terraza
            </div>
            <div
              style={{
                background: "#111",
                padding: "10px 18px",
                borderRadius: 12,
                border: "1px solid #222",
              }}
            >
              Don Beto Burgers
            </div>
          </div>
        </section>

        <div
          style={{
            maxWidth: 900,
            margin: "30px auto 10px",
            padding: "10px 20px",
            textAlign: "center",
            fontSize: 14,
            color: "#d1d5db",
            background: "#111",
            borderRadius: 14,
            border: "1px solid #222",
            opacity: 0.9,
          }}
        >
          ⭐ Más de <strong>58 negocios</strong> ya usan Mini-App PRO para vender más.
        </div>

        <section
          style={{
            maxWidth: 1100,
            margin: "40px auto",
            padding: "0 20px",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 14 }}>
            ¿Es seguro activar tu mini-app?
          </h2>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 12,
              maxWidth: 700,
              margin: "0 auto",
              background: "#111",
              borderRadius: 18,
              border: "1px solid #222",
              padding: 20,
              fontSize: 14,
              color: "#e5e7eb",
            }}
          >
            <div>
              ✔ Pagas <strong>solo cuando tengas tu mini-app funcionando.</strong>
            </div>
            <div>
              ✔ Entrega garantizada en <strong>menos de 24 horas.</strong>
            </div>
            <div>
              ✔ Comunicación y soporte <strong>directo conmigo por WhatsApp.</strong>
            </div>
          </div>
        </section>

        <section
          style={{ maxWidth: 1100, margin: "40px auto", padding: "0 20px" }}
        >
          <h2 style={{ fontSize: 26, fontWeight: 700, marginBottom: 20 }}>
            Casos reales de negocios como el tuyo
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 20,
            }}
          >
            {CASES.map((c, i) => (
              <div
                key={i}
                style={{
                  padding: 18,
                  borderRadius: 16,
                  background: "#111",
                  border: "1px solid #222",
                  animation: "fadeUp 1s ease forwards",
                  opacity: 0,
                }}
              >
                <div style={{ fontSize: 13, color: "#9ca3af" }}>{c.nombre}</div>
                <div
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    margin: "4px 0 6px",
                  }}
                >
                  {c.resultado}
                </div>
                <p style={{ color: "#aaa", fontSize: 13 }}>{c.detalle}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          style={{
            maxWidth: 1100,
            position: "relative",
            zIndex: 2,
            margin: "0 auto 48px",
            padding: 26,
            background: "linear-gradient(135deg,#022c22,#020617,#022c22)",
            borderRadius: 22,
            border: "1px solid #22c55e55",
          }}
        >
          <div
            style={{ fontSize: 12, color: "#bbf7d0", marginBottom: 6 }}
          >
            Lanzamiento especial · Solo 7 restaurantes por ciudad
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              margin: "10px 0 18px",
            }}
          >
            <div
              style={{
                background: "#033",
                padding: "6px 14px",
                borderRadius: 999,
                border: "1px solid #044",
                fontSize: 12,
                color: "#22c55e",
              }}
            >
              🛡 Garantía 24h
            </div>
            <div
              style={{
                background: "#033",
                padding: "6px 14px",
                borderRadius: 999,
                border: "1px solid #044",
                fontSize: 12,
                color: "#22c55e",
              }}
            >
              💸 Pago después de entrega
            </div>
            <div
              style={{
                background: "#033",
                padding: "6px 14px",
                borderRadius: 999,
                border: "1px solid #044",
                fontSize: 12,
                color: "#22c55e",
              }}
            >
              📞 Soporte directo
            </div>
          </div>

          <h2 style={{ margin: 0, marginBottom: 6 }}>Plan Restaurante Local</h2>

          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 8,
              marginBottom: 2,
            }}
          >
            <span
              style={{
                fontSize: 16,
                color: "#ef4444",
                textDecoration: "line-through",
                opacity: 0.8,
              }}
            >
              $499
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 8,
              marginBottom: 8,
            }}
          >
            <span style={{ fontSize: 32, fontWeight: 800 }}>$299</span>
            <span style={{ fontSize: 14, color: "#bbf7d0" }}>MXN / mes</span>
          </div>

          <div
            style={{
              fontSize: 12,
              color: "#bbf7d0",
              marginBottom: 10,
            }}
          >
            🔒 Precio congelado de por vida si contratas hoy.
          </div>

          <p style={{ fontSize: 13, color: "#e5e7eb", marginBottom: 12 }}>
            Sin comisiones por pedido. Sin contrato forzoso. Tu mini-app lista en
            menos de 24 horas.
          </p>

          <ul
            style={{
              margin: 0,
              paddingLeft: 18,
              fontSize: 13,
              color: "#e5e7eb",
              display: "flex",
              flexDirection: "column",
              gap: 6,
              marginBottom: 14,
            }}
          >
            <li>Menú digital ilimitado con fotos y descripciones.</li>
            <li>Pedidos automáticos por WhatsApp con ticket listo para cocina.</li>
            <li>Reportes básicos de ventas (día, semana y mes).</li>
            <li>QR del menú y opción de QR por mesa.</li>
            <li>Soporte directo con Diana para ajustes y mejoras.</li>
          </ul>

          <div
            style={{
              fontSize: 12,
              color: "#bbf7d0",
              marginBottom: 14,
            }}
          >
            🎁 <strong>Bonos de lanzamiento:</strong> instalación guiada, asesoría de menú
            para aumentar ticket promedio y plantilla de mensaje para tus
            clientes.
          </div>

          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            style={{
              padding: "12px 22px",
              borderRadius: 999,
              background: "#22c55e",
              color: "#022c22",
              fontWeight: 700,
              fontSize: 15,
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            Reservar uno de los 7 lugares
          </a>
        </section>

        <section
          style={{
            maxWidth: 1100,
            position: "relative",
            zIndex: 2,
            margin: "60px auto",
            padding: 26,
            background: "#111",
            borderRadius: 20,
            border: "1px solid #22c55e33",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontSize: 24 }}>¿Lista para vender más HOY?</h2>
          <p
            style={{ color: "#aaa", maxWidth: 500, margin: "12px auto" }}
          >
            Mándame tu logo y tu menú y te preparo una demo personalizada que
            puedes mandar por WhatsApp a tus clientes.
          </p>

          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            style={{
              padding: "14px 26px",
              background: "#22c55e",
              color: "black",
              borderRadius: 999,
              fontWeight: 700,
              textDecoration: "none",
              fontSize: 16,
              display: "inline-block",
              marginTop: 8,
            }}
          >
            Enviar mi menú por WhatsApp
          </a>
        </section>
      </div>
    </>
  );
}

export default LandingPro;
