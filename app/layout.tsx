import "@/styles/globals.css";
import { Metadata} from "next";
import Navbar from '@/components/Navbar'
import { AuthProvider } from "@/AuthContext";
import { CartProvider } from '@/components/context/CartContext';


export const metadata: Metadata = {
  title: "ტექნიკა თც"
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en">
       <head>
        <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
          />
      </head>
      <body>
        <AuthProvider>
          <CartProvider>
            <Navbar />
            {children}
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
