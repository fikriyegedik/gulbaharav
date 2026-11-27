import type { Article, ArticleCategory, ArticleHeading } from '@/types/article';

export function extractHeadingsAndInjectIds(html: string): {
  html: string;
  headings: ArticleHeading[];
} {
  const headings: ArticleHeading[] = [];
  let counter = 0;

  const updatedHtml = html.replace(
    /<h([23])(?:\s+id="([^"]*)")?[^>]*>([\s\S]*?)<\/h\1>/gi,
    (_match, levelStr, existingId, innerText) => {
      const level = Number(levelStr) as 2 | 3;
      const cleanText = innerText.replace(/<[^>]*>/g, '').trim();
      counter += 1;
      const slugBase = cleanText
        .toLowerCase()
        .replace(/ğ/g, 'g')
        .replace(/ü/g, 'u')
        .replace(/ş/g, 's')
        .replace(/ı/g, 'i')
        .replace(/ö/g, 'o')
        .replace(/ç/g, 'c')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const id = existingId || `${slugBase || 'bolum'}-${counter}`;
      headings.push({ id, text: cleanText, level });
      return `<h${level} id="${id}" class="scroll-mt-28">${innerText}</h${level}>`;
    }
  );

  return { html: updatedHtml, headings };
}

export const sampleCategories: ArticleCategory[] = [
  { id: 1, name: 'Hukuki Makaleler', slug: 'hukuki-makaleler', count: 4 },
  { id: 2, name: 'Avukatlık', slug: 'avukatlik', count: 3 },
  { id: 3, name: 'Arabuluculuk', slug: 'arabuluculuk', count: 2 },
  { id: 4, name: 'Uzlaştırma', slug: 'uzlastirma', count: 1 },
  { id: 5, name: 'Güncel Hukuki Gelişmeler', slug: 'guncel-hukuki-gelismeler', count: 1 },
  { id: 6, name: 'Mevzuat ve Yargıtay Kararları', slug: 'mevzuat-ve-yargitay-kararlari', count: 1 },
];

