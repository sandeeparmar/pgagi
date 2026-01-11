const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-primary-200 dark:border-primary-800 border-t-primary-600 rounded-full animate-spin" />
        <p className="text-gray-600 dark:text-gray-400">Loading content...</p>
      </div>
    </div>
  )
}

export default LoadingSpinner
