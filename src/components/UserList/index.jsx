import React, { useEffect, useState } from "react";
import {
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
							<Box className="user-list-row">
								<Link
									className="user-list-name"
									to={`/users/${item._id}`}
									title={`${item.first_name} ${item.last_name}`}
								>
									{item.first_name} {item.last_name}
								</Link>
								<Box className="user-list-counts">
									<Box className="user-count-item">
										<span
											className="user-count-bubble user-count-bubble--photos"
											aria-label={`${item.photo_count || 0} photos`}
											title={`${item.photo_count || 0} photos`}
										>
											{item.photo_count || 0}
										</span>
										<Typography
											className="user-count-label"
											variant="caption"
											component="span"
										>
											Photos
										</Typography>
									</Box>
									<Link
										className="user-count-link"
										to={`/comments/${item._id}`}
										aria-label={`View comments by ${item.first_name} ${item.last_name}`}
										title={`${item.comment_count || 0} comments by ${
											item.first_name
										} ${item.last_name}`}
									>
										<span
											className="user-count-bubble user-count-bubble--comments"
											aria-hidden="true"
										>
											{item.comment_count || 0}
										</span>
										<Typography
											className="user-count-label"
											variant="caption"
											component="span"
										>
											Comments
										</Typography>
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
