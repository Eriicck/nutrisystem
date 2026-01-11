import React, { useState, useEffect, useRef } from 'react';

// ==========================================
// 1. DATOS DE LA DIETA (DATA)
// ==========================================
const dietData = {
  men: {
    title: "HOMBRE",
    subtitle: "2400 kcal | Recomposición",
    menu: [
      { 
        day: "LUNES", 
        meals: [
          "3 Huevos (18g P) + 2 Pan Integral (30g C) + 1 Banana (20g C)", 
          "220g Pollo (50g P) + 100g Arroz (78g C) + Brócoli (Fibra)", 
          "200g Yogurt (10g P) + 50g Avena (30g C) + Manzana", 
          "200g Carne Magra (45g P) + 250g Papa (40g C) + Ensalada Verde"
        ] 
      },
      { 
        day: "MARTES", 
        meals: [
          "3 Huevos Revueltos (18g P) + 50g Queso Light + Pan (30g C)", 
          "200g Carne Molida (40g P) + 100g Fideos (75g C) + Salsa", 
          "1 Lata Atún (25g P) + 4 Galletas Arroz (24g C) + Naranja", 
          "220g Pollo (50g P) + 200g Batata (40g C) + 1/2 Palta (Grasas)"
        ] 
      },
      { 
        day: "MIÉRCOLES", 
        meals: [
          "Tortilla: 3 Huevos (18g P) + 60g Avena (35g C) + Frutillas", 
          "220g Cerdo Magro (48g P) + 250g Papa (40g C) + Aceite Oliva", 
          "2 Huevos Duros (12g P) + Banana (20g C) + 30g Nueces", 
          "200g Pollo (44g P) + 80g Lentejas (48g C) + Vegetales"
        ] 
      },
      { 
        day: "JUEVES", 
        meals: [
          "3 Huevos (18g P) + 2 Tostadas (30g C) + Jamón", 
          "250g Pescado Blanco (45g P) + 100g Arroz (78g C) + Aceite", 
          "200g Yogurt (10g P) + Banana + 30g Manteca Maní (Grasas)", 
          "200g Carne Magra (45g P) + 200g Papa (35g C) + Chauchas"
        ] 
      },
      { 
        day: "VIERNES", 
        meals: [
          "3 Huevos (18g P) + 60g Avena Cocida (35g C) + Manzana", 
          "220g Pollo (50g P) + 100g Polenta (75g C) + Salsa Tomate", 
          "Sándwich: 2 Pan (30g C) + Atún (25g P) + Tomate", 
          "200g Carne (45g P) + Ensalada + 1/2 Palta + Papa Chica (20g C)"
        ] 
      },
      { 
        day: "SÁBADO", 
        meals: [
          "Panqueques: 2 Huevos (12g P) + 50g Avena + Banana", 
          "220g Muslo Pollo (45g P) + 250g Batata (50g C) + Ensalada", 
          "200g Yogurt Griego (20g P) + 30g Frutos Secos (Grasas)", 
          "220g Pescado (40g P) + 100g Arroz (78g C) + Aceite Oliva"
        ] 
      },
      { 
        day: "DOMINGO", 
        meals: [
          "3 Huevos Revueltos (18g P) + 2 Tostadas Integrales (30g C)", 
          "200g Carne Horno (45g P) + 250g Papa/Calabaza (40g C)", 
          "Batido: Leche (8g P) + 1 Scoop/Claras + Banana + Avena", 
          "200g Pollo (44g P) + Ensalada César Casera (Baja en grasa)"
        ] 
      },
    ]
  },
  women: {
    title: "MUJER",
    subtitle: "1400 kcal | Déficit",
    menu: [
      { 
        day: "LUNES", 
        meals: [
          "2 Huevos (12g P) + 1 Pan Integral (15g C)", 
          "150g Pollo (33g P) + 60g Arroz (46g C) + Verde", 
          "Yogurt Descremado (8g P) + 1 Manzana (15g C)", 
          "150g Carne Magra (33g P) + Ensalada Tomate/Pepino (0g C)"
        ] 
      },
      { 
        day: "MARTES", 
        meals: [
          "Tortilla: 1 Huevo + 2 Claras (14g P) + 40g Avena", 
          "150g Carne Molida (30g P) + 60g Fideos (45g C) + Calabaza", 
          "1/2 Lata Atún (12g P) + 2 Galletas Arroz (12g C)", 
          "150g Pollo (33g P) + Brócoli Vapor + 1 cdita Aceite"
        ] 
      },
      { 
        day: "MIÉRCOLES", 
        meals: [
          "1 Tostada (15g C) + 1/4 Palta + 1 Huevo Duro (6g P)", 
          "150g Cerdo Magro (32g P) + 150g Papa (25g C) + Ensalada", 
          "10 Almendras (Grasas Buenas) + 1 Kiwi", 
          "Omelette: 2 Huevos (12g P) + Espinaca + Tomate"
        ] 
      },
      { 
        day: "JUEVES", 
        meals: [
          "2 Huevos (12g P) + 1 Pan (15g C) + 1 Jamón", 
          "200g Pescado (35g P) + 60g Arroz (46g C) + Espárragos", 
          "Yogurt Descremado (8g P) + 3 Frutillas", 
          "150g Carne Magra (33g P) + Rúcula y Limón (0g C)"
        ] 
      },
      { 
        day: "VIERNES", 
        meals: [
          "40g Avena (25g C) + Canela + 1 Huevo Duro (6g P)", 
          "150g Pollo (33g P) + 150g Batata (30g C) + Ensalada", 
          "1 Tostada Integral (15g C) + Queso Untable Light", 
          "Ensalada César Fit: 150g Pollo + Aderezo Yogurt (Low Carb)"
        ] 
      },
      { 
        day: "SÁBADO", 
        meals: [
          "Panqueque: 1 Huevo + 1 Clara + 30g Avena (18g C)", 
          "150g Muslo Pollo (30g P) + 150g Papa (25g C) + Vegetales", 
          "Gelatina Light (0 cal) + 15g Nueces", 
          "200g Pescado (35g P) + Puré Calabaza (Low Carb)"
        ] 
      },
      { 
        day: "DOMINGO", 
        meals: [
          "2 Huevos Revueltos (12g P) + 1 Tostada (15g C)", 
          "COMIDA LIBRE (Moderada - 1 Plato)", 
          "1 Yogurt Descremado (8g P)", 
          "Caldo Verduras + 150g Pollo Plancha (33g P)"
        ] 
      },
    ]
  }
};

