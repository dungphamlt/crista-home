import { api, endpoints } from '@/lib/api';
import { PLACEHOLDER_IMAGES } from '@/lib/constants';
import { ProductCard } from '@/components/ProductCard';
import type { Product } from '@/types/product';
import { ScrollReveal } from '@/components/ScrollReveal';
import Link from 'next/link';
import Image from 'next/image';

async function getHomeData(): Promise<{
  categories: { _id: string; name: string; slug: string; image?: string }[];
  featured: Product[];
  newProducts: Product[];
  banners: { image: string; title: string; link?: string }[];
}> {
  try {
    const [categoriesRes, featuredRes, newRes, bannersRes] = await Promise.all([
      api.get(endpoints.categories()),
      api.get(endpoints.featuredProducts(12)),
      api.get(endpoints.newProducts(12)),
      api.get(endpoints.banners()),
    ]);
    return {
      categories: (categoriesRes.data as { _id: string; name: string; slug: string; image?: string }[]) || [],
      featured: (featuredRes.data as Product[]) || [],
      newProducts: (newRes.data as Product[]) || [],
      banners: (bannersRes.data as { image: string; title: string; link?: string }[]) || [],
    };
  } catch {
    return {
      categories: [] as { _id: string; name: string; slug: string; image?: string }[],
      featured: [] as Product[],
      newProducts: [] as Product[],
      banners: [] as { image: string; title: string; link?: string }[],
    };
  }
}

export default async function HomePage() {
  const { categories, featured, newProducts, banners } = await getHomeData();

  const bannerList = Array.isArray(banners) && banners.length > 0
    ? banners
    : [{ image: PLACEHOLDER_IMAGES.banner, title: 'Crista Home', link: '/' }];

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative h-[400px] md:h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={bannerList[0].image}
            alt={bannerList[0].title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
            Đồ gia dụng gia đình hiện đại
          </h1>
          <p className="mt-4 text-xl text-white/90 max-w-xl">
            Tinh giản và bền bỉ — Thủy tinh, pha lê, gốm sứ cao cấp
          </p>
          <Link
            href="/san-pham"
            className="mt-6 inline-block px-8 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition w-fit"
          >
            Xem sản phẩm
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white dark:bg-gray-900 border-y border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: '🚀', title: 'Giao hỏa tốc', desc: 'Nội thành TP.HCM trong 4h' },
              { icon: '🔄', title: 'Đổi trả miễn phí', desc: 'Trong vòng 30 ngày' },
              { icon: '📞', title: 'Hỗ trợ 24/7', desc: 'Luôn sẵn sàng phục vụ' },
              { icon: '🔥', title: 'Deal hot', desc: 'Flash sale giảm giá sốc' },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="text-center p-4">
                  <span className="text-3xl">{item.icon}</span>
                  <h3 className="font-semibold mt-2 text-gray-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <ScrollReveal>
              <h2 className="text-2xl font-bold text-center mb-10">
                Danh mục sản phẩm
              </h2>
            </ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {categories.slice(0, 8).map((cat: { _id: string; name: string; slug: string; image?: string }, i: number) => (
                <ScrollReveal key={cat._id} delay={i * 0.05}>
                  <Link
                    href={`/danh-muc/${cat.slug}`}
                    className="block rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-lg transition group"
                  >
                    <div className="aspect-[4/3] relative">
                      <Image
                        src={cat.image || PLACEHOLDER_IMAGES.category}
                        alt={cat.name}
                        fill
                        className="object-cover group-hover:scale-105 transition"
                        sizes="(max-width: 768px) 50vw, 25vw"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-3 bg-white dark:bg-gray-800">
                      <h3 className="font-medium group-hover:text-primary-600">
                        {cat.name}
                      </h3>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sản phẩm nổi bật */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="flex justify-between items-end mb-10">
              <h2 className="text-2xl font-bold">Sản phẩm bán chạy</h2>
              <Link
                href="/san-pham?featured=true"
                className="text-primary-600 hover:underline"
              >
                Xem tất cả
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {(featured.length > 0 ? featured : newProducts).map((p, i) => (
              <ProductCard key={p._id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Sản phẩm mới */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="flex justify-between items-end mb-10">
              <h2 className="text-2xl font-bold">Sản phẩm mới</h2>
              <Link href="/san-pham?new=true" className="text-primary-600 hover:underline">
                Xem tất cả
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {newProducts.map((p, i) => (
              <ProductCard key={p._id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
