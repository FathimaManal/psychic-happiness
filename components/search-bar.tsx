"use client"

import { useEffect, useState } from "react"
import { Input } from "@/components/ui/input"

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  const [localValue, setLocalValue] = useState(value)

  // Debounce search with 500ms delay
  useEffect(() => {
    const timer = setTimeout(() => {
      onChange(localValue)
    }, 500)

    return () => clearTimeout(timer)
  }, [localValue, onChange])

  // Update local value when parent changes
  useEffect(() => {
    setLocalValue(value)
  }, [value])

  return (
    <Input
      type="text"
      placeholder="Search products by name..."
      value={localValue}
      onChange={(e) => setLocalValue(e.target.value)}
      className="w-full md:max-w-xs"
    />
  )
}
