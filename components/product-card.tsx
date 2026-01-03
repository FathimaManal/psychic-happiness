"use client"

import type { Product } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"

interface ProductCardProps {
  product: Product
  onEdit: (product: Product) => void
  onDelete: (id: string) => void
}

export function ProductCard({ product, onEdit, onDelete }: ProductCardProps) {
  return (
    <Card className="overflow-hidden flex flex-col h-full shadow-lg hover:shadow-xl transition-shadow duration-300">
      {product.image && (
        <div className="relative w-full h-48 bg-muted overflow-hidden rounded-t-lg">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover hover:scale-110 transition-transform duration-500 ease-out cursor-pointer"
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="text-lg">{product.name}</CardTitle>
        <p className="text-sm text-muted-foreground">{product.category}</p>
      </CardHeader>
      <CardContent className="space-y-4 flex-1 flex flex-col">
        {product.description && <p className="text-sm text-muted-foreground">{product.description}</p>}
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <p className="text-muted-foreground">Price</p>
            <p className="font-semibold">₹{product.price.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Stock</p>
            <p className="font-semibold">{product.stock}</p>
          </div>
        </div>
        <div className="flex gap-2 pt-2 mt-auto">
          <Button variant="outline" size="sm" onClick={() => onEdit(product)} className="flex-1">
            Edit
          </Button>
          <Button variant="destructive" size="sm" onClick={() => onDelete(product.id)} className="flex-1">
            Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
