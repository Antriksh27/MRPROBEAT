import "./globals.css";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import ActIndicator from "@/components/ActIndicator";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata = {
  title: "MrProbeat | Performer",
  description: "Live performer, artist, and DJ.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>
          <CustomCursor />
          <ActIndicator />
          <Navbar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
