import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCartSummary, removeFromCart } from "../services/question2Service";
import type { CartSummaryResponse } from "../services/question2Service";

function CartPage() {
  const navigate = useNavigate();

  const [cartSummary, setCartSummary] = useState<CartSummaryResponse | null>(
    null,
  );
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadCartSummary = async () => {
    setErrorMessage("");

    try {
      setIsLoading(true);
      const summary = await getCartSummary();
      setCartSummary(summary);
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

  const handleRemoveFromCart = async (productName: string) => {
    setErrorMessage("");

    try {
      const updatedSummary = await removeFromCart(productName);
      setCartSummary(updatedSummary);
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Beklenmeyen bir hata oluştu.");
      }
    }
  };

  useEffect(() => {
    loadCartSummary();
  }, []);

  return (
    <div className="page-container">
      <div className="card wide-card">
        <div className="page-header">
          <div>
            <h1>Sepetim</h1>
            <p>
              Sepetteki ürünleri, indirimli birim fiyatları ve toplam sepet
              tutarını buradan görüntüleyebilirsiniz.
            </p>
          </div>

          <div className="header-actions">
            <button className="secondary" onClick={() => navigate("/products")}>
              Ürünlere Dön
            </button>
          </div>
        </div>

        {isLoading && <p>Sepet yükleniyor...</p>}

        {errorMessage && (
          <div className="error-message">
            {errorMessage}
            <div className="actions">
              <button onClick={() => navigate("/products")}>
                Ürünlere Dön
              </button>
            </div>
          </div>
        )}

        {!isLoading && !errorMessage && cartSummary && (
          <>
            {cartSummary.items.length === 0 ? (
              <div className="empty-state">
                <p>Sepetiniz şu anda boş.</p>
                <button onClick={() => navigate("/products")}>
                  Ürünlere Dön
                </button>
              </div>
            ) : (
              <>
                <div className="cart-table-wrapper">
                  <table className="cart-table">
                    <thead>
                      <tr>
                        <th>Ürün Adı</th>
                        <th>Adet</th>
                        <th>Normal Birim Fiyat</th>
                        <th>İndirimli Birim Fiyat</th>
                        <th>Toplam</th>
                        <th>İşlem</th>
                      </tr>
                    </thead>

                    <tbody>
                      {cartSummary.items.map((item) => (
                        <tr key={item.productName}>
                          <td>{item.productName}</td>
                          <td>{item.quantity}</td>
                          <td>{item.originalUnitPrice.toFixed(2)}</td>
                          <td>{item.discountedUnitPrice.toFixed(2)}</td>
                          <td>{item.totalPrice.toFixed(2)}</td>
                          <td>
                            <button
                              className="danger-button"
                              onClick={() =>
                                handleRemoveFromCart(item.productName)
                              }
                            >
                              Sil
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="cart-total-box">
                  <span>Sepet Toplamı</span>
                  <strong>{cartSummary.totalAmount.toFixed(2)}</strong>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default CartPage;
