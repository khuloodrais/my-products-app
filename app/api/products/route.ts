import { NextResponse } from "next/server"

let products = [
  { id: 1, name: "Wireless Headphones", price: 249, qty: 12, category: "Electronics" },
  { id: 2, name: "Cotton T-Shirt", price: 45, qty: 3, category: "Clothing" },
]

let nextId = 3

export async function GET() {
  return NextResponse.json(products)
}

export async function POST(req: Request) {
  const body = await req.json()

  if (!body.name || body.name.length < 2) {
    return NextResponse.json({ error: "name is too short" }, { status: 400 })
  }
  if (!body.price || body.price < 0) {
    return NextResponse.json({ error: "invalid price" }, { status: 400 })
  }
  if (body.qty === undefined || body.qty < 0) {
    return NextResponse.json({ error: "invalid quantity" }, { status: 400 })
  }

  const newProduct = {
    id: nextId++,
    name: body.name,
    price: body.price,
    qty: body.qty,
    category: body.category || "Other"
  }

  products.push(newProduct)
  return NextResponse.json(newProduct, { status: 201 })
}