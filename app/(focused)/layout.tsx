import { Navbar } from "@/components/layout/navbar";

export default function FocusedLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar minimal />
      <main id="main" className="flex-1 pt-24">
        {children}
      </main>
    </>
  );
}
