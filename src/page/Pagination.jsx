import React from 'react';
import '../css/Pagination.css'; 

const Pagination = ({ totalPosts, postsPerPage, setCurrentPage, currentPage }) => {
    let pages = [];


    for (let i = 1; i <= Math.ceil(totalPosts / postsPerPage); i++) {
        pages.push(i);
    }


    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        window.scrollTo(0, 0); 
    };

    return (
        <div className='pagination-container'>

            <button 
                className='page-btn-1' 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
            >
                ← Previous
            </button>

            {pages.map((page, index) => {
                return (
                    <button
                        key={index}
                        onClick={() => handlePageChange(page)}
                        className={page === currentPage ? 'page-btn active' : 'page-btn'}
                    >
                        {page}
                    </button>
                );
            })}


            <button 
                className='page-btn-1' 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === pages.length}
            >
                Next →
            </button>
        </div>
    );
};

export default Pagination;