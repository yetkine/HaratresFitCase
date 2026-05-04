import { useState } from "react";
import { analyzeCharacter } from "../../services/question1Service";

function Question1Page() {
  const [maxCharacterLimit, setMaxCharacterLimit] = useState<string>("50");
  const [text, setText] = useState<string>("");
  const [caseSensitive, setCaseSensitive] = useState<boolean>(false);
  const [characterToAnalyze, setCharacterToAnalyze] = useState<string>("");

  const [resultMessage, setResultMessage] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const isMaxLimitInvalid =
    maxCharacterLimit.trim() === "" || Number(maxCharacterLimit) < 1;

  const isTextEmpty = text.trim() === "";

  const isCharacterEmpty = characterToAnalyze.trim() === "";

  const isFormInvalid = isMaxLimitInvalid || isTextEmpty || isCharacterEmpty;

  const handleAnalyze = async () => {
    setResultMessage("");
    setErrorMessage("");

    if (isFormInvalid) {
      setErrorMessage("Lütfen tüm alanları geçerli şekilde doldurunuz.");
      return;
    }

    try {
      const result = await analyzeCharacter({
        maxCharacterLimit: Number(maxCharacterLimit),
        text,
        caseSensitive,
        characterToAnalyze,
      });

      setResultMessage(result.message);
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Beklenmeyen bir hata oluştu.");
      }
    }
  };

  return (
    <div className="page-container">
      <div className="card">
        <h1>Soru 1 - Karakter Analizi</h1>
        <p className="description">
          Girilen metin içinde seçilen karakterin kaç kez geçtiğini analiz eder.
        </p>

        <div className="form-group">
          <label>Maksimum Karakter Limiti</label>
          <input
            type="text"
            inputMode="numeric"
            value={maxCharacterLimit}
            onChange={(event) => {
              const onlyNumbers = event.target.value.replace(/\D/g, "");
              const cleanedValue = onlyNumbers.replace(/^0+(?=\d)/, "");
              setMaxCharacterLimit(cleanedValue);
            }}
          />
          {isMaxLimitInvalid && (
            <small className="field-error">
              Maksimum karakter limiti en az 1 olmalıdır.
            </small>
          )}
        </div>

        <div className="form-group">
          <label>Cümle</label>
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Örneğin: Merhaba Dünya!"
          />
          {isTextEmpty && (
            <small className="field-error">Cümle alanı boş bırakılamaz.</small>
          )}
        </div>

        <div className="form-group checkbox-group">
          <input
            id="caseSensitive"
            type="checkbox"
            checked={caseSensitive}
            onChange={(event) => setCaseSensitive(event.target.checked)}
          />
          <label htmlFor="caseSensitive">
            Büyük/küçük harf duyarlılığı aktif olsun
          </label>
        </div>

        <div className="form-group">
          <label>Analiz Edilecek Karakter</label>
          <input
            type="text"
            value={characterToAnalyze}
            onChange={(event) => setCharacterToAnalyze(event.target.value)}
            placeholder="Örneğin: a"
            maxLength={1}
          />
          {isCharacterEmpty && (
            <small className="field-error">
              Analiz edilecek karakter boş bırakılamaz.
            </small>
          )}
        </div>

        <button onClick={handleAnalyze} disabled={isFormInvalid}>
          Analiz Et
        </button>

        {resultMessage && (
          <div className="success-message">{resultMessage}</div>
        )}

        {errorMessage && <div className="error-message">{errorMessage}</div>}
      </div>
    </div>
  );
}

export default Question1Page;
