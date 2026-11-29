import React from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import { useLocation } from "react-router-dom"; // Thêm import này
import models from "../../modelData/models"; // Thêm import model

import "./styles.css";

function TopBar() {
	// 1. Lấy đường dẫn hiện tại (Ví dụ: "/users/123" hoặc "/photos/123")
	const location = useLocation();
	const path = location.pathname;

	// 2. Cắt chuỗi URL để lấy loại trang và userId
	// Ví dụ: "/photos/123" -> cắt ra thành mảng ["", "photos", "123"]
	const parts = path.split("/");
	const routeType = parts[1]; // Lấy chữ "users" hoặc "photos"
	const userId = parts[2]; // Lấy cái ID (ví dụ: "123")

	let contextText = ""; // Biến lưu chữ hiển thị bên phải

	// 3. Nếu có userId trên URL, ta lấy tên user từ model
	if (userId) {
		const user = models.userModel(userId);
		if (user) {
			if (routeType === "users") {
				// Đang ở trang UserDetail -> hiện tên
				contextText = `${user.first_name} ${user.last_name}`;
			} else if (routeType === "photos") {
				// Đang ở trang UserPhotos -> hiện "Photos of..."
				contextText = `Photos of ${user.first_name} ${user.last_name}`;
			}
		}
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
