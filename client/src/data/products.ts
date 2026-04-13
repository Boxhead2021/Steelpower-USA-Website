export interface Product {
  id: string;
  name: string;
  categoryId: string;
  description: string;
  image: string;
  price: number;
  unit: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  factoryImage?: string;
}

export const categories: Category[] = [
  { id: 'durafence', name: 'Metal Fence Products', description: 'Premium aluminum fencing systems', image: '/images/product-durafence.png', factoryImage: '/images/fence-factory.png' },
  { id: 'metal-roof', name: 'Metal Roof Products', description: 'Durable and energy-efficient roofing', image: '/images/product-roof.png', factoryImage: '/images/metal-roof-factory.png' },
  { id: 'pergola', name: 'Pergola Equipment', description: 'Architectural aluminum pergolas', image: '/images/product-pergola.png', factoryImage: '/images/pergola-factory.png' },
  { id: 'gutters', name: 'Seamless Gutters', description: 'Custom-fit water management', image: '/images/product-gutters.png', factoryImage: '/images/gutter-factory.png' },
  { id: 'aluminum', name: 'Aluminum Profile', description: 'Structural and architectural extrusions', image: '/images/product-durafence.png', factoryImage: '/images/aluminum-factory.png' },
];

export const products: Product[] = [
  // Durafence
  { id: 'df-1', categoryId: 'durafence', name: 'Durafence Standard Slat 6"', description: '6-inch standard aluminum slat for privacy fencing.', image: '/images/product-durafence.png', price: 12.50, unit: 'linear ft' },
  { id: 'df-2', categoryId: 'durafence', name: 'Durafence Post 3x3', description: 'Heavy-duty 3x3 inch structural post for Durafence systems.', image: '/images/product-durafence.png', price: 45.00, unit: 'piece' },
  { id: 'df-3', categoryId: 'durafence', name: 'Durafence U-Channel', description: 'U-channel edge trim for finishing slat ends securely.', image: '/images/product-durafence.png', price: 8.75, unit: 'linear ft' },
  { id: 'df-4', categoryId: 'durafence', name: 'Durafence Post Cap', description: 'Decorative and protective aluminum cap for 3x3 posts.', image: '/images/product-durafence.png', price: 5.25, unit: 'piece' },
  { id: 'df-5', categoryId: 'durafence', name: 'Durafence Gate Kit', description: 'Complete hardware and frame kit for pedestrian gates.', image: '/images/product-durafence.png', price: 350.00, unit: 'kit' },

  // Metal Roof
  { id: 'mr-1', categoryId: 'metal-roof', name: 'Standing Seam Panel 16"', description: 'Concealed fastener standing seam metal roof panel.', image: '/images/product-roof.png', price: 3.80, unit: 'sq ft' },
  { id: 'mr-2', categoryId: 'metal-roof', name: 'Corrugated Metal Panel', description: 'Traditional exposed fastener corrugated roofing panel.', image: '/images/product-roof.png', price: 2.20, unit: 'sq ft' },
  { id: 'mr-3', categoryId: 'metal-roof', name: 'Ridge Cap Flashing', description: 'Precision-formed ridge cap for peak protection.', image: '/images/product-roof.png', price: 4.50, unit: 'linear ft' },
  { id: 'mr-4', categoryId: 'metal-roof', name: 'Eave Drip Edge', description: 'Drip edge flashing to direct water away from fascia.', image: '/images/product-roof.png', price: 1.75, unit: 'linear ft' },
  { id: 'mr-5', categoryId: 'metal-roof', name: 'Z-Closure', description: 'Metal Z-closure for securing and weatherproofing panel ends.', image: '/images/product-roof.png', price: 2.10, unit: 'linear ft' },

  // Pergola
  { id: 'pg-1', categoryId: 'pergola', name: 'Pergola Main Beam 2x6', description: 'Structural 2x6 aluminum beam for pergola framework.', image: '/images/product-pergola.png', price: 18.00, unit: 'linear ft' },
  { id: 'pg-2', categoryId: 'pergola', name: 'Pergola Column 4x4', description: 'Sturdy 4x4 aluminum supporting column.', image: '/images/product-pergola.png', price: 24.00, unit: 'linear ft' },
  { id: 'pg-3', categoryId: 'pergola', name: 'Louver Blade 1x3', description: 'Aerodynamic louver blade for shading roofs.', image: '/images/product-pergola.png', price: 6.50, unit: 'linear ft' },
  { id: 'pg-4', categoryId: 'pergola', name: 'Motorized Bracket Kit', description: 'Hardware kit to enable motorized louver rotation.', image: '/images/product-pergola.png', price: 450.00, unit: 'kit' },
  { id: 'pg-5', categoryId: 'pergola', name: 'Base Mount Plate', description: 'Heavy-duty base plate for anchoring 4x4 columns.', image: '/images/product-pergola.png', price: 35.00, unit: 'piece' },

  // Gutters
  { id: 'gt-1', categoryId: 'gutters', name: '6" K-Style Seamless Gutter', description: 'High-capacity 6-inch K-style aluminum gutter.', image: '/images/product-gutters.png', price: 5.50, unit: 'linear ft' },
  { id: 'gt-2', categoryId: 'gutters', name: '3x4 Downspout', description: 'Large capacity 3x4 inch aluminum rectangular downspout.', image: '/images/product-gutters.png', price: 4.20, unit: 'linear ft' },
  { id: 'gt-3', categoryId: 'gutters', name: 'Hidden Hanger with Screw', description: 'Heavy-duty hidden hanger for secure gutter mounting.', image: '/images/product-gutters.png', price: 1.50, unit: 'piece' },
  { id: 'gt-4', categoryId: 'gutters', name: 'A/B Elbow 3x4', description: 'Directional elbow for 3x4 downspouts.', image: '/images/product-gutters.png', price: 6.00, unit: 'piece' },
  { id: 'gt-5', categoryId: 'gutters', name: 'Gutter End Cap', description: 'Left and right end caps for 6" K-style gutters.', image: '/images/product-gutters.png', price: 3.50, unit: 'piece' },

  // Aluminum Profile
  { id: 'al-1', categoryId: 'aluminum', name: 'Square Tube 2x2', description: 'Versatile 2x2 inch aluminum square tubing (1/8" wall).', image: '/images/product-durafence.png', price: 8.50, unit: 'linear ft' },
  { id: 'al-2', categoryId: 'aluminum', name: 'Rectangular Tube 1x3', description: '1x3 inch rectangular aluminum extrusion.', image: '/images/product-durafence.png', price: 9.20, unit: 'linear ft' },
  { id: 'al-3', categoryId: 'aluminum', name: 'L-Angle 2x2', description: '2x2 inch aluminum angle extrusion.', image: '/images/product-durafence.png', price: 5.40, unit: 'linear ft' },
  { id: 'al-4', categoryId: 'aluminum', name: 'U-Channel 1x1', description: '1x1 inch architectural aluminum U-channel.', image: '/images/product-durafence.png', price: 4.10, unit: 'linear ft' },
  { id: 'al-5', categoryId: 'aluminum', name: 'Flat Bar 1/4 x 2', description: 'Solid 1/4" thick by 2" wide aluminum flat bar.', image: '/images/product-durafence.png', price: 6.80, unit: 'linear ft' },
];