import React from "react";


const Footer: React.FC = () => {
	const year = new Date().getFullYear();

	return (
		<footer
			role="contentinfo"
			style={{
				background: "#0b1220",
				color: "#e6eef8",
				padding: "1.6rem 1rem",
			}}
		>
			<div style={{ maxWidth: 1100, margin: "12px auto 0", paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.04)", textAlign: "center", color: "#94a3b8", fontSize: "0.9rem" }}>
				<div>
					© {year} Nival Cloud Solutions — All rights reserved.
				</div>
				<div style={{ marginTop: 6 }}>
					Built with ❤️ for reliable and clear financial tracking.
				</div>
			</div>
		</footer>
	);
};

export default Footer;

