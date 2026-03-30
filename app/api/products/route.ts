import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data/product/products.json");

// Helper to read JSON
function readData() {
  const jsonData = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(jsonData);
}

// Helper to write JSON
function writeData(data: any) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// GET all products
export async function GET() {
  const data = readData();
  return NextResponse.json(data);
}

// POST = create product
export async function POST(request: Request) {
  const body = await request.json();
  const data = readData();

  const newItem = { id: Date.now(), ...body };
  data.push(newItem);

  writeData(data);
  return NextResponse.json(newItem, { status: 201 });
}

// PUT = update product
export async function PUT(request: Request) {
  const body = await request.json();
  const data = readData();

  const index = data.findIndex((p: any) => p.id === body.id);
  if (index === -1) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  data[index] = { ...data[index], ...body };
  writeData(data);

  return NextResponse.json(data[index]);
}

// DELETE = remove product by id
export async function DELETE(request: Request) {
  const { id } = await request.json();
  const data = readData();

  const newData = data.filter((p: any) => p.id !== id);
  writeData(newData);

  return NextResponse.json({ message: "Deleted" });
}
