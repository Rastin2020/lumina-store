import { getProducts } from '@/lib/data';
import AddToCart from '@/components/AddToCart';

export default async function Home() {
  // Fetching data directly in the component - Next.js magic!
  const products = await getProducts();

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-50 selection:bg-emerald-500/30">
      {/* HEADER */}
      <header className="border-b border-neutral-800 bg-neutral-950/50 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-tighter">LUMINA</h1>
          <nav className="space-x-6 text-sm font-medium text-neutral-400">
            <a href="#" className="hover:text-white transition-colors">Library</a>
            <a href="#" className="hover:text-white transition-colors">Cart (0)</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
          Curated Digital Editions.
        </h2>
        <p className="text-lg text-neutral-400 max-w-xl">
          High-performance, server-rendered storefront demonstrating the Next.js App Router, React Server Components, and strict Client boundaries.
        </p>
      </section>

      {/* PRODUCT GRID */}
      <section className="max-w-6xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="group flex flex-col bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden hover:border-neutral-700 transition-colors"
            >
              {/* Simulated Book Cover */}
              <div className={`h-64 bg-gradient-to-br ${product.theme} p-6 flex flex-col justify-between border-b border-neutral-800`}>
                <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
                  {product.category}
                </span>
                <div>
                  <h3 className="text-xl font-serif font-bold leading-tight mb-1">
                    {product.title}
                  </h3>
                  <p className="text-sm text-neutral-300">by {product.author}</p>
                </div>
              </div>

              {/* Product Details & Client Component Button */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div className="mb-6 flex justify-between items-center">
                  <span className="text-sm text-neutral-400">Digital Edition</span>
                  <span className="font-mono font-medium">${product.price.toFixed(2)}</span>
                </div>
                
                {/* This is the Client Boundary. The rest of the card is static HTML, 
                  but this button carries JavaScript for interactivity.
                */}
                <AddToCart title={product.title} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}