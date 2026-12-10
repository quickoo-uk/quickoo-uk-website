import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";

const NotFound = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-gray-50 px-4">
    <Helmet>
      <title>Page not found | Quickoo</title>
      <meta name="robots" content="noindex" />
    </Helmet>
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Page not found</h1>
      <p className="text-lg text-gray-600 mb-6">
        Sorry, the page you are looking for does not exist or has moved.
      </p>
      <Link to="/" className="font-semibold text-[#487307] underline hover:text-[#2a4204]">
        Return to the home page
      </Link>
    </div>
  </div>
);

export default NotFound;
