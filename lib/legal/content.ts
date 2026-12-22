import type { LegalPage } from "@/lib/legal/types";
import { company } from "@/lib/content";

/**
 * Official registry details. Leave a field undefined until it is confirmed: only filled
 * fields are shown on the legal pages.
 */
const registry: { title?: string; mersis?: string; tradeRegistryNo?: string } = {
  title: "Hectare Otomotiv San. Tic. A.Ş.",
  mersis: "0461079660400001",
};

const owner = {
  name: registry.title ?? "Hectare AŞ",
  address: `${company.street}, ${company.locality} / ${company.region}`,
  email: company.email,
  phone: company.phoneDisplay,
  site: "https://www.hectare.com.tr",
};

const contact = {
  tr: [
    `${registry.title ? "Unvan" : "Firma"}: ${owner.name}`,
    ...(registry.mersis ? [`MERSİS No: ${registry.mersis}`] : []),
    ...(registry.tradeRegistryNo ? [`Ticaret Sicil No: ${registry.tradeRegistryNo}`] : []),
    `Adres: ${owner.address}`,
    `Telefon: ${owner.phone}`,
    `E-posta: ${owner.email}`,
  ],
  en: [
    `Company: ${owner.name}`,
    ...(registry.mersis ? [`MERSIS No: ${registry.mersis}`] : []),
    ...(registry.tradeRegistryNo ? [`Trade Registry No: ${registry.tradeRegistryNo}`] : []),
    `Address: ${owner.address}`,
    `Phone: ${owner.phone}`,
    `Email: ${owner.email}`,
  ],
};

const updated = {
  tr: "Son güncelleme: 22 Aralık 2026",
  en: "Last updated: 22 December 2026",
};

