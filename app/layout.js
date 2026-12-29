import "./globals.css";

export const metadata = {
  title: "Future Farms | Agriculture Consultancy Malawi",
  description: "Future Farms is an agriculture consultancy in Lilongwe, Malawi: agricultural extension, agribusiness development, research and surveys, cooperative development, training and MEAL consultancy.",
  keywords: ["Agriculture Consultancy Malawi", "Agricultural Extension Malawi", "MEAL Consultancy Malawi"],
};

export default function RootLayout({ children }) {
  return (<html lang="en"><body>{children}</body></html>);
}
