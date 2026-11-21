# Townxel

<p align="center">
  <img src="assets/townxel.png" alt="Townxel" width="300">
</p>

Townxel, HTML, CSS ve JavaScript ile hazırlanmış, pixel art görseller kullanan bir harita planlama oyunudur. 10 × 10 karelik haritada, 16 tur boyunca kasabanı kurarsın. Her tur rastgele gelen arazi kartlarının zorluğu ve puanlama koşulları oyun ilerledikçe değişir. Amaç, boş alanları değerlendirerek ve görevleri tamamlayarak en yüksek puanı toplamaktır.

## Nasıl oynanır?

Dört temel arazi türü vardır: **köy, tarla, orman ve su**. Haritada ayrıca yerinden oynatılamayan dağlar ve bir yol bulunur. Bunların konumu oyunlar arasında değişir; dağ sayısı seçtiğin moda bağlıdır.

1. Kartın arazi parçasını ve yerleştirme koşullarını incele.
2. Boş bir kareye tıklayarak veya dokunarak parçayı yerleştir.
3. Onaylamadan önce parçayı döndürebilir, aynalayabilir, başka bir kareye taşıyabilir veya geri alabilirsin.
4. Yerleşimden memnun olduğunda **Onayla** düğmesine bas. Hamle kesinleşir ve sonraki kart gelir.
5. Turlar boyunca üç kasaba görevini tamamlamaya çalış.

Onaylanmış yerleştirmeler taşınamaz veya geri alınamaz. Parça tek bir hamle olarak yerleştirilir; kareleri ayrı ayrı dağıtılamaz.

**Yalnızca ortak kenarı bulunan kareler komşu sayılır.** Çapraz temas komşuluk bonusu kazandırmaz ve arazi gruplarını birbirine bağlamaz. Buna rağmen bazı parçaların şekli çapraz veya birbirinden ayrık karelerden oluşabilir.

### Kart aşamaları

| Turlar | Kart seviyesi | Şekiller | Koşulu sağlayan yeni kare başına bonus | Koşul ihlalinde ceza |
|---|---|---|---|---|
| 1–4 | Temel | 1–2 karelik küçük parçalar | +5 | −2, −3 veya −4 |
| 5–12 | Orta | Daha çeşitli, normal havuzda 2–4 karelik parçalar | +3, +4 veya +5 | −4, −5 veya −6 |
| 13–16 | Zor | Normal havuzda 5–6 karelik daha büyük veya karmaşık parçalar | +4, +5 veya +6 | −8, −9 veya −10 |

İlk dört kartın her biri farklı bir temel arazi türündedir. **İlk kart yalnızca yerleştirme içindir; puan kazandırmaz veya kaybettirmez.** İlk yerleşim haritada kalır ve sonraki hamlelerde komşuluklara ve görevlere katkıda bulunabilir.

### Yerleştirme, bonus ve ceza

İlk karttan sonra normal bir arazi parçasındaki her kare, yalnızca kart koşulları ihlal edilmeden yerleştirildiğinde **1 arazi puanı** kazandırır.

- Koşul ihlal edilirse parçanın kare sayısından puan alınmaz ve kartta yazan ceza uygulanır.
- Aynı kartın birden fazla koşulu ihlal edilse bile yazılı ceza yerleştirme başına bir kez uygulanır.
- Ayrı bir bonus koşulu sağlanmışsa o bonus korunur.
- Bonus, koşulu sağlayan **her yeni kare için ayrı** hesaplanır.
- Bir karenin birden fazla uygun komşuya değmesi, o karenin bonusunu çoğaltmaz.
- Bonus hesabı yerleştirme öncesindeki haritaya göre yapılır. Aynı hamlede birlikte eklenen kareler birbirine bonus kazandırmaz.

Örneğin üç karelik bir parça yalnızca −6 puanlık bir ceza koşulunu ihlal ediyorsa **−6 puan** getirir. Kare sayısından +3 puan alıp cezayı azaltmaz. İki farklı yeni kare bonus koşulunu sağlıyorsa ikisi de karttaki bonusu kazanır.

Kart koşulları yerleştirmeyi engellemez; ihlal karşılığında ceza uygulanır. **Dolu karelere veya harita dışına yerleştirme ise yapılamaz.**

