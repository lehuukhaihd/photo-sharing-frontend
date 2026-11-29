import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
	Typography,
	Card,
	CardMedia,
	CardContent,
	List,
	ListItem,
	ListItemText,
	Divider,
	Box,
	CircularProgress,
} from "@mui/material";
import fetchModel, { API_BASE_URL } from "../../lib/fetchModelData";

function UserPhotos() {
	const { userId, photoId } = useParams();

	const [photos, setPhotos] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const controller = new AbortController();

		async function loader() {
			try {
				setLoading(true);
				setError(null);
				const endpoint = `/photo/photosOfUser/${userId}`;
				const data = await fetchModel(endpoint, { signal: controller.signal });
				setPhotos(data);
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

	const visiblePhotos = photoId
		? photos.filter((photo) => photo._id === photoId)
		: photos;

	if (!visiblePhotos || visiblePhotos.length === 0) {
		return (
			<Typography sx={{ p: 3 }}>
				{photoId ? "Photo not found for this user." : "No photos found for this user."}
			</Typography>
		);
	}

	return (
		<Box sx={{ p: 2 }}>
			{visiblePhotos.map((photo) => (
				<Card key={photo._id} sx={{ mb: 4, boxShadow: 3 }}>
					<CardMedia
						component="img"
						image={`${API_BASE_URL}/images/${encodeURIComponent(photo.file_name)}`}
						alt="User's photo"
						sx={{
							width: "100%",
							maxHeight: 500,
							objectFit: "contain",
							bgcolor: "#f5f5f5",
						}}
					/>

					<CardContent>
						<Typography variant="subtitle2" color="text.secondary" gutterBottom>
							Taken on: {new Date(photo.date_time).toLocaleString()}
						</Typography>

						<Divider sx={{ my: 1 }} />

						{photo.comments && photo.comments.length > 0 ? (
							<List>
								{photo.comments.map((comment) => (
									<React.Fragment key={comment._id}>
										<ListItem alignItems="flex-start">
											<ListItemText
												primary={comment.comment}
												secondary={
													<React.Fragment>
														<Typography
															component="span"
															variant="body2"
															color="text.primary"
														>
															<Link
																to={`/users/${comment.user._id}`}
																style={{
																	textDecoration: "none",
																	fontWeight: "bold",
																}}
															>
																{comment.user.first_name}{" "}
																{comment.user.last_name}
															</Link>
														</Typography>
														{" — "}
														{new Date(comment.date_time).toLocaleString()}
													</React.Fragment>
												}
											/>
										</ListItem>
									</React.Fragment>
								))}
							</List>
						) : (
							<Typography variant="body2" color="text.secondary">
								No comments yet.
							</Typography>
						)}
					</CardContent>
				</Card>
			))}
		</Box>
	);
}

export default UserPhotos;
