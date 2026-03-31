
import './global.css';
import { Poppins,Roboto} from "next/font/google";
import Providers from './providers';
import ClientLayout from './client-layout';
export const metadata = {
  title: 'Shope',
  description: 'Ecommerce',
};

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["100","300","400","500","700","900"],
  variable: "--font-roboto",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100","200","300","400","500","600","700","800","900"],
  variable: "--font-Poppins",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className='{`${roboto.variable} ${poppins.variable}`}'>
        <Providers>
          <ClientLayout>
        {children}
        </ClientLayout>
        </Providers>
      </body>
    </html>
  );
}
