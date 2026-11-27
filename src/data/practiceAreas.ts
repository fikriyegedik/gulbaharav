export interface PracticeAreaDetail {
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  scope: string[];
  legislation: string[];
  image: string;
  relatedArticleSlugs: string[];
  faqs: Array<{ question: string; answer: string }>;
}

export const practiceAreasData: PracticeAreaDetail[] = [
  {
    slug: 'aile-hukuku',
    title: 'Aile Hukuku',
    shortDescription:
      'Boşanma, velayet, nafaka, mal paylaşımı ve aile içi hukuki uyuşmazlıklarda profesyonel danışmanlık ve temsil.',
    overview:
      'Aile hukuku uyuşmazlıkları, tarafların özel hayatına ve aile bütünlüğüne doğrudan temas eden hassas süreçlerdir. Anlaşmalı ve çekişmeli boşanma davalarından velayet, iştirak/yoksulluk nafakası ve mal rejiminin tasfiyesine kadar tüm aşamalarda gizlilik ve özen ilkesiyle hukuki temsil sağlanmaktadır.',
    scope: [
      'Anlaşmalı ve çekişmeli boşanma davaları',
      'Boşanma protokolü hazırlanması ve müzakeresi',
      'Velayet, kişisel ilişki tesisi ve nafaka davaları',
      'Edinilmiş mallara katılma rejimi ve mal paylaşımı davaları',
      'Ailenin korunması ve 6284 sayılı Kanun kapsamındaki tedbir talepleri',
      'Soybağı, babalık ve evlat edinme işlemleri',
    ],
    legislation: [
      '4721 sayılı Türk Medeni Kanunu (TMK)',
      '6284 sayılı Ailenin Korunması ve Kadına Karşı Şiddetin Önlenmesine Dair Kanun',
      '6100 sayılı Hukuk Muhakemeleri Kanunu (HMK)',
    ],
    image: '/images/law-corridor.jpg',
    relatedArticleSlugs: ['anlasmali-bosanma-sartlari-nelerdir'],
    faqs: [
      {
        question: 'Anlaşmalı boşanma davası ne kadar sürer?',
        answer:
          'Tarafların TMK m. 166/3 uyarınca tüm mali sonuçlar ve çocukların durumu üzerinde uzlaşması ve duruşmada bizzat hazır bulunması halinde, anlaşmalı boşanma davası genellikle tek celsede sonuçlanmaktadır.',
      },
      {
        question: 'Mal paylaşımı davası boşanma ile birlikte mi açılır?',
        answer:
          'Mal rejiminin tasfiyesi davası boşanma davasıyla birlikte açılabileceği gibi, boşanma kararının kesinleşmesinden sonra ayrı bir dava olarak da görülebilir; boşanma kesinleşmeden tasfiye kararı verilmez.',
      },
    ],
  },
  {
    slug: 'is-hukuku',
    title: 'İş Hukuku',
    shortDescription:
      'İşçi-işveren uyuşmazlıkları, iş sözleşmeleri, işe iade davaları ve işçilik alacakları konularında hukuki destek.',
    overview:
      'İş hukuku alanında hem işçilerin hem de işverenlerin hak ve yükümlülüklerinin doğru şekilde belirlenmesi büyük önem taşır. 7036 sayılı İş Mahkemeleri Kanunu uyarınca zorunlu arabuluculuk aşamasından başlayarak dava ve uyuşmazlık çözüm süreçlerinin tamamında hukuki danışmanlık ve temsil sunulmaktadır.',
    scope: [
      'İşe iade davaları ve geçersiz fesih incelemesi',
      'Kıdem, ihbar, fazla mesai, yıllık izin ve UBGT alacakları',
      'İş sözleşmelerinin hazırlanması ve fesih süreçlerinin yönetimi',
      'İş kazası ve meslek hastalığından kaynaklanan tazminat davaları',
      'Hizmet tespiti ve SGK uyuşmazlıkları',
      'Zorunlu arabuluculuk süreçlerinde taraf vekilliği',
    ],
    legislation: [
      '4857 sayılı İş Kanunu',
      '7036 sayılı İş Mahkemeleri Kanunu',
      '6331 sayılı İş Sağlığı ve Güvenliği Kanunu',
      '5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanunu',
    ],
    image: '/images/courthouse.jpg',
    relatedArticleSlugs: [
      'ise-iade-davasi-sartlari-nelerdir',
      'iscilik-alacaklari-nelerdir',
      'is-hukukunda-zorunlu-arabuluculuk',
    ],
    faqs: [
      {
        question: 'İş davası açmadan önce arabuluculuğa başvurmak zorunlu mudur?',
        answer:
          '7036 sayılı İş Mahkemeleri Kanunu m. 3 uyarınca kanuna, bireysel veya toplu iş sözleşmesine dayanan işçi/işveren alacağı ve tazminatı ile işe iade taleplerinde dava açılmadan önce arabulucuya başvurulmuş olması dava şartıdır.',
      },
      {
        question: 'İşe iade davasında hak düşürücü süre nedir?',
        answer:
          'Fesih bildiriminin tebliğinden itibaren bir ay içinde arabulucuya başvurulması gerekir. Arabuluculuk son tutanağının düzenlenmesinden itibaren anlaşma sağlanamaması halinde iki hafta içinde iş mahkemesinde dava açılmalıdır.',
      },
    ],
  },
  {
    slug: 'ceza-hukuku',
    title: 'Ceza Hukuku',
    shortDescription:
      'Ceza davalarında müdafilik ve müdahillik, soruşturma sürecinde hukuki danışmanlık ve savunma.',
    overview:
      'Ceza yargılaması kişi özgürlüğü ve temel haklar bakımından en hassas hukuki süreçlerden biridir. Soruşturma evresinde ifade ve sorgudan başlayarak kovuşturma aşamasındaki savunma, katılan vekilliği, istinaf ve temyiz başvurularına kadar tüm aşamalar titizlikle takip edilmektedir.',
    scope: [
      'Soruşturma aşamasında şüpheli müdafiliği ve müşteki vekilliği',
      'Asliye ceza ve ağır ceza mahkemelerinde savunma ve temsil',
      'Tutukluluk ve adli kontrol kararlarına itiraz',
      'Uzlaştırma kapsamındaki suçlarda hukuki danışmanlık',
      'İstinaf ve Yargıtay temyiz başvuruları',
      'İnfaz hukuku ve adli sicil silme işlemleri',
    ],
    legislation: [
      '5237 sayılı Türk Ceza Kanunu (TCK)',
      '5271 sayılı Ceza Muhakemesi Kanunu (CMK)',
      '5275 sayılı Ceza ve Güvenlik Tedbirlerinin İnfazı Hakkında Kanun',
    ],
    image: '/images/courthouse.jpg',
    relatedArticleSlugs: ['uzlastirma-sureci-nasil-isler'],
    faqs: [
      {
        question: 'Soruşturma aşamasında müdafi (avukat) desteği neden önemlidir?',
        answer:
          'CMK uyarınca şüphelinin ilk ifadesinin alınması ve delillerin toplanması aşaması, yargılamanın geri kalanını doğrudan etkiler. Bu aşamada hukuki destek alınması savunma hakkının etkin kullanılmasını sağlar.',
      },
    ],
  },
  {
    slug: 'miras-hukuku',
    title: 'Miras Hukuku',
    shortDescription:
      'Miras paylaşımı, vasiyetname, mirasın reddi ve terekenin tasfiyesi konularında hukuki rehberlik.',
    overview:
      'Miras hukuku, miras bırakanın vefatının ardından malvarlığının yasal veya atanmış mirasçılara intikalini düzenler. Mirasçılık belgesi alınmasından terekenin borca batık olması halinde mirasın reddine, tenkis ve muris muvazaası davalarına kadar kapsamlı hukuki destek sunulmaktadır.',
    scope: [
      'Veraset ilamı (mirasçılık belgesi) alınması',
      'Mirasın reddi (gerçek ve hükmen ret) davaları',
      'Muris muvazaasına dayalı tapu iptal ve tescil davaları',
      'Tenkis ve denkleştirme davaları',
      'Vasiyetname düzenlenmesi ve vasiyetnamenin iptali davaları',
      'Ortaklığın giderilmesi (izale-i şüyu) davaları',
    ],
    legislation: [
      '4721 sayılı Türk Medeni Kanunu (Kitap 3 - Miras Hukuku)',
      '6100 sayılı Hukuk Muhakemeleri Kanunu',
    ],
    image: '/images/legal-library.jpg',
    relatedArticleSlugs: ['mirasin-reddi-nasil-yapilir'],
    faqs: [
      {
        question: 'Mirasın reddi süresi ne kadardır?',
        answer:
          'TMK m. 606 uyarınca miras, yasal mirasçılar için miras bırakanın ölümünü öğrendikleri tarihten itibaren üç ay içinde sulh hukuk mahkemesine yapılacak beyanla reddedilebilir.',
      },
    ],
  },
  {
    slug: 'gayrimenkul-hukuku',
    title: 'Gayrimenkul Hukuku',
    shortDescription:
      'Tapu işlemleri, kira uyuşmazlıkları, imar hukuku ve gayrimenkul alım-satım süreçlerinde danışmanlık.',
    overview:
      'Taşınmaz mülkiyeti ve kira ilişkileri hem bireyler hem de ticari işletmeler için yüksek ekonomik değer taşır. Kira tespit ve tahliye davalarından tapu iptal-tescil, kat mülkiyeti ve önalım (şufa) davalarına kadar gayrimenkul hukukunun tüm alanlarında danışmanlık verilmektedir.',
    scope: [
      'Kira tespit ve kira uyarlama davaları',
      'Tahliye davaları ve kira alacaklarının tahsili',
      'Kira uyuşmazlıklarında zorunlu arabuluculuk süreçleri',
      'Tapu iptal ve tescil davaları',
      'Kat karşılığı inşaat sözleşmeleri',
      'Ortaklığın giderilmesi ve müdahalenin men-i davaları',
    ],
    legislation: [
      '4721 sayılı Türk Medeni Kanunu (Eşya Hukuku)',
      '6098 sayılı Türk Borçlar Kanunu (Kira Sözleşmeleri)',
      '634 sayılı Kat Mülkiyeti Kanunu',
      '2004 sayılı İcra ve İflas Kanunu',
    ],
    image: '/images/law-corridor.jpg',
    relatedArticleSlugs: [
      'kira-tespit-davasi-nedir',
      'kira-sozlesmesinde-dikkat-edilmesi-gerekenler',
    ],
    faqs: [
      {
        question: 'Kira uyuşmazlıklarında arabuluculuk zorunlu mudur?',
        answer:
          '6325 sayılı Kanun m. 18/B uyarınca, ilamsız icra yoluyla tahliye hariç olmak üzere kiralanan taşınmazlara ilişkin kira ilişkisinden kaynaklanan uyuşmazlıklarda dava açmadan önce arabulucuya başvurulması dava şartıdır.',
      },
    ],
  },
  {
    slug: 'ticaret-hukuku',
    title: 'Ticaret Hukuku',
    shortDescription:
      'Şirket kuruluşu, ticari sözleşmeler, ortaklık uyuşmazlıkları ve ticari dava süreçlerinde hukuki destek.',
    overview:
      'Ticari faaliyetlerin hukuki güven içinde yürütülmesi için önleyici hukuk yaklaşımı büyük önem taşır. Şirketler hukuku danışmanlığı, ticari sözleşmelerin hazırlanması, kıymetli evrak hukuku ve ticari davaların takibi alanlarında hizmet sunulmaktadır.',
    scope: [
      'Şirket kuruluşu, esas sözleşme ve genel kurul işlemleri',
      'Ticari sözleşmelerin hazırlanması ve revizyonu',
      'Ortaklık uyuşmazlıkları ve ortaklıktan çıkma/çıkarılma davaları',
      'Kıymetli evrak (çek, bono, poliçe) hukukuna ilişkin uyuşmazlıklar',
      'Haksız rekabet davaları',
      'Ticari davalarda zorunlu arabuluculuk süreçleri',
    ],
    legislation: [
      '6102 sayılı Türk Ticaret Kanunu (TTK)',
      '6098 sayılı Türk Borçlar Kanunu',
      '6325 sayılı Hukuk Uyuşmazlıklarında Arabuluculuk Kanunu',
    ],
    image: '/images/mediation-room.jpg',
    relatedArticleSlugs: ['arabuluculuk-sureci-nasil-isler'],
    faqs: [
      {
        question: 'Ticari davalarda arabuluculuk ne zaman zorunludur?',
        answer:
          'TTK m. 5/A uyarınca konusu bir miktar paranın ödenmesi olan alacak ve tazminat taleplerini içeren ticari davalarda dava açılmadan önce arabulucuya başvurulması dava şartıdır.',
      },
    ],
  },
  {
    slug: 'borclar-hukuku',
    title: 'Borçlar Hukuku',
    shortDescription:
      'Sözleşme hukuku, haksız fiil, sebepsiz zenginleşme ve borç ilişkilerinden kaynaklanan uyuşmazlıkların çözümü.',
    overview:
      'Özel hukuk ilişkilerinin temelini oluşturan borçlar hukuku alanında, sözleşmelerin kurulması, ifası, temerrüt ve sözleşmeye aykırılıktan doğan uyuşmazlıkların çözümünde hukuki danışmanlık ve dava takibi gerçekleştirilmektedir.',
    scope: [
      'Sözleşmeden kaynaklanan alacak ve tazminat davaları',
      'Haksız fiil ve sebepsiz zenginleşme davaları',
      'Eser, vekalet, satış ve bağışlama sözleşmeleri',
      'İfa imkansızlığı ve aşırı ifa güçlüğü (uyarlama) talepleri',
      'Alacağın devri ve borcun üstlenilmesi işlemleri',
    ],
    legislation: [
      '6098 sayılı Türk Borçlar Kanunu (TBK)',
      '6100 sayılı Hukuk Muhakemeleri Kanunu',
    ],
    image: '/images/legal-library.jpg',
    relatedArticleSlugs: [
      'kira-sozlesmesinde-dikkat-edilmesi-gerekenler',
      'maddi-ve-manevi-tazminat-nedir',
    ],
    faqs: [
      {
        question: 'Sözleşmede uyarlama davası hangi şartlarda açılır?',
        answer:
          'TBK m. 138 uyarınca sözleşmenin yapıldığı sırada taraflarca öngörülemeyen ve öngörülmesi de beklenmeyen olağanüstü bir durumun borçludan kaynaklanmayan sebeple ortaya çıkması halinde uyarlama talep edilebilir.',
      },
    ],
  },
  {
    slug: 'icra-iflas-hukuku',
    title: 'İcra ve İflas Hukuku',
    shortDescription:
      'Alacak takibi, icra işlemleri, itiraz süreçleri ve iflas hukukuna ilişkin hukuki danışmanlık.',
    overview:
      'Alacakların yasal yollarla hızlı ve etkin biçimde tahsili ile borçluların haksız takiplere karşı korunması icra ve iflas hukukunun temelini oluşturur. İlamsız ve ilamlı takiplerden itirazın iptali, menfi tespit ve istirdat davalarına kadar tüm süreçler yürütülmektedir.',
    scope: [
      'İlamlı, ilamsız ve kambiyo senetlerine özgü icra takipleri',
      'İtirazın iptali ve itirazın kaldırılması davaları',
      'Menfi tespit ve istirdat davaları',
      'İhtiyati haciz talepleri ve haciz işlemleri',
      'İhalenin feshi ve istihkak davaları',
      'Borca ve imzaya itiraz süreçleri',
    ],
    legislation: [
      '2004 sayılı İcra ve İflas Kanunu (İİK)',
      '6102 sayılı Türk Ticaret Kanunu',
    ],
    image: '/images/courthouse.jpg',
    relatedArticleSlugs: ['icra-takibi-nedir'],
    faqs: [
      {
        question: 'Ödeme emrine itiraz süresi ne kadardır?',
        answer:
          'Genel haciz yoluyla ilamsız takipte ödeme emrinin tebliğinden itibaren 7 gün içinde icra dairesine itiraz edilebilir. Kambiyo senetlerine özgü takipte ise bu süre 5 gündür ve icra mahkemesine yapılır.',
      },
    ],
  },
  {
    slug: 'sozlesmeler-hukuku',
    title: 'Sözleşmeler Hukuku',
    shortDescription:
      'Her türlü sözleşmenin hazırlanması, incelenmesi ve sözleşmeden doğan uyuşmazlıkların çözümü.',
    overview:
      'İyi hazırlanmış bir sözleşme, gelecekte ortaya çıkabilecek uyuşmazlıkların büyük bölümünü henüz doğmadan önler. Bireysel ve kurumsal ihtiyaçlara uygun sözleşmelerin kaleme alınması, risk analizi ve müzakere süreçlerinde profesyonel destek sağlanmaktadır.',
    scope: [
      'Kira, satış, hizmet, gizlilik (NDA) ve eser sözleşmeleri',
      'Ticari iş birliği, bayilik ve distribütörlük sözleşmeleri',
      'Mevcut sözleşmelerin hukuki risk analizi',
      'Sözleşmenin feshi, dönme ve cezai şart uyuşmazlıkları',
    ],
    legislation: [
      '6098 sayılı Türk Borçlar Kanunu',
      '6102 sayılı Türk Ticaret Kanunu',
    ],
    image: '/images/mediation-room.jpg',
    relatedArticleSlugs: ['kira-sozlesmesinde-dikkat-edilmesi-gerekenler'],
    faqs: [
      {
        question: 'Sözleşme imzalamadan önce hukuki inceleme neden gereklidir?',
        answer:
          'Standart veya tek taraflı hazırlanmış sözleşmelerde yer alan cezai şart, yetki, fesih ve sorumluluk klozları taraflardan biri için ağır yükümlülükler doğurabilir. İmzadan önce yapılacak inceleme bu riskleri görünür kılar.',
      },
    ],
  },
  {
    slug: 'tuketici-hukuku',
    title: 'Tüketici Hukuku',
    shortDescription:
      'Tüketici hakları, ayıplı mal ve hizmet, tüketici hakem heyeti başvuruları ve tüketici davaları.',
    overview:
      '6502 sayılı Tüketicinin Korunması Hakkında Kanun kapsamında tüketicilerin ayıplı mal ve hizmetlerden doğan seçimlik haklarının kullanılması, mesafeli satış uyuşmazlıkları, tüketici hakem heyeti başvuruları ve tüketici mahkemesi davaları takip edilmektedir.',
    scope: [
      'Ayıplı mal ve ayıplı hizmetten kaynaklanan uyuşmazlıklar',
      'Tüketici hakem heyeti başvuruları ve kararlara itiraz',
      'Mesafeli satış ve abonelik sözleşmesi uyuşmazlıkları',
      'Konut ve devre tatil sözleşmelerinden doğan davalar',
      'Tüketici uyuşmazlıklarında zorunlu arabuluculuk süreçleri',
    ],
    legislation: [
      '6502 sayılı Tüketicinin Korunması Hakkında Kanun',
      '6325 sayılı Hukuk Uyuşmazlıklarında Arabuluculuk Kanunu',
    ],
    image: '/images/law-corridor.jpg',
    relatedArticleSlugs: ['arabuluculuk-sureci-nasil-isler'],
    faqs: [
      {
        question: 'Tüketici davalarında arabuluculuk zorunlu mudur?',
        answer:
          '6502 sayılı Kanun m. 73/A uyarınca tüketici mahkemelerinde görülen uyuşmazlıklarda, parasal sınırın üzerindeki taleplerde dava açmadan önce arabulucuya başvurulması dava şartıdır.',
      },
    ],
  },
  {
    slug: 'tazminat-hukuku',
    title: 'Tazminat Hukuku',
    shortDescription:
      'Maddi ve manevi tazminat davaları, iş kazası tazminatları ve haksız fiilden doğan tazminat talepleri.',
    overview:
      'Hukuka aykırı bir eylem veya sözleşmeye aykırılık nedeniyle uğranılan maddi ve manevi zararların giderilmesi amacıyla açılan tazminat davalarında, zarar kalemlerinin tespiti ve hakkaniyete uygun tazminat taleplerinin takibi titizlikle yürütülmektedir.',
    scope: [
      'Haksız fiilden kaynaklanan maddi ve manevi tazminat davaları',
      'Trafik kazası kaynaklı bedensel ve maddi zarar davaları',
      'İş kazası ve meslek hastalığı tazminatları',
      'Kişilik haklarının ihlali nedeniyle manevi tazminat davaları',
      'Hekim ve hastane sorumluluğundan (malpraktis) doğan davalar',
    ],
    legislation: [
      '6098 sayılı Türk Borçlar Kanunu (m. 49 vd.)',
      '2918 sayılı Karayolları Trafik Kanunu',
      '4721 sayılı Türk Medeni Kanunu',
    ],
    image: '/images/courthouse.jpg',
    relatedArticleSlugs: ['maddi-ve-manevi-tazminat-nedir'],
    faqs: [
      {
        question: 'Maddi ve manevi tazminat davası birlikte açılabilir mi?',
        answer:
          'Evet. Aynı hukuka aykırı fiil nedeniyle hem malvarlığında eksilme (maddi zarar) hem de kişilik değerlerinde sarsılma (manevi acı) meydana gelmişse, maddi ve manevi tazminat aynı davada talep edilebilir.',
      },
    ],
  },
  {
    slug: 'bilisim-hukuku',
    title: 'Bilişim Hukuku',
    shortDescription:
      'İnternet hukuku, kişisel verilerin korunması, siber suçlar ve e-ticaret hukuku alanında danışmanlık.',
    overview:
      'Dijitalleşen dünyada kişisel verilerin korunması, çevrimiçi kişilik haklarının ihlalleri ve bilişim sistemleri üzerinden işlenen suçlara karşı güncel mevzuat çerçevesinde hukuki danışmanlık ve temsil hizmeti sunulmaktadır.',
    scope: [
      '6698 sayılı KVKK uyum süreçleri ve aydınlatma metinleri',
      'İnternet ortamında kişilik haklarının ihlali ve erişim/içerik kaldırma',
      'Bilişim sistemleri aracılığıyla işlenen suçlarda şikayet ve müdafilik',
      'E-ticaret ve mesafeli sözleşme mevzuatı danışmanlığı',
    ],
    legislation: [
      '6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK)',
      '5651 sayılı İnternet Ortamında Yapılan Yayınların Düzenlenmesi Hakkında Kanun',
      '5237 sayılı Türk Ceza Kanunu (Bilişim Alanında Suçlar)',
    ],
    image: '/images/legal-library.jpg',
    relatedArticleSlugs: ['uzlastirma-sureci-nasil-isler'],
    faqs: [
      {
        question: 'Kişilik haklarımı ihlal eden internet içerikleri nasıl kaldırılabilir?',
        answer:
          '5651 sayılı Kanun çerçevesinde ilgili içerik ve yer sağlayıcıya başvurulabileceği gibi, şartların oluşması halinde sulh ceza hakimliğine başvurularak hukuki yollara gidilebilir.',
      },
    ],
  },
];

export function getPracticeAreaBySlug(slug: string): PracticeAreaDetail | undefined {
  return practiceAreasData.find((area) => area.slug === slug);
}
