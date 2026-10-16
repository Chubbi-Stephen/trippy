import { Product } from '../types';

export const seedProducts: Product[] = [
  // ===== PAINTINGS =====
  {
    id: 'trippy-painting-001',
    name: 'Dusk Over Still Water',
    artist: 'Trippy',
    description:
      'A large-format oil painting capturing the luminous silence of a lake at dusk. Deep greys dissolve into near-white at the horizon, with a single vertical reflection breaking the stillness. Signed and dated on reverse.',
    price: 580000,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=600&q=75&fm=webp',
    medium: 'Oil on linen',
    dimensions: '100 × 140 cm',
    category: 'Paintings',
    status: 'now-selling',
    featured: true,
  },
  {
    id: 'trippy-painting-002',
    name: 'Ashen Study No.3',
    artist: 'Trippy',
    description:
      'A gestural study in charcoal and ash-grey gouache. The figure dissolves at its edges, occupying the canvas without quite touching it. Part of the ongoing "Ashen Studies" series — 12 works total.',
    price: 320000,
    image: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&w=600&q=75&fm=webp',
    medium: 'Gouache on paper',
    dimensions: '60 × 80 cm',
    category: 'Paintings',
    status: 'now-selling',
    featured: true,
  },
  {
    id: 'trippy-painting-003',
    name: 'Monument (White)',
    artist: 'Trippy',
    description:
      'An imposing vertical canvas — almost entirely white, with a barely-perceptible form rising from the lower third. The texture carries the painting: thick impasto layering applied with a palette knife.',
    price: 750000,
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=600&q=75&fm=webp',
    medium: 'Acrylic and oil on canvas',
    dimensions: '120 × 180 cm',
    category: 'Paintings',
    status: 'now-selling',
    featured: true,
  },
  {
    id: 'trippy-painting-004',
    name: 'Interior with Grey Light',
    artist: 'Trippy',
    description:
      'A quiet domestic interior rendered in a monochromatic range from near-black to white. The source of light is unseen; only its effect is recorded. Framed in raw oak.',
    price: 410000,
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=600&q=75&fm=webp',
    medium: 'Oil on panel',
    dimensions: '50 × 70 cm',
    category: 'Paintings',
    status: 'discount',
    discountPrice: 310000,
    featured: false,
  },

  // ===== PRINTS =====
  {
    id: 'trippy-print-001',
    name: 'Archive Print — Dusk Over Still Water',
    artist: 'Trippy',
    description:
      'Archival pigment print of the original oil painting "Dusk Over Still Water." Printed on 310gsm Hahnemühle Photo Rag. Limited edition of 30. Numbered and signed in pencil by the artist.',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=600&q=75&fm=webp',
    medium: 'Archival pigment print',
    dimensions: '50 × 70 cm',
    category: 'Prints',
    status: 'now-selling',
    featured: true,
  },
  {
    id: 'trippy-print-002',
    name: 'Form Study I — Risograph',
    artist: 'Trippy',
    description:
      'Two-colour risograph print in Midnight and Cool Grey inks on cream Munken uncoated paper. Printed in Lagos at a local studio. Edition of 50.',
    price: 28000,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=75&fm=webp',
    medium: 'Risograph, 2-colour',
    dimensions: '29.7 × 42 cm',
    category: 'Prints',
    status: 'now-selling',
    featured: false,
  },
  {
    id: 'trippy-print-003',
    name: 'The Weight of Silence',
    artist: 'Trippy',
    description:
      'A typographic print pairing an original text fragment with a geometric composition. Screen-printed in three passes on heavyweight cotton stock.',
    price: 35000,
    image: 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?auto=format&fit=crop&w=600&q=75&fm=webp',
    medium: 'Screen print, 3-colour',
    dimensions: '42 × 59.4 cm',
    category: 'Prints',
    status: 'sold-out',
    featured: false,
  },

  // ===== PLAYGROUND =====
  {
    id: 'trippy-merch-001',
    name: 'Trippy — Studio Tee',
    artist: 'Trippy',
    description:
      'Heavyweight 260gsm 100% organic cotton tee in washed black. Front: a minimal wordmark. Back: coordinates of the studio. Relaxed, boxy fit. Pre-shrunk.',
    price: 18000,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=75&fm=webp',
    medium: 'Washed organic cotton, 260gsm',
    category: 'Playground',
    status: 'now-selling',
    featured: false,
  },
  {
    id: 'trippy-merch-002',
    name: 'Note — Sketchbook',
    artist: 'Trippy',
    description:
      'Linen-bound sketchbook, A5, 160 pages of 200gsm Fabriano Artistico hot-press paper. Debossed "NOTE" on the cover. The exact book used in the studio.',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=75&fm=webp',
    medium: 'Linen-bound, 200gsm paper',
    dimensions: 'A5 — 14.8 × 21 cm',
    category: 'Playground',
    status: 'now-selling',
    featured: false,
  },
];
