import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Navbar } from '../../components/Navbar';
import { ProductDetailOrder } from '../../components/ProductDetail';
import { ProductImageZoom } from '../../components/ProductImageZoom';
import { WhatsAppButton } from '../../components/WhatsAppButton';
import { getProductBySlug } from '@/lib/catalog';

type ProductPageProps = { params: { slug: string } };

export const revalidate = 60;

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await getProductBySlug(params.slug);
  return { title: product ? `${product.name} | Sundas Beauty Parlour` : 'Product is not found | Sundas Beauty Parlour' };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  return (
    <main className="product-detail-page">
      <Navbar />
      <section className="product-detail section-shell">
        <Link className="back-link" href="/products">← Back to all products</Link>
        <div className="product-detail-content">
          {product.image?.url ? (
            <ProductImageZoom imageUrl={product.image.url} productName={product.name} />
          ) : (
            <div className="product-detail-image reveal"><div className="service-image" aria-hidden="true" /></div>
          )}
          <div className="product-detail-copy reveal" style={{ '--delay': '120ms' } as React.CSSProperties}>
            <p className="eyebrow">Home remedy</p>
            <h1>{product.name}</h1>
            <p className="product-detail-description">{product.fullDescription}</p>
            <ProductDetailOrder product={product} />
          </div>
        </div>
      </section>
      <WhatsAppButton />
    </main>
  );
}