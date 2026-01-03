"use client"

import type { Product } from "@/app/page"
import { ProductCard } from "./product-card"
import { ProductTableRow } from "./product-table-row"
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface ProductListProps {
  products: Product[]
  viewMode: "list" | "grid"
  onEdit: (product: Product) => void
  onDelete: (id: string) => void
}

export function ProductList({ products, viewMode, onEdit, onDelete }: ProductListProps) {
  if (viewMode === "grid") {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-16">Image</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Stock</TableHead>
            <TableHead className="w-24 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <ProductTableRow key={product.id} product={product} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
