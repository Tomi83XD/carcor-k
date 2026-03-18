import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Wind, Usb, Snowflake } from 'lucide-react';

const fleet = [
  {
    id: 1,
    name: 'Mercedes-Benz O 500',
    type: 'Semi Cama',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&auto=format&fit=crop',
    features: [
      { icon: Star, label: 'Asientos reclinables' },
      { icon: Wind, label: 'Aire acondicionado' },
      { icon: Usb, label: 'Puertos USB' },
      { icon: Snowflake, label: 'Calefacción' },
    ],
    capacity: '46 pasajeros',
    description: 'Nuestra unidad premium para viajes nocturnos. Máximo confort con asientos semi-cama reclinables.',
  },
  {
    id: 2,
    name: 'Volvo 9800',
    type: 'Diferencial',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&auto=format&fit=crop',
    features: [
      { icon: Star, label: 'Asientos ergonómicos' },
      { icon: Wind, label: 'Climatización' },
      { icon: Usb, label: 'WiFi gratis' },
      { icon: Snowflake, label: 'TV a bordo' },
    ],
    capacity: '42 pasajeros',
    description: 'Diseñado para viajes diurnos con el máximo confort. Nadie viaja parado.',
  },
  {
    id: 3,
    name: 'Scania K400',
    type: 'Ejecutivo',
    image: 'https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?w=800&auto=format&fit=crop',
    features: [
      { icon: Star, label: 'Asientos de cuero' },
      { icon: Wind, label: 'Aire acondicionado' },
      { icon: Usb, label: 'Cargador USB' },
      { icon: Snowflake, label: 'Baño a bordo' },
    ],
    capacity: '38 pasajeros',
    description: 'Para quienes buscan lo mejor. Viaje ejecutivo con atención personalizada.',
  },
];

export function FleetSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % fleet.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + fleet.length) % fleet.length);
  };

  return (
    <section id="flota" className="py-20 md:py-32 bg-white dark:bg-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-sm font-bold rounded-full mb-4"
          >
            Nuestra Flota
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4">
            Confort y seguridad en <span className="text-blue-600">cada viaje</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Contamos con unidades modernas equipadas con la última tecnología para tu comodidad.
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="relative"
        >
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white dark:bg-slate-800 rounded-full shadow-lg flex items-center justify-center text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors hidden md:flex"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white dark:bg-slate-800 rounded-full shadow-lg flex items-center justify-center text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors hidden md:flex"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Cards Container */}
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6"
              animate={{ x: `-${currentIndex * 100}%` }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {fleet.map((vehicle, index) => (
                <motion.div
                  key={vehicle.id}
                  className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex-shrink-0"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ 
                    opacity: currentIndex === index ? 1 : 0.5, 
                    scale: currentIndex === index ? 1 : 0.95 
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="bg-gray-50 dark:bg-slate-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500">
                    {/* Image */}
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={vehicle.image}
                        alt={vehicle.name}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      
                      {/* Badge */}
                      <div className="absolute top-4 left-4">
                        <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${
                          vehicle.type === 'Semi Cama' 
                            ? 'bg-amber-500 text-white' 
                            : vehicle.type === 'Diferencial'
                            ? 'bg-blue-500 text-white'
                            : 'bg-purple-500 text-white'
                        }`}>
                          {vehicle.type}
                        </span>
                      </div>

                      {/* Title Overlay */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-2xl font-bold text-white mb-1">{vehicle.name}</h3>
                        <p className="text-white/80 text-sm">{vehicle.capacity}</p>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                        {vehicle.description}
                      </p>

                      {/* Features */}
                      <div className="grid grid-cols-2 gap-3">
                        {vehicle.features.map((feature) => (
                          <div
                            key={feature.label}
                            className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
                          >
                            <feature.icon className="w-4 h-4 text-blue-500" />
                            <span>{feature.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {fleet.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentIndex === index
                    ? 'bg-blue-600 w-8'
                    : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
