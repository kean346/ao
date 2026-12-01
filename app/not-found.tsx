import '@fontsource-variable/dm-sans';
import '@fontsource-variable/cormorant-garamond';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { ActionLink } from '@/components/ui/action-link';

export default function NotFoundPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="section-space">
        <div className="frame-width missing-page">
          <h1>Page not found.</h1>
          <ActionLink href="/">Back to home</ActionLink>
        </div>
      </main>
      <Footer />
    </>
  );
}
