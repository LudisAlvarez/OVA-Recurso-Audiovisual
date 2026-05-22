"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Shield, 
  Lock, 
  Eye, 
  Users, 
  AlertTriangle, 
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Trophy,
  Star,
  Sparkles,
  BookOpen,
  Brain,
  Fingerprint,
  Wifi,
  Play,
  Pause,
  Volume2,
  VolumeX,
  RotateCcw,
  Video,
  Headphones,
  ChevronRight,
  Target,
  BadgeAlert,
  UserX,
  Heart
} from "lucide-react";

// Types
interface Module {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  videoId: string;
  audioScript: string[];
  content: ModuleContent;
  quiz: QuizQuestion[];
}

interface ModuleContent {
  title: string;
  sections: ContentSection[];
  tips: string[];
}

interface ContentSection {
  subtitle: string;
  text: string;
  icon: React.ReactNode;
  image?: string;
}

interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

// Module images mapping
const moduleImages: { [key: number]: string } = {
  1: "/images/module-passwords.jpg",
  2: "/images/module-privacy.jpg",
  3: "/images/module-phishing.jpg",
  4: "/images/module-social.jpg",
  5: "/images/module-wifi.jpg",
};

// Module Data with Videos
const modules: Module[] = [
  {
    id: 1,
    title: "Contrasenas Seguras",
    description: "Aprende a crear contrasenas indescifrables",
    icon: <Lock className="w-8 h-8" />,
    color: "from-primary to-accent",
    videoId: "pS6sf2BwmWY",
    audioScript: [
      "Bienvenido al modulo de Contrasenas Seguras.",
      "Tu contrasena es como la llave de tu casa digital. Una contrasena debil es como dejar la puerta abierta.",
      "Una contrasena fuerte debe tener minimo 12 caracteres, combinar mayusculas, minusculas, numeros y simbolos.",
      "Nunca uses informacion personal como tu nombre o fecha de nacimiento.",
      "Usa frases en lugar de palabras simples. Por ejemplo, en lugar de perro123, usa MiPerro Come 3 Galletas.",
      "Recuerda: nunca compartas tu contrasena con nadie, ni siquiera con amigos."
    ],
    content: {
      title: "El Arte de las Contrasenas Seguras",
      sections: [
        {
          subtitle: "Por que son importantes?",
          text: "Tu contrasena es como la llave de tu casa digital. Una contrasena debil es como dejar la puerta abierta para que cualquiera entre a tu vida privada.",
          icon: <Lock className="w-6 h-6 text-primary" />,
          image: "/images/content/password-key.jpg"
        },
        {
          subtitle: "Caracteristicas de una contrasena fuerte",
          text: "Minimo 12 caracteres\nCombina mayusculas, minusculas, numeros y simbolos\nNo uses informacion personal (nombres, fechas)\nUsa frases en lugar de palabras simples",
          icon: <Shield className="w-6 h-6 text-accent" />,
          image: "/images/content/password-strong.jpg"
        },
        {
          subtitle: "Tecnica del Passphrase",
          text: "En lugar de perro123, usa algo como MiPerro@Come3Galletas! Es mas facil de recordar y mucho mas segura.",
          icon: <Brain className="w-6 h-6 text-primary" />,
          image: "/images/content/thinking-brain.jpg"
        }
      ],
      tips: [
        "Nunca compartas tu contrasena, ni con amigos",
        "Usa contrasenas diferentes para cada cuenta",
        "Cambia tus contrasenas cada 3-6 meses",
        "Considera usar un gestor de contrasenas"
      ]
    },
    quiz: [
      {
        question: "Cual de estas contrasenas es mas segura?",
        options: ["123456", "miperro", "P@ssw0rd!", "MiGato@Duerme3Horas!"],
        correct: 3,
        explanation: "La frase MiGato@Duerme3Horas! es mas segura porque es larga, tiene caracteres especiales y es facil de recordar."
      },
      {
        question: "Cada cuanto deberias cambiar tus contrasenas?",
        options: ["Nunca", "Cada 10 anos", "Cada 3-6 meses", "Cada dia"],
        correct: 2,
        explanation: "Se recomienda cambiar las contrasenas cada 3-6 meses para mantener tu seguridad."
      },
      {
        question: "Es seguro usar la misma contrasena en todas tus cuentas?",
        options: ["Si, es mas facil recordarla", "No, si hackean una, hackean todas", "Solo si es muy fuerte", "Depende del sitio web"],
        correct: 1,
        explanation: "Si usas la misma contrasena y una cuenta es comprometida, todas tus cuentas estaran en riesgo."
      }
    ]
  },
  {
    id: 2,
    title: "Privacidad en Linea",
    description: "Protege tu informacion personal",
    icon: <Eye className="w-8 h-8" />,
    color: "from-accent to-chart-3",
    videoId: "rHDTJQKW2y8",
    audioScript: [
      "Bienvenido al modulo de Privacidad en Linea.",
      "Todo lo que haces en internet deja un rastro llamado huella digital.",
      "Esta huella incluye tus comentarios, fotos, likes, ubicaciones y busquedas.",
      "Debes proteger informacion sensible como tu direccion, numeros de telefono y datos bancarios.",
      "Nunca compartas fotos comprometedoras o tu ubicacion en tiempo real.",
      "Revisa siempre la configuracion de privacidad de tus redes sociales."
    ],
    content: {
      title: "Tu Privacidad en el Mundo Digital",
      sections: [
        {
          subtitle: "Que es la huella digital?",
          text: "Todo lo que haces en internet deja un rastro: comentarios, fotos, likes, ubicaciones. Esta informacion puede ser recopilada y usada sin que lo sepas.",
          icon: <Fingerprint className="w-6 h-6 text-primary" />,
          image: "/images/content/digital-footprint.jpg"
        },
        {
          subtitle: "Informacion que debes proteger",
          text: "Direccion de casa y escuela\nNumeros de telefono\nContrasenas y datos bancarios\nFotos intimas o comprometedoras\nRutinas diarias y ubicacion en tiempo real",
          icon: <Shield className="w-6 h-6 text-accent" />,
          image: "/images/content/privacy-shield.jpg"
        },
        {
          subtitle: "Configuracion de privacidad",
          text: "Revisa siempre la configuracion de privacidad de tus redes sociales. Asegurate de que solo tus amigos puedan ver tu contenido y desactiva la geolocalizacion.",
          icon: <Target className="w-6 h-6 text-primary" />,
          image: "/images/content/social-media-safe.jpg"
        }
      ],
      tips: [
        "Revisa los permisos de las apps antes de instalarlas",
        "Desactiva la ubicacion cuando no la necesites",
        "Piensa antes de publicar: quieres que esto exista por siempre?",
        "Haz limpieza periodica de fotos y publicaciones antiguas"
      ]
    },
    quiz: [
      {
        question: "Que informacion NUNCA deberias compartir en redes sociales?",
        options: ["Tu pelicula favorita", "Tu direccion exacta", "Tu banda de musica favorita", "El nombre de tu mascota"],
        correct: 1,
        explanation: "Tu direccion exacta puede ser usada por personas malintencionadas para localizarte."
      },
      {
        question: "Que es la huella digital?",
        options: ["Tu huella del dedo en la pantalla", "El rastro de toda tu actividad en internet", "Una app para proteger datos", "Un tipo de virus"],
        correct: 1,
        explanation: "La huella digital es toda la informacion que dejas en internet: comentarios, fotos, busquedas, etc."
      },
      {
        question: "Por que es importante revisar la configuracion de privacidad?",
        options: ["Para que las fotos se vean mejor", "Para controlar quien ve tu informacion", "No es importante", "Para tener mas seguidores"],
        correct: 1,
        explanation: "La configuracion de privacidad te permite controlar quien puede ver y acceder a tu informacion personal."
      }
    ]
  },
  {
    id: 3,
    title: "Phishing y Estafas",
    description: "Identifica amenazas y enganos",
    icon: <AlertTriangle className="w-8 h-8" />,
    color: "from-destructive to-chart-3",
    videoId: "UuuAlP7ay6U",
    audioScript: [
      "Bienvenido al modulo de Phishing y Estafas.",
      "El phishing es una tecnica de engano donde criminales se hacen pasar por empresas de confianza.",
      "Su objetivo es robarte informacion personal como contrasenas o datos bancarios.",
      "Las senales de alerta incluyen: mensajes urgentes, errores ortograficos y enlaces sospechosos.",
      "Los bancos NUNCA piden contrasenas por mensaje o email.",
      "Si dudas, contacta directamente a la empresa por canales oficiales."
    ],
    content: {
      title: "No Caigas en la Trampa",
      sections: [
        {
          subtitle: "Que es el Phishing?",
          text: "Es una tecnica de engano donde criminales se hacen pasar por empresas o personas de confianza para robarte informacion personal como contrasenas o datos bancarios.",
          icon: <AlertTriangle className="w-6 h-6 text-destructive" />,
          image: "/images/content/phishing-hook.jpg"
        },
        {
          subtitle: "Senales de alerta",
          text: "Mensajes urgentes que piden accion inmediata\nErrores ortograficos y gramaticales\nEnlaces sospechosos o acortados\nRemitentes desconocidos\nOfertas demasiado buenas para ser verdad",
          icon: <BadgeAlert className="w-6 h-6 text-warning" />,
          image: "/images/content/fake-email.jpg"
        },
        {
          subtitle: "Tipos comunes de estafas",
          text: "Emails falsos de bancos o empresas\nSorteos y premios inexistentes\nMensajes de WhatsApp pidiendo codigos\nPerfiles falsos en redes sociales\nTiendas online fraudulentas",
          icon: <UserX className="w-6 h-6 text-destructive" />,
          image: "/images/content/fake-email.jpg"
        }
      ],
      tips: [
        "Nunca hagas clic en enlaces de mensajes sospechosos",
        "Verifica siempre la URL antes de ingresar datos",
        "Si dudas, contacta directamente a la empresa por canales oficiales",
        "Nunca compartas codigos de verificacion con nadie"
      ]
    },
    quiz: [
      {
        question: "Recibes un mensaje urgente del banco pidiendo tu contrasena. Que haces?",
        options: ["Envio mi contrasena rapidamente", "Ignoro el mensaje, los bancos nunca piden contrasenas asi", "Lo comparto con amigos", "Hago clic en el enlace para verificar"],
        correct: 1,
        explanation: "Los bancos NUNCA piden contrasenas por mensaje o email. Esto es claramente phishing."
      },
      {
        question: "Cual es una senal de un mensaje de phishing?",
        options: ["Viene de un contacto conocido", "Tiene errores ortograficos y pide accion urgente", "Te saluda por tu nombre", "Tiene el logo de la empresa"],
        correct: 1,
        explanation: "Los mensajes de phishing suelen tener errores y crear sensacion de urgencia para que actues sin pensar."
      },
      {
        question: "Un amigo en redes te pide dinero urgentemente. Que haces?",
        options: ["Envio el dinero inmediatamente", "Lo llamo por telefono para verificar que sea el", "Le envio mis datos bancarios", "Comparto su mensaje con otros"],
        correct: 1,
        explanation: "Siempre verifica por otro medio (llamada, videollamada) antes de enviar dinero. Las cuentas pueden ser hackeadas."
      }
    ]
  },
  {
    id: 4,
    title: "Redes Sociales Responsables",
    description: "Navega de forma inteligente",
    icon: <Users className="w-8 h-8" />,
    color: "from-chart-4 to-primary",
    videoId: "BVZ5lzhqy4g",
    audioScript: [
      "Bienvenido al modulo de Redes Sociales Responsables.",
      "Antes de publicar algo, preguntate: Me gustaria que mis padres o futuros empleadores vean esto?",
      "Todo lo que publicas puede permanecer en internet para siempre.",
      "No participes en ciberbullying y respeta las opiniones diferentes.",
      "Las redes sociales pueden ser adictivas. Establece limites de tiempo.",
      "Recuerda que hay personas reales detras de cada perfil."
    ],
    content: {
      title: "Se un Ciudadano Digital Responsable",
      sections: [
        {
          subtitle: "Piensa antes de publicar",
          text: "Antes de compartir algo, preguntate: Me gustaria que mis padres, profesores o futuros empleadores vean esto? Todo lo que publicas puede permanecer en internet para siempre.",
          icon: <Brain className="w-6 h-6 text-primary" />,
          image: "/images/content/social-media-safe.jpg"
        },
        {
          subtitle: "Respeto en linea",
          text: "No participes en ciberbullying\nRespeta las opiniones diferentes\nNo compartas contenido de otros sin permiso\nReporta comportamientos abusivos\nSe amable, hay personas reales detras de cada perfil",
          icon: <Heart className="w-6 h-6 text-destructive" />,
          image: "/images/content/cyberbullying.jpg"
        },
        {
          subtitle: "Equilibrio digital",
          text: "Las redes sociales pueden ser adictivas. Establece limites de tiempo, desactiva notificaciones innecesarias y recuerda que la vida real es mas importante.",
          icon: <Target className="w-6 h-6 text-accent" />,
          image: "/images/content/thinking-brain.jpg"
        }
      ],
      tips: [
        "Sigue la regla de la abuela: no publiques nada que no le mostrarias",
        "Verifica la informacion antes de compartirla",
        "No aceptes solicitudes de desconocidos",
        "Toma descansos regulares de las pantallas"
      ]
    },
    quiz: [
      {
        question: "Ves que estan molestando a un companero en un grupo de chat. Que haces?",
        options: ["Me uno a las burlas", "No hago nada, no es mi problema", "Defiendo a mi companero y/o reporto", "Salgo del grupo sin decir nada"],
        correct: 2,
        explanation: "Defender a quien esta siendo molestado y reportar es lo correcto. Ser espectador silencioso tambien es parte del problema."
      },
      {
        question: "Por que es importante verificar la informacion antes de compartirla?",
        options: ["No es importante", "Para no difundir noticias falsas", "Para ganar mas likes", "Porque es divertido"],
        correct: 1,
        explanation: "Compartir informacion falsa contribuye a la desinformacion y puede causar dano a personas o comunidades."
      },
      {
        question: "Cuanto tiempo es saludable pasar en redes sociales al dia?",
        options: ["Ilimitado, cuanto mas mejor", "0 minutos, son malas", "Con moderacion y limites establecidos", "Solo 5 minutos"],
        correct: 2,
        explanation: "El uso moderado y consciente de redes sociales, con limites claros, es lo mas saludable."
      }
    ]
  },
  {
    id: 5,
    title: "Seguridad en WiFi",
    description: "Conectate de forma segura",
    icon: <Wifi className="w-8 h-8" />,
    color: "from-chart-2 to-chart-4",
    videoId: "nV9zOtHDmcA",
    audioScript: [
      "Bienvenido al modulo de Seguridad en WiFi.",
      "Las redes WiFi publicas pueden ser inseguras. Los hackers pueden interceptar tu informacion.",
      "Evita acceder a bancos o cuentas importantes cuando uses WiFi publico.",
      "Usa una VPN cuando sea posible y verifica que los sitios usen HTTPS.",
      "Para operaciones sensibles, usa tus datos moviles en lugar de WiFi publico.",
      "En casa, asegurate de que tu WiFi tenga una contrasena fuerte."
    ],
    content: {
      title: "Conexiones Seguras",
      sections: [
        {
          subtitle: "Peligros del WiFi publico",
          text: "Las redes WiFi publicas (cafeterias, centros comerciales, aeropuertos) pueden ser inseguras. Los hackers pueden interceptar tu informacion si no te proteges.",
          icon: <Wifi className="w-6 h-6 text-warning" />,
          image: "/images/content/wifi-danger.jpg"
        },
        {
          subtitle: "Como protegerte",
          text: "Evita acceder a bancos o cuentas importantes en WiFi publico\nUsa una VPN cuando sea posible\nVerifica que los sitios usen HTTPS (candadito)\nDesactiva la conexion automatica a redes\nUsa tus datos moviles para cosas sensibles",
          icon: <Shield className="w-6 h-6 text-primary" />,
          image: "/images/content/vpn-protection.jpg"
        },
        {
          subtitle: "Tu red en casa",
          text: "Asegurate de que tu WiFi de casa tenga una contrasena fuerte. Cambia la contrasena predeterminada del router y actualiza el firmware regularmente.",
          icon: <Lock className="w-6 h-6 text-accent" />,
          image: "/images/content/password-strong.jpg"
        }
      ],
      tips: [
        "Si es gratis y sin contrasena, probablemente es inseguro",
        "Nunca hagas compras en WiFi publico",
        "Olvida las redes WiFi despues de usarlas",
        "Manten actualizado el software de tus dispositivos"
      ]
    },
    quiz: [
      {
        question: "Estas en un cafe y necesitas hacer una transferencia bancaria. Que haces?",
        options: ["Uso el WiFi gratuito del cafe", "Uso mis datos moviles", "Pido la contrasena del WiFi", "Cualquier opcion es segura"],
        correct: 1,
        explanation: "Para operaciones bancarias, siempre usa tus datos moviles o una conexion segura. El WiFi publico es riesgoso."
      },
      {
        question: "Que indica el candadito en la barra del navegador?",
        options: ["Que el sitio es divertido", "Que la conexion es segura (HTTPS)", "Que el sitio tiene muchos usuarios", "Que necesitas contrasena"],
        correct: 1,
        explanation: "El candadito indica que la conexion es segura y usa cifrado HTTPS para proteger tus datos."
      },
      {
        question: "Por que es importante cambiar la contrasena predeterminada del router?",
        options: ["No es importante", "Porque las contrasenas predeterminadas son conocidas por hackers", "Para que sea mas facil de recordar", "Para que sea mas lento"],
        correct: 1,
        explanation: "Las contrasenas predeterminadas de los routers son publicas y conocidas. Cambiarla protege tu red."
      }
    ]
  }
];

