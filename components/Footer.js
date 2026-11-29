import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link href="/" className="brand"><span>♡</span> Khojx</Link>
          <p>Campus lost and found, with verified ownership and safe handovers.</p>
        </div>
        <div className="footer-links">
          <h3>Explore</h3>
          <Link href="/">Browse Items</Link>
          <Link href="/report?kind=lost">Report Lost</Link>
          <Link href="/report?kind=found">Report Found</Link>
        </div>
        <div className="footer-links">
          <h3>Community</h3>
          <Link href="/success-stories">Success Stories</Link>
          <Link href="/login">Sign In</Link>
          <Link href="/login?register=1">Sign Up</Link>
        </div>
        <div className="footer-contact">
          <h3>Support</h3>
          <p>Campus Security Desk</p>
          <p>Available during campus hours</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Khojx. All rights reserved.</span>
        <span>Lost. Found. Returned.</span>
      </div>
    </footer>
  );
}
