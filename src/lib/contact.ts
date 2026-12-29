import { SITE } from '../config/site';

export function whatsappUrl(message: string = SITE.whatsappMessage) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function telUrl() {
  return `tel:${SITE.contactTel}`;
}
