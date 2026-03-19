import type { Metadata } from "next";
import { QrGeneratorCard } from "@/components/qr-generator-card";

export const metadata: Metadata = {
  title: "QR Generator | OneLife Tools",
  description: "Generate branded OneLife QR codes as PNG or JPG downloads.",
};

export default function QrGeneratorPage() {
  return (
    <main className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-[radial-gradient(circle_at_25%_20%,#d7f5e8_0%,#f3f9f7_35%,#eef4f5_65%,#f7f8f9_100%)] px-4 py-10 sm:px-8 sm:py-12">
      <div className="pointer-events-none absolute inset-0 opacity-70 [background-image:linear-gradient(to_right,rgba(12,74,52,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(12,74,52,0.045)_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="relative mx-auto flex max-w-6xl justify-center">
        <QrGeneratorCard />
      </div>
    </main>
  );
}
