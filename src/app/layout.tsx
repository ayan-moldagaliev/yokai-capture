import type { Metadata } from "next";
import { QueryProvider } from "@/providers/QueryProvider";
import "./globals.scss";

export const metadata: Metadata = {
	title: "Yokai Monitoring Dashboard",
	description: "Real-time spirit anomaly monitoring system",
};

export default function RootLayout({
	                                   children,
                                   }: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="ja">
		<body>
		<QueryProvider>{children}</QueryProvider>
		</body>
		</html>
	);
}