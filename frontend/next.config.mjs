/** @type {import('next').NextConfig} */
const isVercel = process.env.VERCEL === '1';
const isDocker = process.env.IS_DOCKER === 'true' || process.env.IS_DOCKER === '1';
const nextConfig = {
	reactStrictMode: true,
	// 'standalone' is for Docker only — Vercel manages its own output
	...(isDocker && {
		output: 'standalone'
	}),
	async rewrites() {
		let apiUrl;
		if (isVercel) {
			// On Vercel: proxy to public Azure VM backend
			apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://mail.codeaddabot.in:8080';
		} else if (isDocker) {
			// Inside Docker: internal Docker network
			apiUrl = 'http://backend:8080';
		} else {
			// Local dev (laptop, no Docker)
			apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';
		}
		return {
			fallback: [{
				source: '/api/:path*',
				destination: `${apiUrl}/api/:path*`,
			}, ],
		};
	},
};
export default nextConfig;
