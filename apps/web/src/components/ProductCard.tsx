'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { PLACEHOLDER_IMAGES } from '@/lib/constants';
import { useCart } from '@/lib/cart-context';
import type { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  index?: number;
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('vi-VN').format(price) + 'đ';
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCart();
  const img = product.images?.[0] || PLACEHOLDER_IMAGES.product;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      productId: product._id,
      productName: product.name,
      slug: product.slug,
      price: product.price,
      quantity: 1,
      image: img,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link href={`/san-pham/${product.slug}`} className="block group">
        <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
          <div className="aspect-square relative overflow-hidden">
            <Image
              src={img}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
              unoptimized={img.startsWith('http')}
            />
            <div className="absolute top-2 left-2 flex gap-1">
              {product.isNew && (
                <span className="px-2 py-0.5 text-xs bg-green-500 text-white rounded">
                  Mới
                </span>
              )}
              {product.isFeatured && (
                <span className="px-2 py-0.5 text-xs bg-primary-500 text-white rounded">
                  Nổi bật
                </span>
              )}
            </div>
          </div>
          <div className="p-4">
            <h3 className="font-medium text-gray-900 dark:text-white line-clamp-2 group-hover:text-primary-600">
              {product.name}
            </h3>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-primary-600 dark:text-primary-400 font-semibold">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <span className="text-sm text-gray-500 line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>
            <button
              onClick={handleAddToCart}
              className="mt-3 w-full py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-lg transition"
            >
              Thêm vào giỏ
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
