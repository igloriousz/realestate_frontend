declare namespace App {
  interface Locals {
    /** Yalnızca /yonetim altında, oturum doğrulandıktan sonra dolu. */
    user?: import('./lib/admin').AdminUser
    token?: string
  }
}
