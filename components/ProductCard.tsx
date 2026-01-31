import Image from "next/image";
import { Product } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="overflow-hidden rounded-2xl border bg-white shadow-sm">
      <div className="p-4">
        <div className="relative h-56 w-full overflow-hidden rounded-xl bg-slate-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>
      </div>

      <CardContent className="px-6 pb-4">
        <h3 className="text-xl font-extrabold text-slate-900">{product.name}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          {product.description}
        </p>

        <p className="mt-5 text-xl font-extrabold text-blue-600">
          {product.price.toLocaleString("vi-VN")} VND
        </p>
      </CardContent>

      <CardFooter className="px-6 pb-6">
        <Button className="w-full rounded-xl">Mua ngay</Button>
      </CardFooter>
    </Card>
  );
}
