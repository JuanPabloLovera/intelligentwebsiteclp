import { publicBusinessConfig } from "@/lib/env";

export function StickyContactBar() {
  return (
    <div className="stickyCtaBar" aria-label="Accesos rápidos de contacto">
      <a className="stickyCtaBtn primary" href={`https://wa.me/${publicBusinessConfig.whatsapp}`} target="_blank" rel="noreferrer">
        WhatsApp
      </a>
      <a className="stickyCtaBtn" href={publicBusinessConfig.phoneHref}>
        Llamar
      </a>
    </div>
  );
}
