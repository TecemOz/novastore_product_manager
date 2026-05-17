# NovaStore Product Manager

NovaStore Product Manager, React + Vite ile geliştirilmiş basit ve temiz bir ürün yönetim panelidir. Proje, NovaStore adlı e-ticaret fikrinin web tarafındaki ürün yönetimi bölümünü temsil eder.

Uygulamada backend, database, Firebase veya gerçek API bağlantısı kullanılmamıştır. Ürünler başlangıçta local dummy data ile gelir; ekleme, güncelleme ve silme işlemleri tarayıcının localStorage alanında saklanır.

## Kullanılan Teknolojiler

- React
- Vite
- Tailwind CSS
- JavaScript
- localStorage

## Proje Özellikleri

- Ürün ekleme
- Ürün listeleme
- Ürün güncelleme
- Ürün silme
- Ürün adına veya kategoriye göre arama yapma
- Kategoriye göre filtreleme
- Hazır kategori seçme veya yeni kategori yazma
- Toplam ürün, toplam stok ve ortalama fiyat kartları
- Dolar formatında fiyat gösterimi
- Light / dark mode desteği
- Ürünlerin ve tema tercihinin localStorage içinde saklanması
- Responsive ve sade arayüz

## CRUD İşlemleri

Uygulamada temel CRUD işlemleri bulunmaktadır:

- **Create:** Yeni ürün ekleme
- **Read:** Ürünleri listeleme
- **Update:** Var olan ürünü güncelleme
- **Delete:** Ürün silme

Güncelleme sırasında seçilen ürünün bilgileri forma aktarılır ve işlem iptal edilebilir. Silme işleminden önce kullanıcıdan onay alınır.

## Arama ve Kategori Filtreleme

Kullanıcı ürün adına veya kategoriye göre arama yapabilir. Kategori filtresi, varsayılan kategorileri ve kullanıcının eklediği yeni kategorileri birlikte gösterir.

Arama ve kategori filtresi birlikte çalışır. Böylece kullanıcı hem belirli bir kategori seçebilir hem de bu kategori içinde arama yapabilir.

## Dark Mode Özelliği

Uygulamada light / dark mode toggle bulunur. Kullanıcı tema değiştirdiğinde arayüz buna uygun şekilde güncellenir.

Tema tercihi localStorage içinde saklanır. Bu sayede sayfa yenilendiğinde kullanıcının seçtiği tema korunur.

## localStorage Kullanımı

Uygulama ilk açıldığında local dummy data ile başlar. Kullanıcı ürün eklediğinde, güncellediğinde veya sildiğinde ürün listesi localStorage içinde saklanır.

Bu sayede sayfa yenilense bile yapılan değişiklikler kaybolmaz.

## Form Validation Bilgisi

Ürün formunda basit validation kuralları uygulanır:

- Ürün adı boş bırakılamaz.
- Fiyat boş bırakılamaz.
- Fiyat 0'dan büyük olmalıdır.
- Negatif fiyat kabul edilmez.
- Stok boş bırakılırsa 0 olarak kaydedilebilir.
- Negatif stok kabul edilmez.
- Kategori boş bırakılırsa varsayılan olarak `Genel` kaydedilir.

## Klasör Yapısı

```text
src/
  Components/
    Header.jsx
    ProductForm.jsx
    ProductList.jsx
    ProductTableRow.jsx
    SearchBar.jsx
    StatsCards.jsx
  Interfaces/
    productInterface.js
  Pages/
    HomePage.jsx
  App.jsx
  index.css
  main.jsx
```

## Kurulum

Projeyi bilgisayarınıza aldıktan sonra bağımlılıkları kurmak için:

```bash
npm install
```

## Çalıştırma

Geliştirme sunucusunu başlatmak için:

```bash
npm run dev
```

## Build Alma

Production build almak için:

```bash
npm run build
```

## Kontrol Komutları

Lint kontrolü için:

```bash
npm run lint
```

## Netlify Deploy Notu

Proje Netlify'a deploy edilebilir. Netlify üzerinde ayarlar şu şekilde yapılabilir:

```text
Build command: npm run build
Publish directory: dist
```

## Notlar

- Backend, database, Firebase veya gerçek API bağlantısı kullanılmamıştır.
- Eklenen, güncellenen ve silinen ürünler localStorage içinde saklanır.
- Kullanıcı hazır kategori seçebilir veya yeni kategori yazabilir.
- Dark mode tercihi localStorage içinde korunur.
- Proje eğitim amaçlı, sade ve okunabilir kod yapısıyla hazırlanmıştır.