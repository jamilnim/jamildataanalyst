
import "./globals.css";

export const metadata = {
  title: "Muhammad Jamil | Data Analytics Portfolio",
  description:
    "Data Analytics, Python, SQL, Power BI and Business Intelligence Portfolio."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