Normal önizlemede yeşil, yerleşimin uygun olduğunu; turuncu, yerleşimin ceza getirdiğini; kırmızı, parçanın sığmadığını gösterir. Uzman modunda yalnızca geometrik uygunluk gösterilir: **yeşil sığar, kırmızı yerleştirilemez**. Ceza koşulları önizlemeyi turuncuya çevirmez.

### Kontroller

| Kontrol | İşlev |
|---|---|
| Haritaya tıklama / dokunma | Arazi parçasını seçilen konuma yerleştirir. |
| Başka bir kareye tıklama / dokunma | Onaylanmamış parçayı yeni konuma taşır. |
| **R — Döndür** | Parçayı 90° döndürür. |
| **F — Aynala** | Parçayı yatayda aynalar. |
| **S — Geri al** | Onaylanmamış yerleşimi kaldırır. |
| **Onayla** | Yerleşimi kesinleştirir ve sonraki tura geçer. |
| **Kartı pas geç** | Hakkın varsa kartı kullanmadan sonraki tura geçer. |
| **Pes et** | Onay penceresinden sonra oyunu bitirir. |

Dokunmatik ekranlarda döndürme, aynalama ve geri alma için ekrandaki düğmeler kullanılır. Bekleyen bir yerleştirme varken pas geçilemez; önce yerleştirmeyi geri almak gerekir. İlk kart pas geçilemez.

### Mod kuralları

| Özellik | Rahat | Standart | Uzman |
|---|---|---|---|
| Sabit dağ sayısı | 5 | 8 | 12 |
| Pas hakkı | Sınırsız | 3 | 1 |
| Pas başına kesinti | 0 | −5 | −8 |
| Döndürme | Sınırsız | 5 tur | 3 tur |
| Aynalama | Sınırsız | 5 tur | 3 tur |
| Geri alma | Sınırsız | Toplam 6 kullanım | Toplam 4 kullanım |
| Görev başına hedef aralığı | 2–3 | 3–4 | 4–6 |

Döndürme ve aynalama hakları **tıklama değil, tur üzerinden** azalır ve birbirinden bağımsızdır. Bir turda döndürme kullandıysan o turun kalanında istediğin kadar döndürebilirsin; ek döndürme hakkı harcanmaz. Aynalama da aynı şekilde çalışır.

Standart ve Uzman modlarında her geri alma ayrı bir hak harcar. Geri alma, döndürme veya aynalama hakkını iade etmez. Mevcut konumda sığmadığı için reddedilen bir döndürme veya aynalama işlemi hak harcamaz. Kalan haklar kontrollerin yanında gösterilir.

### Kasaba görevleri

Her oyunda 15 görevlik havuzdan **üç görev** seçilir. Aynı oyundaki görevlerin temaları tekrar etmez. Bu kontrol, görevde sayılan arazi türünü ve komşuluk/kenar temasını birlikte dikkate alır. Örneğin suya komşu köy görevi seçildiyse başka bir su veya köy temalı görev aynı üçlüye alınmaz.

| Görev | Sayılan kareler |
|---|---|
| Su kenarında evler | Suya komşu köy kareleri |
| Sulanan tarlalar | Suya komşu tarla kareleri |
| Su kenarında orman | Suya komşu orman kareleri |
| Yaşayan bir orman | En büyük, ortak kenarlarla bağlı orman grubundaki kareler |
| Orman evleri | Ormana komşu köy kareleri |
| Korunaklı tarlalar | Ormana komşu tarla kareleri |
| Dağ ormanı | Dağa komşu orman kareleri |
| Dağ evleri | Dağa komşu köy kareleri |
| Dağ suları | Dağa komşu su kareleri |
| Yol kenarında | Sabit yola komşu köy kareleri |
| Yol kenarında tarlalar | Sabit yola komşu tarla kareleri |
| Yol kenarında orman | Sabit yola komşu orman kareleri |
| Sınır köyleri | Harita kenarındaki köy kareleri |
| Sınır tarlaları | Harita kenarındaki tarla kareleri |
| Sınır suları | Harita kenarındaki su kareleri |

