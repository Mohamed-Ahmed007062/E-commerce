import AddToCart from '@/components/AddToCart/AddToCart';
import Slider from '@/components/Slider/Slider';
import WishlistButton from '@/components/WishlistButton/WishlistButton';
import { Card, CardContent } from '@/components/ui/card';
import { Product } from '@/Interfaces/productInterface';
import { Star, ChevronRight, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { API_URL } from '@/lib/constants';
import { Params } from 'next/dist/server/request/params'
import React from 'react'
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

export default async function ProductDetails({params} : {params : Params}) {
  const { productId } = await params;

  const response = await fetch(`${API_URL}/products/${productId}`);
  const {data: product}: {data : Product} = await response.json();

  return (
    <div className="container mx-auto px-4 py-15 lg:py-15">
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <ChevronRight className="size-4" />
        <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
        <ChevronRight className="size-4" />
        <span className="text-foreground font-medium truncate">{product.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-4 sticky top-24">
          <div className="rounded-3xl overflow-hidden bg-accent/5 border shadow-xl">
             <Slider image={product.images || []} title={product.title || ''}/>
          </div>
          <div className="grid grid-cols-3 gap-4">
             <div className="bg-accent/5 p-4 rounded-2xl flex flex-col items-center text-center space-y-2">
                <Truck className="size-6 text-primary" />
                <p className="text-[10px] font-bold uppercase">Free Delivery</p>
             </div>
             <div className="bg-accent/5 p-4 rounded-2xl flex flex-col items-center text-center space-y-2">
                <ShieldCheck className="size-6 text-primary" />
                <p className="text-[10px] font-bold uppercase">Secure Payment</p>
             </div>
             <div className="bg-accent/5 p-4 rounded-2xl flex flex-col items-center text-center space-y-2">
                <RefreshCw className="size-6 text-primary" />
                <p className="text-[10px] font-bold uppercase">Easy Returns</p>
             </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <Badge variant="outline" className="text-primary border-primary/20 uppercase tracking-widest px-4 py-1">
                {product.category?.name}
              </Badge>
              <WishlistButton productId={product.id || product._id || ''} />
            </div>
            <h1 className="text-4xl lg:text-5xl font-black leading-tight text-foreground">{product.title}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 bg-yellow-400/10 text-yellow-600 px-3 py-1 rounded-full text-sm font-bold">
                <Star className="size-4 fill-yellow-400" />
                <span>{product.ratingsAverage}</span>
              </div>
              <span className="text-muted-foreground text-sm font-medium">|</span>
              <span className="text-muted-foreground text-sm font-medium">{product.brand?.name}</span>
            </div>
          </div>

          <div className="space-y-2">
             <div className="flex items-baseline gap-4">
                <span className="text-4xl font-black text-primary">
                  {product.priceAfterDiscount ? product.priceAfterDiscount : product.price} EGP
                </span>
                {product.priceAfterDiscount && (
                   <span className="text-xl text-muted-foreground line-through decoration-red-500/50">{product.price} EGP</span>
                )}
             </div>
             <p className="text-green-600 text-sm font-bold flex items-center gap-1">
                <CheckCircle2 className="size-4" /> In Stock - Ready to Ship
             </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold">Description</h3>
            <p className="text-muted-foreground leading-relaxed text-lg">{product.description}</p>
          </div>

          <div className="pt-8 border-t">
             <AddToCart productId={product.id || product._id || ''} />
          </div>
        </div>
      </div>
    </div>
  );
}

const CheckCircle2 = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);
