import React, { useEffect, useState } from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import { useLocation } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

import "./styles.css";

function TopBar() {
	const location = useLocation();
	const [, routeType, userId, photoId] = location.pathname.split("/");
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		if (
			!userId ||
			(routeType !== "users" &&
				routeType !== "photos" &&
				routeType !== "comments")
		) {
			setUser(null);
			setLoading(false);
			setError("");
			return undefined;
		}

		const controller = new AbortController();
		setUser(null);
		setLoading(true);
		setError("");

		fetchModel(`/user/${encodeURIComponent(userId)}`, {
			signal: controller.signal,
		})
			.then(setUser)
			.catch((requestError) => {
				if (!controller.signal.aborted) {
					setError(requestError.message);
				}
			})
			.finally(() => {
				if (!controller.signal.aborted) {
					setLoading(false);
				}
			});

		return () => controller.abort();
	}, [routeType, userId]);

	let contextText = "";
	if (user) {
		const name = `${user.first_name} ${user.last_name}`;
		if (routeType === "photos") {
			contextText = photoId ? `Photo of ${name}` : `Photos of ${name}`;
		} else if (routeType === "comments") {
			contextText = `Comments by ${name}`;
		} else {
			contextText = name;
		}
	} else if (loading) {
		contextText = "Loading user...";
	} else if (error) {
		contextText = `Unable to load user: ${error}`;
	}

	return (
		<AppBar className="topbar-appBar" position="absolute">
			<Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
				{/* Bên trái: Tên của bạn */}
				<Typography variant="h5" color="inherit">
					Lê Hữu Khải-B23DCAT143
				</Typography>

				{/* Bên phải: Ngữ cảnh (Tên user hoặc Photos of...) */}
				<Typography variant="h6" color="inherit">
					{contextText}
				</Typography>
			</Toolbar>
		</AppBar>
	);
}

export default TopBar;
