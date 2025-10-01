import { useState } from 'react'
import './DataTable.css'

interface TableColumn {
  id: string
  label: string
  sortable?: boolean
  width?: string
  align?: 'left' | 'center' | 'right'
  render?: (value: any, row: any) => React.ReactNode
}

interface DataTableProps {
  columns: TableColumn[]
  data: any[]
  loading?: boolean
  emptyMessage?: string
  onSort?: (column: string, direction: 'asc' | 'desc') => void
  sortColumn?: string
  sortDirection?: 'asc' | 'desc'
  pagination?: {
    currentPage: number
    totalPages: number
    pageSize: number
    totalItems: number
    onPageChange: (page: number) => void
  }
}

export default function DataTable({
  columns,
  data,
  loading = false,
  emptyMessage = 'No data available',
  onSort,
  sortColumn,
  sortDirection,
  pagination
}: DataTableProps) {
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set())

  const handleSort = (columnId: string) => {
    if (!onSort) return
    
    const direction = 
      sortColumn === columnId && sortDirection === 'asc' ? 'desc' : 'asc'
    onSort(columnId, direction)
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedRows(new Set(data.map(row => row.id)))
    } else {
      setSelectedRows(new Set())
    }
  }

  const handleSelectRow = (rowId: string, checked: boolean) => {
    const newSelected = new Set(selectedRows)
    if (checked) {
      newSelected.add(rowId)
    } else {
      newSelected.delete(rowId)
    }
    setSelectedRows(newSelected)
  }

  if (loading) {
    return (
      <div className="data-table-container">
        <div className="table-loading">
          <div className="loading-spinner"></div>
          <p>Loading data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="data-table-container">
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th className="select-column table-header ">
                <input
                  type="checkbox"
                  checked={selectedRows.size === data.length && data.length > 0}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                />
              </th>
              {columns.map((column) => (
                <th
                  key={column.id}
                  className={`table-header ${column.sortable ? 'sortable' : ''} ${column.align || 'left'}`}
                  style={{ width: column.width }}
                  onClick={() => column.sortable && handleSort(column.id)}
                >
                  <div className="header-content mb-0">
                    <span>{column.label}</span>
                    {column.sortable && (
                      <div className="sort-icons">
                        <i className={`bi bi-chevron-up ${
                          sortColumn === column.id && sortDirection === 'asc' ? 'active' : ''
                        }`}></i>
                        <i className={`bi bi-chevron-down ${
                          sortColumn === column.id && sortDirection === 'desc' ? 'active' : ''
                        }`}></i>
                      </div>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="empty-state">
                  <div className="empty-content">
                    <i className="bi bi-inbox empty-icon"></i>
                    <p>{emptyMessage}</p>
                  </div>
                </td>
              </tr>
            ) : (
              data.map((row, index) => (
                <tr key={row.id || index} className="table-row">
                  <td className="select-column ">
                    <input
                      type="checkbox"
                      checked={selectedRows.has(row.id)}
                      onChange={(e) => handleSelectRow(row.id, e.target.checked)}
                    />
                  </td>
                  {columns.map((column) => (
                    <td
                      key={column.id}
                      className={`table-cell ${column.align || 'left'}`}
                    >
                      {column.render 
                        ? column.render(row[column.id], row)
                        : row[column.id]
                      }
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {pagination && (
        <div className="table-pagination">
          <div className="pagination-info">
            Showing {(pagination.currentPage - 1) * pagination.pageSize + 1} to{' '}
            {Math.min(pagination.currentPage * pagination.pageSize, pagination.totalItems)} of{' '}
            {pagination.totalItems} results
          </div>
          
          <div className="pagination-controls">
            <button
              className="pagination-btn"
              disabled={pagination.currentPage === 1}
              onClick={() => pagination.onPageChange(pagination.currentPage - 1)}
            >
              <i className="bi bi-chevron-left"></i>
            </button>
            
            {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
              const page = i + 1
              return (
                <button
                  key={page}
                  className={`pagination-btn ${pagination.currentPage === page ? 'active' : ''}`}
                  onClick={() => pagination.onPageChange(page)}
                >
                  {page}
                </button>
              )
            })}
            
            <button
              className="pagination-btn"
              disabled={pagination.currentPage === pagination.totalPages}
              onClick={() => pagination.onPageChange(pagination.currentPage + 1)}
            >
              <i className="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