Hedefler modun aralığı içinden tam sayı olarak seçilir. Bir kare birden fazla uygun komşuya sahip olsa da aynı görevde bir kez sayılır.

| Hedef | Görev ödülü |
|---|---|
| 2 | +8 |
| 3 | +9 |
| 4 | +12 |
| 5 | +15 |
| 6 | +18 |

Üç görevin tamamı bitirilirse **ek +20 puan** kazanılır. Görevler her tur sıfırlanmaz; harita geliştikçe ilerlemeleri güncellenir.

### Oyunun bitişi

Normal oyun 16 tur sonunda biter. Pas geçmek de bir tur tüketir. Yerleştirilebilir farklı bir parça veya kurtarma şekli bulunamazsa oyun erken sona erebilir.

Normal bitişte toplam puan:

**Arazi puanı + kart bonusları + tamamlanan görev ödülleri + üç görev bonusu − kart ve pas cezaları**

Pes etme seçeneği onaylanırsa **son puan 0 olur**. Karnede pes edilen tur ve kart aşaması ile kalan döndürme, aynalama, geri alma ve pas hakları gösterilir. Sonuç karnesinin dışına tıklamak ana menüye döndürür.

Oyunda eastereggler mevcuttur.

## Haritanın oluşturulması ve seed sistemi

Yeni oyuna zorluk seçilerek başlanır. `menu.js`, aşağıdaki işlemle 1 ile 2.147.483.646 arasında bir başlangıç sayısı üretir:

```js
const newMap = 1 + Math.floor(Math.random() * 2147483646);
```

Bu sayı `game.js` içindeki `init(seed, mode)` fonksiyonuna gönderilir. `rng(seed)` fonksiyonu, aynı başlangıç sayısından aynı sözde rastgele sayı dizisini üretir. Harita ve oyun içindeki seçimler bu diziyi kullanır.

Harita şu sırayla hazırlanır:

1. 10 satır ve 10 sütundan oluşan boş bir dizi oluşturulur.
2. Yol için 4, 5, 6 veya 7. satırlardan biri seçilir. Seçilen satırın tamamına, soldan sağa 10 yol karesi yerleştirilir.
3. Moda göre 5, 8 veya 12 dağ yerleştirilir. Her aday için rastgele satır ve sütun seçilir.
4. Dolu kareler reddedilir. Yolun bulunduğu satıra ve hemen üstündeki/altındaki satırlara dağ konulmaz. Dağlar birbirine komşu olabilir.
5. İlk dört arazi türünün sırası, orta aşamanın çapraz şekil turları, kart koşullarının planı ve kasaba görevleri belirlenir.

Dağ yerleştirme döngüsünde 1000 denemelik üst sınır bulunur. Yol ve dağlar oluşturulduktan sonra oyuncu tarafından değiştirilemez.

Aynı seed ve aynı modla başlatılan yeni oyunlarda başlangıç haritası tekrarlanır. Ancak bu, farklı hamlelerle oynanan iki oyunun tüm kartlarının aynı kalacağı anlamına gelmez. Sonraki kart seçiminde tahtanın doluluğu ve kalan döndürme/aynalama hakları da kontrol edilir. Rastgele seçimler aynı sayı dizisini paylaştığı için farklı uygun kart havuzları sonraki sonucu değiştirebilir.

Seed oyuncuya gösterilmez. Yeni oyunda yeni seed seçilir; ayrı oyunların aynı haritayı üretmemesi için ayrıca bir benzersizlik kaydı tutulmaz.

## Kartların ve şekillerin seçimi

### Hazır şekil havuzları

Şekiller her tur sıfırdan çizilmez. `SHAPE_POOLS` içinde her kart seviyesi için sekiz varyant tanımlıdır. Dört arazi türü ve üç seviye birlikte **96 normal kart kaydı** oluşturur:

**4 arazi türü × 8 varyant × 3 seviye**

Bir şekil, başlangıç karesine göre göreli koordinatlarla tutulur. Örneğin:

```js
[[0, 0], [0, 1], [1, 1]]
```

