/* Rubros y necesidades de la portada. Para sumar un rubro: copiar un bloque y cambiarlo.
   phrase: como se lee en el titular. items: [nombre, precio en USD de ejemplo]. */
export const BIZ = {
  barber: { bg: '#C8281F', ink: '#fff', soft: '#FBE3E1',
    es: { opt: 'Barbería', phrase: 'una barbería', name: 'Tu barbería', items: [['Corte', 25], ['Corte y barba', 38], ['Barba', 18]], prize: 'Corte gratis' },
    en: { opt: 'Barbershop', phrase: 'a barbershop', name: 'Your barbershop', items: [['Haircut', 25], ['Cut and beard', 38], ['Beard', 18]], prize: 'Free haircut' } },
  food: { bg: '#FFB000', ink: '#17153B', soft: '#FFF0CC',
    es: { opt: 'Restaurante', phrase: 'un restaurante', name: 'Tu restaurante', items: [['Tacos al pastor', 12], ['Quesadilla', 9], ['Agua fresca', 4]], book: ['Mesa para 2', 'Mesa para 4', 'Mesa para 6'], prize: 'Postre gratis' },
    en: { opt: 'Restaurant', phrase: 'a restaurant', name: 'Your restaurant', items: [['Tacos al pastor', 12], ['Quesadilla', 9], ['Agua fresca', 4]], book: ['Table for 2', 'Table for 4', 'Table for 6'], prize: 'Free dessert' } },
  nails: { bg: '#FF9CC2', ink: '#17153B', soft: '#FFE6F0',
    es: { opt: 'Salón de uñas', phrase: 'un salón de uñas', name: 'Tu salón', items: [['Semipermanente', 35], ['Acrílicas', 55], ['Pedicura', 40]], prize: 'Pedicura gratis' },
    en: { opt: 'Nail salon', phrase: 'a nail salon', name: 'Your salon', items: [['Gel manicure', 35], ['Acrylics', 55], ['Pedicure', 40]], prize: 'Free pedicure' } },
  clean: { bg: '#6FD0EC', ink: '#17153B', soft: '#DDF5FC',
    es: { opt: 'Servicio de limpieza', phrase: 'un servicio de limpieza', name: 'Tu servicio', items: [['Casa chica', 90], ['Casa grande', 150], ['Limpieza profunda', 220]], prize: 'Una hora gratis' },
    en: { opt: 'Cleaning service', phrase: 'a cleaning service', name: 'Your service', items: [['Small home', 90], ['Large home', 150], ['Deep clean', 220]], prize: 'One free hour' } },
  auto: { bg: '#1D4ED8', ink: '#fff', soft: '#E0E8FD',
    es: { opt: 'Taller mecánico', phrase: 'un taller mecánico', name: 'Tu taller', items: [['Cambio de aceite', 60], ['Frenos', 180], ['Diagnóstico', 45]], prize: 'Revisión gratis' },
    en: { opt: 'Auto shop', phrase: 'an auto shop', name: 'Your shop', items: [['Oil change', 60], ['Brakes', 180], ['Diagnostics', 45]], prize: 'Free check-up' } },
  gym: { bg: '#B9E04B', ink: '#17153B', soft: '#EFF9D3',
    es: { opt: 'Gimnasio', phrase: 'un gimnasio', name: 'Tu gimnasio', items: [['Funcional', 15], ['Fuerza', 15], ['Bici', 12]], prize: 'Un mes gratis' },
    en: { opt: 'Gym', phrase: 'a gym', name: 'Your gym', items: [['Functional', 15], ['Strength', 15], ['Cycling', 12]], prize: 'One free month' } },
  shop: { bg: '#0B7A5B', ink: '#fff', soft: '#DBF3EB',
    es: { opt: 'Tienda', phrase: 'una tienda', name: 'Tu tienda', items: [['Camiseta', 22], ['Gorra', 18], ['Bolso', 34]], book: ['Retiro en tienda', 'Probador', 'Asesoría'], prize: '20% de descuento' },
    en: { opt: 'Store', phrase: 'a store', name: 'Your store', items: [['T-shirt', 22], ['Cap', 18], ['Bag', 34]], book: ['Store pickup', 'Fitting room', 'Styling'], prize: '20% off' } },
  other: { bg: '#FF6B2C', ink: '#17153B', soft: '#FFE6DB',
    es: { opt: 'Otro negocio', phrase: 'otro negocio', name: 'Tu negocio', items: [['Básico', 20], ['Completo', 45], ['Premium', 80]], prize: 'Un regalo' },
    en: { opt: 'Another business', phrase: 'another business', name: 'Your business', items: [['Basic', 20], ['Complete', 45], ['Premium', 80]], prize: 'A gift' } },
};
export const NEEDS = {
  book:    { es: 'que reserven solos', en: 'people to book online' },
  order:   { es: 'recibir pedidos', en: 'to take orders' },
  loyal:   { es: 'que los clientes vuelvan', en: 'customers to come back' },
  numbers: { es: 'ver mis números', en: 'to see my numbers' },
};
