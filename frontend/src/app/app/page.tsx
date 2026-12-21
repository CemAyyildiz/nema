import { pages } from "@/lib/seo";
import { VaultApp } from "@/components/vault/VaultApp";

export const metadata = pages.vault;

export default function VaultPage() {
  return <VaultApp />;
}
