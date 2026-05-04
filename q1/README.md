# Haratres F.I.T Staj Programı - Soru 1

Bu proje, Haratres F.I.T Staj Programı değerlendirme ödevinin 1. sorusu için geliştirilmiş full-stack bir uygulamadır.

Uygulama, kullanıcının girdiği metin içerisinde istenilen karakterin kaç kez geçtiğini hesaplar. Büyük/küçük harf duyarlılığı kullanıcı tarafından seçilebilir.

## Proje Yapısı

```text
q1
├── backend
│   └── Spring Boot REST API
└── frontend
    └── React + TypeScript UI
```

## Kullanılan Teknolojiler

### Backend

- Java 17
- Spring Boot
- Spring Web
- Validation
- Lombok
- Maven

### Frontend

- React
- TypeScript
- Vite
- CSS

## Özellikler

- Kullanıcı maksimum karakter limiti belirleyebilir.
- Kullanıcı analiz edilecek metni girebilir.
- Büyük/küçük harf duyarlılığı açılıp kapatılabilir.
- Kullanıcı analiz edilecek karakteri seçebilir.
- Backend tarafında karakter sayımı yapılır.
- Hatalı girişlerde anlamlı hata mesajları döner.
- Frontend tarafında boş inputlar için anlık uyarılar gösterilir.
- Frontend ve backend ayrı çalışır.
- CORS ayarı yapılmıştır.

## Backend Çalıştırma

Terminalde backend klasörüne gidin:

```bash
cd ~/Desktop/HaratresFitCase/q1/backend
```

Projeyi çalıştırın:

```bash
./mvnw spring-boot:run
```

Backend şu adreste çalışır:

```text
http://localhost:8080
```

## Frontend Çalıştırma

Ayrı bir terminal açın ve frontend klasörüne gidin:

```bash
cd ~/Desktop/HaratresFitCase/q1/frontend
```

Bağımlılıkları yükleyin:

```bash
npm install
```

Projeyi çalıştırın:

```bash
npm run dev
```

Frontend şu adreste çalışır:

```text
http://localhost:5173
```

## API Endpoint

### Karakter Analizi

```http
POST /api/question1/analyze
```

Tam adres:

```text
http://localhost:8080/api/question1/analyze
```

### Örnek Request

```json
{
  "maxCharacterLimit": 50,
  "text": "Merhaba Dünya!",
  "caseSensitive": false,
  "characterToAnalyze": "a"
}
```

### Örnek Response

```json
{
  "character": "a",
  "count": 3,
  "message": "Girilen cümlede 'a' karakteri toplamda 3 defa geçmektedir."
}
```

## Hata Senaryosu Örneği

Karakter limiti aşılırsa:

```json
{
  "message": "Girilen cümle maksimum karakter limitini aşamaz."
}
```

Birden fazla karakter girilirse:

```json
{
  "message": "Analiz etmek için yalnızca bir karakter giriniz."
}
```

## Proje Akışı

1. Kullanıcı frontend formunu doldurur.
2. React uygulaması bilgileri backend API’ye gönderir.
3. Spring Boot Controller isteği karşılar.
4. Service katmanı karakter analizini yapar.
5. Sonuç JSON olarak frontend’e döner.
6. Frontend sonucu ekranda gösterir.

## Geliştirici Notu

Bu proje, console-based ödev mantığını modern bir full-stack yapıya dönüştürmek amacıyla geliştirilmiştir. Backend tarafında Controller-Service-DTO mimarisi kullanılmıştır. Frontend tarafında ise React component yapısı ve ayrı API service dosyası tercih edilmiştir.
