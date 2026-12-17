import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-12">

        <div className="mt-8 pt-8 border-t">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-muted-foreground">
              © Rosamund Mather 2023-{currentYear}
            </p>
            <Link
              href="/impressum"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Impressum & Terms of Service 🇩🇪
            </Link>
            <p className="text-xs text-muted-foreground">
              This website doesn't collect any user data!
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