// Audio Player Hook with Text-to-Speech
function useAudioNarration() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentLine, setCurrentLine] = useState(0);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const scriptRef = useRef<string[]>([]);

  const speak = useCallback((text: string, onEnd?: () => void) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "es-ES";
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = isMuted ? 0 : 1;
    
    utterance.onend = () => {
      if (onEnd) onEnd();
    };
    
    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, [isMuted]);

  const playScript = useCallback((script: string[]) => {
    scriptRef.current = script;
    setCurrentLine(0);
    setIsPlaying(true);
    
    const playLine = (index: number) => {
      if (index >= script.length) {
        setIsPlaying(false);
        setCurrentLine(0);
        return;
      }
      
      setCurrentLine(index);
      speak(script[index], () => {
        playLine(index + 1);
      });
    };
    
    playLine(0);
  }, [speak]);

  const pause = useCallback(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.pause();
      setIsPlaying(false);
    }
  }, []);

  const resume = useCallback(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.resume();
      setIsPlaying(true);
    }
  }, []);

  const stop = useCallback(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setCurrentLine(0);
    }
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted(!isMuted);
  }, [isMuted]);

  const restart = useCallback(() => {
    stop();
    if (scriptRef.current.length > 0) {
      playScript(scriptRef.current);
    }
  }, [stop, playScript]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return {
    isPlaying,
    isMuted,
    currentLine,
    playScript,
    pause,
    resume,
    stop,
    toggleMute,
    restart
  };
}

