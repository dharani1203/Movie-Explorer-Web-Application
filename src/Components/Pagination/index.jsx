import React from "react";
import "./index.scss";

const index = ({
  currentPage,
  totalPages,
  handlePrev,
  handleNext,
}) => {
  return (
    <div className="pagination">
      <button
        disabled={currentPage === 1}
        onClick={handlePrev}
      >
        Prev
      </button>

      <span>
        {currentPage} / {totalPages}
      </span>

      <button
        disabled={currentPage === totalPages}
        onClick={handleNext}
      >
        Next
      </button>
    </div>
  );
};

export default index;