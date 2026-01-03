"use client"

import type React from "react"

import { useState, useEffect } from "react"
import type { Product } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

interface ProductFormProps {
  isOpen: boolean
  product: Product | null
  onAdd: (product: Omit<Product, "id">) => void
  onEdit: (product: Product) => void
  onClose: () => void
}

interface FormData {
  name: string
  price: string
  category: string
  stock: string
  description: string
  image: string
}

interface FormErrors {
  name?: string
  price?: string
  category?: string
  stock?: string
}

const CATEGORIES = ["Electronics", "Accessories", "Office", "Home", "Fashion", "Sports", "Other"]

export function ProductForm({ isOpen, product, onAdd, onEdit, onClose }: ProductFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
    image: "",
  })

  const [errors, setErrors] = useState<FormErrors>({})

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        price: product.price.toString(),
        category: product.category,
        stock: product.stock.toString(),
        description: product.description || "",
        image: product.image || "",
      })
      setErrors({})
    } else {
      setFormData({
        name: "",
        price: "",
        category: "",
        stock: "",
        description: "",
        image: "",
      })
      setErrors({})
    }
  }, [product, isOpen])

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
    }

    if (!formData.price || isNaN(Number.parseFloat(formData.price))) {
      newErrors.price = "Valid price is required"
    } else if (Number.parseFloat(formData.price) < 0) {
      newErrors.price = "Price must be positive"
    }

    if (!formData.category) {
      newErrors.category = "Category is required"
    }

    if (formData.stock && isNaN(Number.parseInt(formData.stock))) {
      newErrors.stock = "Stock must be a valid number"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    const productData = {
      name: formData.name,
      price: Number.parseFloat(formData.price),
      category: formData.category,
      stock: Number.parseInt(formData.stock) || 0,
      description: formData.description,
      image: formData.image,
    }

    if (product) {
      onEdit({
        ...productData,
        id: product.id,
      })
    } else {
      onAdd(productData)
    }

    setFormData({
      name: "",
      price: "",
      category: "",
      stock: "",
      description: "",
      image: "",
    })
  }

  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="w-full max-w-md max-h-[90vh] overflow-y-auto">
        <Card>
          <CardHeader>
            <CardTitle>{product ? "Edit Product" : "Add New Product"}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  className={errors.name ? "border-destructive" : ""}
                />
                {errors.name && <p className="mt-1 text-sm text-destructive">{errors.name}</p>}
              </div>

              {/* Price */}
              <div>
                <Label htmlFor="price">Price (₹) *</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData((prev) => ({ ...prev, price: e.target.value }))}
                  className={errors.price ? "border-destructive" : ""}
                />
                {errors.price && <p className="mt-1 text-sm text-destructive">{errors.price}</p>}
              </div>

              {/* Category */}
              <div>
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
                >
                  <SelectTrigger id="category" className={errors.category ? "border-destructive" : ""}>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.category && <p className="mt-1 text-sm text-destructive">{errors.category}</p>}
              </div>

              {/* Stock */}
              <div>
                <Label htmlFor="stock">Stock</Label>
                <Input
                  id="stock"
                  type="number"
                  min="0"
                  value={formData.stock}
                  onChange={(e) => setFormData((prev) => ({ ...prev, stock: e.target.value }))}
                  className={errors.stock ? "border-destructive" : ""}
                />
                {errors.stock && <p className="mt-1 text-sm text-destructive">{errors.stock}</p>}
              </div>

              <div>
                <Label htmlFor="image">Image URL</Label>
                <Input
                  id="image"
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData((prev) => ({ ...prev, image: e.target.value }))}
                  placeholder="https://example.com/image.jpg"
                />
                <p className="mt-1 text-xs text-muted-foreground">Optional: Add an image URL for the product</p>
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  className="min-h-24"
                  placeholder="Optional product description"
                />
              </div>

              {/* Form Actions */}
              <div className="flex gap-2 pt-4">
                <Button type="submit" className="flex-1">
                  {product ? "Update" : "Add Product"}
                </Button>
                <Button type="button" variant="outline" onClick={onClose} className="flex-1 bg-transparent">
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
