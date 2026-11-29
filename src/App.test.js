import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import App from "./App";
import TopBar from "./components/TopBar";
import UserComments from "./components/UserComments";
import UserList from "./components/UserList";
import { resolveApiBaseUrl } from "./lib/fetchModelData";

const originalFetch = global.fetch;

function responseFor(data) {
	return {
		ok: true,
		json: async () => data,
	};
}

beforeEach(() => {
	global.fetch = jest.fn();
});

afterEach(() => {
	global.fetch = originalFetch;
});

test("redirects the preview root to the users view", async () => {
	global.fetch.mockResolvedValue(responseFor([]));

	render(<App />);

	expect(await screen.findAllByText("Users")).toHaveLength(2);
	expect(window.location.pathname).toBe("/users");
});

test.each([
	["localhost", "http://localhost:8081"],
	["127.0.0.1", "http://localhost:8081"],
	["photo-sharing.stackblitz.io", "https://photo-sharing-backend-jo3g.onrender.com"],
])("selects the API host for %s", (hostname, expectedUrl) => {
	expect(resolveApiBaseUrl(hostname)).toBe(expectedUrl);
});

test("uses a configured API base URL for local development", () => {
	expect(
		resolveApiBaseUrl("localhost", "http://127.0.0.1:8081/"),
	).toBe("http://127.0.0.1:8081");
});

test("uses Render outside localhost even if an env override points to localhost", () => {
	expect(
		resolveApiBaseUrl("photo-sharing.stackblitz.io", "http://localhost:8081"),
	).toBe("https://photo-sharing-backend-jo3g.onrender.com");
});

test("shows user photo and authored-comment counts in the sidebar", async () => {
	global.fetch.mockResolvedValue(
		responseFor([
			{
				_id: "user-1",
				first_name: "Ellen",
				last_name: "Ripley",
				photo_count: 2,
				comment_count: 3,
			},
		]),
	);

	render(
		<MemoryRouter>
			<UserList />
		</MemoryRouter>,
	);

	expect(await screen.findByRole("link", { name: "Ellen Ripley" })).toHaveAttribute(
		"href",
		"/users/user-1",
	);
	expect(
		screen.getByRole("link", { name: "View comments by Ellen Ripley" }),
	).toHaveAttribute("href", "/comments/user-1");
	expect(screen.getByLabelText("2 photos")).toBeInTheDocument();
	expect(screen.getByText("Photos")).toBeInTheDocument();
	expect(screen.getByText("Comments")).toBeInTheDocument();
	expect(screen.getByText("2")).toBeInTheDocument();
	expect(screen.getByText("3")).toBeInTheDocument();
});

test("shows authored comments with links to their photo detail", async () => {
	global.fetch.mockResolvedValue(
		responseFor([
			{
				_id: "comment-1",
				comment: "A comment on this photo",
				date_time: "2020-01-01T00:00:00.000Z",
				photo_id: "photo-1",
				photo_user_id: "owner-1",
				file_name: "photo.jpg",
			},
		]),
	);

	render(
		<MemoryRouter initialEntries={["/comments/user-1"]}>
			<Routes>
				<Route path="/comments/:userId" element={<UserComments />} />
			</Routes>
		</MemoryRouter>,
	);

	expect(await screen.findByText("A comment on this photo")).toBeInTheDocument();
	expect(
		screen.getByRole("link", { name: /A comment on this photo/ }),
	).toHaveAttribute("href", "/photos/owner-1/photo-1");
	expect(screen.getByRole("img", { name: "Photo with this comment" })).toHaveAttribute(
		"src",
		expect.stringContaining("/images/photo.jpg"),
	);
});

test("shows the viewed user name in the top bar", async () => {
	global.fetch.mockResolvedValue(
		responseFor({
			_id: "user-1",
			first_name: "Ellen",
			last_name: "Ripley",
		}),
	);

	render(
		<MemoryRouter initialEntries={["/users/user-1"]}>
			<TopBar />
		</MemoryRouter>,
	);

	expect(await screen.findByText("Ellen Ripley")).toBeInTheDocument();
});

test("shows the viewed photo context in the top bar", async () => {
	global.fetch.mockResolvedValue(
		responseFor({
			_id: "user-1",
			first_name: "Ellen",
			last_name: "Ripley",
		}),
	);

	render(
		<MemoryRouter initialEntries={["/photos/user-1/photo-1"]}>
			<TopBar />
		</MemoryRouter>,
	);

	expect(await screen.findByText("Photo of Ellen Ripley")).toBeInTheDocument();
});
