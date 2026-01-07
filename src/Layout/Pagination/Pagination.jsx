
const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("...");
      let start = Math.max(2, currentPage - 1);
      let end = Math.min(totalPages - 1, currentPage + 1);
      if (currentPage <= 3) end = 4;
      if (currentPage >= totalPages - 2) start = totalPages - 3;
      for (let i = start; i <= end; i++) pages.push(i);
      if (currentPage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div className="flex justify-center mt-10 mb-6">
      <div className="flex items-center bg-white px-6 py-2 rounded-full shadow-md border border-gray-100 gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-2 text-[#14b8a6] font-semibold disabled:opacity-30 hover:bg-gray-50 rounded-l-full transition-all"
        >
          Prev
        </button>

        <div className="flex items-center gap-1">
          {getPageNumbers().map((page, index) => (
            <button
              key={index}
              onClick={() => typeof page === "number" && onPageChange(page)}
              className={`w-10 h-10 flex items-center justify-center rounded-full transition-all text-sm font-bold
                ${page === "..." ? "cursor-default text-[#14b8a6]" : ""}
                ${
                  currentPage === page
                    ? "bg-[#14b8a6] text-white shadow-sm scale-110"
                    : "text-[#14b8a6] hover:bg-teal-50"
                }`}
            >
              {page}
            </button>
          ))}
        </div>

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-2 text-[#14b8a6] font-semibold disabled:opacity-30 hover:bg-gray-50 rounded-r-full transition-all"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