// ==========================================
// 2. FONDO DE PARTÍCULAS
// ==========================================
const ParticleBackground = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    resize();

    const particleCount = Math.min(window.innerWidth / 20, 60); 
    const connectionDistance = 180;

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.size = Math.random() * 2 + 0.5;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

        const dx = mouseRef.current.x - this.x;
        const dy = mouseRef.current.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 250) {
          const forceDirectionX = dx / distance;
          const forceDirectionY = dy / distance;
          const force = (250 - distance) / 250;
          this.vx -= forceDirectionX * force * 0.03;
          this.vy -= forceDirectionY * force * 0.03;
        }
      }

      draw() {
        ctx.fillStyle = 'rgba(6, 182, 212, 0.4)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.08)'; 
      ctx.lineWidth = 1;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.update();
        p.draw();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          
          if (dist < connectionDistance) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none" />;
};

// ==========================================
// 3. COMPONENTES UI
// ==========================================

const IconMan = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className="text-current">
    <circle cx="12" cy="5" r="3" />
    <path d="M7 10 L7 18 L10 18 L10 23 L14 23 L14 18 L17 18 L17 10 Z" />
  </svg>
);

const IconWoman = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className="text-current">
    <circle cx="12" cy="5" r="3" />
    <path d="M9 10 L15 10 L17 21 L14 21 L14 23 L10 23 L10 21 L7 21 Z" />
  </svg>
);

