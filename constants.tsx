import { 
  Hammer, 
  Home, 
  PaintBucket, 
  Key, 
  FileText, 
  HardHat 
} from 'lucide-react';
import { Service, Property, Testimonial, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Sobre Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Inmuebles', href: '#inmuebles' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' },
];

export const SERVICES: Service[] = [
  {
    id: 'reformas',
    title: 'Reformas Integrales',
    description: 'Transformamos espacios completos. Desde el diseño inicial hasta los acabados finales, gestionamos la renovación total de su vivienda o local comercial con materiales de primera calidad.',
    icon: Hammer,
  },
  {
    id: 'construccion',
    title: 'Construcción y Obras',
    description: 'Ejecución de obras nuevas con rigurosidad técnica. Levantamos su hogar desde los cimientos, cumpliendo plazos y normativas vigentes en el Aljarafe.',
    icon: HardHat,
  },
  {
    id: 'rehabilitacion',
    title: 'Rehabilitación de Viviendas',
    description: 'Recuperamos el valor de edificios antiguos. Restauración de fachadas, refuerzo de estructuras y modernización de instalaciones manteniendo la esencia original.',
    icon: PaintBucket,
  },
  {
    id: 'compra-venta',
    title: 'Compra-Venta Inmobiliaria',
    description: 'Gestión integral en la compra y venta de inmuebles. Disponemos de una cartera exclusiva y ofrecemos valoración real de mercado para su propiedad.',
    icon: Key,
  },
  {
    id: 'proyectos',
    title: 'Proyectos Técnicos',
    description: 'Oficina técnica propia para licencias de obra, cédulas de habitabilidad, certificados energéticos y dirección facultativa de proyectos.',
    icon: FileText,
  },
  {
    id: 'exteriores',
    title: 'Piscinas y Jardines',
    description: 'Diseño y construcción de zonas exteriores, piscinas de obra y paisajismo para disfrutar del clima de Sevilla en la comodidad de su hogar.',
    icon: Home,
  },
];

export const PROPERTIES: Property[] = [
  {
    id: 'p1',
    title: 'Chalet Independiente de Lujo',
    price: '450.000 €',
    location: 'Mairena del Aljarafe, Sevilla',
    specs: '4 Hab | 3 Baños | 280m² | Piscina',
    imageUrl: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=800&auto=format&fit=crop',
    type: 'Venta',
    description: 'Espectacular chalet independiente situado en una de las mejores zonas de Mairena. Dispone de amplio salón con chimenea, cocina de diseño con isla, y jardín privado con piscina de agua salada. Materiales de Porcelanosa y climatización centralizada.',
    features: ['Piscina privada', 'Jardín consolidado', 'Garaje doble', 'Placas solares', 'Domótica básica']
  },
  {
    id: 'p2',
    title: 'Ático con Terraza Panorámica',
    price: '215.000 €',
    location: 'Tomares, Sevilla',
    specs: '2 Hab | 2 Baños | 110m²',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop',
    type: 'Venta',
    description: 'Ático dúplex con una impresionante terraza de 40m² con vistas a Sevilla. Recientemente reformado con suelo de tarima flotante y ventanas de PVC con rotura de puente térmico. Ubicación privilegiada cerca de zonas comerciales.',
    features: ['Terraza 40m²', 'Reformado', 'Ascensor', 'Trastero', 'Aire centralizado']
  },
  {
    id: 'p3',
    title: 'Adosado Familiar Reformado',
    price: '289.000 €',
    location: 'Bormujos, Sevilla',
    specs: '3 Hab | 2 Baños | 150m² | Garaje',
    imageUrl: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=800&auto=format&fit=crop',
    type: 'Venta',
    description: 'Vivienda adosada ideal para familias. Cuenta con patio delantero y trasero, sótano habilitado como zona de juegos y buhardilla. La cocina se entrega totalmente equipada con electrodomésticos de alta gama.',
    features: ['Sótano', 'Buhardilla', 'Patio', 'Garaje en superficie', 'Armarios empotrados']
  },
  {
    id: 'p4',
    title: 'Parcela Urbanizable',
    price: '95.000 €',
    location: 'Espartinas, Sevilla',
    specs: '500m² | Uso Residencial',
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop',
    type: 'Venta',
    description: 'Oportunidad única para construir la casa de tus sueños. Parcela rectangular, llana y vallada en urbanización consolidada con todos los suministros a pie de parcela. Proyecto básico disponible opcionalmente.',
    features: ['Suministros luz/agua', 'Alcantarillado', 'Acerado', 'Vallada', 'Orientación Sur']
  },
  {
    id: 'p5',
    title: 'Piso Señorial en Casco Antiguo',
    price: '340.000 €',
    location: 'Sevilla Centro',
    specs: '3 Hab | 2 Baños | 135m²',
    imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800&auto=format&fit=crop',
    type: 'Venta',
    description: 'Exclusivo piso con techos altos y balcones a la calle. Conserva elementos originales como suelos hidráulicos restaurados. Edificio con encanto y ascensor. Perfecto para inversión o vivienda habitual.',
    features: ['Techos altos', 'Suelo hidráulico', 'Ascensor', 'Balcones', 'Exterior']
  },
  {
    id: 'p6',
    title: 'Local Comercial Diáfano',
    price: '1.200 €/mes',
    location: 'Mairena del Aljarafe, PISA',
    specs: '180m² | Escaparate',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop',
    type: 'Alquiler',
    description: 'Local comercial en esquina con gran visibilidad en el Parque Empresarial PISA. Totalmente diáfano, listo para entrar. Dispone de dos baños (uno adaptado) y falso techo desmontable con iluminación LED.',
    features: ['Gran escaparate', 'Hace esquina', 'Climatizado', 'Baño adaptado', 'Salida de humos']
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Carlos Mendoza',
    role: 'Cliente Reforma Integral',
    text: 'Contratamos a Construcciones Aljarafe para reformar nuestro piso en Sevilla capital. La profesionalidad del equipo y el cumplimiento de los plazos fue impecable. Totalmente recomendados.',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Ana García',
    role: 'Vendedora de Inmueble',
    text: 'Me ayudaron a vender mi casa en Gelves en tiempo récord y gestionaron toda la documentación. Además, me asesoraron para la compra de mi nueva vivienda.',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Roberto Jiménez',
    role: 'Proyecto de Obra Nueva',
    text: 'Construyeron nuestra casa de cero. La transparencia en el presupuesto y la calidad de los acabados superaron nuestras expectativas. Gracias por hacer realidad nuestro sueño.',
    rating: 5,
  },
];

export const PROJECTS_GALLERY = [
  { url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop", title: "Villa Moderna en Simón Verde" },
  { url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=800&auto=format&fit=crop", title: "Reforma Integral Triana" },
  { url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop", title: "Diseño de Interiores Bormujos" },
  { url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop", title: "Cocina Minimalista Mairena" },
  { url: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=800&auto=format&fit=crop", title: "Baño Suite Mármol" },
  { url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=800&auto=format&fit=crop", title: "Piscina Infinity Gelves" },
  { url: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=800&auto=format&fit=crop", title: "Salón Doble Altura" },
  { url: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop", title: "Oficinas Corporativas Sevilla" },
];