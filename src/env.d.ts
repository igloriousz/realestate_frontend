declare namespace App {
  interface Locals {
    /** İsteğin dili: adres önekinden (/en, /de, /ar) okunur, yoksa Türkçe. */
    lang: import('./i18n').Locale
    /** Ofisin herkese açık ayarları (ad, logo, renk, iletişim); her istekte bir kez okunur. */
    site: import('./lib/api').SiteInfo
    /** Yalnızca /yonetim altında, oturum doğrulandıktan sonra dolu. */
    user?: import('./lib/admin').AdminUser
    token?: string
  }
}