const IconCheck = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const IconBack = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5M12 19l-7-7 7-7"/>
  </svg>
);

const IconChevronDown = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

const IconChevronUp = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="18 15 12 9 6 15"></polyline>
  </svg>
);

const IconRefresh = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 4v6h-6"></path>
    <path d="M1 20v-6h6"></path>
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
  </svg>
);

const IconButton = ({ icon, isActive, onClick, color = 'cyan' }) => {
  const baseColor = color === 'pink' ? 'border-pink-500/50 text-pink-400 bg-pink-900/10' : 'border-slate-700 bg-slate-900/50 text-slate-400';
  
  const activeClasses = isActive 
    ? (color === 'pink' 
        ? 'border-pink-500 shadow-[0_0_30px_rgba(236,72,153,0.5)] bg-pink-600 text-white transform scale-105' 
        : 'border-cyan-500 shadow-[0_0_30px_rgba(6,182,212,0.5)] bg-cyan-600 text-white transform scale-105')
    : `${baseColor} hover:border-${color}-500 hover:text-${color}-400 hover:scale-105`;

  return (
    <button 
      onClick={onClick}
      className={`
        relative overflow-hidden w-24 h-24 rounded-2xl flex items-center justify-center transition-all duration-500
        border-2 backdrop-blur-md group shadow-xl
        ${activeClasses}
      `}
    >
      <div className="transform scale-150 transition-transform duration-500 group-hover:scale-125">{icon}</div>
    </button>
  );
};

const MealItem = ({ title, content, isChecked, onToggle }) => (
  <div 
    onClick={onToggle}
    className={`
      relative pl-4 border-l-2 cursor-pointer group transition-all duration-300 p-3 rounded-r-lg
      ${isChecked 
        ? 'border-green-500 bg-green-900/10' 
        : 'border-slate-700 hover:bg-slate-800/30 hover:border-cyan-500/50'}
    `}
  >
    <div className="flex justify-between items-start">
      <div>
        <h4 className={`
          text-xs font-bold uppercase mb-1 tracking-wider transition-colors
          ${isChecked ? 'text-green-400' : 'text-slate-500 group-hover:text-cyan-400'}
        `}>
          {title}
        </h4>
        <p className={`
          text-sm leading-relaxed font-light transition-all
          ${isChecked ? 'text-slate-500 line-through decoration-slate-600' : 'text-slate-200'}
        `}>
          {content}
        </p>
      </div>
      <div className={`
        w-5 h-5 rounded border flex items-center justify-center ml-2 flex-shrink-0 transition-all
        ${isChecked 
          ? 'bg-green-500 border-green-500 text-white shadow-[0_0_10px_rgba(34,197,94,0.5)]' 
          : 'border-slate-600 bg-slate-800/50 text-transparent group-hover:border-cyan-500'}
      `}>
        <IconCheck />
      </div>
    </div>
  </div>
);

