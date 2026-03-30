import { formatCurrency, getImagePath } from "@/src/utils"
import { Product } from "@prisma/client"
import Image from "next/image"
import AddProductButton from "./AddProductButton"

type ProductCardProps = {
    product: Product
}

export default function ProductCard({product} : ProductCardProps) {

  const imagePath = getImagePath(product.image)

  return (
    <div className="border bg-white dark:bg-slate-800 dark:border-slate-700 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">

        <Image
            width={400}
            height={300}
            src={imagePath}
            alt={`Imagen platillo ${product.name}`}
            className="w-full object-cover"
        />

        <div className="p-3">
            <h3 className="text-lg font-bold dark:text-white">{product.name}</h3>
            <p className="mt-2 font-black text-2xl text-amber-500">
              { formatCurrency( product.price )}
            </p>
            <AddProductButton 
              product={product}
            />
        </div>
    </div>
  )
}
