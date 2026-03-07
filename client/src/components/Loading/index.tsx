const LoadingSpinner = () => {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="relative h-16 w-16">
        <div className="absolute inset-0 rounded-full border-4 border-gray-200 dark:border-gray-700"></div>
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-t-blue-500 border-r-purple-500 border-b-transparent border-l-transparent"></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
