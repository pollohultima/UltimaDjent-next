import '../styles/globals.css';
import Nav            from '../components/Nav';
import Footer         from '../components/Footer';
import RevealProvider from '../components/RevealProvider';

export const metadata = {
    title: 'Ultima — Bloom The Ego',
    description: 'Djent · Prog Metal from Northern Italy',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
        <body>
        <RevealProvider>
            <Nav />
            <main>{children}</main>
            <Footer />
        </RevealProvider>
        </body>
        </html>
    );
}


