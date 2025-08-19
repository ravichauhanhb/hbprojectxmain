const RouteLoader = ({ type = "page" }: { type?: "component" | "page" }) => {
  return (
    <div
      className={`flex items-center justify-center ${type === "page" ? "min-h-screen" : ""}`}
    >
      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-900"></div>
    </div>
  );
};

export default RouteLoader;