Bu liste üç karelik bir L parçasıdır. Oyuncu haritada bir başlangıç karesi seçtiğinde koordinatlar o konuma eklenir. Döndürmede `(x, y) → (−y, x)`, aynalamada `(x, y) → (−x, y)` dönüşümü kullanılır. Ardından koordinatlar tekrar parçanın sol üst sınırına göre düzenlenir.

Temel aşamada çapraz şekil bulunmaz. Orta aşamanın sekiz turundan üçü çapraz/ayrık şekiller için seçilir; kalan turlar birleşik parçalardır. Özel kart, bu turlardan birindeki normal kartın yerini alabilir.

### Kart çekimindeki sınırlamalar

`draw()` fonksiyonu rastgele kart seçmeden önce adayları filtreler:

- Kartın seviyesi içinde bulunulan tura uygun olmalıdır.
- İlk dört turda, önceden karıştırılmış sıradaki arazi türü kullanılmalıdır.
- Aynı normal kart kimliği aynı oyunda tekrar çekilmez. Bu kural, farklı kartların benzer başlıklar taşımasını engellemez.
- Orta ve zor aşamada önceki kartla aynı şekil seçilmez. Şeklin döndürülmüş ve aynalanmış hâlleri de aynı şekil kabul edilir.
- Rahat ve Standart modlarında aynı arazi türünün iki çekimi arasında normalde en az üç tur indeks farkı; Uzman modunda en az iki tur indeks farkı aranır.
- Parça, kalan döndürme ve aynalama haklarıyla haritanın en az bir yerine sığabilmelidir.

Uygun adayların her biri kontrol edildikten sonra listeden rastgele bir kart seçilir. Dolayısıyla bütün 96 kart, her tur eşit olasılıkla seçilmez; seçim o turun uygun aday listesi içinde yapılır.

### Harita sıkıştığında

İlk aday havuzundan kart bulunamazsa arazi türünün tekrar aralığı esnetilir. Yine uygun kart yoksa önceki şekilden farklı, daha küçük bir kurtarma parçası aranır. Kurtarma şekilleri rastgele değil, tanımlı sırayla denenir. Kurtarma kartı da bulunduğu seviyenin normal puan ve koşul üretiminden geçer. Hiçbir uygun farklı şekil bulunamazsa oyun sonlandırılır.

## Kart metinleri ve puan rastgeleliği

Kart isimleri önceden yazılmış `TITLES` listesinden gelir. Her kart varyantının başlığı bellidir; kart seçildiğinde ilgili başlık gösterilir. Arazi türünün kısa açıklaması da `STORIES` içinden alınır.

Yerleştirme ve bonus cümleleri ise seçilen koşullardan oluşturulur. Örneğin “Yola ulaş”, “Harita kenarına ulaş” veya belirli bir araziyle temas etmeme koşulu üretilebilir.

`setCardPoints()` kart çekildiğinde bonusu ve cezayı bir kez belirler. İlgili seviyedeki tam sayı aralıklarından seçim yapılır. Örneğin orta kart bonusu:

```js
3 + Math.floor(random() * 3) // 3, 4 veya 5
```

Bu değerler kartın verisinde saklanır. Parçayı taşımak, döndürmek, aynalamak veya geri almak yeni puan çekilişi yaptırmaz.

### Koşul sayılarının planlanması

Oyun başında `makePlans()` ile her aşama için koşul sayıları planlanır:

- Bir kartın bonusu bir, iki veya üç uygun komşuluk türünü kapsayabilir. İki tür kullanan kartların sayısı aşama başına en fazla dört, üç tür kullananların sayısı en fazla ikidir. Temel aşamanın ilk kartı bu planın dışında, puansızdır.
- Temel kartlar ilk kart dışında tek ceza koşulu alır.
- Orta aşamada en fazla iki kart iki ceza koşulu alabilir; üç ceza koşulu verilmez.
- Zor aşamada Rahat ve Standart için en fazla bir çift koşullu kart planlanır. Uzman için bir veya iki çift koşullu kart planlanır.
- Üç ceza koşullu zor kartlar Rahatta bulunmaz; Standartta en fazla bir, Uzmanda en fazla iki kart için planlanabilir.

Bu üst sınırlar her kartta çok sayıda koşul çıkmasını önler. Özel kart normal bir turun yerini alırsa o tur için planlanan normal koşullar kullanılmaz.

