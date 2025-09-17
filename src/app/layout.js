import './globals.css';

export const metadata = {
    title: 'Location App',
    description: 'A Next.js application to display user location data',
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