// Progress Hook
const useProgress = () => {
  const [completedModules, setCompletedModules] = useState<number[]>([]);
  const [quizScores, setQuizScores] = useState<{ [key: number]: number }>({});
  const [totalPoints, setTotalPoints] = useState(0);

  const completeModule = (moduleId: number, score: number) => {
    if (!completedModules.includes(moduleId)) {
      setCompletedModules([...completedModules, moduleId]);
      setQuizScores({ ...quizScores, [moduleId]: score });
      setTotalPoints(totalPoints + score * 10);
    }
  };

  return { completedModules, quizScores, totalPoints, completeModule };
};

// Components
function ProgressBar({ current, total }: { current: number; total: number }) {
  const percentage = (current / total) * 100;
  
  return (
    <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
      <motion.div
        className="h-full bg-gradient-to-r from-primary to-accent"
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />
    </div>
  );
}

function VideoPlayer({ videoId, title }: { videoId: string; title: string }) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-secondary">
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-secondary">
          <div className="text-center">
            <Video className="w-16 h-16 mx-auto mb-4 text-primary animate-pulse" />
            <p className="text-muted-foreground">Cargando video...</p>
          </div>
        </div>
      )}
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full"
        onLoad={() => setIsLoaded(true)}
      />
    </div>
  );
}

