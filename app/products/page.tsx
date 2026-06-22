"use client"

import { useEffect, useState } from "react"

type Product = {
  id: number
  name: string
  price: number
  qty: number
  category: string
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [qty, setQty] = useState("")
  const [category, setCategory] = useState("")
  const [formError, setFormError] = useState("")

  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data)
        setLoading(false)
      })
      .catch(() => {
        setError("couldn't load products")
        setLoading(false)
      })
  }, [])

  async function handleAdd() {
    if (!name || name.length < 2) { setFormError("name too short"); return }
    if (!price) { setFormError("enter a price"); return }
    if (!qty) { setFormError("enter a quantity"); return }
    if (!category) { setFormError("pick a category"); return }
    setFormError("")
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, price: parseFloat(price), qty: parseInt(qty), category })
      })
      const newProduct = await res.json()
      setProducts(prev => [newProduct, ...prev])
      setName(""); setPrice(""); setQty(""); setCategory("")
    } catch {
      setFormError("something went wrong")
    }
  }

  async function handleDelete(id: number) {
    await fetch(`/api/products/${id}`, { method: "DELETE" })
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  if (loading) return <p className="p-8">loading...</p>
  if (error) return <p className="p-8 text-red-500">{error}</p>

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-2xl font-semibold mb-6">Product Management</h1>
      <div className="flex flex-col gap-3 mb-8">
        <input className="border border-gray-300 rounded px-3 py-2 text-sm" placeholder="product name" value={name} onChange={e => setName(e.target.value)} />
        <input className="border border-gray-300 rounded px-3 py-2 text-sm" placeholder="price" type="number" value={price} onChange={e => setPrice(e.target.value)} />
        <input className="border border-gray-300 rounded px-3 py-2 text-sm" placeholder="quantity" type="number" value={qty} onChange={e => setQty(e.target.value)} />
        <select className="border border-gray-300 rounded px-3 py-2 text-sm" value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">select category</option>
          <option>Electronics</option>
          <option>Clothing</option>
          <option>Food</option>
          <option>Books</option>
          <option>Other</option>
        </select>
        {formError && <p className="text-red-500 text-sm">{formError}</p>}
        <button className="bg-black text-white rounded px-4 py-2 text-sm hover:bg-gray-800" onClick={handleAdd}>
          add product
        </button>
      </div>
      {products.length === 0 ? (
        <p className="text-gray-500">no products yet</p>
      ) : (
        products.map(p => (
          <div key={p.id} className="flex justify-between items-center py-3 border-b border-gray-100">
            <div>
              <p className="font-medium">{p.name}</p>
              <p className="text-sm text-gray-500">{p.category} · SAR {p.price} · qty: {p.qty}</p>
            </div>
            <button className="text-red-500 text-sm hover:underline" onClick={() => handleDelete(p.id)}>
              delete
            </button>
          </div>
        ))
      )}
    </div>
  )
}