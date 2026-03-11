export interface Product {
  id: string;
  title: string;
  author: string;
  price: number;
  category: string;
  theme: string; // Tailwind gradient classes for the cover
}

// Simulated database fetch with a forced delay to prove Server-Side Rendering
export const getProducts = async (): Promise<Product[]> => {
  await new Promise((resolve) => setTimeout(resolve, 800)); // 800ms artificial latency
  
  return [
    { 
      id: '1', 
      title: 'Dread: An Appalachian Tale', 
      author: 'A. Cryptid', 
      price: 14.99, 
      category: 'Horror', 
      theme: 'from-zinc-900 to-black' 
    },
    { 
      id: '2', 
      title: 'Ember & Ash', 
      author: 'E. Lovers', 
      price: 18.99, 
      category: 'Fantasy Romance', 
      theme: 'from-rose-900 to-black' 
    },
    { 
      id: '3', 
      title: 'The Stoic Mind', 
      author: 'M. Aurelius', 
      price: 12.99, 
      category: 'Philosophy', 
      theme: 'from-slate-700 to-slate-900' 
    },
    { 
      id: '4', 
      title: 'The Home Apothecary', 
      author: 'H. Roots', 
      price: 22.00, 
      category: 'Survival & Herbalism', 
      theme: 'from-emerald-900 to-black' 
    },
  ];
};