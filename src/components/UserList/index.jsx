import React, { useEffect, useState } from "react";
import {
	Badge,
	Box,
	Divider,
	List,
	ListItem,
	Typography,
	CircularProgress,
} from "@mui/material";
import { Link } from "react-router-dom";
import fetchModelData from "../../lib/fetchModelData";
import "./styles.css";

function UserList() {
	const [users, setUsers] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const controller = new AbortController();

		const loader = async () => {
			try {
				setError(null);
				setLoading(true);
				const data = await fetchModelData("/user/list", {
					signal: controller.signal,
				});
				setUsers(data);
			} catch (err) {
				if (err.name !== "AbortError") {
					setError(err.message);
				}
			} finally {
				if (!controller.signal.aborted) {
					setLoading(false);
				}
			}
		};

		loader();
		return () => controller.abort();
	}, []);

	if (loading) return <CircularProgress sx={{ m: 3 }} />;
	if (error)
		return (
			<Typography color="error" sx={{ m: 3 }}>
				{error}
			</Typography>
		);

	return (
		<div>
			<Typography variant="body1">Users</Typography>
			<Divider />
			<List component="nav">
				{users.map((item) => (
					<React.Fragment key={item._id}>
						<ListItem>
							<Box
								sx={{
									display: "flex",
									alignItems: "center",
									justifyContent: "space-between",
									width: "100%",
									gap: 1,
								}}
							>
								<Link to={`/users/${item._id}`}>
									{item.first_name} {item.last_name}
								</Link>
								<Box sx={{ display: "flex", gap: 2, pr: 1 }}>
									<Badge
										badgeContent={item.photo_count || 0}
										color="success"
										showZero
									>
										<Typography variant="caption">Photos</Typography>
									</Badge>
									<Link
										to={`/comments/${item._id}`}
										aria-label={`View comments by ${item.first_name} ${item.last_name}`}
									>
										<Badge
											badgeContent={item.comment_count || 0}
											color="error"
											showZero
										>
											<Typography variant="caption">Comments</Typography>
										</Badge>
									</Link>
								</Box>
							</Box>
						</ListItem>
						<Divider />
					</React.Fragment>
				))}
			</List>
		</div>
	);
}

export default UserList;