function AudioNarrationPlayer({ 
  script, 
  onComplete 
}: { 
  script: string[];
  onComplete?: () => void;
}) {
  const { 
    isPlaying, 
    isMuted, 
    currentLine, 
    playScript, 
    pause, 
    resume, 
    stop, 
    toggleMute, 
    restart 
  } = useAudioNarration();

  const handlePlayPause = () => {
    if (!isPlaying && currentLine === 0) {
      playScript(script);
    } else if (isPlaying) {
      pause();
    } else {
      resume();
    }
  };

  return (
    <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-6 border border-primary/20">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
          <Headphones className="w-6 h-6 text-primary-foreground" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Narracion del Modulo</h3>
          <p className="text-sm text-muted-foreground">Escucha la explicacion completa</p>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePlayPause}
          className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground"
        >
          {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={restart}
          className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground"
        >
          <RotateCcw className="w-5 h-5" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleMute}
          className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground"
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </motion.button>

        <div className="flex-1">
          <ProgressBar current={currentLine + 1} total={script.length} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentLine}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="bg-secondary/50 rounded-xl p-4 min-h-[60px] flex items-center"
        >
          <p className="text-foreground">
            {isPlaying || currentLine > 0 ? script[currentLine] : "Presiona play para escuchar la narracion"}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ModuleCard({ 
  module, 
  isCompleted, 
  score,
  onClick 
}: { 
  module: Module; 
  isCompleted: boolean;
  score?: number;
  onClick: () => void;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      whileTap={{ scale: 0.98 }}
      className="relative cursor-pointer rounded-2xl bg-card border border-border overflow-hidden group"
      onClick={onClick}
    >
      {/* Module Image */}
      <div className="relative h-40 overflow-hidden">
        <img 
          src={moduleImages[module.id]} 
          alt={module.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${module.color} opacity-40`} />
        <div className="absolute top-3 left-3">
          <div className={`p-2 rounded-xl bg-background/80 backdrop-blur-sm`}>
            {module.icon}
          </div>
        </div>
        {isCompleted && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-3 right-3 flex items-center gap-1 bg-success/90 text-white px-2 py-1 rounded-full text-sm backdrop-blur-sm"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{score}%</span>
          </motion.div>
        )}
      </div>
      
      <div className="p-5">
        <h3 className="text-xl font-bold mb-2 text-foreground">{module.title}</h3>
        <p className="text-muted-foreground text-sm mb-4">{module.description}</p>
        
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1 text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">
            <Video className="w-3 h-3" />
            <span>Video</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">
            <Headphones className="w-3 h-3" />
            <span>Audio</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">
            <Brain className="w-3 h-3" />
            <span>Quiz</span>
          </div>
        </div>
        
        <div className="flex items-center text-primary font-medium group-hover:gap-2 transition-all">
          <span>Comenzar</span>
          <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
}

function ContentView({ 
  module, 
  onStartQuiz, 
  onBack 
}: { 
  module: Module; 
  onStartQuiz: () => void;
  onBack: () => void;
}) {
  const [activeTab, setActiveTab] = useState<"video" | "content">("video");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-5xl mx-auto"
    >
      <div className="bg-card border border-border rounded-3xl overflow-hidden mb-8">
        {/* Module Header Image */}
        <div className="relative h-48 md:h-56 overflow-hidden">
          <img 
            src={moduleImages[module.id]} 
            alt={module.title}
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${module.color} opacity-50`} />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
          <button
            onClick={onBack}
            className="absolute top-4 left-4 flex items-center gap-2 text-white bg-black/30 hover:bg-black/50 backdrop-blur-sm px-3 py-2 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Volver</span>
          </button>
        </div>

        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-4 mb-4">
            <div className={`p-3 rounded-xl bg-gradient-to-br ${module.color}`}>
              {module.icon}
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                {module.content.title}
              </h1>
              <p className="text-muted-foreground">{module.description}</p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("video")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${
                activeTab === "video" 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              <Video className="w-4 h-4" />
              <span>Video</span>
            </button>
            <button
              onClick={() => setActiveTab("content")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${
                activeTab === "content" 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Contenido</span>
            </button>
          </div>
        </div>

        <div className="p-6">
          <AnimatePresence mode="wait">
            {activeTab === "video" ? (
              <motion.div
                key="video"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <VideoPlayer videoId={module.videoId} title={module.title} />
                <AudioNarrationPlayer script={module.audioScript} />
              </motion.div>
            ) : (
              <motion.div
                key="content"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {module.content.sections.map((section, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-secondary/50 rounded-2xl overflow-hidden"
                  >
                    {section.image && (
                      <div className="relative h-48 w-full overflow-hidden">
                        <img 
                          src={section.image} 
                          alt={section.subtitle}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/30 to-transparent" />
                      </div>
                    )}
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        {section.icon}
                        <h2 className="text-xl font-semibold text-foreground">{section.subtitle}</h2>
                      </div>
                      <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                        {section.text}
                      </p>
                    </div>
                  </motion.div>
                ))}

                <div className="bg-primary/10 border border-primary/30 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-6 h-6 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">Tips Importantes</h3>
                  </div>
                  <ul className="space-y-3">
                    {module.content.tips.map((tip, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span>{tip}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onStartQuiz}
        className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold py-4 px-8 rounded-2xl flex items-center justify-center gap-2 text-lg"
      >
        <Brain className="w-6 h-6" />
        <span>Pon a prueba tu conocimiento</span>
        <ArrowRight className="w-6 h-6" />
      </motion.button>
    </motion.div>
  );
}

function QuizView({ 
  module, 
  onComplete, 
  onBack 
}: { 
  module: Module; 
  onComplete: (score: number) => void;
  onBack: () => void;
}) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  const question = module.quiz[currentQuestion];

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(index);
    setShowResult(true);
    
    if (index === question.correct) {
      setCorrectAnswers(correctAnswers + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < module.quiz.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizComplete(true);
    }
  };

  const score = Math.round((correctAnswers / module.quiz.length) * 100);

  if (quizComplete) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto text-center"
      >
        <div className="bg-card border border-border rounded-3xl overflow-hidden">
          {/* Trophy/Result Image */}
          <div className="relative h-40 overflow-hidden">
            <img 
              src="/images/content/quiz-trophy.jpg" 
              alt="Resultado del quiz"
              className="w-full h-full object-cover"
            />
            <div className={`absolute inset-0 ${score >= 70 ? 'bg-success/40' : 'bg-warning/40'}`} />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
          </div>
          
          <div className="p-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
            >
              {score >= 70 ? (
                <div className="w-24 h-24 mx-auto mb-6 bg-success/20 rounded-full flex items-center justify-center">
                  <Trophy className="w-12 h-12 text-success" />
                </div>
              ) : (
                <div className="w-24 h-24 mx-auto mb-6 bg-warning/20 rounded-full flex items-center justify-center">
                  <Star className="w-12 h-12 text-warning" />
                </div>
              )}
            </motion.div>

            <h2 className="text-3xl font-bold mb-4 text-foreground">
              {score >= 70 ? "Excelente trabajo!" : "Buen intento!"}
            </h2>
            
            <p className="text-muted-foreground mb-6">
              {score >= 70 
                ? "Has demostrado un gran conocimiento sobre seguridad digital." 
                : "Repasa el contenido y vuelve a intentarlo para mejorar tu puntuacion."}
            </p>

            <div className="bg-secondary/50 rounded-2xl p-6 mb-8">
              <div className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                {score}%
              </div>
              <p className="text-muted-foreground">
                {correctAnswers} de {module.quiz.length} respuestas correctas
              </p>
            </div>

            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onBack}
                className="flex-1 bg-secondary text-secondary-foreground font-bold py-4 px-6 rounded-xl"
              >
                Revisar contenido
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onComplete(score)}
                className="flex-1 bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold py-4 px-6 rounded-xl"
              >
                Continuar
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto"
    >
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Volver</span>
        </button>
        <span className="text-muted-foreground">
          Pregunta {currentQuestion + 1} de {module.quiz.length}
        </span>
      </div>

      <ProgressBar current={currentQuestion + 1} total={module.quiz.length} />

      <div className="bg-card border border-border rounded-3xl overflow-hidden mt-6">
        {/* Quiz Header Image */}
        <div className="relative h-32 overflow-hidden">
          <img 
            src="/images/content/thinking-brain.jpg" 
            alt="Quiz"
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 bg-gradient-to-br ${module.color} opacity-50`} />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
          <div className="absolute bottom-4 left-6 right-6">
            <div className="flex items-center gap-2 text-white">
              <Brain className="w-5 h-5" />
              <span className="font-semibold">Quiz - {module.title}</span>
            </div>
          </div>
        </div>
        
        <div className="p-8">
          <h2 className="text-2xl font-bold mb-8 text-foreground text-balance">{question.question}</h2>

        <div className="space-y-4">
          {question.options.map((option, index) => (
            <motion.button
              key={index}
              whileHover={selectedAnswer === null ? { scale: 1.01 } : {}}
              whileTap={selectedAnswer === null ? { scale: 0.99 } : {}}
              onClick={() => handleAnswer(index)}
              disabled={selectedAnswer !== null}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                selectedAnswer === null
                  ? "border-border hover:border-primary bg-secondary/50 hover:bg-secondary"
                  : selectedAnswer === index
                    ? index === question.correct
                      ? "border-success bg-success/20"
                      : "border-destructive bg-destructive/20"
                    : index === question.correct
                      ? "border-success bg-success/20"
                      : "border-border bg-secondary/30 opacity-50"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  selectedAnswer === null
                    ? "bg-muted text-muted-foreground"
                    : selectedAnswer === index
                      ? index === question.correct
                        ? "bg-success text-white"
                        : "bg-destructive text-white"
                      : index === question.correct
                        ? "bg-success text-white"
                        : "bg-muted text-muted-foreground"
                }`}>
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="text-foreground">{option}</span>
              </div>
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`mt-6 p-4 rounded-xl ${
                selectedAnswer === question.correct
                  ? "bg-success/20 border border-success/30"
                  : "bg-destructive/20 border border-destructive/30"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                {selectedAnswer === question.correct ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-success" />
                    <span className="font-semibold text-success">Correcto!</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-5 h-5 text-destructive" />
                    <span className="font-semibold text-destructive">Incorrecto</span>
                  </>
                )}
              </div>
              <p className="text-muted-foreground text-sm">{question.explanation}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {showResult && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleNext}
            className="w-full mt-6 bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2"
          >
            <span>{currentQuestion < module.quiz.length - 1 ? "Siguiente pregunta" : "Ver resultado"}</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        )}
        </div>
      </div>
    </motion.div>
  );
}

function Header({ totalPoints, completedModules }: { totalPoints: number; completedModules: number[] }) {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Shield className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">CiberSeguro</h1>
            <p className="text-xs text-muted-foreground">OVA Audiovisual</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-secondary px-4 py-2 rounded-full">
            <Star className="w-5 h-5 text-warning" />
            <span className="font-bold text-foreground">{totalPoints}</span>
            <span className="text-xs text-muted-foreground">pts</span>
          </div>
          <div className="hidden sm:flex items-center gap-2 bg-secondary px-4 py-2 rounded-full">
            <BookOpen className="w-5 h-5 text-primary" />
            <span className="font-bold text-foreground">{completedModules.length}/{modules.length}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

function WelcomeSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-12"
    >
      {/* Hero Image Section */}
      <div className="relative rounded-3xl overflow-hidden mb-8">
        <img 
          src="/images/hero-cybersecurity.jpg" 
          alt="Seguridad Digital - Estudiante protegido en el mundo digital"
          className="w-full h-64 md:h-80 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center">
                <Shield className="w-8 h-8 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                  Bienvenido a <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">CiberSeguro</span>
                </h1>
              </div>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl text-balance">
              Aprende a protegerte en el mundo digital de forma interactiva con videos, narracion y cuestionarios.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <div className="flex items-center gap-2 bg-secondary px-4 py-2 rounded-full">
          <Video className="w-5 h-5 text-primary" />
          <span className="text-sm text-foreground">Videos Educativos</span>
        </div>
        <div className="flex items-center gap-2 bg-secondary px-4 py-2 rounded-full">
          <Headphones className="w-5 h-5 text-accent" />
          <span className="text-sm text-foreground">Narracion de Audio</span>
        </div>
        <div className="flex items-center gap-2 bg-secondary px-4 py-2 rounded-full">
          <Brain className="w-5 h-5 text-chart-3" />
          <span className="text-sm text-foreground">Quizzes Interactivos</span>
        </div>
      </div>
    </motion.section>
  );
}

// Main App
export default function OVASeguridad() {
  const { completedModules, quizScores, totalPoints, completeModule } = useProgress();
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [view, setView] = useState<"modules" | "content" | "quiz">("modules");

  const handleModuleClick = (module: Module) => {
    setSelectedModule(module);
    setView("content");
  };

  const handleStartQuiz = () => {
    setView("quiz");
  };

  const handleQuizComplete = (score: number) => {
    if (selectedModule) {
      completeModule(selectedModule.id, score);
    }
    setView("modules");
    setSelectedModule(null);
  };

  const handleBack = () => {
    if (view === "quiz") {
      setView("content");
    } else {
      setView("modules");
      setSelectedModule(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header totalPoints={totalPoints} completedModules={completedModules} />

      <main className="container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {view === "modules" && (
            <motion.div
              key="modules"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <WelcomeSection />

              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-foreground">Tu progreso</h2>
                  <span className="text-muted-foreground">
                    {completedModules.length} de {modules.length} completados
                  </span>
                </div>
                <ProgressBar current={completedModules.length} total={modules.length} />
              </div>

              <h2 className="text-2xl font-bold mb-6 text-foreground">Modulos de Aprendizaje</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {modules.map((module, index) => (
                  <motion.div
                    key={module.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <ModuleCard
                      module={module}
                      isCompleted={completedModules.includes(module.id)}
                      score={quizScores[module.id]}
                      onClick={() => handleModuleClick(module)}
                    />
                  </motion.div>
                ))}
              </div>

              {completedModules.length === modules.length && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-12 text-center bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl p-8 border border-primary/30"
                >
                  <Trophy className="w-16 h-16 mx-auto mb-4 text-warning" />
                  <h2 className="text-3xl font-bold mb-2 text-foreground">Felicitaciones!</h2>
                  <p className="text-muted-foreground mb-4">
                    Has completado todos los modulos. Ahora eres un experto en seguridad digital.
                  </p>
                  <div className="inline-flex items-center gap-2 bg-warning/20 px-6 py-3 rounded-full">
                    <Star className="w-6 h-6 text-warning" />
                    <span className="font-bold text-xl text-foreground">{totalPoints} puntos totales</span>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {view === "content" && selectedModule && (
            <ContentView
              key="content"
              module={selectedModule}
              onStartQuiz={handleStartQuiz}
              onBack={handleBack}
            />
          )}

          {view === "quiz" && selectedModule && (
            <QuizView
              key="quiz"
              module={selectedModule}
              onComplete={handleQuizComplete}
              onBack={handleBack}
            />
          )}
        </AnimatePresence>
      </main>

      <footer className="border-t border-border mt-12 py-8 text-center text-muted-foreground">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-primary" />
            <span className="font-semibold text-foreground">CiberSeguro</span>
          </div>
          <p className="text-sm">
            OVA Audiovisual sobre Seguridad Digital y Uso Responsable de Redes Sociales
          </p>
          <p className="text-xs mt-2">
            Creado para estudiantes - Aprende con videos, audio y practica
          </p>
        </div>
      </footer>
    </div>
  );
}
