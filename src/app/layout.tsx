import "./globals.css";

export const metadata: any = {
    title: "Karna Tejesh Kumar | Software Engineer & Salesforce Developer",
    description:
        "Portfolio of Karna Tejesh Kumar — Software Engineer and Salesforce Developer specializing in Apex, Lightning Web Components, Salesforce automation, React.js, Next.js, and Node.js.",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
