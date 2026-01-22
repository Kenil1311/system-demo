import React, { Fragment } from "react";
import PropTypes from "prop-types";
import {
  useTable,
  useGlobalFilter,
  useAsyncDebounce,
  useSortBy,
  useFilters,
  useExpanded,
  usePagination,
} from "react-table";
import { Table, Row, Col, Button, Input, InputGroup, UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem } from "reactstrap";
import { Filter, DefaultColumnFilter } from "./filters";
import { Link } from "react-router-dom";

//Import Flatepicker
import Flatpickr from "react-flatpickr";

// Define a default UI for filtering
function GlobalFilter({
  preGlobalFilteredRows,
  globalFilter,
  setGlobalFilter,
}) {
  const count = preGlobalFilteredRows.length;
  const [value, setValue] = React.useState(globalFilter);
  const onChange = useAsyncDebounce(value => {
    setGlobalFilter(value || undefined);
  }, 200);

  return (
    <Col sm={4}>
      <div className="search-box mb-0 d-inline-block mt-1">
        <div className="position-relative">
          <label htmlFor="search-bar-0" className="search-label">
            <span id="search-bar-0-label" className="sr-only">
              Search this table
            </span>
            <input
              onChange={e => {
                setValue(e.target.value);
                onChange(e.target.value);
              }}
              id="search-bar-0"
              type="text"
              className="form-control"
              placeholder="Search records..."
              value={value || ""}
            />
          </label>
          <i className="bx bx-search-alt search-icon"></i>
        </div>
      </div>
    </Col>
  );
}