export const legalPages: LegalPage[] = [
  {
    slug: "kullanim-kosullari",
    title: {
      tr: "Kullanım Koşulları",
      en: "Terms of Use",
    },
    intro: {
      tr: "Bu site, Hectare AŞ’nin ürün ve hizmetlerini tanıtır ve teklif talebinde bulunmanızı sağlar. Siteyi kullanırken aşağıdaki koşullar geçerlidir.",
      en: "This website presents the products and services of Hectare AŞ and lets you request a quotation. The following terms apply when you use it.",
    },
    blocks: {
      tr: [
        { type: "h", text: "1. Sitenin kapsamı" },
        {
          type: "p",
          text: `${owner.site} adresindeki site ${owner.name} tarafından işletilir. Site yalnızca tanıtım ve iletişim amaçlıdır. Site üzerinden sipariş alınmaz, ödeme kabul edilmez ve üyelik oluşturulmaz.`,
        },
        { type: "h", text: "2. Teklif ve satış" },
        {
          type: "ul",
          items: [
            "Sitedeki ürün bilgileri bağlayıcı bir satış teklifi niteliği taşımaz. Teklif talebi göndermeniz sizi veya firmamızı satın alma ya da satış yükümlülüğü altına sokmaz.",
            "Fiyat, stok, teknik özellik ve teslimat bilgileri, talebiniz üzerine tarafınıza iletilen teklifte belirtilir.",
            "Satış yapılması hâlinde ödeme, teslimat, garanti, iptal ve iade koşulları taraflar arasındaki teklif ve sözleşmeyle belirlenir. Tüketicilerin yürürlükteki mevzuattan doğan hakları saklıdır.",
          ],
        },
        { type: "h", text: "3. Ürün bilgileri" },
        {
          type: "p",
          text: "Sitedeki teknik veriler, görseller ve belgeler bilgilendirme amaçlıdır. Ürün özellikleri modele, donanıma, üretim yılına ve pazara göre değişebilir; görseller standart donanımda bulunmayan özellikleri gösterebilir. Satın alma kararından önce güncel bilgileri ekibimizden teyit ediniz.",
        },
        { type: "h", text: "4. Fikri mülkiyet" },
        {
          type: "p",
          text: "Sitedeki unvan, marka, logo, tasarım, metin ve görseller firmamıza veya ilgili hak sahiplerine aittir. Bu içerikler, hak sahibinin izni olmadan ticari amaçla çoğaltılamaz, yayımlanamaz veya başka bir sitede kullanılamaz.",
        },
        { type: "h", text: "5. Sitenin kullanımı" },
        {
          type: "p",
          text: "Site hukuka aykırı amaçlarla, sitenin çalışmasını veya güvenliğini bozacak şekilde ya da üçüncü kişilerin haklarını ihlal edecek biçimde kullanılamaz.",
        },
        { type: "h", text: "6. Dış bağlantılar" },
        {
          type: "p",
          text: "Site; WhatsApp, Google Haritalar, Instagram ve Facebook gibi üçüncü taraf hizmetlere bağlantı içerir. Bu hizmetlerin içeriği ve veri uygulamaları kendi sağlayıcılarının koşullarına tabidir.",
        },
        { type: "h", text: "7. Kişisel veriler" },
        {
          type: "p",
          text: "Kişisel verilerinizin nasıl işlendiği Kişisel Verilerin Korunması, Gizlilik Politikası ve Çerez Politikası sayfalarında açıklanır.",
        },
        { type: "h", text: "8. Değişiklikler ve uyuşmazlıklar" },
        {
          type: "p",
          text: "Bu koşullar güncellenebilir; güncel metin bu sayfada yayımlandığı tarihte geçerli olur. Uyuşmazlıklarda Türk hukuku uygulanır, İstanbul (Merkez) mahkemeleri ve icra daireleri yetkilidir. Tüketicilerin tüketici hakem heyetlerine ve tüketici mahkemelerine başvuru hakkı saklıdır.",
        },
        { type: "h", text: "İletişim" },
        { type: "ul", items: contact.tr },
        { type: "p", text: updated.tr },
      ],
      en: [
        { type: "h", text: "1. Scope of the website" },
        {
          type: "p",
          text: `The website at ${owner.site} is operated by ${owner.name}. It is for information and contact purposes only. No orders are taken, no payments are accepted and no user accounts are created through the website.`,
        },
        { type: "h", text: "2. Quotations and sales" },
        {
          type: "ul",
          items: [
            "Product information on the website is not a binding offer for sale. Sending a quotation request does not oblige you to buy or our company to sell.",
            "Price, availability, technical specifications and delivery details are stated in the quotation sent to you on request.",
            "Where a sale takes place, the payment, delivery, warranty, cancellation and return terms are set out in the quotation and contract between the parties. Consumers’ rights under applicable law are reserved.",
          ],
        },
        { type: "h", text: "3. Product information" },
        {
          type: "p",
          text: "Technical data, images and documents on the website are for information. Product specifications may vary by model, equipment, production year and market, and images may show features that are not standard equipment. Please confirm current details with our team before making a purchase decision.",
        },
        { type: "h", text: "4. Intellectual property" },
        {
          type: "p",
          text: "The company name, trademarks, logos, designs, texts and images on the website belong to our company or to their respective owners. They may not be reproduced, published or used on another website for commercial purposes without the owner’s permission.",
        },
        { type: "h", text: "5. Use of the website" },
        {
          type: "p",
          text: "The website may not be used for unlawful purposes, in a way that disrupts its operation or security, or in a way that infringes the rights of third parties.",
        },
        { type: "h", text: "6. External links" },
        {
          type: "p",
          text: "The website links to third-party services such as WhatsApp, Google Maps, Instagram and Facebook. Their content and data practices are subject to the terms of their own providers.",
        },
        { type: "h", text: "7. Personal data" },
        {
          type: "p",
          text: "The Protection of Personal Data, Privacy Policy and Cookie Policy pages explain how your personal data is processed.",
        },
        { type: "h", text: "8. Changes and disputes" },
        {
          type: "p",
          text: "These terms may be updated; the current text applies from the date it is published on this page. Turkish law governs any dispute, and the Istanbul (Central) courts and enforcement offices have jurisdiction. Consumers’ right to apply to consumer arbitration committees and consumer courts is reserved.",
        },
        { type: "h", text: "Contact" },
        { type: "ul", items: contact.en },
        { type: "p", text: updated.en },
      ],
    },
  },
  {
    slug: "gizlilik-politikasi",
    title: {
      tr: "Gizlilik Politikası",
      en: "Privacy Policy",
    },
    intro: {
      tr: "Bu politika, siteyi ziyaret ettiğinizde ve bizimle iletişime geçtiğinizde hangi bilgilerin işlendiğini açıklar.",
      en: "This policy explains which information is processed when you visit the website and when you contact us.",
    },
    blocks: {
      tr: [
        { type: "h", text: "Siteyi ziyaret ettiğinizde" },
        {
          type: "p",
          text: "Siteyi kişisel bilgi vermeden gezebilirsiniz. Sitede üyelik, online sipariş veya ödeme sistemi bulunmaz; kart veya banka bilgisi istenmez.",
        },
        {
          type: "p",
          text: "Site, barındırma hizmeti sağlayıcımız Cloudflare üzerinden yayımlanır. Sayfaların size iletilmesi ve sitenin güvenliği için IP adresi, tarayıcı türü, erişim zamanı ve istenen sayfa gibi teknik bilgiler bu sağlayıcı tarafından işlenebilir.",
        },
        { type: "h", text: "Bizimle iletişime geçtiğinizde" },
        {
          type: "p",
          text: "Teklif formuna yazdığınız ad soyad, firma, e-posta, telefon, ülke, ilgi alanı ve mesaj bilgileri sitede saklanmaz. Form, bu bilgilerle hazırlanmış bir e-postayı kendi e-posta uygulamanızda açar; bilgiler ancak siz e-postayı gönderdiğinizde bize ulaşır. Telefon, e-posta veya WhatsApp ile ulaştığınızda da paylaştığınız iletişim ve talep bilgileri işlenir.",
        },
        { type: "h", text: "Kullanım amaçları" },
        {
          type: "p",
          text: "Bu bilgiler; talebinizi yanıtlamak, teklif hazırlamak, satış ve tedarik sürecini yürütmek ve yasal yükümlülükleri yerine getirmek için kullanılır. Bilgileriniz satılmaz.",
        },
        { type: "h", text: "Paylaşım" },
        {
          type: "p",
          text: "Bilgileriniz yalnızca yukarıdaki amaçlar için gerekli olduğu ölçüde e-posta ve barındırma hizmeti sağlayıcılarıyla, talebinizin gerektirdiği tedarikçi ve iş ortaklarıyla ve yasal olarak yetkili kurumlarla paylaşılabilir. Ayrıntılar Kişisel Verilerin Korunması sayfasındadır.",
        },
        { type: "h", text: "Üçüncü taraf hizmetler" },
        {
          type: "p",
          text: "İletişim sayfasında Google Haritalar gömülüdür; bu sayfayı açtığınızda Google, IP adresiniz gibi teknik bilgileri alabilir. WhatsApp, Instagram ve Facebook bağlantılarını kullandığınızda ilgili hizmetin kendi gizlilik koşulları geçerlidir.",
        },
        { type: "h", text: "E-posta güvenliği" },
        {
          type: "p",
          text: "Kredi kartı numarası, şifre veya benzeri hassas bilgileri e-posta ya da WhatsApp ile göndermeyiniz.",
        },
        { type: "h", text: "Değişiklikler ve iletişim" },
        {
          type: "p",
          text: "Bu politika güncellenebilir; güncel metin bu sayfada yayımlanır. Sorularınız için bize ulaşabilirsiniz.",
        },
        { type: "ul", items: contact.tr },
        { type: "p", text: updated.tr },
      ],
      en: [
        { type: "h", text: "When you visit the website" },
        {
          type: "p",
          text: "You can browse the website without giving personal information. It has no user accounts, online ordering or payment system, and never asks for card or bank details.",
        },
        {
          type: "p",
          text: "The website is delivered through our hosting provider, Cloudflare. Technical information such as IP address, browser type, access time and requested page may be processed by this provider to deliver the pages and keep the website secure.",
        },
        { type: "h", text: "When you contact us" },
        {
          type: "p",
          text: "The name, company, email, phone, country, area of interest and message you enter in the quotation form are not stored on the website. The form opens an email prepared with these details in your own mail app, and we receive them only when you send that email. When you contact us by phone, email or WhatsApp, the contact and request details you share are also processed.",
        },
        { type: "h", text: "Purposes" },
        {
          type: "p",
          text: "This information is used to answer your request, prepare a quotation, carry out the sales and supply process and meet legal obligations. Your information is not sold.",
        },
        { type: "h", text: "Sharing" },
        {
          type: "p",
          text: "Your information may be shared only as far as needed for the purposes above with email and hosting service providers, with suppliers and business partners involved in your request, and with legally authorised bodies. Details are on the Protection of Personal Data page.",
        },
        { type: "h", text: "Third-party services" },
        {
          type: "p",
          text: "The Contact page embeds Google Maps; when you open it, Google may receive technical information such as your IP address. When you use the WhatsApp, Instagram or Facebook links, the privacy terms of that service apply.",
        },
        { type: "h", text: "Email security" },
        {
          type: "p",
          text: "Please do not send credit card numbers, passwords or similar sensitive information by email or WhatsApp.",
        },
        { type: "h", text: "Changes and contact" },
        {
          type: "p",
          text: "This policy may be updated; the current text is published on this page. You can contact us with any questions.",
        },
        { type: "ul", items: contact.en },
        { type: "p", text: updated.en },
      ],
    },
  },
  {
    slug: "kisisel-verilerin-korunmasi",
    title: {
      tr: "Kişisel Verilerin Korunması",
      en: "Protection of Personal Data",
    },
    intro: {
      tr: "6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında, bizimle iletişime geçen kişilere yönelik aydınlatma metnidir.",
      en: "Information notice under Law No. 6698 on the Protection of Personal Data (KVKK) for people who contact us.",
    },
    blocks: {
      tr: [
        { type: "h", text: "1. Veri sorumlusu" },
        {
          type: "p",
          text: "Kişisel verileriniz, veri sorumlusu sıfatıyla aşağıda bilgileri yer alan firmamız tarafından işlenir.",
        },
        { type: "ul", items: contact.tr },
        { type: "h", text: "2. İşlenen veriler" },
        {
          type: "ul",
          items: [
            "Kimlik ve iletişim bilgileri: ad soyad, firma, telefon, e-posta, ülke ve paylaşmanız hâlinde adres",
            "Talep bilgileri: ilgilendiğiniz ürün, mesajınız ve yazışmalarımız",
            "Teknik bilgiler: siteye erişim sırasında oluşan IP adresi, tarayıcı ve erişim zamanı bilgileri",
          ],
        },
        { type: "h", text: "3. İşleme amaçları ve hukuki sebepler" },
        {
          type: "ul",
          items: [
            "Talebinizi yanıtlamak, teklif hazırlamak ve satış sürecini yürütmek: sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (Kanun m. 5/2-c)",
            "Fatura, gümrük ve muhasebe gibi yasal yükümlülükleri yerine getirmek: hukuki yükümlülük (m. 5/2-ç)",
            "Olası uyuşmazlıklarda haklarımızı korumak: bir hakkın tesisi, kullanılması veya korunması (m. 5/2-e)",
            "Sitenin çalışmasını ve güvenliğini sağlamak, iş ilişkilerini yürütmek: meşru menfaat (m. 5/2-f)",
          ],
        },
        { type: "h", text: "4. Toplama yöntemi" },
        {
          type: "p",
          text: "Verileriniz; telefon, e-posta, WhatsApp ve sosyal medya üzerinden ya da yüz yüze görüşmelerde sizin paylaşmanızla, teknik bilgiler ise siteye erişiminiz sırasında elektronik ortamda toplanır. Sitedeki teklif formu verilerinizi kaydetmez; bilgilerinizle hazırlanan e-postayı kendi e-posta uygulamanızda açar.",
        },
        { type: "h", text: "5. Aktarım" },
        {
          type: "p",
          text: "Verileriniz, yukarıdaki amaçlarla sınırlı olarak; talebinizin gerektirdiği tedarikçi, iş ortağı, nakliye ve gümrük firmalarına, mali ve hukuki danışmanlara, e-posta, mesajlaşma ve barındırma hizmeti sağlayıcılarına ve yetkili kamu kurumlarına aktarılabilir.",
        },
        {
          type: "p",
          text: "E-posta (Google), mesajlaşma (WhatsApp) ve barındırma (Cloudflare) hizmetlerinin sunucuları yurt dışında bulunabilir. Bu hizmetler kullanıldığında verileriniz yurt dışına aktarılabilir; bu aktarımlar Kanun’un 9. maddesine tabidir.",
        },
        { type: "h", text: "6. Saklama süresi" },
        {
          type: "p",
          text: "Verileriniz, işleme amacının gerektirdiği süre ve ilgili mevzuatta öngörülen süreler boyunca saklanır; ardından silinir, yok edilir veya anonim hâle getirilir.",
        },
        { type: "h", text: "7. Kanun’un 11. maddesindeki haklarınız" },
        {
          type: "ul",
          items: [
            "Kişisel verilerinizin işlenip işlenmediğini öğrenme",
            "İşlenmişse buna ilişkin bilgi talep etme",
            "İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme",
            "Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme",
            "Eksik veya yanlış işlenmişse düzeltilmesini isteme",
            "Kanun’daki şartlar çerçevesinde silinmesini veya yok edilmesini isteme",
            "Düzeltme, silme ve yok etme işlemlerinin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme",
            "Yalnızca otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonucun ortaya çıkmasına itiraz etme",
            "Kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme",
          ],
        },
        { type: "h", text: "8. Başvuru" },
        {
          type: "p",
          text: `Haklarınıza ilişkin taleplerinizi ${owner.address} adresine yazılı olarak veya ${owner.email} adresine e-postayla iletebilirsiniz. Başvurunuz, niteliğine göre en kısa sürede ve en geç otuz gün içinde sonuçlandırılır.`,
        },
        { type: "p", text: updated.tr },
      ],
      en: [
        { type: "h", text: "1. Data controller" },
        {
          type: "p",
          text: "Your personal data is processed by our company, whose details are below, as data controller.",
        },
        { type: "ul", items: contact.en },
        { type: "h", text: "2. Data processed" },
        {
          type: "ul",
          items: [
            "Identity and contact details: name, company, phone, email, country and, if you share it, address",
            "Request details: the product you are interested in, your message and our correspondence",
            "Technical information: IP address, browser and access time generated when you access the website",
          ],
        },
        { type: "h", text: "3. Purposes and legal grounds" },
        {
          type: "ul",
          items: [
            "Answering your request, preparing a quotation and carrying out the sales process: directly related to concluding or performing a contract (Law Art. 5/2-c)",
            "Meeting legal duties such as invoicing, customs and accounting: legal obligation (Art. 5/2-ç)",
            "Protecting our rights in possible disputes: establishing, exercising or protecting a right (Art. 5/2-e)",
            "Keeping the website running and secure and managing business relations: legitimate interest (Art. 5/2-f)",
          ],
        },
        { type: "h", text: "4. How data is collected" },
        {
          type: "p",
          text: "Data is collected when you share it by phone, email, WhatsApp, social media or in person; technical information is collected electronically when you access the website. The quotation form does not record your data; it opens an email prepared with your details in your own mail app.",
        },
        { type: "h", text: "5. Transfers" },
        {
          type: "p",
          text: "Limited to the purposes above, your data may be transferred to the suppliers, business partners, carriers and customs firms your request requires, to financial and legal advisers, to email, messaging and hosting service providers, and to authorised public bodies.",
        },
        {
          type: "p",
          text: "The servers of the email (Google), messaging (WhatsApp) and hosting (Cloudflare) services may be located abroad. When these services are used, your data may be transferred abroad; such transfers are subject to Article 9 of the Law.",
        },
        { type: "h", text: "6. Retention" },
        {
          type: "p",
          text: "Your data is kept for as long as the purpose requires and for the periods set by applicable legislation, and is then deleted, destroyed or anonymised.",
        },
        { type: "h", text: "7. Your rights under Article 11" },
        {
          type: "ul",
          items: [
            "Learn whether your personal data is processed",
            "Request information if it has been processed",
            "Learn the purpose of processing and whether data is used accordingly",
            "Know the third parties in Türkiye or abroad to whom data is transferred",
            "Request correction of incomplete or inaccurate data",
            "Request deletion or destruction under the conditions in the Law",
            "Request that third parties who received the data be informed of correction, deletion or destruction",
            "Object to an outcome against you that results solely from automated analysis",
            "Claim compensation for damage caused by unlawful processing",
          ],
        },
        { type: "h", text: "8. Applications" },
        {
          type: "p",
          text: `You can send requests about your rights in writing to ${owner.address} or by email to ${owner.email}. Requests are concluded as soon as possible depending on their nature, and within thirty days at the latest.`,
        },
        { type: "p", text: updated.en },
      ],
    },
  },
  {
    slug: "cerez-politikasi",
    title: {
      tr: "Çerez Politikası",
      en: "Cookie Policy",
    },
    intro: {
      tr: "Bu sayfa, sitenin tarayıcınızda hangi bilgileri sakladığını ve bunları nasıl yönetebileceğinizi açıklar.",
      en: "This page explains what the website stores in your browser and how you can manage it.",
    },
    blocks: {
      tr: [
        { type: "h", text: "Kısaca" },
        {
          type: "p",
          text: "Sitemiz reklam, analiz veya ziyaretçi takibi amacıyla çerez kullanmaz.",
        },
        { type: "h", text: "Tarayıcınızda saklanan tercihler" },
        {
          type: "p",
          text: "Site, çalışması için gerekli iki tercihi tarayıcınızın yerel depolama alanında (localStorage) tutar. Bu bilgiler sizi tanımlamaz, bize iletilmez ve siz silene kadar cihazınızda kalır.",
        },
        {
          type: "ul",
          items: [
            "hectare-lang: seçtiğiniz site dilini hatırlar",
            "hectare-intro-seen: karşılama ekranını kapattığınızı hatırlar",
          ],
        },
        { type: "h", text: "Üçüncü taraf çerezleri" },
        {
          type: "ul",
          items: [
            "Google Haritalar: İletişim sayfasındaki harita Google tarafından sunulur ve Google bu sayfada çerez kullanabilir.",
            "Cloudflare: Barındırma sağlayıcımız, siteyi kötü amaçlı trafikten korumak için gerektiğinde güvenlik çerezi kullanabilir.",
          ],
        },
        { type: "h", text: "Nasıl yönetebilirsiniz?" },
        {
          type: "p",
          text: "Tarayıcınızın gizlilik veya site verileri ayarlarından çerezleri ve yerel depolama verilerini görüntüleyebilir, silebilir veya engelleyebilirsiniz. Bu verileri silerseniz site dil tercihinizi hatırlamaz ve karşılama ekranı yeniden görünür.",
        },
        { type: "h", text: "İletişim" },
        { type: "ul", items: contact.tr },
        { type: "p", text: updated.tr },
      ],
      en: [
        { type: "h", text: "In short" },
        {
          type: "p",
          text: "Our website does not use cookies for advertising, analytics or visitor tracking.",
        },
        { type: "h", text: "Preferences stored in your browser" },
        {
          type: "p",
          text: "The website keeps two preferences it needs to work in your browser’s local storage (localStorage). They do not identify you, are not sent to us and stay on your device until you delete them.",
        },
        {
          type: "ul",
          items: [
            "hectare-lang: remembers the site language you chose",
            "hectare-intro-seen: remembers that you closed the welcome screen",
          ],
        },
        { type: "h", text: "Third-party cookies" },
        {
          type: "ul",
          items: [
            "Google Maps: the map on the Contact page is provided by Google, which may use cookies on that page.",
            "Cloudflare: our hosting provider may use a security cookie when needed to protect the website from malicious traffic.",
          ],
        },
        { type: "h", text: "How to manage them" },
        {
          type: "p",
          text: "You can view, delete or block cookies and local storage data in your browser’s privacy or site data settings. If you delete this data, the website will not remember your language choice and the welcome screen will appear again.",
        },
        { type: "h", text: "Contact" },
        { type: "ul", items: contact.en },
        { type: "p", text: updated.en },
      ],
    },
  },
];
