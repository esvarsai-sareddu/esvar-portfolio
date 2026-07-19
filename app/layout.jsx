export const metadata = {
  title: "Sareddu Venkat Esvar Sai — Portfolio",
  description: "Engineering Intelligence for the Physical World — AI, Embedded Systems, IoT",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
