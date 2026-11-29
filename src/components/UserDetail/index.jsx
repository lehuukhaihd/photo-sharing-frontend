import React, { useEffect, useState } from "react";
import { Box, Typography, Button, CircularProgress } from "@mui/material";
import { Link, useParams } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

function UserDetail() {
	const { userId } = useParams();
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const controller = new AbortController();

		async function loader() {
			try {
				setLoading(true);
				setError(null);
				const endpoint = `/user/${userId}`;
				const data = await fetchModel(endpoint, { signal: controller.signal });
				setUser(data);
			} catch (err) {
				if (err.name !== "AbortError") {
					setError(err.message);
				}
			} finally {
				if (!controller.signal.aborted) {
					setLoading(false);
				}
			}
		}

		loader();
		return () => controller.abort();
	}, [userId]);

	if (loading) return <CircularProgress sx={{ m: 3 }} />;
	if (error)
		return (
			<Typography color="error" sx={{ m: 3 }}>
				{error}
			</Typography>
		);
	if (!user) return <Typography sx={{ m: 3 }}>User not found</Typography>;

	return (
		<Box>
			<Typography variant="h4" gutterBottom>
				{user.first_name} {user.last_name}
			</Typography>
			<Box sx={{ mb: 2 }}>
				<Typography variant="body1" color="text.secondary">
					<strong>Location:</strong> {user.location}
				</Typography>
				<Typography variant="body1" color="text.secondary">
					<strong>Occupation:</strong> {user.occupation}
				</Typography>
			</Box>
			<Button
				variant="contained"
				color="primary"
				component={Link}
				to={`/photos/${user._id}`}
			>
				View Photos
			</Button>
		</Box>
	);
}

export default UserDetail;