const DayPanel = ({ day, meals, dayIndex, profileKey, trackingState, onToggleMeal }) => {
  const today = new Date().getDay(); 
  const currentDayIndex = today === 0 ? 6 : today - 1; 
  
  const isToday = dayIndex === currentDayIndex;
  const [isOpen, setIsOpen] = useState(isToday);

  useEffect(() => {
    setIsOpen(isToday);
  }, [isToday]);

  const completedToday = meals.reduce((acc, _, idx) => {
    return acc + (trackingState[`${profileKey}-${dayIndex}-${idx}`] ? 1 : 0);
  }, 0);
  const isFullyCompleted = completedToday === meals.length;

  return (
    <div className={`
      bg-slate-900/80 border backdrop-blur-md rounded-xl overflow-hidden transition-all duration-300 shadow-lg
      ${isOpen ? 'border-cyan-500/30 ring-1 ring-cyan-500/20' : 'border-slate-700/50 hover:border-slate-600'}
    `}>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gradient-to-r from-slate-900 to-slate-800/80 px-4 py-3 border-b border-slate-700/50 flex items-center justify-between cursor-pointer hover:bg-slate-800 transition-colors"
      >
        <div className="flex items-center gap-3">
          {isFullyCompleted ? (
             <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></div>
          ) : isToday ? (
             <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4] animate-pulse"></div>
          ) : (
             <div className="w-2 h-2 rounded-full bg-slate-600"></div>
          )}
          
          <h3 className={`font-bold tracking-[0.2em] text-lg ${isToday ? 'text-white' : 'text-slate-400'}`}>
            {day}
          </h3>
          
          {isToday && <span className="text-[10px] bg-cyan-900/50 text-cyan-300 px-2 py-0.5 rounded border border-cyan-500/30">HOY</span>}
        </div>

        <div className="flex items-center gap-4">
          <div className="flex gap-1">
            {meals.map((_, i) => (
              <div key={i} className={`w-1.5 h-1.5 rounded-full ${trackingState[`${profileKey}-${dayIndex}-${i}`] ? 'bg-green-500' : 'bg-slate-700'}`}></div>
            ))}
          </div>
          <div className="text-slate-400">
            {isOpen ? <IconChevronUp /> : <IconChevronDown />}
          </div>
        </div>
      </div>

      <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          {meals.map((meal, idx) => {
            const titles = ["🍳 Desayuno", "🍗 Almuerzo", "🍎 Merienda", "🥗 Cena"];
            const mealId = `${profileKey}-${dayIndex}-${idx}`;
            const formattedMeal = meal.split('(').map((part, i) => 
              i === 0 ? part : <span key={i} className="text-cyan-200/70 font-mono text-xs">({part}</span>
            );
            return (
              <MealItem 
                key={idx}
                title={titles[idx]}
                content={formattedMeal}
                isChecked={!!trackingState[mealId]}
                onToggle={() => onToggleMeal(mealId, dayIndex, meals.length)}
              />
            )
          })}
        </div>
      </div>
    </div>
  );
};

// COMPONENTE NUEVO: MODAL DE CONFIRMACIÓN
const ConfirmModal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative z-10 bg-slate-900 border border-slate-700 p-6 rounded-2xl shadow-2xl max-w-sm w-full mx-4 animate-in zoom-in-95 duration-200">
        <h3 className="text-xl font-bold text-white mb-2">¿Reiniciar Semana?</h3>
        <p className="text-slate-400 mb-6 text-sm">
          Se borrará todo el progreso de las comidas marcadas. Esta acción no se puede deshacer.
        </p>
        <div className="flex gap-3 justify-end">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-slate-300 hover:bg-slate-800 rounded-lg transition-colors text-sm font-bold"
          >
            CANCELAR
          </button>
          <button 
            onClick={onConfirm}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-lg shadow-red-900/20 transition-all text-sm font-bold"
          >
            SÍ, REINICIAR
          </button>
        </div>
      </div>
    </div>
  );
};

// Overlay de Feedback
const FeedbackOverlay = ({ show, type }) => {
  if (!show) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300"></div>
      
      {type === 'success' && (
        <div className="relative z-10 text-center animate-in zoom-in-50 duration-500 flex flex-col items-center">
          <div className="text-8xl mb-4 animate-bounce">💪</div>
          <div className="text-6xl absolute top-0 animate-ping opacity-50">🎉</div>
          <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-500 drop-shadow-[0_0_20px_rgba(34,197,94,0.8)]">
            ¡DÍA COMPLETADO!
          </h2>
          <p className="text-white font-mono mt-2 tracking-widest">SIGUE ASÍ, BESTIA.</p>
        </div>
      )}

      {type === 'reset' && (
        <div className="relative z-10 text-center animate-in zoom-in-50 duration-500 flex flex-col items-center">
          <div className="text-6xl mb-4 animate-spin-once text-cyan-400"><IconRefresh /></div>
          <h2 className="text-2xl font-bold text-white tracking-widest">SEMANA REINICIADA</h2>
        </div>
      )}
    </div>
  );
};