const TableContainer = ({
  columns,
  data,
  isGlobalFilter,
  isAddOptions,
  isAddUserList,
  handleOrderClicks,
  // handleUserClick,
  handleCustomerClick,
  isAddCustList,
  customPageSize,
  className,
  isAddInvoiceList,
  handleInvoiceClick,
  isBordered,
  theadClass,
  toggle,
  isOpenFillter,
  setIsOpenFillter,
  name
}) => {
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    page,
    rows,
    allColumns,
    prepareRow,
    canPreviousPage,
    canNextPage,
    pageOptions,
    pageCount,
    gotoPage,
    nextPage,
    previousPage,
    setPageSize,
    state,
    preGlobalFilteredRows,
    setGlobalFilter,
    state: { pageIndex, pageSize },
  } = useTable(
    {
      columns,
      data,
      defaultColumn: { Filter: DefaultColumnFilter },
      initialState: { pageIndex: 0, pageSize: customPageSize },
    },
    useGlobalFilter,
    useFilters,
    useSortBy,
    useExpanded,
    usePagination,
  );

  const generateSortingIndicator = column => {
    return column.isSorted ? (column.isSortedDesc ? " 🔽" : " 🔼") : "";
  };

  const onChangeInSelect = event => {
    setPageSize(Number(event.target.value));
  };

  const onChangeInInput = event => {
    const page = event.target.value ? Number(event.target.value) - 1 : 0;
    gotoPage(page);
  };

  const exportVisibleToCSV = () => {
    if (!rows || rows.length === 0) return;

    // Fields to exclude
    const excludeFields = name === "EmployeeList" ? ["password", "id"] : ["is_active", "password", "email", "id"];

    // Define fieldOrder
    let fieldOrder = [];

    if (name === "RellerList") {
      // Desired order of fields
      fieldOrder = [
        "demo_key",
        "full_name",
        "country_code",
        "mobile_number",
        "dob",
        "address",
        "city",
        "state",
        "county",
        "pincode",
        "created_by",
        "created_at",
        "updated_by",
        "updated_at"
      ];
    }
    else if (name === "EmployeeList") {
      fieldOrder = [
        "username",
        "phone",
        "email",
        "role",
        "is_active",
        "created_at",
      ];
    }
    else {
      // Fallback to keys from the first row if name doesn't match known lists
      fieldOrder = Object.keys(rows[0].original);
    }

    // Filter fieldOrder to remove excluded fields
    const headers = fieldOrder.filter(f => !excludeFields.includes(f));

    // Build CSV rows from original data in the specified order
    const csvRows = [
      headers.join(","), // header row
      ...rows.map(row =>
        headers
          .map(key => `"${(row.original[key] ?? "").toString().replace(/"/g, '""')}"`)
          .join(",")
      ),
    ];

    const csvContent = csvRows.join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });

    // Generate timestamp
    const now = new Date();
    const timestamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}_${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}${String(now.getSeconds()).padStart(2, "0")}`;

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", `${name}_${timestamp}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  return (
    <Fragment>
      <Row>
        <Row className="align-items-center g-3 mb-3">
          {/* Search Field */}
          <Col sm={12} md={6}>
            {isGlobalFilter && (
              <div className="d-flex align-items-center">
                <label className="me-2 fw-semibold">Search:</label>
                <GlobalFilter
                  preGlobalFilteredRows={preGlobalFilteredRows}
                  globalFilter={state.globalFilter}
                  setGlobalFilter={setGlobalFilter}
                />
              </div>
            )}
          </Col>

          {/* Action Buttons */}
          <Col sm={12} md={6}>
            <div className="d-flex justify-content-md-end justify-content-start flex-wrap gap-3">
              {isOpenFillter && (<button className="btn btn-outline-secondary btn-md" onClick={() => setIsOpenFillter(true)}>
                <i className="fas fa-filter me-1"></i> Filter
              </button>)}
              <button className="btn btn-outline-success btn-md" onClick={exportVisibleToCSV}>
                <i className="fas fa-download me-1"></i> Export
              </button>
              {isAddOptions && (<button type="button" className="btn btn-primary btn-md" onClick={toggle}>
                <i className="fas fa-plus me-1"></i> Add New
              </button>)}

            </div>
          </Col>
        </Row>
      </Row>

      <div className="table-responsive">
        <Table hover {...getTableProps()} className={className} bordered={isBordered}>
          <thead className={theadClass}>
            {headerGroups.map(headerGroup => {
              const { key, ...restHeaderGroupProps } = headerGroup.getHeaderGroupProps(); // Extract key
              return (
                <tr key={key} {...restHeaderGroupProps}>
                  {headerGroup.headers.map(column => (
                    <th key={column.id}>
                      <div className="mb-2" {...column.getSortByToggleProps()}>
                        {column.render("Header")}
                        {generateSortingIndicator(column)}
                      </div>
                      {/* <Filter column={column} /> */}
                    </th>
                  ))}
                </tr>
              );
            })}
          </thead>


          <tbody {...getTableBodyProps()}>
            {page.map((row, idx) => {
              prepareRow(row);
              return (
                <Fragment key={idx}>
                  <tr>
                    {row.cells.map((cell, index) => {
                      const { key, ...restCellProps } = cell.getCellProps(); // Extract key separately
                      return (
                        <td key={key} {...restCellProps}>
                          {cell.render("Cell")}
                        </td>
                      );
                    })}
                  </tr>
                </Fragment>
              );
            })}
          </tbody>
        </Table>
      </div>

      <Row className="align-items-center g-3 text-center text-sm-start mb-3">
        <div className="col-sm d-flex align-items-center">
          <span className="me-2 fw-normal">Show</span>
          <select
            className="form-select form-select-sm w-auto"
            value={pageSize}
            onChange={onChangeInSelect}
          >
            {[10, 20, 30, 40, 50].map((size, idx) => (
              <option key={idx} value={size}>{size}</option>
            ))}
          </select>
          <span className="ms-2 fw-normal">entries</span>
        </div>

        <div className="col-sm">
          <div>Showing<span className="fw-normal ms-1">{page.length}</span> of <span className="fw-normal">{data.length}</span> Results
          </div>
        </div>

        <div className="col-auto">
          <ul className="pagination pagination-separated pagination-md justify-content-center justify-content-sm-start mb-0 flex-wrap">

            {/* Previous Button */}
            <li className={`page-item ${!canPreviousPage ? "disabled" : ""}`}>
              <Link to="#" className="page-link" onClick={previousPage}>Previous</Link>
            </li>

            {/* Page Numbers */}
            {pageOptions.map((item, key) => {
              const totalPages = pageOptions.length;

              // Show first 3 pages, last page, and pages near current
              if (
                item < 3 ||                   // first 3 pages
                item === totalPages - 1 ||    // last page
                item === pageIndex ||         // current page
                item === pageIndex - 1 ||     // one before current
                item === pageIndex + 1        // one after current
              ) {
                return (
                  <li className="page-item" key={key}>
                    <Link
                      to="#"
                      className={`page-link ${pageIndex === item ? "active" : ""}`}
                      onClick={() => gotoPage(item)}
                    >
                      {item + 1}
                    </Link>
                  </li>
                );
              } else if (
                (item === 3 && pageIndex > 3) ||
                (item === totalPages - 2 && pageIndex < totalPages - 2)
              ) {
                // Ellipsis
                return (
                  <li className="page-item disabled" key={key}>
                    <span className="page-link">…</span>
                  </li>
                );
              }
              return null;
            })}

            {/* Next Button */}
            <li className={`page-item ${!canNextPage ? "disabled" : ""}`}>
              <Link to="#" className="page-link" onClick={nextPage}>Next</Link>
            </li>
          </ul>
        </div>
      </Row>
    </Fragment>
  );
};

TableContainer.propTypes = {
  preGlobalFilteredRows: PropTypes.any,
};

export default TableContainer;