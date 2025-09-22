import { useState } from 'react';
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Plus, Minus } from "lucide-react";
import chronoNadProduct from "@/assets/chrono-nad-product.jpg";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

const Shop = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartVisible, setCartVisible] = useState(false);

  const products = [
    {
      id: 1,
      name: "ChronoNAD+ - 60 Capsules",
      price: 89.99,
      originalPrice: 119.99,
      description: "Premium NAD+ supplement with Resveratrol for enhanced cellular energy",
      image: chronoNadProduct,
      discount: "25% OFF",
      features: ["60 Capsules", "30-Day Supply", "Made in USA", "GMP Certified"]
    },
    {
      id: 2,
      name: "ChronoNAD+ - 3 Month Supply",
      price: 239.99,
      originalPrice: 359.97,
      description: "Save more with our 3-month supply bundle",
      image: chronoNadProduct,
      discount: "33% OFF",
      features: ["180 Capsules", "90-Day Supply", "Free Shipping", "Best Value"]
    },
    {
      id: 3,
      name: "ChronoNAD+ - 6 Month Supply",
      price: 449.99,
      originalPrice: 719.94,
      description: "Maximum savings with our 6-month commitment",
      image: chronoNadProduct,
      discount: "37% OFF",
      features: ["360 Capsules", "180-Day Supply", "Free Shipping", "Maximum Savings"]
    }
  ];

  const addToCart = (product: any) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: number, change: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header />
      
      {/* Shop Header */}
      <div className="bg-background border-b border-border">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-cabin font-bold text-foreground">CellStart Shop</h1>
              <p className="text-muted-foreground mt-1">Premium NAD+ supplements for optimal health</p>
            </div>
            
            <Button 
              variant="outline" 
              onClick={() => setCartVisible(!cartVisible)}
              className="relative transition-all duration-300 hover:scale-105"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Cart ({cartItemCount})
              {cartItemCount > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-primary text-primary-foreground">
                  {cartItemCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Products */}
          <div className="lg:col-span-3">
            <div className="mb-8">
              <h2 className="text-3xl font-cabin font-bold text-brand-navy mb-4">
                ChronoNAD+ Products
              </h2>
              <p className="text-lg font-source text-muted-foreground">
                Choose the perfect supply option for your cellular health journey
              </p>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map((product) => (
                <Card key={product.id} className="shadow-medium hover:shadow-strong transition-shadow">
                  <CardHeader className="p-4">
                    <div className="relative">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      {product.discount && (
                        <Badge className="absolute top-2 right-2 bg-brand-teal text-white">
                          {product.discount}
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  
                  <CardContent className="p-4">
                    <CardTitle className="font-cabin font-bold text-brand-navy mb-2">
                      {product.name}
                    </CardTitle>
                    
                    <CardDescription className="font-source mb-4">
                      {product.description}
                    </CardDescription>

                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-2xl font-cabin font-bold text-brand-blue">
                        ${product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-lg font-source text-muted-foreground line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>

                    <div className="space-y-2 mb-4">
                      {product.features.map((feature, index) => (
                        <div key={index} className="flex items-center text-sm font-source text-muted-foreground">
                          <div className="w-1 h-1 bg-brand-teal rounded-full mr-2" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <Button 
                        variant="cta" 
                        className="w-full"
                        onClick={() => addToCart(product)}
                      >
                        Add to Cart
                      </Button>
                      <Button variant="outline" className="w-full">
                        Buy Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Cart Sidebar */}
          {cartVisible && (
            <div className="lg:col-span-1">
              <Card className="sticky top-6 shadow-medium">
                <CardHeader>
                  <CardTitle className="font-cabin font-bold text-brand-navy">
                    Shopping Cart
                  </CardTitle>
                </CardHeader>
                
                <CardContent>
                  {cart.length === 0 ? (
                    <p className="font-source text-muted-foreground text-center py-8">
                      Your cart is empty
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {cart.map((item) => (
                        <div key={item.id} className="border-b border-border pb-4">
                          <h4 className="font-cabin font-semibold text-brand-navy text-sm">
                            {item.name}
                          </h4>
                          <div className="flex items-center justify-between mt-2">
                            <span className="font-source text-brand-blue font-semibold">
                              ${item.price}
                            </span>
                            <div className="flex items-center gap-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => updateQuantity(item.id, -1)}
                              >
                                <Minus className="w-3 h-3" />
                              </Button>
                              <span className="font-cabin font-semibold">{item.quantity}</span>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => updateQuantity(item.id, 1)}
                              >
                                <Plus className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => removeFromCart(item.id)}
                            className="text-destructive hover:text-destructive w-full mt-2"
                          >
                            Remove
                          </Button>
                        </div>
                      ))}
                      
                      <div className="pt-4 border-t border-border">
                        <div className="flex justify-between items-center mb-4">
                          <span className="font-cabin font-bold text-brand-navy">Total:</span>
                          <span className="font-cabin font-bold text-brand-blue text-xl">
                            ${cartTotal.toFixed(2)}
                          </span>
                        </div>
                        <Button variant="hero" className="w-full">
                          Checkout
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;