import ReactPaginate from 'react-paginate'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import PropTypes from 'prop-types'
import classNames from "classnames";
const TablePagination = ({ pageCount, onChangePage, currentPage, totalItems, showDetail }) => {
  const handleChangePage = ({ selected }) => {
    if (selected + 1 !== currentPage) {
      onChangePage(selected + 1)
    }
  }

  return pageCount ? (
    <div className={classNames("flex flex-col items-center text-sm sm:flex-row", { "px-8 py-4": showDetail })}>
      <ReactPaginate
        previousLabel={<FiChevronLeft size={'1rem'} />}
        nextLabel={<FiChevronRight size={'1rem'} />}
        breakLabel="..."
        breakClassName="flex justify-center items-center h-8 w-8  ml-1 rounded-full"
        pageCount={pageCount}
        initialPage={currentPage - 1}
        forcePage={currentPage - 1}
        marginPagesDisplayed={2}
        pageRangeDisplayed={2}
        onPageChange={handleChangePage}
        pageLabelBuilder={(p) => <div className="flex h-8 w-8 items-center justify-center rounded-md">{p}</div>}
        containerClassName="flex pagination"
        pageClassName="custom__pagination__item border border-primary mx-1 rounded font-bold"
        previousClassName="custom__pagination__item flex flex-col items-center justify-center border border-primary rounded w-8"
        nextClassName="custom__pagination__item flex flex-col items-center justify-center border border-primary rounded w-8"
        subContainerClassName="pages pagination"
        activeClassName="custom__pagination__item custom__pagination__item--active bg-primary text-white"
      />
      {currentPage && showDetail && (
        <div className="mt-2 ml-2 sm:mt-0">
          Trang {currentPage}/{pageCount} {totalItems && `- Tổng: ${totalItems}`}
        </div>
      )}
    </div>
  ) : null
}

TablePagination.propTypes = {
  pageCount: PropTypes.number.isRequired,
  onChangePage: PropTypes.func.isRequired,
  currentPage: PropTypes.number.isRequired,
  totalItems: PropTypes.number,
  showDetail: PropTypes.bool,
}

TablePagination.defaultProps = {
  pageCount: 0,
  onChangePage: () => {},
  currentPage: 0,
  totalItems: 0,
  showDetail: true,
}

export default TablePagination