// ==========================================
// 4. APP PRINCIPAL
// ==========================================
export default function GymProDiet() {
  const [activeProfile, setActiveProfile] = useState(null); 
  const [tracking, setTracking] = useState(() => {
    const saved = localStorage.getItem('dietTracking');
    return saved ? JSON.parse(saved) : {};
  });
  
  // Estado para el modal de confirmación
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [feedback, setFeedback] = useState({ show: false, type: null });

  useEffect(() => {
    localStorage.setItem('dietTracking', JSON.stringify(tracking));
  }, [tracking]);

  const toggleMeal = (id, dayIndex, totalMealsInDay) => {
    const newVal = !tracking[id];
    const newTracking = { ...tracking, [id]: newVal };
    setTracking(newTracking);

    if (newVal === true) {
       let count = 0;
       for (let i = 0; i < totalMealsInDay; i++) {
         if (newTracking[`${activeProfile}-${dayIndex}-${i}`]) count++;
       }
       if (count === totalMealsInDay) {
         triggerFeedback('success');
       }
    }
  };

  const triggerFeedback = (type) => {
    setFeedback({ show: true, type });
    setTimeout(() => setFeedback({ show: false, type: null }), 2000);
  };

  // Función para abrir el modal
  const handleResetClick = () => {
    setShowResetConfirm(true);
  };

  // Función que ejecuta el borrado real
  const confirmReset = () => {
    setTracking({}); 
    setShowResetConfirm(false);
    triggerFeedback('reset'); 
  };

  const calculateProgress = () => {
    if (!activeProfile) return 0;
    const totalMeals = 7 * 4; 
    const currentProfileKeys = Object.keys(tracking).filter(k => k.startsWith(activeProfile));
    const checkedCount = currentProfileKeys.filter(k => tracking[k]).length;
    return Math.round((checkedCount / totalMeals) * 100);
  };

  const currentData = activeProfile ? dietData[activeProfile] : null;
  const progress = calculateProgress();
  
  // Colores de la barra
  let progressColor = 'bg-cyan-500 shadow-cyan-500';
  let textColor = 'text-cyan-400';
  if (progress < 30) {
    progressColor = 'bg-red-500 shadow-[0_0_10px_#ef4444]';
    textColor = 'text-red-400';
  } else if (progress < 70) {
    progressColor = 'bg-yellow-500 shadow-[0_0_10px_#eab308]';
    textColor = 'text-yellow-400';
  } else if (progress >= 70) {
    progressColor = 'bg-green-500 shadow-[0_0_10px_#22c55e]';
    textColor = 'text-green-400';
  }

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black font-sans text-slate-200 selection:bg-cyan-500/30">
      
      {/* Fondo */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-40 transition-opacity duration-1000"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop")' }}
      ></div>
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-slate-950/80 via-slate-950/50 to-slate-950/90"></div>
      <ParticleBackground />

      {/* Overlays */}
      <FeedbackOverlay show={feedback.show} type={feedback.type} />
      <ConfirmModal 
        isOpen={showResetConfirm} 
        onClose={() => setShowResetConfirm(false)} 
        onConfirm={confirmReset} 
      />

      <div className="relative z-10 h-full w-full max-w-7xl mx-auto flex flex-col items-center">
        
        {/* PANTALLA DE INICIO (HEADER) */}
        <div 
          className={`
            absolute top-0 w-full h-full flex flex-col items-center justify-center transition-all duration-700 ease-in-out px-4
            ${activeProfile ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100 z-20'}
          `}
        >
          <div className="inline-block mb-4 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-950/30 text-cyan-400 text-[10px] font-bold tracking-widest uppercase backdrop-blur-md">
            v5.1 // Erick System
          </div>
          <h1 className="text-5xl md:text-7xl font-black uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500 drop-shadow-[0_0_25px_rgba(6,182,212,0.4)] mb-2 text-center tracking-tighter">
            Nutri<span className="text-cyan-400">System</span>
          </h1>
          <p className="text-slate-400 tracking-[0.3em] text-xs mb-12 text-center font-mono">
            SELECCIONA TU PERFIL
          </p>
          
          <div className="flex gap-8">
            <IconButton 
              icon={<IconMan size={40} />}
              isActive={activeProfile === 'men'} 
              onClick={() => setActiveProfile('men')}
            />
            <IconButton 
              icon={<IconWoman size={40} />}
              isActive={activeProfile === 'women'} 
              onClick={() => setActiveProfile('women')}
              color="pink" 
            />
          </div>
        </div>

        {/* CONTENIDO PRINCIPAL (HOJA DESLIZANTE) */}
        <div 
          className={`
            absolute inset-0 w-full h-full transition-transform duration-700 cubic-bezier(0.16, 1, 0.3, 1) flex flex-col z-30
            ${activeProfile ? 'translate-y-0' : 'translate-y-[110%]'}
          `}
        >
          {currentData && (
            <div className="w-full h-full bg-slate-950/90 backdrop-blur-2xl rounded-t-3xl shadow-2xl flex flex-col overflow-hidden border-t border-white/10">
              
              {/* Barra Superior - AHORA INCLUYE LOS CONTROLES DE PROGRESO */}
              <div className="bg-black/40 p-4 border-b border-white/5 flex flex-col md:flex-row items-center justify-between flex-shrink-0 z-40 gap-4">
                  
                  {/* Fila superior en móvil: Volver + Título + Reset (visible solo en movil) */}
                  <div className="flex items-center justify-between w-full md:w-auto">
                    <button 
                      onClick={() => setActiveProfile(null)}
                      className="p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                    >
                      <IconBack />
                    </button>

                    <div className="text-center md:text-left md:ml-4 flex-grow">
                      <h2 className={`text-lg md:text-xl font-black tracking-tight ${activeProfile === 'men' ? 'text-cyan-400' : 'text-pink-400'}`}>
                        {currentData.title}
                      </h2>
                    </div>

                    {/* Botón Reset Móvil */}
                    <button 
                      onClick={handleResetClick}
                      className="md:hidden p-2 text-slate-400 hover:text-red-400 transition-colors"
                    >
                      <IconRefresh />
                    </button>
                  </div>

                  {/* Barra de Progreso Integrada (Visible y ordenada) */}
                  <div className="w-full md:w-80 flex items-center gap-4 bg-slate-900/50 p-2 rounded-lg border border-white/5">
                     {/* Botón Reset Desktop */}
                     <button 
                       onClick={handleResetClick}
                       className="hidden md:block p-2 text-slate-500 hover:text-red-400 transition-colors"
                       title="Reiniciar Semana"
                     >
                       <IconRefresh />
                     </button>
                     
                     <div className="flex-grow flex flex-col gap-1">
                        <div className="flex justify-between text-[10px] font-bold text-slate-400 tracking-wider">
                           <span>PROGRESO</span>
                           <span className={textColor}>{progress}%</span>
                        </div>
                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700/50">
                            <div 
                              className={`h-full transition-all duration-1000 ease-out ${progressColor}`}
                              style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                     </div>
                  </div>
              </div>

              {/* Scrollable Area */}
              <div className="flex-grow overflow-y-auto p-4 md:p-6 pb-12 space-y-4 custom-scrollbar">
                {currentData.menu.map((dayData, index) => (
                  <DayPanel 
                    key={index} 
                    day={dayData.day} 
                    meals={dayData.meals} 
                    dayIndex={index}
                    profileKey={activeProfile}
                    trackingState={tracking}
                    onToggleMeal={toggleMeal}
                  />
                ))}
              </div>

            </div>
          )}
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
            width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
            background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background-color: rgba(255, 255, 255, 0.1);
            border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background-color: rgba(255, 255, 255, 0.2);
        }
        @keyframes spin-once {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-spin-once {
          animation: spin-once 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}