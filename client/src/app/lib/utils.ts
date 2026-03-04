export const dataGridClassNames =
  "border border-gray-200 bg-white shadow dark:border-stroke-dark dark:bg-dark-secondary dark:text-gray-200";

export const dataGridSxStyles = (isDark: boolean) => ({
  border: isDark ? "1px solid" : "",
  borderColor: isDark ? "#2d3135" : "",
  backgroundColor: isDark ? "#1d1f21" : "",
  color: isDark ? "#e5e7eb" : "#111827",

  "& .MuiDataGrid-columnHeaders": {
    '& [role="row"] > *': {
      backgroundColor: `${isDark ? "#1d1f21" : "white"}`,
      borderColor: `${isDark ? "#2d3135" : ""}`,
    },
  },

  "& .MuiIconButton-root": {
    color: `${isDark ? "#a3a3a3" : ""}`,
  },

  "& .MuiTablePagination-root": {
    color: `${isDark ? "#a3a3a3" : ""}`,
  },

  "& .MuiTablePagination-selectIcon": {
    color: `${isDark ? "#a3a3a3" : ""}`,
  },

  "& .MuiDataGrid-cell": {
    border: "none",
  },

  "& .MuiDataGrid-row": {
    borderBottom: `1px solid ${isDark ? "#2d3135" : "e5e7eb"}`,
  },

  "& .MuiDataGrid-row:hover": {
    backgroundColor: isDark ? "#4D79FF1F" : "#0000FF14",
  },

  "& .MuiDataGrid-withBorderColor": {
    borderColor: `${isDark ? "#2d3135" : "e5e7eb"}`,
  },

  "& .MuiDataGrid-footerContainer": {
    backgroundColor: `${isDark ? "#1d1f21" : "white"}`,
    color: `${isDark ? "#a3a3a3" : ""}`,
    borderTop: "none",
  },

  "& .MuiDataGrid-row.Mui-selected": {
    backgroundColor: `${isDark ? "#1d1f21" : "white"}`,
  },

  "& .MuiDataGrid-row.Mui-selected:hover": {
    backgroundColor: isDark ? "#4D79FF4D" : "#0000FF33",
  },
});