Koşullar karıştırılmış aday listesinden seçilir. Aynı kartta hem “yola ulaş” hem de “yola temas etme” bulunmasına izin verilmez. Temas edilmesi yasaklanan arazi türleri o kartın bonus listesine alınmaz. Böylece aynı komşuluk bir yandan yasaklanıp diğer yandan ödüllendirilmez.

<details>
<summary>Özel kartın teknik işleyişi</summary>

Maden, normal 96 kartlık havuzdan ayrı üretilen 1 × 1 özel karttır. 10–16. turların her birinde, daha önce çıkmamışsa ve boş kare varsa ayrı bir olasılık kontrolü yapılır.

| Mod | Uygun tur başına çıkma olasılığı | Yerleştirme ödülü |
|---|---|---|
| Rahat | %3 | +12 |
| Standart | %2 | +10 |
| Uzman | %1 | +9 |

Bunlar oyun başına toplam olasılıklar değil, uygun **her turdaki** kontrol oranlarıdır. Kart çıktığında `mineDrawn` işaretlenir; pas geçilse bile o oyunda tekrar çıkmaz. Tur sayısını artırmaz, o turun normal kartının yerine gelir.

Madenin ceza veya komşuluk koşulu yoktur. Boş bir kareye yerleştirilmesi ödül için yeterlidir; ayrıca +1 arazi puanı verilmez. Ödül onaylandığında alınır. Normal kartların rastgele bonus ve ceza listelerine maden türü eklenmez.

</details>

## Oyun üzerindeki rehber

**Nasıl Oynanır** düğmesi, yazılı açıklama yerine oyun ekranında sıralı bir rehber açar. Arka plan grileşir ve anlatılan öğe renkli kalır.

Rehber; harita, arazi önizlemesi, örnek yerleştirme, döndürme, aynalama, geri alma ve onaylama adımlarından sonra kartları, görevleri, puanı, turları, pas ve pes etme düğmelerini tanıtır. Uygulamalı adımlarda gerçek oyun kontrolleri kullanılır. Sağ alttaki düğmeyle ilerlenebilir veya uygulamalı adım atlanabilir.

Rehber için ayrı bir deneme durumu oluşturulur. Alıştırmalar gerçek oyunun kaydına yazılmaz; çıkıldığında önceki oyun ve ekran geri yüklenir. Sağ üstteki **TR / EN** düğmesi rehber sırasında da kullanılabilir; dil değişince mevcut adım korunur.

## Dosyalar

| Dosya / klasör | Görevi |
|---|---|
| `index.html` | Sayfa yapısı, CSS tasarımı, ekran düzeni ve rehber katmanları |
| `game.js` | Harita, seed tabanlı sayı üretimi, kartlar, şekiller, puanlama, görevler ve oyun kontrolleri |
| `menu.js` | Ana menü, zorluk seçimi, yeni seed üretimi ve ekran geçişleri |
| `config.js` | Görsel dosya yolları ve hata bildirimi alıcısı |
| `i18n.js` | Türkçe/İngilizce arayüz metinleri ve dil tercihi |
| `tutorial.js` | Rehber sırası, vurgulanan alanlar ve alıştırma geçişleri |
| `assets/` | Arazi, kart, logo ve menü görselleri |

## Çalıştırma

Oyun tarayıcıda çalışır; derleme veya veritabanı kurulumu gerektirmez. `index.html`, JavaScript dosyaları ve `assets/` klasörü birlikte tutulmalıdır. Yerel denemede bu klasör bir statik sunucuyla açılabilir.

GitHub Pages için `index.html` seçilen yayın dizininin doğrudan içinde olmalıdır. Resimler `assets/` klasöründe kalmalıdır; dosya adları ve büyük/küçük harf kullanımı kodda belirtilen yollarla aynı olmalıdır.

Onaylanmış oyun durumu ve dil tercihi, tarayıcı izin verdiğinde `localStorage` ile aynı cihaz ve tarayıcıda saklanır. Bu kayıt ortak bir çevrimiçi skor tablosu değildir. Rehberin deneme hamleleri bu kaydı değiştirmez.
