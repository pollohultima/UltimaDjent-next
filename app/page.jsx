import Hero          from '../components/Hero';
import SpotifyPlayer from '../components/SpotifyPlayer';
import About         from '../components/About';
import Shop          from '../components/Shop';
import Gigs          from '../components/Gigs';
import { getProducts, getGigs } from '../lib/sanity.queries';

export default async function Home() {
    const [products, gigs] = await Promise.all([
        getProducts(),
        getGigs(),
    ]);

    return (
        <>
            <Hero />
            <SpotifyPlayer />
            <About />
            <Shop products={products} />
            <Gigs gigs={gigs} />
        </>
    );
}