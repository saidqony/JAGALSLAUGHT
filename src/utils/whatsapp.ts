/**
 * WhatsApp deep link generator for Jagal Slaught
 */

export const WHATSAPP_NUMBER = "6281234567890"; // Example Indonesian number

export interface WhatsAppMessageProps {
  type: 'buy' | 'consultation' | 'repair' | 'custom' | 'general';
  item?: string;
  name?: string;
}

export function generateWhatsAppLink({ type, item, name }: WhatsAppMessageProps): string {
  let message = "";

  switch (type) {
    case 'buy':
      message = `Halo Jagal Slaught, saya tertarik untuk membeli [${item || 'Produk'}]. Apakah masih tersedia?`;
      break;
    case 'consultation':
      message = `Halo Jagal Slaught, saya ingin berkonsultasi mengenai pemilihan pisau.`;
      break;
    case 'repair':
      message = `Halo Jagal Slaught, saya ingin menggunakan jasa perbaikan/asah pisau.`;
      break;
    case 'custom':
      message = `Halo Jagal Slaught, saya tertarik untuk membuat custom commission.`;
      break;
    default:
      message = `Halo Jagal Slaught.`;
      break;
  }

  if (name) {
    message += ` Nama saya ${name}.`;
  }

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}
