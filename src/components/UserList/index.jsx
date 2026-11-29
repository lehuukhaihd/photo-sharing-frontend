import React, { useEffect, useState } from "react";
import {
	Divider,
	List,
	ListItem,
	ListItemText,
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
						<ListItem component={Link} to={`/users/${item._id}`}>
							<ListItemText primary={`${item.first_name} ${item.last_name}`} />
						</ListItem>
						<Divider />
					</React.Fragment>
				))}
			</List>
		</div>
	);
}

export default UserList;
