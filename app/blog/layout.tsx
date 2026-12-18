import Footer from "@/components/Footer";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main className="sx-brand mx-auto grid min-h-[calc(100svh-4rem)] max-w-[96rem] grid-cols-[minmax(0,1fr)] content-start pt-16 lg:grid-cols-[16rem_minmax(0,1fr)] lg:content-stretch xl:grid-cols-[18rem_minmax(0,1fr)]">
        {children}
      </main>
      <Footer />
    </>
  );
}
