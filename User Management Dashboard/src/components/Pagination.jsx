//hadles pagination logic

function Pagination({ total, page, perPage, setPage }) {
    const pages = Math.ceil(total / perPage);
  
    return (
      <div className="pagination" style={{ marginTop: "10px" }}>
        {[...Array(pages)].map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            style={{ marginRight: "5px" }}
          >
            {i + 1}
          </button>
        ))}
      </div>
    );
  }
  
  export default Pagination;