const rawSampleArticles: Article[] = [
  {
    id: 1,
    slug: 'kira-tespit-davasi-nedir',
    title: 'Kira Tespit Davası Nedir?',
    excerpt:
      'Kira tespit davası, 6098 sayılı Türk Borçlar Kanunu çerçevesinde kira bedelinin rayiç değerlere ve yasal sınırlara göre yeniden belirlenmesi amacıyla açılan davadır.',
    date: '2026-11-20T10:00:00',
    modified: '2026-11-25T14:30:00',
    featuredImage: '/images/hero-office.jpg',
    featuredImageAlt: 'Kira tespit davası ve gayrimenkul hukuku danışmanlığı',
    category: 'Hukuki Makaleler',
    categorySlug: 'hukuki-makaleler',
    readingTime: 6,
    author: 'Av. Gülbahar Gedikoğlu Arslantaş',
    legislation: [
      '6098 sayılı Türk Borçlar Kanunu (m. 344 - m. 345)',
      '6325 sayılı Hukuk Uyuşmazlıklarında Arabuluculuk Kanunu (m. 18/B)',
      '6100 sayılı Hukuk Muhakemeleri Kanunu (m. 4)',
    ],
    content: `
      <p>Kira ilişkilerinde ekonomik koşulların değişmesi ve kira sözleşmesinin uzun yıllar devam etmesi, başlangıçta kararlaştırılan kira bedelinin taşınmazın güncel rayiç değerinin altında kalmasına veya taraflar arasında uyuşmazlık doğmasına neden olabilmektedir. <strong>Kira tespit davası</strong>, 6098 sayılı Türk Borçlar Kanunu’nun (TBK) 344 ve 345. maddelerinde düzenlenen ve yeni kira dönemindeki kira bedelinin mahkeme kararıyla belirlenmesini sağlayan hukuki yoldur.</p>

      <h2>Kira Tespit Davasının Hukuki Niteliği ve Amacı</h2>
      <p>Kira tespit davası, konut ve çatılı işyeri kiralarında uygulanır. Taraflar yenilenen kira dönemlerinde uygulanacak kira bedeli konusunda anlaşma sağlayamadığında, hâkim tarafından yasal sınırlar ve hakkaniyet ölçütleri çerçevesinde kira bedeli tespit edilir.</p>

      <h3>Beş Yıl Sınırı ve Rayiç Bedel İncelemesi</h3>
      <p>TBK m. 344/3 uyarınca taraflarca bir anlaşma yapılıp yapılmadığına bakılmaksızın, <strong>beş yıldan uzun süreli</strong> veya beş yıldan sonra yenilenen kira sözleşmelerinde ve bundan sonraki her beş yılın sonunda yeni kira yılında uygulanacak kira bedeli, hâkim tarafından tüketici fiyat endeksindeki (TÜFE) oniki aylık ortalamalara göre değişim oranı, kiralananın durumu ve emsal kira bedelleri göz önünde tutularak hakkaniyete uygun biçimde belirlenir.</p>

      <h2>Dava Açma Süresi ve İhtar Şartı</h2>
      <p>TBK m. 345 uyarınca kira bedelinin belirlenmesine ilişkin dava her zaman açılabilir. Ancak yeni kira döneminin başlangıcından itibaren geçerli olacak şekilde kira bedeli tespiti isteniyorsa şu sürelere dikkat edilmelidir:</p>
      <ul>
        <li>Dava, yeni kira döneminin başlangıcından <strong>en geç otuz gün önceki</strong> bir tarihte açılmış olmalıdır, veya</li>
        <li>Kiraya veren tarafından bu süre içinde kira bedelinin artırılacağına ilişkin olarak kiracıya <strong>yazılı bildirimde (ihtarname)</strong> bulunulmuş olması şartıyla, izleyen yeni kira dönemi sonuna kadar dava açılabilir.</li>
        <li>Sözleşmede yeni kira döneminde kira bedelinin artırılacağına ilişkin bir hüküm varsa, yeni kira döneminin sonuna kadar açılacak davada belirlenecek kira bedeli de yeni dönemin başlangıcından itibaren geçerli olur.</li>
      </ul>

      <h2>Zorunlu Arabuluculuk ve Görevli Mahkeme</h2>
      <p>6325 sayılı Hukuk Uyuşmazlıklarında Arabuluculuk Kanunu’nun 18/B maddesi gereğince kira ilişkisinden kaynaklanan uyuşmazlıklarda (ilamsız icra yoluyla tahliye hariç) dava açılmadan önce <strong>arabulucuya başvurulması dava şartıdır</strong>. Arabuluculuk sürecinde anlaşma sağlanamaması halinde görevli mahkeme, taşınmazın bulunduğu yer veya sözleşmenin ifa edileceği yer <strong>Sulh Hukuk Mahkemesi</strong>dir.</p>

      <blockquote>
        <p><strong>Bilgilendirme:</strong> Kira tespit davalarında kira sözleşmesinin başlangıç tarihi, önceki artış oranları ve ihtarname tebliğ tarihleri davanın sonucunu doğrudan etkiler. Somut dosyanın incelenmesi için hukuki danışmanlık alınması önerilir.</p>
      </blockquote>
    `,
  },
  {
    id: 2,
    slug: 'ise-iade-davasi-sartlari-nelerdir',
    title: 'İşe İade Davası Şartları Nelerdir?',
    excerpt:
      '4857 sayılı İş Kanunu kapsamında iş güvencesinden yararlanan işçilerin geçersiz feshe karşı başvurabilecekleri işe iade davasının tüm şartları ve hak düşürücü süreleri.',
    date: '2026-11-18T10:00:00',
    modified: '2026-11-24T11:00:00',
    featuredImage: '/images/courthouse.jpg',
    featuredImageAlt: 'İşe iade davası ve iş hukuku yargılaması',
    category: 'Avukatlık',
    categorySlug: 'avukatlik',
    readingTime: 7,
    author: 'Av. Gülbahar Gedikoğlu Arslantaş',
    legislation: [
      '4857 sayılı İş Kanunu (m. 18 - m. 21)',
      '7036 sayılı İş Mahkemeleri Kanunu (m. 3)',
    ],
    content: `
      <p>İş güvencesi, işçinin işverence geçerli bir neden olmaksızın keyfi biçimde işten çıkarılmasını önlemeyi amaçlayan temel bir iş hukuku kurumudur. 4857 sayılı İş Kanunu’nun 18 ve devamı maddelerinde düzenlenen <strong>işe iade davası</strong>, iş sözleşmesi geçerli bir sebep gösterilmeden veya gösterilen sebep geçerli olmadığı halde feshedilen işçinin işine geri dönmesini sağlamak üzere açılır.</p>

      <h2>İşe İade Davasının Kanuni Şartları</h2>
      <p>İş Kanunu m. 18 uyarınca işe iade davası açılabilmesi için aşağıdaki şartların tamamının bir arada bulunması gerekir:</p>
      <ul>
        <li><strong>İşyerinde en az 30 işçi çalışıyor olması:</strong> Fesih tarihinde aynı işkolunda işverene ait tüm işyerlerindeki toplam işçi sayısı dikkate alınır.</li>
        <li><strong>En az 6 aylık kıdem şartı:</strong> İşçinin o işverenin aynı veya farklı işyerlerinde toplam en az altı aylık kıdeminin bulunması gerekir (yer altı işlerinde kıdem şartı aranmaz).</li>
        <li><strong>Belirsiz süreli iş sözleşmesi:</strong> İşçi ile işveren arasında belirsiz süreli iş sözleşmesi bulunmalıdır.</li>
        <li><strong>İşveren vekili konumunda olmamak:</strong> İşletmenin bütününü sevk ve idare eden işveren vekili ve yardımcıları ile işyerinin bütününü sevk ve idare eden ve işçiyi işe alma/işten çıkarma yetkisi bulunan işveren vekilleri iş güvencesi kapsamı dışındadır.</li>
        <li><strong>Feshin geçerli bir nedene dayanmaması:</strong> İşverence işçinin yeterliliğinden, davranışlarından veya işletmenin, işyerinin veya işin gereklerinden kaynaklanan geçerli bir sebep ortaya konulmamış olmalıdır.</li>
      </ul>

      <h2>Hak Düşürücü Süreler ve Arabuluculuk</h2>
      <p>İş Kanunu m. 20 uyarınca iş sözleşmesi feshedilen işçi, fesih bildiriminin tebliği tarihinden itibaren <strong>bir ay içinde</strong> işe iade talebiyle arabulucuya başvurmak zorundadır. Arabuluculuk faaliyeti sonunda anlaşmaya varılamaması hâlinde, son tutanağın düzenlendiği tarihten itibaren <strong>iki hafta içinde</strong> iş mahkemesinde dava açılabilir.</p>

      <h3>Feshin Yazılı Yapılması ve Sebebin Açıkça Belirtilmesi</h3>
      <p>İş Kanunu m. 19 gereğince işveren fesih bildirimini yazılı olarak yapmak ve fesih sebebini açık ve kesin bir şekilde belirtmek zorundadır. Hakkındaki iddialara karşı savunması alınmadan bir işçinin belirsiz süreli iş sözleşmesi, o işçinin davranışı veya verimi ile ilgili nedenlerle feshedilemez.</p>

      <h2>Davanın Sonuçları</h2>
      <p>Mahkemece feshin geçersizliğine karar verildiğinde, işçi kesinleşen kararın tebliğinden itibaren <strong>on iş günü</strong> içinde işe başlamak için işverene başvurmak zorundadır. İşveren işçiyi bir ay içinde işe başlatmaz ise, mahkemece belirlenen iş güvencesi tazminatını (en az 4, en çok 8 aylık ücret tutarında) ve boşta geçen süre ücretini (en çok 4 aya kadar) ödemekle yükümlü olur.</p>
    `,
  },
  {
    id: 3,
    slug: 'arabuluculuk-sureci-nasil-isler',
    title: 'Arabuluculuk Süreci Nasıl İşler?',
    excerpt:
      '6325 sayılı Kanun kapsamında arabuluculuk başvurusundan ilk oturuma, müzakerelerden anlaşma belgesinin hukuki niteliğine kadar adım adım süreç rehberi.',
    date: '2026-11-15T10:00:00',
    modified: '2026-11-22T09:15:00',
    featuredImage: '/images/mediation-room.jpg',
    featuredImageAlt: 'Arabuluculuk görüşme odası ve çözüm süreci',
    category: 'Arabuluculuk',
    categorySlug: 'arabuluculuk',
    readingTime: 6,
    author: 'Av. Gülbahar Gedikoğlu Arslantaş',
    legislation: [
      '6325 sayılı Hukuk Uyuşmazlıklarında Arabuluculuk Kanunu',
      'Hukuk Uyuşmazlıklarında Arabuluculuk Kanunu Yönetmeliği',
    ],
    content: `
      <p>Arabuluculuk, tarafların üzerinde serbestçe tasarruf edebilecekleri özel hukuk uyuşmazlıklarını mahkemeye gitmeden, tarafsız ve uzman bir arabulucunun kolaylaştırıcılığıyla çözmelerini sağlayan alternatif bir uyuşmazlık çözüm yöntemidir.</p>

      <h2>Sürecin Temel İlkeleri</h2>
      <p>6325 sayılı Kanun’un 3, 4 ve 5. maddeleri uyarınca arabuluculuk süreci şu temel ilkeler üzerine kuruludur:</p>
      <ul>
        <li><strong>İradilik ve Eşitlik:</strong> Taraflar sürece katılmakta, süreci devam ettirmekte veya sonlandırmakta tamamen serbesttir ve eşit haklara sahiptir.</li>
        <li><strong>Gizlilik:</strong> Taraflarca aksi kararlaştırılmadıkça arabuluculuk sürecinde sunulan belgeler, yapılan beyanlar ve teklifler gizli tutulur; ileride açılabilecek davalarda delil olarak kullanılamaz.</li>
        <li><strong>Tarafsızlık:</strong> Arabulucu görevini özenle, tarafsız bir biçimde ve şahsen yerine getirir.</li>
      </ul>

      <h2>Adım Adım Arabuluculuk Aşamaları</h2>
      <h3>1. Başvuru ve Arabulucu Belirlenmesi</h3>
      <p>İhtiyari arabuluculukta taraflar sicile kayıtlı bir arabulucuyu doğrudan seçebilirler. Dava şartı (zorunlu) arabuluculukta ise başvuru adliyelerdeki Arabuluculuk Bürolarına yapılır ve sistem üzerinden arabulucu atanır.</p>

      <h3>2. İlk Oturum ve Müzakereler</h3>
      <p>Arabulucu tarafları ilk oturuma davet eder; sürecin işleyişi, gizlilik ve hukuki sonuçlar hakkında bilgilendirme yapar. Taraflar ortak oturumlarda veya arabulucunun her iki tarafla ayrı ayrı yaptığı özel oturumlarda çözüm seçeneklerini değerlendirir.</p>

      <h3>3. Sonuç ve Anlaşma Belgesi</h3>
      <p>Tarafların anlaşması halinde düzenlenen anlaşma belgesi taraflar ve arabulucu tarafından imzalanır. Taraflar ve avukatları ile arabulucunun birlikte imzaladığı anlaşma belgesi, icra edilebilirlik şerhi aranmaksızın <strong>ilam niteliğinde belge</strong> sayılır. Diğer hallerde sulh hukuk mahkemesinden icra edilebilirlik şerhi alınabilir.</p>
    `,
  },
  {
    id: 4,
    slug: 'anlasmali-bosanma-sartlari-nelerdir',
    title: 'Anlaşmalı Boşanma Şartları Nelerdir?',
    excerpt:
      '4721 sayılı Türk Medeni Kanunu m. 166/3 uyarınca anlaşmalı boşanma davası açılabilmesi için gereken yasal şartlar ve protokolde yer alması gereken hususlar.',
    date: '2026-11-12T10:00:00',
    modified: '2026-11-20T16:00:00',
    featuredImage: '/images/hero-office.jpg',
    featuredImageAlt: 'Anlaşmalı boşanma protokolü ve aile hukuku',
    category: 'Hukuki Makaleler',
    categorySlug: 'hukuki-makaleler',
    readingTime: 6,
    author: 'Av. Gülbahar Gedikoğlu Arslantaş',
    legislation: ['4721 sayılı Türk Medeni Kanunu (m. 166/3)'],
    content: `
      <p>Anlaşmalı boşanma, evlilik birliğinin temelinden sarsıldığı kabul edilerek eşlerin boşanma ve boşanmanın mali ile kişisel sonuçları üzerinde uzlaşmaları halinde başvurdukları en hızlı ve en az yıpratıcı boşanma yoludur.</p>

      <h2>TMK m. 166/3 Uyarınca Aranan Şartlar</h2>
      <ul>
        <li><strong>Evliliğin en az bir yıl sürmüş olması:</strong> Resmi nikâh tarihinden dava tarihine kadar en az bir tam yıl geçmiş olmalıdır.</li>
        <li><strong>Eşlerin birlikte başvurması veya bir eşin diğerinin davasını kabul etmesi:</strong> İki tarafın da boşanma iradesi uyuşmalıdır.</li>
        <li><strong>Hâkimin tarafları bizzat dinlemesi:</strong> Taraflar avukatla temsil edilseler dahi duruşmada bizzat hazır bulunmalı ve özgür iradelerini beyan etmelidir.</li>
        <li><strong>Mali sonuçlar ve çocukların durumu hakkında anlaşma:</strong> Hâkim tarafından uygun bulunan bir anlaşmalı boşanma protokolü sunulmalıdır.</li>
      </ul>

      <h2>Anlaşmalı Boşanma Protokolünde Neler Yer Almalıdır?</h2>
      <p>Protokolde boşanmanın mali sonuçları (maddi-manevi tazminat, yoksulluk nafakası, mal paylaşımı) ile varsa müşterek çocukların velayeti, kişisel ilişki günleri ve iştirak nafakası açık, tereddüde yer bırakmayacak biçimde düzenlenmelidir.</p>

      <h3>Kararın Kesinleşmesi</h3>
      <p>Duruşmada boşanma kararı verildikten sonra gerekçeli kararın taraflara tebliğ edilmesi ve istinaf süresinin geçmesi (veya tarafların istinaftan feragat dilekçesi sunması) ile karar kesinleşir ve nüfus müdürlüğüne bildirilir.</p>
    `,
  },
  {
    id: 5,
    slug: 'mirasin-reddi-nasil-yapilir',
    title: 'Mirasın Reddi Nasıl Yapılır?',
    excerpt:
      'Miras bırakanın borçlarından sorumlu olmamak için başvurulan mirasın gerçek ve hükmen reddi yolları, 3 aylık hak düşürücü süre ve görevli mahkeme.',
    date: '2026-11-10T10:00:00',
    modified: '2026-11-19T12:00:00',
    featuredImage: '/images/legal-library.jpg',
    featuredImageAlt: 'Miras hukuku ve mirasın reddi başvurusu',
    category: 'Hukuki Makaleler',
    categorySlug: 'hukuki-makaleler',
    readingTime: 5,
    author: 'Av. Gülbahar Gedikoğlu Arslantaş',
    legislation: ['4721 sayılı Türk Medeni Kanunu (m. 605 - m. 618)'],
    content: `
      <p>Türk hukukunda miras, miras bırakanın ölümüyle birlikte külli halefiyet ilkesi gereği tüm aktif ve pasifleriyle (borçlarıyla) mirasçılara geçer. Terekenin borca batık olması veya kişisel nedenlerle mirası kabul etmek istemeyen mirasçılar, 4721 sayılı Türk Medeni Kanunu’nun 605 ve devamı maddeleri uyarınca <strong>mirası reddetme</strong> hakkına sahiptir.</p>

      <h2>Gerçek Ret ve Üç Aylık Süre</h2>
      <p>TMK m. 606 uyarınca miras <strong>üç ay</strong> içinde reddedilebilir. Bu süre yasal mirasçılar için mirasçı olduklarını daha sonra öğrendiklerini ispat etmedikçe miras bırakanın ölümünü öğrendikleri tarihten; vasiyetname ile atanmış mirasçılar için ise miras bırakanın tasarrufunun kendilerine resmen bildirildiği tarihten itibaren işlemeye başlar.</p>
      <p>Reddin kayıtsız ve şartsız olması gerekir. Başvuru, miras bırakanın son yerleşim yeri <strong>Sulh Hukuk Mahkemesi</strong>ne sözlü veya yazılı beyanla yapılır.</p>

      <h2>Terekenin Borca Batık Olması (Hükmen Ret)</h2>
      <p>TMK m. 605/2 uyarınca ölüm tarihinde miras bırakanın ödemeden aczi açıkça belli veya resmen tespit edilmiş ise miras reddedilmiş sayılır. Hükmen ret davası herhangi bir hak düşürücü süreye tabi olmaksızın <strong>Asliye Hukuk Mahkemesi</strong>nde açılabilir.</p>

      <h3>Ret Hakkının Düşmesi</h3>
      <p>Ret süresi sona ermeden mirasçı olarak tereke işlemlerine karışan, terekenin olağan yönetimi niteliğinde olmayan işler yapan veya tereke mallarını gizleyen/kendisine mal eden mirasçı mirası reddedemez.</p>
    `,
  },
  {
    id: 6,
    slug: 'icra-takibi-nedir',
    title: 'İcra Takibi Nedir?',
    excerpt:
      'İlamlı ve ilamsız icra takibi türleri, ödeme emrine itiraz süreleri ve alacakların tahsilinde izlenen yasal aşamalar.',
    date: '2026-11-08T10:00:00',
    modified: '2026-11-18T10:00:00',
    featuredImage: '/images/courthouse.jpg',
    featuredImageAlt: 'İcra takibi ve icra iflas hukuku',
    category: 'Avukatlık',
    categorySlug: 'avukatlik',
    readingTime: 6,
    author: 'Av. Gülbahar Gedikoğlu Arslantaş',
    legislation: ['2004 sayılı İcra ve İflas Kanunu (İİK)'],
    content: `
      <p>İcra takibi, borcunu rızasıyla ödemeyen borçludan alacağın devletin cebri icra organları (icra daireleri) aracılığıyla tahsil edilmesini sağlayan hukuki süreçtir. 2004 sayılı İcra ve İflas Kanunu’na göre temel takip yolları şunlardır:</p>

      <h2>Temel İcra Takibi Türleri</h2>
      <ul>
        <li><strong>İlamsız İcra Takibi:</strong> Alacaklının elinde bir mahkeme kararı olmaksızın para ve teminat alacakları için başlattığı takip yoludur. Borçlunun tebliğden itibaren <strong>7 gün</strong> içinde itiraz etme hakkı vardır.</li>
        <li><strong>İlamlı İcra Takibi:</strong> Mahkeme kararına (ilama) veya kanunen ilam niteliğinde sayılan belgelere dayanan takiptir.</li>
        <li><strong>Kambiyo Senetlerine Özgü Haciz Yolu:</strong> Çek, bono (senet) ve poliçe gibi kambiyo senetlerine dayalı olarak başlatılan ve itiraz süresi <strong>5 gün</strong> olan özel takip yoludur.</li>
      </ul>

      <h2>İtiraz ve Takibin Kesinleşmesi</h2>
      <p>Süresi içinde borca itiraz edilmezse takip kesinleşir ve alacaklı haciz talep edebilir. Borçlu süresinde itiraz ederse takip durur; alacaklı alacağının varlığını ispatlamak için itirazın iptali davası veya şartları varsa icra mahkemesinde itirazın kaldırılması yoluna başvurabilir.</p>
    `,
  },
  {
    id: 7,
    slug: 'iscilik-alacaklari-nelerdir',
    title: 'İşçilik Alacakları Nelerdir?',
    excerpt:
      'Kıdem tazminatı, ihbar tazminatı, fazla mesai, yıllık izin ücreti ve hafta tatili alacaklarının kapsamı ile zamanaşımı süreleri.',
    date: '2026-11-05T10:00:00',
    modified: '2026-11-15T15:00:00',
    featuredImage: '/images/hero-office.jpg',
    featuredImageAlt: 'İşçilik alacakları ve kıdem tazminatı',
    category: 'Avukatlık',
    categorySlug: 'avukatlik',
    readingTime: 8,
    author: 'Av. Gülbahar Gedikoğlu Arslantaş',
    legislation: [
      '4857 sayılı İş Kanunu',
      '1475 sayılı İş Kanunu (m. 14 - Kıdem Tazminatı)',
      '7036 sayılı İş Mahkemeleri Kanunu',
    ],
    content: `
      <p>İş sözleşmesinin devamı sırasında veya sona ermesiyle birlikte işçinin hak kazandığı maddi talepler <strong>işçilik alacakları</strong> olarak adlandırılır. Başlıca işçilik alacakları ve özellikleri şunlardır:</p>

      <h2>Başlıca İşçilik Alacağı Kalemleri</h2>
      <ul>
        <li><strong>Kıdem Tazminatı:</strong> Aynı işverene bağlı olarak en az 1 yıl çalışmış olan işçinin, kanunda belirtilen haklı veya geçerli sebeplerle işten ayrılması/çıkarılması halinde her tam yıl için 30 günlük giydirilmiş brüt ücreti tutarında ödenen tazminattır.</li>
        <li><strong>İhbar Tazminatı:</strong> Belirsiz süreli iş sözleşmesini haklı neden olmaksızın ve kanuni bildirim sürelerine uymaksızın fesheden tarafın diğer tarafa ödemek zorunda olduğu tazminattır.</li>
        <li><strong>Fazla Çalışma (Fazla Mesai) Ücreti:</strong> Haftalık 45 saati aşan çalışmalar için saatlik normal ücretin %50 zamlı ödenmesidir.</li>
        <li><strong>Yıllık Ücretli İzin Alacağı:</strong> İş sözleşmesi devam ederken paraya çevrilemeyen yıllık izin hakları, sözleşmenin herhangi bir nedenle sona ermesiyle ücrete dönüşür.</li>
        <li><strong>Ulusal Bayram ve Genel Tatil (UBGT) ile Hafta Tatili Ücretleri:</strong> Resmi tatillerde ve hafta tatillerinde çalıştırılan işçiye ilave ücret ödenir.</li>
      </ul>

      <h2>Zamanaşımı ve Zorunlu Arabuluculuk</h2>
      <p>4857 sayılı İş Kanunu’nun Ek 3. maddesi uyarınca yıllık izin ücreti ile kıdem, ihbar, kötüniyet ve eşit davranma tazminatlarında zamanaşımı süresi <strong>5 yıl</strong>dır. Ücret ve fazla mesai alacakları da TBK m. 147 uyarınca 5 yıllık zamanaşımına tabidir. Dava açılmadan önce arabuluculuğa başvuru zorunludur.</p>
    `,
  },
  {
    id: 8,
    slug: 'maddi-ve-manevi-tazminat-nedir',
    title: 'Maddi ve Manevi Tazminat Nedir?',
    excerpt:
      'Haksız fiil veya sözleşmeye aykırılık nedeniyle ortaya çıkan maddi ve manevi zararların tazmin edilmesine ilişkin temel hukuki esaslar.',
    date: '2026-11-02T10:00:00',
    modified: '2026-11-14T09:00:00',
    featuredImage: '/images/legal-library.jpg',
    featuredImageAlt: 'Maddi ve manevi tazminat hukuku',
    category: 'Hukuki Makaleler',
    categorySlug: 'hukuki-makaleler',
    readingTime: 6,
    author: 'Av. Gülbahar Gedikoğlu Arslantaş',
    legislation: ['6098 sayılı Türk Borçlar Kanunu (m. 49 - m. 58)'],
    content: `
      <p>Hukuka aykırı ve kusurlu bir davranış sonucunda bir başkasının malvarlığında veya kişilik değerlerinde meydana gelen zararın giderilmesi yükümlülüğü tazminat hukukunun temelini oluşturur.</p>

      <h2>Maddi Tazminat</h2>
      <p>Maddi tazminat, zarar görenin malvarlığında iradesi dışında meydana gelen eksilmeyi (fiili zarar) veya elde etmesi muhtemel kazançtan mahrum kalmasını (yoksun kalınan kâr) karşılamaya yöneliktir. Bedensel zararlarda tedavi giderleri, kazanç kaybı, çalışma gücünün azalmasından doğan kayıplar ve ölüm halinde destekten yoksun kalma tazminatı talep edilebilir.</p>

      <h2>Manevi Tazminat</h2>
      <p>TBK m. 56 ve 58 uyarınca kişilik haklarının zedelenmesi, ağır bedensel zarar veya yakınların ölümü halinde duyulan acı, elem ve ıstırabın bir nebze hafifletilmesi amacıyla hâkim tarafından hakkaniyete uygun bir miktar manevi tazminata hükmedilebilir. Manevi tazminat zenginleşme aracı olamaz; tarafların sosyal ve ekonomik durumları ile olayın ağırlığı dikkate alınarak takdir edilir.</p>
    `,
  },
  {
    id: 9,
    slug: 'uzlastirma-sureci-nasil-isler',
    title: 'Uzlaştırma Süreci Nasıl İşler?',
    excerpt:
      '5271 sayılı Ceza Muhakemesi Kanunu m. 253 kapsamında ceza uyuşmazlıklarında uzlaştırmanın uygulanma şartları ve hukuki sonuçları.',
    date: '2026-10-28T10:00:00',
    modified: '2026-11-10T14:00:00',
    featuredImage: '/images/mediation-room.jpg',
    featuredImageAlt: 'Ceza hukukunda uzlaştırma süreci',
    category: 'Uzlaştırma',
    categorySlug: 'uzlastirma',
    readingTime: 6,
    author: 'Av. Gülbahar Gedikoğlu Arslantaş',
    legislation: [
      '5271 sayılı Ceza Muhakemesi Kanunu (m. 253 - m. 255)',
      'Ceza Muhakemesinde Uzlaştırma Yönetmeliği',
    ],
    content: `
      <p>Uzlaştırma, ceza yargılamasında soruşturma ve kovuşturma aşamalarının daha hızlı sonuçlandırılması, mağdurun zararının giderilmesi ve toplumsal barışın korunması amacıyla 5271 sayılı Ceza Muhakemesi Kanunu’nun (CMK) 253. maddesinde düzenlenen onarıcı adalet kurumudur.</p>

      <h2>Uzlaştırma ile Arabuluculuk Arasındaki Fark</h2>
      <p>Arabuluculuk özel hukuk uyuşmazlıklarında (iş, ticaret, kira, tüketici vb.) uygulanırken; <strong>uzlaştırma</strong> yalnızca ceza hukukunda, kanunda sayılan uzlaşmaya tabi suçlar bakımından Cumhuriyet savcısı veya mahkeme tarafından görevlendirilen uzlaştırmacı eliyle yürütülür.</p>

      <h2>Sürecin İşleyişi</h2>
      <ul>
        <li>Dosya uzlaştırma bürosuna gönderilir ve sicile kayıtlı bir uzlaştırmacı görevlendirilir.</li>
        <li>Uzlaştırmacı taraflara uzlaşma teklifinde bulunur ve haklarını açıklar.</li>
        <li>Tarafların teklifi kabul etmesiyle müzakereler yapılır; edimli veya edimsiz uzlaşma sağlanabilir.</li>
        <li>Edimin yerine getirilmesiyle birlikte soruşturma aşamasında <strong>kovuşturmaya yer olmadığına (KYOK)</strong>, kovuşturma aşamasında ise <strong>davanın düşmesine</strong> karar verilir.</li>
      </ul>
    `,
  },
  {
    id: 10,
    slug: 'kira-sozlesmesinde-dikkat-edilmesi-gerekenler',
    title: 'Kira Sözleşmesinde Dikkat Edilmesi Gerekenler',
    excerpt:
      'Konut ve çatılı işyeri kira sözleşmesi imzalanırken depozito, artış oranı, tahliye taahhüdü ve demirbaş tespiti gibi kritik maddeler.',
    date: '2026-10-25T10:00:00',
    modified: '2026-11-09T11:30:00',
    featuredImage: '/images/hero-office.jpg',
    featuredImageAlt: 'Kira sözleşmesi hazırlanması ve incelenmesi',
    category: 'Güncel Hukuki Gelişmeler',
    categorySlug: 'guncel-hukuki-gelismeler',
    readingTime: 7,
    author: 'Av. Gülbahar Gedikoğlu Arslantaş',
    legislation: ['6098 sayılı Türk Borçlar Kanunu (m. 299 - m. 356)'],
    content: `
      <p>Kira sözleşmesi hazırlanırken veya imzalanırken dikkat edilmeyen genel ifadeler, ileride hem kiracı hem de kiraya veren açısından ciddi uyuşmazlıklara yol açabilmektedir.</p>

      <h2>Kira Sözleşmesinde Kritik Noktalar</h2>
      <ul>
        <li><strong>Güvence Bedeli (Depozito):</strong> TBK m. 342 uyarınca konut ve çatılı işyeri kiralarında güvence bedeli <strong>üç aylık kira bedelini aşamaz</strong> ve vadeli bir tasarruf hesabına yatırılması esastır.</li>
        <li><strong>Kira Artış Oranı:</strong> Yıllık kira artış oranı, bir önceki kira yılında tüketici fiyat endeksindeki (TÜFE) oniki aylık ortalamalara göre değişim oranını geçmemek üzere belirlenir.</li>
        <li><strong>Ödeme Şekli ve Hesap Bilgileri:</strong> Kira ödemelerinin banka aracılığıyla yapılması, ödeme kayıtlarının ispatı açısından büyük önem taşır.</li>
        <li><strong>Demirbaş ve Teslim Tutanağı:</strong> Taşınmazın teslim edildiği andaki durumunun ve demirbaşların fotoğraflı tutanakla kayıt altına alınması çıkıştaki uyuşmazlıkları önler.</li>
      </ul>
    `,
  },
  {
    id: 11,
    slug: 'ihtiyari-arabuluculuk-nedir',
    title: 'İhtiyari Arabuluculuk Nedir?',
    excerpt:
      'Dava şartı olmamasına rağmen tarafların kendi özgür iradeleriyle başvurdukları ihtiyari arabuluculuğun avantajları ve uygulama alanları.',
    date: '2026-10-22T10:00:00',
    modified: '2026-11-05T16:20:00',
    featuredImage: '/images/mediation-room.jpg',
    featuredImageAlt: 'İhtiyari arabuluculuk görüşmesi',
    category: 'Arabuluculuk',
    categorySlug: 'arabuluculuk',
    readingTime: 5,
    author: 'Av. Gülbahar Gedikoğlu Arslantaş',
    legislation: ['6325 sayılı Hukuk Uyuşmazlıklarında Arabuluculuk Kanunu'],
    content: `
      <p>İhtiyari arabuluculuk, kanunen dava şartı kapsamında bulunmayan ancak tarafların üzerinde serbestçe tasarruf edebileceği uyuşmazlıklarda, yargılamaya gitmeden veya dava devam ederken kendi iradeleriyle başvurdukları çözüm yoludur.</p>

      <h2>İhtiyari Arabuluculuğun Avantajları</h2>
      <ul>
        <li>Taraflar arabulucuyu birlikte seçebilirler.</li>
        <li>Uzun yargılama süreçleri ve yüksek yargılama giderleri yerine kısa sürede çözüm üretilir.</li>
        <li>Gizlilik ilkesi sayesinde ticari sırlar ve kişisel ilişkiler korunur.</li>
        <li>Anlaşma belgesi icra edilebilirlik şerhi veya taraflar ile avukatların ortak imzasıyla ilam niteliğinde belge gücüne kavuşur.</li>
      </ul>
    `,
  },
  {
    id: 12,
    slug: 'is-hukukunda-zorunlu-arabuluculuk',
    title: 'İş Hukukunda Zorunlu Arabuluculuk',
    excerpt:
      '7036 sayılı İş Mahkemeleri Kanunu uyarınca işçi-işveren uyuşmazlıklarında dava şartı arabuluculuk kapsamı ve istisnaları.',
    date: '2026-10-20T10:00:00',
    modified: '2026-11-04T13:00:00',
    featuredImage: '/images/courthouse.jpg',
    featuredImageAlt: 'İş hukukunda zorunlu arabuluculuk dava şartı',
    category: 'Mevzuat ve Yargıtay Kararları',
    categorySlug: 'mevzuat-ve-yargitay-kararlari',
    readingTime: 6,
    author: 'Av. Gülbahar Gedikoğlu Arslantaş',
    legislation: ['7036 sayılı İş Mahkemeleri Kanunu (m. 3)', '6325 sayılı Kanun'],
    content: `
      <p>7036 sayılı İş Mahkemeleri Kanunu’nun 3. maddesi uyarınca, kanuna, bireysel veya toplu iş sözleşmesine dayanan işçi veya işveren alacağı ve tazminatı ile işe iade talebiyle açılan davalarda, arabulucuya başvurulmuş olması <strong>dava şartıdır</strong>.</p>

      <h2>Dava Şartının İstisnaları</h2>
      <p>İş kazası veya meslek hastalığından kaynaklanan maddi ve manevi tazminat ile bunlarla ilgili tespit, itiraz ve rücu davalarında arabuluculuğa başvuru zorunlu değildir.</p>

      <h2>Toplantıya Katılmamanın Sonuçları</h2>
      <p>Geçerli bir mazeret göstermeksizin ilk toplantıya katılmayan taraf, son tutanakta belirtilir ve davada kısmen veya tamamen haklı çıksa bile yargılama giderinin tamamından sorumlu tutulur; ayrıca bu taraf lehine vekâlet ücretine hükmedilmez.</p>
    `,
  },
];

export const sampleArticles: Article[] = rawSampleArticles.map((article) => {
  const { html, headings } = extractHeadingsAndInjectIds(article.content);
  return {
    ...article,
    content: html,
    headings,
  };
});
