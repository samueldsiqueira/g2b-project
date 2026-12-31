import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import styles from '@/components/lp/lp.module.css';

// Fonts load only on this route, so the live page keeps its own Poppins setup (spec section 3).
const poppins = Poppins({
	weight: ['300', '400', '500', '600'],
	style: ['normal', 'italic'],
	subsets: ['latin'],
	display: 'swap',
});

export const metadata: Metadata = {
	title: 'Protótipo da landing page G2B',
	robots: { index: false, follow: false },
};

export default function PrototipoLayout({ children }: { children: React.ReactNode }) {
	return <div className={`${poppins.className} ${styles.root}`}>{children}</div>;
}
