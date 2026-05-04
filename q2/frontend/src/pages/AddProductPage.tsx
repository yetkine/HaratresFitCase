import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addProduct } from "../services/question2Service";
import type { ProductRequest } from "../services/question2Service";

interface ProductFormState {
  name: string;
  price: string;
  stock: string;
  rating: number;
}

const emptyProduct: ProductFormState = {
  name: "",
  price: "1",
  stock: "1",
  rating: 1,
};

function AddProductPage() {
  const navigate = useNavigate();

  const [product, setProduct] = useState<ProductFormState>({ ...emptyProduct });
  const [successMessage, setSuccessMessage] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const updateProduct = (
    field: keyof ProductFormState,
    value: string | number,
  ) => {
    setProduct((prevProduct) => ({
      ...prevProduct,
      [field]: value,
    }));
  };

  const convertToProductRequest = (
    productForm: ProductFormState,
  ): ProductRequest => {
    return {
      name: productForm.name.trim(),
      price: Number(productForm.price),
      stock: Number(productForm.stock),
      rating: productForm.rating,
    };
  };

  const getProductValidationError = () => {
    const price = Number(product.price);
    const stock = Number(product.stock);

    if (product.name.trim() === "") {
      return "Ürün adı boş olamaz.";
    }

    if (product.name.length > 20) {
      return "Ürün adı en fazla 20 karakter olmalıdır.";
    }

    if (product.price.trim() === "" || Number.isNaN(price)) {
      return "Fiyat bilgisi boş bırakılamaz.";
    }

    if (price < 1) {
      return "Fiyat en az 1 olmalıdır.";
    }

    if (price > 100) {
      return "Fiyat en fazla 100 olmalıdır.";
    }

    if (product.stock.trim() === "" || Number.isNaN(stock)) {
      return "Stok miktarı boş bırakılamaz.";
    }

    if (stock < 1) {
      return "Stok miktarı en az 1 olmalıdır.";
    }

    if (product.rating < 1 || product.rating > 5) {
      return "Değerlendirme puanı 1 ile 5 arasında olmalıdır.";
    }

    return "";
  };

  const handleAddProduct = async () => {
    setSuccessMessage("");
    setErrorMessage("");

    const validationError = getProductValidationError();

    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    try {
      setIsLoading(true);

      await addProduct(convertToProductRequest(product));

      setSuccessMessage(`${product.name.trim()} başarıyla eklendi.`);
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Beklenmeyen bir hata oluştu.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddAnotherProduct = () => {
    setProduct({ ...emptyProduct });
    setSuccessMessage("");
    setErrorMessage("");
  };

  const handlePriceChange = (value: string) => {
    const normalizedValue = value.replace(",", ".");

    if (/^\d*\.?\d*$/.test(normalizedValue)) {
      updateProduct("price", normalizedValue);
    }
  };

  const handleStockChange = (value: string) => {
    const onlyNumbers = value.replace(/\D/g, "");
    updateProduct("stock", onlyNumbers);
  };

  return (
    <div className="page-container">
      <div className="card">
        <h1>Yeni Ürün Ekle</h1>
        <p>
          Ürün adı, fiyat, stok miktarı ve değerlendirme puanı girerek yeni ürün
          ekleyebilirsiniz.
        </p>

        <div className="product-form-card single-form-card">
          <div className="form-group">
            <label>Ürün Adı</label>
            <input
              type="text"
              value={product.name}
              maxLength={20}
              onChange={(event) => updateProduct("name", event.target.value)}
              placeholder="Örn: Silgi"
            />
          </div>

          <div className="form-group">
            <label>Birim Fiyat</label>
            <input
              type="text"
              inputMode="decimal"
              value={product.price}
              onChange={(event) => handlePriceChange(event.target.value)}
              placeholder="Örn: 2.5"
            />
          </div>

          <div className="form-group">
            <label>Stok Miktarı</label>
            <input
              type="text"
              inputMode="numeric"
              value={product.stock}
              onChange={(event) => handleStockChange(event.target.value)}
              placeholder="Örn: 40"
            />
          </div>

          <div className="form-group">
            <label>Değerlendirme Puanı</label>
            <StarRating
              value={product.rating}
              onChange={(rating) => updateProduct("rating", rating)}
            />
          </div>
        </div>

        <div className="actions">
          <button onClick={handleAddProduct} disabled={isLoading}>
            {isLoading ? "Ekleniyor..." : "Ürün Ekle"}
          </button>

          <button className="secondary" onClick={() => navigate("/products")}>
            Ana Sayfaya Dön
          </button>
        </div>

        {successMessage && (
          <div className="success-message">
            {successMessage}

            <div className="actions">
              <button onClick={handleAddAnotherProduct}>
                Tekrar Ürün Ekle
              </button>

              <button
                className="secondary"
                onClick={() => navigate("/products")}
              >
                Ana Sayfaya Dön
              </button>
            </div>
          </div>
        )}

        {errorMessage && <div className="error-message">{errorMessage}</div>}
      </div>
    </div>
  );
}

interface StarRatingProps {
  value: number;
  onChange: (rating: number) => void;
}

function StarRating({ value, onChange }: StarRatingProps) {
  const [hoverValue, setHoverValue] = useState<number | null>(null);

  const activeValue = hoverValue ?? value;

  return (
    <div className="rating">
      {[1, 2, 3, 4, 5].map((star) => {
        const isActive = star <= activeValue;

        return (
          <button
            key={star}
            type="button"
            className={`star-button ${isActive ? "active" : ""}`}
            onClick={() => onChange(star)}
            onMouseEnter={() => setHoverValue(star)}
            onMouseLeave={() => setHoverValue(null)}
            aria-label={`${star} yıldız`}
          >
            ★
          </button>
        );
      })}
    </div>
  );
}

export default AddProductPage;
