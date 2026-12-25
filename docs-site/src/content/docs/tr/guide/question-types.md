---
title: Soru tipleri
description: Çoktan seçmeli, kelime bulutu, açık uçlu soru, ölçek, soru-cevap ve bilgi yarışması; ayarları, sınırları ve sonuçlarıyla.
---

Oyla'da yedi soru tipi var. Her sorunun en fazla 200 karakterlik bir başlığı olur; diğer ayarlar
tipe göre değişir. Tipi soruyu eklerken seçersiniz ve sonradan değiştiremezsiniz. Başka bir tipe
ihtiyacınız olursa soruyu silip yenisini ekleyin.

| Tip | Kişi başı cevap | Ekrandaki sonuç |
|---|---|---|
| [Çoktan seçmeli](#çoktan-seçmeli) | 1 | Yüzde ve oy sayısıyla çubuklar |
| [Kelime bulutu](#kelime-bulutu) | 1-5 (varsayılan 3) | Ne kadar çok kişi yazdıysa o kadar büyüyen kelimeler |
| [Açık uçlu soru](#açık-uçlu-soru) | 1-5 (varsayılan 1) | En yenisi başta, not kâğıdı görünümünde cevaplar |
| [Ölçek](#ölçek) | 1 | Ortalama ve puanların sütun grafiği |
| [Soru-Cevap](#soru-cevap) | 1-5 soru (varsayılan 3), artı oylar | En çok oy alan başta, sorular |
| [Bilgi yarışması](#bilgi-yarışması) | Süre içinde 1 | Geri sayım, sonra doğru cevaplı çubuklar ve liderlik tablosu |
| [Çoklu ölçek](#çoklu-ölçek) | 1 (her ifadeye bir puan) | İfade başına ortalama, yatay çubuklarla |

## Çoktan seçmeli

Herkes bir seçenek seçer.

<video
  class="clip"
  autoplay
  controls
  muted
  loop
  playsinline
  preload="metadata"
  poster="/media/clips/multiple-choice-tr.png"
  src="/media/clips/multiple-choice-tr.mp4"
  aria-label="Çoktan seçmeli soru: oylar geldikçe sunum ekranındaki çubuklar uzuyor"></video>

<div class="screens">
  <img
    class="shot"
    src="/screenshots/present-mc-tr-light.png"
    alt="Çoktan seçmeli sonuçlar: Çevrimdışı mod, Karanlık mod, CSV dışa aktarma ve Takım alanları için dört yatay çubuk"
    width="2160"
    height="1350"
    loading="lazy"
  />
  <img
    class="shot phone"
    src="/screenshots/phone-mc-tr-light.png"
    alt="Telefon formu: seçilebilecek dört seçenek ve Oyu gönder düğmesi"
    width="1170"
    height="1992"
    loading="lazy"
  />
</div>

**Ayarlar:** 2 ile 10 arasında **Seçenekler**, her biri en fazla 80 karakter. Listeyi **Seçenek
ekle** düğmesiyle ve seçeneklerin yanındaki × ile düzenlersiniz. Boş bırakılan seçenekler
"1. seçenek", "2. seçenek" diye görünür.

**Sonuçlar:** her seçenek için yüzdesini ve oy sayısını gösteren bir çubuk, ayrıca toplam oy.
Bütün çubuklar tek renktir ve her çubuğun üstünde etiketi yazar; böylece grafik renk körlüğü olan
izleyiciler için de, soluk projeksiyonlarda da rahat okunur.

Her seçeneğin değişmeyen bir iç kimliği vardır. Bir seçeneği yeniden adlandırmak ya da yeni
seçenek eklemek verilmiş oyları korur; kaldırılan bir seçeneğin oyları ise artık sayılmaz.

## Kelime bulutu

Katılımcılar kısa cevaplar gönderir. Aynı cevabı ne kadar çok kişi verirse o kelime o kadar büyür.

<video
  class="clip"
  autoplay
  controls
  muted
  loop
  playsinline
  preload="metadata"
  poster="/media/clips/word-cloud-tr.png"
  src="/media/clips/word-cloud-tr.mp4"
  aria-label="Kelime bulutu: cevaplar geldikçe sık yazılan kelimeler büyüyor, bazı kelimeler dikey duruyor"></video>

<div class="screens">
  <img
    class="shot"
    src="/screenshots/present-cloud-tr-light.png"
    alt="Kelime bulutu: en sık verilen cevaplar ortada en büyük yazıyla, çevrelerinde bazıları dikey duran daha küçük kelimeler"
    width="2160"
    height="1350"
    loading="lazy"
  />
  <img
    class="shot phone"
    src="/screenshots/phone-cloud-tr-light.png"
    alt="Telefon formu: içinde ivme yazan bir metin alanı ve Gönder düğmesi"
    width="1170"
    height="1992"
    loading="lazy"
  />
</div>

**Ayarlar:** 1 ile 5 arasında **Kişi başı cevap sayısı** (varsayılan 3).

**Cevaplar:** 1 ile 25 karakter arası. Baştaki ve sondaki boşluklar silinir, art arda gelen
boşluklar teke indirilir.

**Sonuçlar:** en sık verilen 100 cevap. Büyük-küçük harf ayrımı yapılmadan gruplanır; yani
"Pizza" ile "pizza" tek kelime sayılır ve ekranda ilk gelen yazım gösterilir.

Her kelimenin boyutu, onu kaç kişinin yazdığına göre belirlenir; böylece çok verilen cevaplar
diğerlerinden açıkça ayrılır. Bazı kelimeler saat yönünde ya da tersine 90° döndürülerek dikey
yazılır; en sık verilen kelime ise yatay kalır ve ortaya yakın durur. Bir kelimenin yönü kelimenin
kendisinden hesaplandığı için yeni cevaplar geldikçe hiçbir kelime yön değiştirmez.

## Açık uçlu soru

Katılımcılar serbest metin yazar, cevaplar ekranda not kâğıtları olarak belirir.

<video
  class="clip"
  autoplay
  controls
  muted
  loop
  playsinline
  preload="metadata"
  poster="/media/clips/open-ended-tr.png"
  src="/media/clips/open-ended-tr.mp4"
  aria-label="Açık uçlu soru: cevaplar sunum ekranında birer birer not kâğıdı olarak beliriyor"></video>

<div class="screens">
  <img
    class="shot"
    src="/screenshots/present-open-tr-light.png"
    alt="Not kâğıdı görünümünde açık uçlu cevaplar; örneğin 'Her cuma demo' ve 'Kısa toplantılar'"
    width="2160"
    height="1350"
    loading="lazy"
  />
  <img
    class="shot phone"
    src="/screenshots/phone-open-tr-light.png"
    alt="Telefon formu: içinde bir cevap yazan metin alanı, kalan karakter sayacı ve Gönder düğmesi"
    width="1170"
    height="1992"
    loading="lazy"
  />
</div>

**Ayarlar:** 1 ile 5 arasında **Kişi başı cevap sayısı** (varsayılan 1).

**Cevaplar:** en fazla 280 karakter. Satır sonları korunur.

**Sonuçlar:** en yenisi başta olmak üzere son 200 cevap ve toplam cevap sayısı. Henüz moderasyon
yok: her cevap gelir gelmez ekranda görünür. Kalabalık ya da tanımadığınız bir dinleyici kitlesi
karşısında bunu aklınızda tutun.

## Ölçek

Katılımcılar bir ifadeyi düşükten yükseğe puanlar.

<video
  class="clip"
  autoplay
  controls
  muted
  loop
  playsinline
  preload="metadata"
  poster="/media/clips/scale-tr.png"
  src="/media/clips/scale-tr.mp4"
  aria-label="Ölçek: puanlar geldikçe ortalama ve sütunlar güncelleniyor"></video>

<div class="screens">
  <img
    class="shot"
    src="/screenshots/present-scale-tr-light.png"
    alt="Ölçek sonuçları: büyük yazıyla ortalama ve 1'den 5'e kadar her puan için bir sütun, uçlarda Hiç hazır değil ve Tamamen hazır etiketleri"
    width="2160"
    height="1350"
    loading="lazy"
  />
  <img
    class="shot phone"
    src="/screenshots/phone-scale-tr-light.png"
    alt="Telefon formu: 4'ün seçili olduğu 1'den 5'e sayı düğmeleri, uç etiketleri ve Puanı gönder düğmesi"
    width="1170"
    height="1992"
    loading="lazy"
  />
</div>

**Ayarlar:**

- **En düşük**: 0 ya da 1 (varsayılan 1).
- **En yüksek**: 2 ile 10 arası (varsayılan 5).
- **En düşük değerin etiketi** ve **En yüksek değerin etiketi**: isteğe bağlı, her biri en fazla
  40 karakter; örneğin "Hiç" ve "Tamamen".

**Sonuçlar:** tek ondalık basamaklı ortalama, cevap sayısı ve her değeri kaç kişinin seçtiğini
gösteren birer sütun. Cevaplar geldikten sonra aralığı değiştirirseniz yeni aralığın dışında kalan
puanlar artık sayılmaz.

## Soru-Cevap

Katılımcılar soru sorar ve cevaplanmasını istedikleri soruları oylar. Sunum ekranında en çok oy
alan sorular başta görünür.

**Ayarlar:** **Kişi başı soru sayısı**, 1 ile 5 arası (varsayılan 3). Oylar bu sayıya dahil
değildir.

**Soru sormak:** soru başına en fazla 200 karakter. Büyük-küçük harf farkı dışında aynı olan
sorular tek soru olarak görünür.

**Oylamak:** her telefon, kendisi soru sormuş olsun ya da olmasın, şu ana kadar sorulan soruları en
çok oy alandan başlayarak gösterir. Herkes bir soruyu bir kez oylayabilir, kendi sorusunu
oylayamaz. Katılım oylayarak olduğu için sorular, **Sonuçları telefonlarda göster** ayarı kapalı
olsa da telefonlarda görünür; sonuçları gizlediğinizde liste telefonlardan da kalkar.

**Sonuçlar:** sorular oylarıyla birlikte, en çok oy alan başta; eşit oyda önce sorulan önce gelir.
En fazla 200 soru gösterilir. Moderasyon açık uçlu sorulardaki gibi çalışır: gizlenen soru oylarını
da götürür, aynı soru yeniden sorulduğunda geri gelmez.

**Cevaplandı:** moderasyon sırasında, üzerine konuştuğunuz sorunun yanındaki ✓ düğmesini seçin. Soru
ekranda ve telefonlarda açık soruların altındaki **Cevaplananlar** listesine geçer ve artık oy
almaz. İşareti kaldırmak için ✓ düğmesini yeniden seçin. Cevaplanan sorular CSV dosyasında kalır;
soruyu sıfırlamak işaretleri de siler.

## Bilgi yarışması

Tek doğru cevabı olan süreli soru. Doğru ve hızlı cevaplar puan kazanır; liderlik tablosu
sunumdaki bütün bilgi yarışması sorularının puanlarını toplar.

**Ayarlar:** çoktan seçmelideki gibi 2 ile 10 arası **Seçenek**; doğru olanın yanındaki ✓ işaretini
seçin. **Cevap süresi**: 10, 20, 30 ya da 60 saniye (varsayılan 20).

**İsimler:** sunumda bilgi yarışması sorusu varsa telefonlar önce liderlik tablosu için bir isim
ister; "Hızlı Kartal" gibi hazır bir öneri olduğu gibi kullanılabilir. İsimler en fazla 24
karakterdir. Telefonun üst kısmındaki **… olarak oynuyorsunuz** yazısına dokunan kişi ismini
istediği zaman, soru açıkken bile değiştirebilir; puanları korunur.

**Cevaplamak:** geri sayım soruyu sunum ekranında açtığınızda başlar; soruya geri dönmek ya da
sonuçları sıfırlamak süreyi yeniden başlatır. Tek dokunuş cevaplar; herkes bir kez cevaplar.
Süreyi sunucu tutar: süreden (yavaş ağlar için bir saniye payla) sonra gelen cevaplar reddedilir ve
doğru cevap süre dolmadan telefonlara hiç gitmez.

**Puanlar:** yanlış cevap ya da cevapsızlık 0 alır. Varsayılan olarak doğru cevap, sunucunun
soruyu açtığı andan cevabın geldiği ana kadar geçen süreye göre 1.000 (hemen) ile 500 (son
saniyede) arasında puan alır. İki ayar bunu soru başına değiştirir:

- **Doğru cevabın puanı:** puansız (alıştırma sorusu), 500, 1.000 (varsayılan) ya da 2.000; örneğin
  zor bir sorunun iki kat sayılması için.
- **Hızlı cevap daha çok puan alır:** varsayılan olarak açık. Kapatırsanız her doğru cevap, ne kadar
  sürerse sürsün, puanın tamamını alır; sınıf ortamına uygundur.

**Sonuçlar:** süre işlerken ekranda geri sayım ve cevap veren kişi sayısı görünür. Süre dolunca
çubuklar doğru seçenek **Doğru** diye işaretlenmiş olarak açılır; her telefon doğru bilip
bilmediğini, puanını, toplamını ve sırasını gösterir. Liderlik tablosu için kupa düğmesini seçin ya
da <kbd>L</kbd> tuşuna basın: puanlarıyla ilk 10 kişi; eşit puanlılar aynı sırayı paylaşır.
**İsimleri denetle** her ismin yanına bir ✕ koyar; gizlenen isim, o kişi ismini değiştirene kadar
"İsimsiz" olarak görünür.

## Çoklu ölçek

Katılımcılar birkaç ifadeyi tek formda aynı ölçekte puanlar; örneğin **Tempo**, **Örnekler** ve
**Slaytlar** ifadeleriyle "Bugünkü atölyenin her bölümünü puanlayın".

**Ayarlar:** 2 ile 8 arasında **İfade**, her biri en fazla 80 karakter, ve [ölçek](#ölçek)
sorusundaki gibi bir ölçek: **En düşük** 0 ya da 1, **En yüksek** 2 ile 10 arası (varsayılan 1-5), en
düşük ve en yüksek değer için isteğe bağlı etiketler.

**Cevap vermek:** her ifade için bir sıra sayı. Cevap, her ifadeye puan verildiğinde gönderilir;
herkes bir kez cevap verir.

**Sonuçlar:** ifade başına ortalama, ölçek boyunca yatay bir çubukla, ifadelerin sırasıyla; ayrıca
kaç kişinin cevap verdiği. Cevaplardan sonra kaldırdığınız ifade sonuçlardan çıkar; eklediğiniz
ifade, biri puanlayana kadar ortalama göstermez. CSV dosyasına bir cevap `Tempo: 4; Örnekler: 5`
olarak yazılır.

## Bütün tipler için sınırlar

| Sınır | Değer |
|---|---|
| Sunum adı | 120 karakter |
| Soru başlığı | 200 karakter |
| Sunum başına soru | 50 |
| Soru başına cevap (bütün katılımcılar toplamı) | 2.000 |

## Aradığınız tip yok mu?

Çok ifadeli ölçekler
[yol haritasında](/tr/roadmap/). Birini kendiniz geliştirmek isterseniz
[Soru tipi eklemek](/tr/development/adding-a-question-type/) rehberiyle başlayın (İngilizce).
