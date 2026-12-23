import Link from "@/components/Link";
import { PageHeader } from "@/components/PageHeader";

export function NotFoundMessage() {
  return (
    <main id="icerik" tabIndex={-1}>
      <PageHeader
        title="Sayfa bulunamadı"
        lede="Aradığınız sayfa taşınmış veya kaldırılmış olabilir. This page could not be found."
        actions={
          <>
            <Link className="btn btn-primary" href="/urunler">
              Ürünler
            </Link>
            <Link className="btn btn-outline" href="/">
              Ana Sayfa
            </Link>
          </>
        }
      />
    </main>
  );
}
