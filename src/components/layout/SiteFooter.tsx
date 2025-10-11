const SiteFooter = () => {
  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand + blurb */}
          <div>
            <div className="text-2xl font-bold tracking-wide">FOREVER<span className="text-primary">.</span></div>
            <p className="mt-4 text-sm text-muted-foreground max-w-md">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem
              Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer
              took a galley of type and scrambled it to make a type specimen book.
            </p>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold mb-4 tracking-wider">COMPANY</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/" className="hover:text-foreground">Home</a></li>
              <li><a href="/about" className="hover:text-foreground">About us</a></li>
              <li><a href="/collections" className="hover:text-foreground">Delivery</a></li>
              <li><a href="#" className="hover:text-foreground">Privacy policy</a></li>
            </ul>
          </div>

          {/* Get in touch */}
          <div>
            <h4 className="text-sm font-semibold mb-4 tracking-wider">GET IN TOUCH</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="tel:+12124567890" className="hover:text-foreground">+1‑212‑456‑7890</a></li>
              <li><a href="mailto:greatstackdev@gmail.com" className="hover:text-foreground">greatstackdev@gmail.com</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t pt-6 text-center text-xs text-muted-foreground">
          Copyright {new Date().getFullYear()} © GreatStack.dev - All Right Reserved.
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
