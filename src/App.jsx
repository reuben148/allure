import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import WelcomeAnimation from "./components/WelcomeAnimation";
import ProductList from "./components/ProductList";
import ShoppingCartSidebar from "./components/ShoppingCart";
import WhatsAppButton from "./components/WhatsAppButton";
import { useCart } from "./hooks/UseCart";

function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { items, addItem, updateQuantity, removeItem, itemCount } = useCart();

  if (showWelcome) {
    return <WelcomeAnimation onComplete={() => setShowWelcome(false)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <header className="bg-white shadow-md sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-bold tracking-wider text-gray-900">
              ALLURE
            </h1>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-3 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ShoppingCart className="w-7 h-7 text-gray-900" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gray-900 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            New Collection
          </h2>
          <p className="text-xl text-gray-600">
            Discover our latest styles crafted for your unique allure
          </p>
        </div>

        <ProductList onAddToCart={addItem} />
      </main>

      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="text-lg font-semibold mb-2">ALLURE</p>
            <p className="text-sm">Elevate your style, embrace your allure</p>
          </div>
        </div>
      </footer>

      <ShoppingCartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={items}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
      />

      <WhatsAppButton
        phoneNumber="1234567890"
        message="Hi! I'm interested in your products from Allure."
      />
    </div>
  );
}

export default App;
