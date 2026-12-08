import { useCallback, useEffect, useState } from "react";
import axios from "axios";

const POSTS_API_URL = "https://dummyjson.com/posts?limit=6";

const CommunityPosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState("Loading sample posts…");
  const [errorMessage, setErrorMessage] = useState("");

  const loadApiPosts = useCallback(async () => {
    setLoading(true);
    setErrorMessage("");
    setStatusMessage("Loading sample posts…");
    setPosts([]);

    try {
      const response = await axios.get(POSTS_API_URL, { timeout: 10000 });
      const fetchedPosts = response.data && response.data.posts;
      if (!Array.isArray(fetchedPosts)) {
        throw new Error("The posts API returned data in an unexpected format.");
      }

      setPosts(fetchedPosts);
      setStatusMessage(
        `Loaded ${fetchedPosts.length} sample ${
          fetchedPosts.length === 1 ? "post" : "posts"
        } from DummyJSON.`
      );
    } catch (error) {
      const detail = error.response
        ? `The API responded with status ${error.response.status}.`
        : error.message;
      setStatusMessage("Sample posts could not be loaded.");
      setErrorMessage(`${detail} Check your connection and try again.`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadApiPosts();
  }, [loadApiPosts]);

  return (
    <section className="bg-white border-y border-gray-200" aria-labelledby="api-heading">
      <div className="max-w-7xl mx-auto px-4 py-10 md:py-14">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-2">
              Live API integration
            </p>
            <h2 id="api-heading" className="text-2xl font-bold text-gray-900">
              Community sample posts
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Loaded with an Axios GET request from DummyJSON. These are sample posts, not
              user-submitted resources.
            </p>
          </div>
          <button
            type="button"
            disabled={loading}
            onClick={loadApiPosts}
            className="self-start sm:self-auto px-4 py-2 border border-indigo-200 text-indigo-700 rounded-lg text-sm font-semibold hover:bg-indigo-50 focus:ring-2 focus:ring-indigo-500 disabled:opacity-60"
          >
            {loading ? "Loading…" : "Reload posts"}
          </button>
        </div>

        <p role="status" aria-live="polite" className="text-sm text-gray-600 mb-4">
          {statusMessage}
        </p>

        {errorMessage && (
          <div
            role="alert"
            className="mb-4 p-4 rounded-lg border border-red-200 bg-red-50 text-sm text-red-800"
          >
            {errorMessage}
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {posts.map((post) => (
            <article
              key={post.id}
              className="p-5 rounded-xl border border-gray-200 bg-gray-50"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
                Sample post #{post.id}
              </p>
              <h3 className="mt-2 font-bold text-gray-900 break-words">
                {String(post.title || "Untitled post")}
              </h3>
              <p className="mt-2 text-sm text-gray-600 break-words">
                {String(post.body || "No description available.")}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-6 text-xs text-gray-500">
          Source:{" "}
          <a
            href="https://dummyjson.com/docs/posts"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 underline"
          >
            DummyJSON Posts API documentation
          </a>
        </p>
      </div>
    </section>
  );
};

export default CommunityPosts;
