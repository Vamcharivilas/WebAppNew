import React, { useState, useEffect, useRef } from "react";
import { Box, Select, MenuItem, ListItemText, ListItemIcon } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import { Tooltip as ReactTooltip } from "react-tooltip";
import CustomReact from "./CustomReact";
import TwoListsDragDrop from "./ColumnsDragAndDrop";
const CustomColumnLayout = ({
  customColumnLayoutFlag,
  selectedLanguage,
  handlerCustomColumnLayoutCancel,
  handlerCustomColumnLayoutConfirm,
  sortedColumns
}) => {
  const [selectedSortedColumns, setSelectedSortedColumns] = useState([]);
  const [unSelectedSortedColumns, setUnSelectedSortedColumns] = useState([]);

  useEffect(() => {
    if (Array.isArray(sortedColumns)) {
      const selected = sortedColumns
        .filter(record => record.active)
        .sort((a, b) => a.order - b.order);
      const unselected = sortedColumns
        .filter(record => !record.active)
        .sort((a, b) => a.order - b.order);

      setSelectedSortedColumns(selected);
      setUnSelectedSortedColumns(unselected);

      console.log("selectedSortedColumns", selected.length);
      console.log("unSelectedSortedColumns", unselected.length);
    }
  }, [sortedColumns]);
  return (
    customColumnLayoutFlag && (
      <div className="modal" id="MoveFolder" style={{ display: "block", backgroundColor: "#8080801c" }}>
        <div className="modal-dialog modal-dialog-centered modal-customelg modal-dailog-customcolumns">
          <div className="modal-content">
            <div className="modal-header pb-1">
              <h4 className="d-flex align-items-center text-danger fw-bold">
                {selectedLanguage.LstLanguageCodes.UI_CustomColumnLayout}
              </h4>
            </div>
            <div className="modal-body justify-content-center">

              <div>
              </div>
              <TwoListsDragDrop sortedColumns={sortedColumns} ></TwoListsDragDrop>
            </div>
            <div className="d-flex justify-content-end mb-3 me-3 mt-2">
              <button type="button" className="btn btn-danger px-4 me-1" onClick={handlerCustomColumnLayoutCancel}>
                {selectedLanguage.LstLanguageCodes.UI_Cancel}
              </button>
              <button type="button" className="btn btn-primary px-4 ms-3" onClick={handlerCustomColumnLayoutConfirm}>
                {selectedLanguage.LstLanguageCodes.UI_Confirm}
              </button>
            </div>
          </div>
        </div>
      </div>

    )
  );
};
export default CustomColumnLayout;
