import React, { useEffect, useState } from "react";
import { Box, Card, CardContent, CardMedia, CircularProgress, Typography } from "@mui/material";
import { Link, useParams } from "react-router-dom";
import fetchModel, { API_BASE_URL } from "../../lib/fetchModelData";

function UserComments() {
	const { userId } = useParams();
	const [comments, setComments] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const controller = new AbortController();

		async function loader() {
			try {
				setLoading(true);
				setError(null);
				const data = await fetchModel(`/photo/commentsByUser/${userId}`, {
					signal: controller.signal,
				});
				setComments(data);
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
	if (comments.length === 0) {
		return <Typography sx={{ p: 3 }}>No comments found for this user.</Typography>;
	}

	return (
		<Box sx={{ p: 2 }}>
			{comments.map((comment) => (
				<Link
					key={comment._id}
					to={`/photos/${comment.photo_user_id}/${comment.photo_id}`}
					style={{ color: "inherit", textDecoration: "none" }}
				>
					<Card sx={{ display: "flex", mb: 2 }}>
						<CardMedia
							component="img"
							image={`${API_BASE_URL}/images/${encodeURIComponent(comment.file_name)}`}
							alt="Photo with this comment"
							sx={{ width: 120, objectFit: "cover" }}
						/>
						<CardContent>
							<Typography>{comment.comment}</Typography>
							<Typography variant="body2" color="text.secondary">
								{new Date(comment.date_time).toLocaleString()}
							</Typography>
						</CardContent>
					</Card>
				</Link>
			))}
		</Box>
	);
}

export default UserComments;
