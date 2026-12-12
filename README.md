# Patronage in the Renaissance

**Muhammet Enes Şahin** tarafından hazırlanan, 13. yüzyıl sonundan 17. yüzyıl Barok Roma’sına uzanan **50 usta sanatçı** ile **121 hami** arasındaki **193 tarihsel himaye ilişkisini** görselleştiren etkileşimli bilgi tasarımı ve ağ atlası.

> *An interactive data-to-art network topology mapping 193 documented patronage commissions between 50 master artists and 121 patrons across Renaissance Italy (1400–1600).*

## Özellikler

- **Yüksek Çözünürlüklü Etkileşimli Tuval (`9600×6857 px`):** 132 portrenin tamamı yüksek çözünürlüklü; fare tekerleği ile kayıpsız yakınlaştırma, sürükleme ve tam ekran inceleme.
- **Canlı Himaye Ağı Vurgulama:** Herhangi bir sanatçı veya haminin üzerine gelindiğinde ya da tıklandığında diğer figürlerin opaklığı düşürülür ve orijinal vektörel ok bağlantıları öne çıkarılır.
- **Spotlight Keşif İndeksi (`⌘K`):** İsim, şehir, kategori veya biyografiye göre 171 figür arasında anında arama ve filtreleme.
- **Çift Dilli Arayüz (`TR / EN`):** Tüm arayüz, görsel kodlama açıklamaları, 171 figürün biyografileri ve kaynakça notları Türkçe ve İngilizce arasında tek tıkla geçiş yapar.
- **Yüksek Çözünürlüklü Vektörel PDF:** 132 yüksek çözünürlüklü portre gömülü [patronage.pdf](patronage.pdf) doğrudan görüntülenebilir ve indirilebilir.

## Yerel Çalıştırma

Herhangi bir derleme veya paket kurulumu gerektirmez (saf HTML, CSS, JavaScript):

```bash
python3 -m http.server 8000
```

Ardından tarayıcıda `http://localhost:8000` adresini açın.

## GitHub Pages ile Yayımlama

Repo otomatik dağıtım için `.github/workflows/deploy-pages.yml` ve `.nojekyll` dosyalarıyla hazırlandı:

1. GitHub'da yeni bir **Public** repo oluşturun (ör. `patronage-in-the-renaissance`).
2. Bu klasörde uzak depoyu bağlayıp gönderin:
   ```bash
   git remote add origin https://github.com/<KULLANICI_ADINIZ>/patronage-in-the-renaissance.git
   git push -u origin main
   ```
3. GitHub repo ayarlarında **Settings → Pages → Source** kısmını **GitHub Actions** (veya **Deploy from a branch → `main` / `/ (root)`**) olarak seçin.
4. Siteniz birkaç saniye içinde `https://<KULLANICI_ADINIZ>.github.io/patronage-in-the-renaissance/` adresinde canlıya geçecektir.
