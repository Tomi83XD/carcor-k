import { motion, AnimatePresence } from 'framer-motion';
import { Clock, MapPin, Armchair, Info, Check, Star } from 'lucide-react';
import { useState } from 'react';

interface Horario {
  id: number;
  salida: string;
  llegada: string;
  servicio: 'Común' | 'Diferencial' | 'Semi Cama';
  precio: number;
  asientosDisponibles: number;
}

interface ResultsSectionProps {
  origen: string;
  destino: string;
  pasajeros: number;
  isVisible: boolean;
  onReservar: (horario: Horario) => void;
}

const servicioConfig = {
  'Común': { color: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300', icon: null },
  'Diferencial': { color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300', icon: Star },
  'Semi Cama': { color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300', icon: Star },
};

// Horarios de ejemplo
const horariosEjemplo: Horario[] = [
  { id: 1, salida: '05:40', llegada: '06:40', servicio: 'Común', precio: 4500, asientosDisponibles: 12 },
  { id: 2, salida: '07:15', llegada: '08:15', servicio: 'Diferencial', precio: 4500, asientosDisponibles: 8 },
  { id: 3, salida: '09:30', llegada: '10:30', servicio: 'Diferencial', precio: 4500, asientosDisponibles: 15 },
  { id: 4, salida: '12:00', llegada: '13:00', servicio: 'Diferencial', precio: 4500, asientosDisponibles: 20 },
  { id: 5, salida: '15:45', llegada: '16:45', servicio: 'Diferencial', precio: 4500, asientosDisponibles: 6 },
  { id: 6, salida: '18:20', llegada: '19:20', servicio: 'Diferencial', precio: 4500, asientosDisponibles: 18 },
  { id: 7, salida: '20:10', llegada: '21:10', servicio: 'Semi Cama', precio: 4500, asientosDisponibles: 10 },
  { id: 8, salida: '21:30', llegada: '22:30', servicio: 'Diferencial', precio: 4500, asientosDisponibles: 14 },
  { id: 9, salida: '23:15', llegada: '00:15', servicio: 'Común', precio: 4500, asientosDisponibles: 22 },
];

export function ResultsSection({ origen, destino, pasajeros, isVisible, onReservar }: ResultsSectionProps) {
  const [selectedHorario, setSelectedHorario] = useState<number | null>(null);
  const [showInfo, setShowInfo] = useState<number | null>(null);

  // Filtrar horarios futuros (simulado)
  const ahora = new Date();
  const horaActual = ahora.getHours() * 60 + ahora.getMinutes();
  
  const horariosFiltrados = horariosEjemplo.filter(h => {
    const [horas, minutos] = h.salida.split(':').map(Number);
    const minutosSalida = horas * 60 + minutos;
    return minutosSalida >= horaActual;
  }).slice(0, 4);

  if (horariosFiltrados.length === 0) {
    // Si no hay horarios hoy, mostrar los primeros de mañana
    horariosEjemplo.slice(0, 3).forEach(h => horariosFiltrados.push(h));
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.5 }}
          className="relative z-20 -mt-8 px-4 pb-16"
        >
          <div className="max-w-4xl mx-auto">
            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-slate-700 overflow-hidden">
              {/* Header */}
              <div className="p-6 border-b border-gray-100 dark:border-slate-700 bg-gradient-to-r from-blue-50 to-transparent dark:from-blue-900/20 dark:to-transparent">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <motion.span
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="relative flex h-3 w-3"
                      >
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500" />
                      </motion.span>
                      <h2 className="text-xl font-black text-gray-900 dark:text-white">
                        Próximas Salidas
                      </h2>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {origen} <span className="mx-2">→</span> {destino} • {pasajeros} {pasajeros === 1 ? 'pasajero' : 'pasajeros'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <Clock className="w-4 h-4" />
                    <span>Horario local: {new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
              </div>

              {/* Horarios List */}
              <div className="divide-y divide-gray-100 dark:divide-slate-700">
                {horariosFiltrados.map((horario, index) => {
                  const config = servicioConfig[horario.servicio];
                  const Icon = config.icon;
                  const isSelected = selectedHorario === horario.id;
                  const isInfoOpen = showInfo === horario.id;

                  return (
                    <motion.div
                      key={horario.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`p-4 sm:p-6 transition-colors ${isSelected ? 'bg-blue-50 dark:bg-blue-900/20' : 'hover:bg-gray-50 dark:hover:bg-slate-800/50'}`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                        {/* Times */}
                        <div className="flex items-center gap-6 sm:gap-8">
                          <div className="text-center">
                            <p className="text-xs text-gray-400 dark:text-gray-500 uppercase font-bold tracking-wider mb-1">Salida</p>
                            <p className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white">{horario.salida}</p>
                          </div>
                          
                          <div className="hidden sm:flex flex-col items-center">
                            <span className="text-[10px] text-gray-400 dark:text-gray-500 uppercase font-bold mb-1">1h 00m</span>
                            <div className="w-20 h-0.5 bg-gray-200 dark:bg-gray-700 relative">
                              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-red-500 rounded-full" />
                            </div>
                          </div>

                          <div className="text-center">
                            <p className="text-xs text-gray-400 dark:text-gray-500 uppercase font-bold tracking-wider mb-1">Llegada</p>
                            <p className="text-xl sm:text-2xl font-bold text-gray-500 dark:text-gray-400">{horario.llegada}</p>
                          </div>
                        </div>

                        {/* Service Type */}
                        <div className="flex items-center gap-3 sm:ml-auto">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${config.color}`}>
                            {Icon && <Icon className="w-3 h-3" />}
                            {horario.servicio}
                          </span>
                          
                          <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                            <Armchair className="w-4 h-4" />
                            <span className={horario.asientosDisponibles < 10 ? 'text-red-500 font-semibold' : ''}>
                              {horario.asientosDisponibles} disp.
                            </span>
                          </div>
                        </div>

                        {/* Price & Actions */}
                        <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-6">
                          <div className="text-right">
                            <p className="text-2xl font-black text-gray-900 dark:text-white">
                              ${(horario.precio * pasajeros).toLocaleString()}
                            </p>
                            <p className="text-xs text-gray-400 dark:text-gray-500">
                              ${horario.precio.toLocaleString()} c/u
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <motion.button
                              onClick={() => setShowInfo(showInfo === horario.id ? null : horario.id)}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="p-2.5 border-2 border-gray-200 dark:border-slate-600 text-gray-600 dark:text-gray-300 rounded-xl hover:border-blue-500 hover:text-blue-500 transition-colors"
                            >
                              <Info className="w-5 h-5" />
                            </motion.button>

                            <motion.button
                              onClick={() => {
                                setSelectedHorario(horario.id);
                                onReservar(horario);
                              }}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className={`px-6 py-2.5 rounded-xl font-bold transition-all ${
                                isSelected
                                  ? 'bg-green-500 text-white'
                                  : 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100'
                              }`}
                            >
                              {isSelected ? (
                                <span className="flex items-center gap-2">
                                  <Check className="w-4 h-4" />
                                  Seleccionado
                                </span>
                              ) : (
                                'Reservar'
                              )}
                            </motion.button>
                          </div>
                        </div>
                      </div>

                      {/* Info Panel */}
                      <AnimatePresence>
                        {isInfoOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                              <div className="flex items-start gap-2">
                                <MapPin className="w-4 h-4 text-blue-500 mt-0.5" />
                                <div>
                                  <p className="font-semibold text-gray-900 dark:text-white">Terminal de salida</p>
                                  <p className="text-gray-500 dark:text-gray-400">{origen === 'Villa Carlos Paz' ? 'Terminal VCP - Andén 3' : 'Terminal Nueva Córdoba - Andén 80'}</p>
                                </div>
                              </div>
                              <div className="flex items-start gap-2">
                                <Armchair className="w-4 h-4 text-blue-500 mt-0.5" />
                                <div>
                                  <p className="font-semibold text-gray-900 dark:text-white">Comodidades</p>
                                  <p className="text-gray-500 dark:text-gray-400">A/C, calefacción, WiFi, USB</p>
                                </div>
                              </div>
                              <div className="flex items-start gap-2">
                                <Clock className="w-4 h-4 text-blue-500 mt-0.5" />
                                <div>
                                  <p className="font-semibold text-gray-900 dark:text-white">Puntualidad</p>
                                  <p className="text-gray-500 dark:text-gray-400">98% de salidas a tiempo</p>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>

              {/* Footer */}
              <div className="p-4 bg-gray-50 dark:bg-slate-800/50 border-t border-gray-100 dark:border-slate-700">
                <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                  Mostrando los próximos {horariosFiltrados.length} horarios disponibles
                </p>
              </div>
            </div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
