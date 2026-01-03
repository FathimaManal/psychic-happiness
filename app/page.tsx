"use client"

import { useState, useMemo, useCallback } from "react"
import { ProductForm } from "@/components/product-form"
import { ProductList } from "@/components/product-list"
import { SearchBar } from "@/components/search-bar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export interface Product {
  id: string
  name: string
  price: number
  category: string
  stock: number
  description?: string
  image?: string
}

const ITEMS_PER_PAGE = 6

export default function Home() {
  const [products, setProducts] = useState<Product[]>([
    {
      id: "1",
      name: "Wireless Headphones",
      price: 4499,
      category: "Electronics",
      stock: 15,
      description: "High-quality wireless headphones with noise cancellation",
      image: "/wireless-headphones.png",
    },
    {
      id: "2",
      name: "USB-C Cable",
      price: 649,
      category: "Accessories",
      stock: 50,
      description: "Durable 2-meter USB-C charging cable",
      image: "/usb-c-cable.jpg",
    },
    {
      id: "3",
      name: "Laptop Stand",
      price: 1749,
      category: "Office",
      stock: 8,
      description: "Adjustable aluminum laptop stand",
      image: "/laptop-stand.png",
    },
    {
      id: "4",
      name: "Mechanical Keyboard",
      price: 5999,
      category: "Electronics",
      stock: 12,
      description: "RGB mechanical keyboard with blue switches",
      image: "/mechanical-keyboard.png",
    },
    {
      id: "5",
      name: "Wireless Mouse",
      price: 1299,
      category: "Electronics",
      stock: 25,
      description: "Ergonomic wireless mouse with 2.4GHz connectivity",
      image: "/wireless-mouse.png",
    },
    {
      id: "6",
      name: "Monitor Arm",
      price: 2899,
      category: "Office",
      stock: 10,
      description: "Full motion monitor arm with VESA mount",
      image: "/monitor-arm.jpg",
    },
    {
      id: "7",
      name: "Desk Lamp",
      price: 1599,
      category: "Office",
      stock: 20,
      description: "LED desk lamp with adjustable brightness",
      image: "/modern-desk-lamp.png",
    },
    {
      id: "8",
      name: "Phone Stand",
      price: 599,
      category: "Accessories",
      stock: 40,
      description: "Universal phone stand for desk",
      image: "/phone-stand.jpg",
    },
    {
      id: "9",
      name: "Webcam HD",
      price: 2999,
      category: "Electronics",
      stock: 18,
      description: "1080p HD webcam with built-in microphone",
      image: "/classic-webcam.png",
    },
    {
      id: "10",
      name: "Desk Organizer",
      price: 999,
      category: "Office",
      stock: 35,
      description: "Multi-compartment desk organizer",
      image: "/desk-organizer.png",
    },
    {
      id: "11",
      name: "Portable Charger",
      price: 1899,
      category: "Accessories",
      stock: 22,
      description: "20000mAh portable power bank",
      image: "/portable-charger-lifestyle.png",
    },
    {
      id: "12",
      name: "Bluetooth Speaker",
      price: 2499,
      category: "Electronics",
      stock: 14,
      description: "Portable Bluetooth speaker with deep bass",
      image: "/bluetooth-speaker.jpg",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [viewMode, setViewMode] = useState<"list" | "grid">("grid")
  const [currentPage, setCurrentPage] = useState(1)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)

  // Filter products based on search term
  const filteredProducts = useMemo(() => {
    return products.filter((product) => product.name.toLowerCase().includes(searchTerm.toLowerCase()))
  }, [products, searchTerm])

  // Paginate filtered products
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  }, [filteredProducts, currentPage])

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)

  const handleAddProduct = useCallback((newProduct: Omit<Product, "id">) => {
    const product: Product = {
      ...newProduct,
      id: Date.now().toString(),
    }
    setProducts((prev) => [product, ...prev])
    setIsFormOpen(false)
    setSearchTerm("")
    setCurrentPage(1)
  }, [])

  const handleEditProduct = useCallback((updatedProduct: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p)))
    setEditingProduct(null)
    setIsFormOpen(false)
  }, [])

  const handleDeleteProduct = useCallback(
    (id: string) => {
      setProducts((prev) => prev.filter((p) => p.id !== id))
      if (paginatedProducts.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1)
      }
    },
    [currentPage, paginatedProducts.length],
  )

  const handleOpenForm = (product?: Product) => {
    if (product) {
      setEditingProduct(product)
    } else {
      setEditingProduct(null)
    }
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingProduct(null)
  }

  return (
    <main className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Product Manager</h1>
          <p className="text-muted-foreground">Manage your product inventory with ease</p>
        </div>

        {/* Top Section: Search and Controls */}
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
          <div className="flex items-center gap-4">
            <div className="inline-flex items-center rounded-full bg-gradient-to-r from-slate-100 to-slate-50 border border-slate-200 p-1.5 shadow-sm">
              <button
                onClick={() => setViewMode("list")}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 whitespace-nowrap ${
                  viewMode === "list" ? "bg-white text-primary shadow-md" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                List View
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 whitespace-nowrap ${
                  viewMode === "grid" ? "bg-white text-primary shadow-md" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Grid View
              </button>
            </div>
            <Button onClick={() => handleOpenForm()}>Add Product</Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Product List */}
          <div className="lg:col-span-2">
            {filteredProducts.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">
                  {searchTerm ? "No products found matching your search." : "No products yet. Add one to get started!"}
                </p>
              </Card>
            ) : (
              <>
                <ProductList
                  products={paginatedProducts}
                  viewMode={viewMode}
                  onEdit={handleOpenForm}
                  onDelete={handleDeleteProduct}
                />

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-6 flex flex-col items-center gap-4">
                    <div className="flex items-center gap-2 flex-wrap justify-center">
                      <Button
                        variant="outline"
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        size="sm"
                      >
                        Previous
                      </Button>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: totalPages }, (_, i) => (
                          <Button
                            key={i + 1}
                            variant={currentPage === i + 1 ? "default" : "outline"}
                            onClick={() => setCurrentPage(i + 1)}
                            className="h-9 w-9 p-0"
                            size="sm"
                          >
                            {i + 1}
                          </Button>
                        ))}
                      </div>
                      <Button
                        variant="outline"
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        size="sm"
                      >
                        Next
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Page {currentPage} of {totalPages}
                    </p>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Sidebar - Form */}
          <div>
            <ProductForm
              isOpen={isFormOpen}
              product={editingProduct}
              onAdd={handleAddProduct}
              onEdit={handleEditProduct}
              onClose={handleCloseForm}
            />
          </div>
        </div>
      </div>
    </main>
  )
}
