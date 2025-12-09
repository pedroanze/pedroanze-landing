import { motion } from 'motion/react';
import { useRef } from 'react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  // URL del video - Reemplazar con el video real (MP4, WebM, etc.)
  const videoUrl = "/video-presentacion.mp4"; // Cambiar por la URL real del video
  const videoPoster = "/Miniatura de YouTube - Aprende a programar ¡Comienza hoy mismo!.png";

  return (
    <section 
      id="inicio" 
      ref={containerRef}
      className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6 bg-white"
    >
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Contenido de texto */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-light mb-6 text-gray-900 leading-tight tracking-tight"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Desarrollo de Software{' '}
              <span className="font-normal text-gray-600">Comercial Web</span>
            </motion.h1>
            
            <motion.p 
              className="text-lg md:text-xl text-gray-600 mb-8 font-light leading-relaxed"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Integración de IA, arquitectura desacoplada y desarrollo profesional orientado a la competencia.
            </motion.p>

            <motion.p 
              className="text-sm text-gray-500 mb-12 uppercase tracking-wider font-medium"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Instructor: Lic. Pedro Anze
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <motion.a
                href="/temas"
                className="px-8 py-3 bg-gray-900 text-white rounded-sm font-medium hover:bg-gray-800 transition-colors text-center text-sm tracking-wide"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Ver Temas del Curso
              </motion.a>
              
              <motion.a
                href="/evaluaciones"
                className="px-8 py-3 border border-gray-300 text-gray-700 rounded-sm font-medium hover:bg-gray-50 transition-colors text-center text-sm tracking-wide"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Ir a Evaluaciones
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Video */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative w-full aspect-video bg-gray-100 rounded overflow-hidden"
          >
            <video
              src={videoUrl}
              poster={videoPoster}
              controls
              className="w-full h-full object-cover"
              preload="metadata"
            >
              Tu navegador no soporta la reproducción de videos.
            </video>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

