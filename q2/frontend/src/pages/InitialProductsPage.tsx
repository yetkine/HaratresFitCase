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

function InitialProductsPage() {
  const navigate = useNavigate();

  const [firstProduct, setFirstProduct] = useState<ProductFormState>({
    ...emptyProduct,
  });

  const [secondProduct, setSecondProduct] = useState<ProductFormState>({
    ...emptyProduct,
  });

  const [errorMessage, setErrorMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const updateFirstProduct = (
    field: keyof ProductFormState,
    value: string | number,
  ) => {
    setFirstProduct((prevProduct) => ({
      ...prevProduct,
      [field]: value,
    }));
  };

  const updateSecondProduct = (
    field: keyof ProductFormState,
    value: string | number,
  ) => {
    setSecondProduct((prevProduct) => ({
      ...prevProduct,
      [field]: value,
    }));
  };

  const convertToProductRequest = (
    product: ProductFormState,
  ): ProductRequest => {
    return {
      name: product.name.trim(),
      price: Number(product.price),
      stock: Number(product.stock),
      rating: product.rating,
    };
  };

  const getProductValidationError = (
    product: ProductFormState,
    productLabel: string,
  ) => {
    const price = Number(product.price);
    const stock = Number(product.stock);

    if (product.name.trim() === "") {
      return `${productLabel}: Ürün adı boş olamaz.`;
    }

    if (product.name.length > 20) {
      return `${productLabel}: Ürün adı en fazla 20 karakter olmalıdır.`;
    }

    if (product.price.trim() === "" || Number.isNaN(price)) {
      return `${productLabel}: Fiyat bilgisi boş bırakılamaz.`;
    }

    if (price < 1) {
      return `${productLabel}: Fiyat en az 1 olmalıdır.`;
    }

    if (price > 100) {
      return `${productLabel}: Fiyat en fazla 100 olmalıdır.`;
    }

    if (product.stock.trim() === "" || Number.isNaN(stock)) {
      return `${productLabel}: Stok miktarı boş bırakılamaz.`;
    }

    if (stock < 1) {
      return `${productLabel}: Stok miktarı en az 1 olmalıdır.`;
    }

    if (product.rating < 1 || product.rating > 5) {
      return `${productLabel}: Değerlendirme puanı 1 ile 5 arasında olmalıdır.`;
    }

    return "";
  };

  const handleStartApplication = async () => {
    setErrorMessage("");

    const firstProductError = getProductValidationError(firstProduct, "Ürün 1");
    const secondProductError = getProductValidationError(
      secondProduct,
      "Ürün 2",
    );

    if (firstProductError || secondProductError) {
      setErrorMessage(firstProductError || secondProductError);
      return;
    }

    try {
      setIsLoading(true);

      await addProduct(convertToProductRequest(firstProduct));
      await addProduct(convertToProductRequest(secondProduct));

      navigate("/products");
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

  return (
    <div className="page-container">
      <div className="card wide-card">
        <h1>Başlangıç Ürünleri</h1>
        <p>
          Uygulamayı başlatmak için en az iki farklı ürün giriniz. Bu ürünler
          backend tarafına kaydedildikten sonra ürünler sayfasına yönlendirilir.
        </p>

        <div className="two-column-section">
          <ProductInitialForm
            title="Ürün 1"
            prefix="first-product"
            product={firstProduct}
            onChange={updateFirstProduct}
          />

          <ProductInitialForm
            title="Ürün 2"
            prefix="second-product"
            product={secondProduct}
            onChange={updateSecondProduct}
          />
        </div>

        <div className="actions">
          <button onClick={handleStartApplication} disabled={isLoading}>
            {isLoading ? "Başlatılıyor..." : "Uygulamayı Başlat"}
          </button>
        </div>

        {errorMessage && <div className="error-message">{errorMessage}</div>}
      </div>
    </div>
  );
}

interface ProductInitialFormProps {
  title: string;
  prefix: string;
  product: ProductFormState;
  onChange: (field: keyof ProductFormState, value: string | number) => void;
}

function ProductInitialForm({
  title,
  prefix,
  product,
  onChange,
}: ProductInitialFormProps) {
  const handlePriceChange = (value: string) => {
    const normalizedValue = value.replace(",", ".");

    if (/^\d*\.?\d*$/.test(normalizedValue)) {
      onChange("price", normalizedValue);
    }
  };

  const handleStockChange = (value: string) => {
    const onlyNumbers = value.replace(/\D/g, "");
    onChange("stock", onlyNumbers);
  };

  return (
    <div className="product-form-card">
      <h2>{title}</h2>

      <div className="form-group">
        <label>Ürün Adı</label>
        <input
          type="text"
          value={product.name}
          maxLength={20}
          onChange={(event) => onChange("name", event.target.value)}
          placeholder="Örn: Kalem"
        />
      </div>

      <div className="form-group">
        <label>Birim Fiyat</label>
        <input
          type="text"
          inputMode="decimal"
          value={product.price}
          onChange={(event) => handlePriceChange(event.target.value)}
          placeholder="Örn: 1.5"
        />
      </div>

      <div className="form-group">
        <label>Stok Miktarı</label>
        <input
          type="text"
          inputMode="numeric"
          value={product.stock}
          onChange={(event) => handleStockChange(event.target.value)}
          placeholder="Örn: 100"
        />
      </div>

      <div className="form-group">
        <label>Değerlendirme Puanı</label>
        <StarRating
          prefix={prefix}
          value={product.rating}
          onChange={(rating) => onChange("rating", rating)}
        />
      </div>
    </div>
  );
}

interface StarRatingProps {
  prefix: string;
  value: number;
  onChange: (rating: number) => void;
}

function StarRating({ prefix, value, onChange }: StarRatingProps) {
  const [hoverValue, setHoverValue] = useState<number | null>(null);

  const activeValue = hoverValue ?? value;

  return (
    <div className="rating">
      {[1, 2, 3, 4, 5].map((star) => {
        const id = `${prefix}-star-${star}`;
        const isActive = star <= activeValue;

        return (
          <button
            key={id}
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

export default InitialProductsPage;
