import "./globals.css";
import Nav from "@/components/Nav";
import Chatbot from "@/components/Chatbot";
import Footer from "@/components/Footer";

export const metadata = { title: "Khojx - Campus Lost & Found" };

export default function L({ children }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
        <Chatbot />
      </body>
    </html>
  );
}
