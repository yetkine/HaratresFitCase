import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  addToCart,
  getCartCount,
  getCartSummary,
  sortProducts,
} from "../services/question2Service";
import type { ProductResponse } from "../services/question2Service";

function ProductsPage() {
  const navigate = useNavigate();

  const [products, setProducts] = useState<ProductResponse[]>([]);
  const [quantities, setQuantities] = useState<Record<string, string>>({});
  const [cartCount, setCartCount] = useState<number>(0);

  const [criteria, setCriteria] = useState<string>("rating");
  const [direction, setDirection] = useState<string>("desc");

  const [successMessage, setSuccessMessage] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const showError = (error: unknown) => {
    if (error instanceof Error) {
      setErrorMessage(error.message);
    } else {
      setErrorMessage("Beklenmeyen bir hata oluştu.");
    }
  };

  const loadProducts = async () => {
    try {
      const productList = await sortProducts(criteria, direction);
      setProducts(productList);

      const initialQuantities: Record<string, string> = {};

      productList.forEach((product) => {
        initialQuantities[product.name] = quantities[product.name] || "1";
      });

      setQuantities(initialQuantities);
    } catch (error) {
      showError(error);
    }
  };

  const loadCartCount = async () => {
    try {
      const cartCountResponse = await getCartCount();
      setCartCount(cartCountResponse.count);
    } catch (error) {
      showError(error);
    }
  };

  useEffect(() => {
    loadProducts();
    loadCartCount();
  }, []);

  const handleSort = async () => {
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const sortedProducts = await sortProducts(criteria, direction);
      setProducts(sortedProducts);
    } catch (error) {
      showError(error);
    }
  };

  const handleQuantityChange = (productName: string, value: string) => {
    const onlyNumbers = value.replace(/\D/g, "");

    setQuantities((prevQuantities) => ({
      ...prevQuantities,
      [productName]: onlyNumbers,
    }));
  };

  const handleAddToCart = async (productName: string) => {
    setSuccessMessage("");
    setErrorMessage("");

    const quantity = Number(quantities[productName]);

    if (!quantity || quantity < 1) {
      setErrorMessage("Sepete eklemek için adet en az 1 olmalıdır.");
      return;
    }

    try {
      await addToCart({
        productName,
        quantity,
      });

      setSuccessMessage(`${productName} sepete eklendi.`);

      await loadProducts();
      await loadCartCount();
    } catch (error) {
      showError(error);
      await loadCartCount();
    }
  };

  const handleGoToCart = async () => {
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const cartSummary = await getCartSummary();

      if (cartSummary.items.length < 2) {
        setErrorMessage(
          "İndirimli sepet tutarını hesaplamak için sepette en az 2 farklı ürün olmalıdır. Lütfen sepete farklı bir ürün daha ekleyiniz.",
        );
        return;
      }

      navigate("/cart");
    } catch (error) {
      showError(error);
    }
  };

  return (
    <div className="page-container">
      <div className="card wide-card">
        <div className="page-header">
          <div>
            <h1>Ürünler</h1>
            <p>
              Ürünleri listeleyebilir, sıralayabilir ve istediğiniz adetle
              sepete ekleyebilirsiniz.
            </p>
          </div>

          <div className="header-actions">
            <button onClick={() => navigate("/products/add")}>Ürün Ekle</button>

            <button className="secondary cart-button" onClick={handleGoToCart}>
              Sepete Git
              <span className="cart-badge">{cartCount}</span>
            </button>
          </div>
        </div>

        <div className="sort-panel">
          <div className="form-group">
            <label>Sıralama Kriteri</label>
            <select
              value={criteria}
              onChange={(event) => setCriteria(event.target.value)}
            >
              <option value="name">İsim</option>
              <option value="stock">Stok</option>
              <option value="rating">Değerlendirme</option>
            </select>
          </div>

          <div className="form-group">
            <label>Sıralama Yönü</label>
            <select
              value={direction}
              onChange={(event) => setDirection(event.target.value)}
            >
              <option value="asc">Artan</option>
              <option value="desc">Azalan</option>
            </select>
          </div>

          <button onClick={handleSort}>Sırala</button>
        </div>

        {successMessage && (
          <div className="success-message">{successMessage}</div>
        )}

        {errorMessage && <div className="error-message">{errorMessage}</div>}

        <div className="product-list">
          {products.length === 0 ? (
            <p>Henüz ürün bulunmamaktadır.</p>
          ) : (
            products.map((product) => (
              <div className="product-card" key={product.name}>
                <div>
                  <h2>{product.name}</h2>
                  <p>Fiyat: {product.price.toFixed(2)}</p>
                  <p>Stok: {product.stock}</p>
                  <p>Değerlendirme: {product.rating.toFixed(1)}</p>
                </div>

                <div className="cart-add-area">
                  <label>Adet</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={quantities[product.name] || "1"}
                    onChange={(event) =>
                      handleQuantityChange(product.name, event.target.value)
                    }
                  />

                  <button onClick={() => handleAddToCart(product.name)}>
                    Sepete Ekle
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductsPage;
