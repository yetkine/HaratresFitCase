const BASE_URL = "http://localhost:8080/api/question2";

export interface ProductRequest {
  name: string;
  price: number;
  stock: number;
  rating: number;
}

export interface ProductResponse {
  name: string;
  price: number;
  stock: number;
  rating: number;
}

export interface CartAddRequest {
  productName: string;
  quantity: number;
}

export interface CartItemResponse {
  productName: string;
  quantity: number;
  originalUnitPrice: number;
  discountedUnitPrice: number;
  totalPrice: number;
}

export interface CartSummaryResponse {
  items: CartItemResponse[];
  totalAmount: number;
}

export interface CartCountResponse {
  count: number;
}

async function handleResponse<T>(response: Response): Promise<T> {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Bir hata oluştu.");
  }

  return data;
}

export async function addProduct(
  product: ProductRequest,
): Promise<ProductResponse> {
  const response = await fetch(`${BASE_URL}/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  return handleResponse<ProductResponse>(response);
}

export async function getProducts(): Promise<ProductResponse[]> {
  const response = await fetch(`${BASE_URL}/products`);
  return handleResponse<ProductResponse[]>(response);
}

export async function sortProducts(
  criteria: string,
  direction: string,
): Promise<ProductResponse[]> {
  const response = await fetch(
    `${BASE_URL}/products/sort?criteria=${criteria}&direction=${direction}`,
  );

  return handleResponse<ProductResponse[]>(response);
}

export async function addToCart(
  request: CartAddRequest,
): Promise<CartSummaryResponse> {
  const response = await fetch(`${BASE_URL}/cart/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  return handleResponse<CartSummaryResponse>(response);
}

export async function getCartSummary(): Promise<CartSummaryResponse> {
  const response = await fetch(`${BASE_URL}/cart/summary`);
  return handleResponse<CartSummaryResponse>(response);
}

export async function getCartCount(): Promise<CartCountResponse> {
  const response = await fetch(`${BASE_URL}/cart/count`);
  return handleResponse<CartCountResponse>(response);
}

export async function removeFromCart(
  productName: string,
): Promise<CartSummaryResponse> {
  const response = await fetch(
    `${BASE_URL}/cart/remove?productName=${encodeURIComponent(productName)}`,
    {
      method: "DELETE",
    },
  );

  return handleResponse<CartSummaryResponse>(response);
}
