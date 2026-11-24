import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

/** Every page of the site shares the nav and the footer (checkout has its own header). */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Nav />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
