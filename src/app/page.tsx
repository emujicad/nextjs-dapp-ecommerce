import CreateCompany from '@/components/CreateCompany';
import CreateProduct from '@/components/CreateProduct';
import ProductList from '@/components/ProductList';

export default function HomePage() {
  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-12">
        Plataforma E-Commerce Descentralizada
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        
        <div className="space-y-8">
          <CreateCompany />
          <CreateProduct />
        </div>

        <div className="space-y-8">
          <ProductList />
        </div>

      </div>
    </main>
  );
}