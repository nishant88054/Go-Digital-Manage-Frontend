import React, { useMemo, useCallback, useRef, useState, forwardRef, useImperativeHandle } from "react";
import { AgGridReact } from "ag-grid-react";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";
import { Box, IconButton, Tooltip } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';

// Register AG Grid v35+ modules to ensure rows render
ModuleRegistry.registerModules([AllCommunityModule]);

// 1. Custom Actions Renderer (View/Edit Buttons)
const ActionCellRenderer = (props) => {
  const { data, onEdit, onView } = props;
  return (
    <Box sx={{ display: 'flex', gap: '0.5rem', alignItems: 'center', height: '100%' }}>
      <Tooltip arrow placement="left" title="View">
        <IconButton size="small" onClick={() => onView(data)} color="primary">
          <VisibilityIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip arrow placement="right" title="Edit">
        <IconButton size="small" onClick={() => onEdit(data)} color="success">
          <EditIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </Box>
  );
};

// 2. Custom Filter for AG Grid (Dropdown Select equivalent for Community Edition)
const DepartmentFilter = forwardRef((props, ref) => {
  const [filterState, setFilterState] = useState("");

  const onFilterChange = (e) => {
    const newVal = e.target.value;
    setFilterState(newVal);
    props.filterChangedCallback(); 
  };

  // AG Grid Mandatory Filter API Interface
  useImperativeHandle(ref, () => ({
    isFilterActive: () => filterState !== "",
    doesFilterPass: (params) => true, // Skipping local filtering because API handles it
    getModel: () => filterState ? { filter: filterState } : null,
    setModel: (model) => setFilterState(model ? model.filter : "")
  }));

  const options = ['Sales', 'Account', 'Dispatch', 'Marketing', 'Owner'];

  return (
    <div className="p-3 bg-white w-48 border rounded shadow-md mt-1">
      <div className="text-sm font-semibold mb-2 text-gray-700">Filter Department</div>
      <select 
        className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 outline-none text-sm"
        value={filterState} 
        onChange={onFilterChange}
      >
        <option value="">-- All Departments --</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
});

// 3. Main Data Grid Component
const UserTable = ({
  users,
  isLoading,
  onEdit,
  onView,
  globalSearch,
  onGlobalSearchChange,
  onDepartmentFilterChange
}) => {
  const gridRef = useRef();

  // Listen to Filter Events and Route to API
  const onFilterChanged = useCallback(() => {
    if (gridRef.current && gridRef.current.api) {
      const filterModel = gridRef.current.api.getFilterModel();
      
      // Update our external API state for Department
      if (onDepartmentFilterChange) {
        if (filterModel.Department) {
          onDepartmentFilterChange(filterModel.Department.filter);
        } else {
          onDepartmentFilterChange("");
        }
      }
    }
  }, [onDepartmentFilterChange]);

  const columnDefs = useMemo(
    () => [
      { field: "UserName", headerName: "User Name", flex: 1, filter: 'agTextColumnFilter' },
      { 
        field: "Department", 
        headerName: "Department", 
        flex: 1,
        filter: 'agTextColumnFilter',
      },
      { field: "UserId", headerName: "Email ID", flex: 1.5, filter: 'agTextColumnFilter' },
      { field: "MobileNo", headerName: "Mobile No.", flex: 1, filter: 'agTextColumnFilter' },
      {
        field: "Status",
        headerName: "Status",
        flex: 1,
        filter: false,
        cellRenderer: (params) => {
          const val = params.value;
          return (
            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${val === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {val}
            </span>
          );
        }
      },
      {
        headerName: "Actions",
        flex: 1,
        sortable: false,
        filter: false,
        cellRenderer: ActionCellRenderer,
        cellRendererParams: {
          onEdit,
          onView,
        }
      }
    ],
    [onEdit, onView]
  );

  const defaultColDef = useMemo(() => {
    return {
      sortable: true,
      floatingFilter: true, // Puts the filter inputs permanently beneath the headers
    };
  }, []);

  return (
    <div className="flex-1 w-full bg-slate-50 flex flex-col overflow-hidden p-6 gap-4">
      {/* Top Banner mapping perfectly to global search API */}
      <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800">User Management Grid</h2>
        <div className="flex items-center gap-3">
          <input 
            type="text"
            placeholder="Search API..."
            value={globalSearch}
            onChange={(e) => onGlobalSearchChange(e.target.value)}
            className="p-2 px-4 border border-gray-300 rounded-full shadow-sm w-72 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
        </div>
      </div>

      {/* Main AG Grid Layout Container */}
      <div className="w-full h-full min-h-[500px]">
        <div 
          className="ag-theme-quartz w-full h-full rounded-xl overflow-hidden shadow-lg border border-gray-200"
          style={{
             "--ag-background-color": "#ffffff",
             "--ag-header-background-color": "#f8fafc",
             "--ag-header-foreground-color": "#1e293b",
             "--ag-odd-row-background-color": "#fafafa",
             "--ag-row-hover-color": "#f0fdf4", // Elegant soft green float
             "--ag-border-color": "#e2e8f0", 
             "--ag-borders": "none",
             "--ag-row-border-color": "#f1f5f9",
             "--ag-header-column-separator-display": "none", // Flattens header natively
             "--ag-wrapper-border-radius": "12px",
             fontFamily: "'Inter', sans-serif"
          }}
        >
          <AgGridReact
            ref={gridRef}
            rowData={users || []}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            rowHeight={60}
            headerHeight={60}
            pagination={true}
            paginationPageSize={10}
            paginationPageSizeSelector={[10, 25, 50]}
            onFilterChanged={onFilterChanged}
            // Display loading overlay while waiting for the API
            overlayLoadingTemplate={
              isLoading ? '<span class="ag-overlay-loading-center p-4 bg-white rounded shadow text-blue-600 font-bold border border-blue-200">Processing Data...</span>' : undefined
            }
          />
        </div>
      </div>
    </div>
  );
};

export default UserTable;