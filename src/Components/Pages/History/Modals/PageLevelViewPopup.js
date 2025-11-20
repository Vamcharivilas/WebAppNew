import React from "react";
import moment from "moment-timezone";

const PageLevelViewPopup = ({
  isPageLevelViewPopup,
  selectedLanguage,
  latestUpdatedTime,
  dateFormatValueUpper,
  handleCloseVersionHisrtyPageLevel,
  pageLevelFilteredArr,
}) => {
  if (!isPageLevelViewPopup) return null;

  return (
    <div className="child-popup" id="myModal">
          <div
            className="modal-dialog modal-dialog-centered modal-lg"
            style={{ maxWidth: "800px" }}>
            <div className="modal-content">
              <div className="modal-header">
                <h5
                  className="d-flex align-items-center mb-0"
                  id="staticBackdropLabel">
                  {selectedLanguage.LstLanguageCodes.UI_PageRestrictions}
                </h5>
                <span style={{ fontWeight: "bold", marginLeft: "303px" }}>
                  {selectedLanguage.LstLanguageCodes.UI_UpdateOn}:{" "}
                  {moment(latestUpdatedTime)
                    .tz("UTC")
                    .format(dateFormatValueUpper + " HH:mm")}
                </span>
                <button
                  type="button"
                  className="btn btn-outline-danger modalclose download"
                  onClick={handleCloseVersionHisrtyPageLevel}>
                  <span className="material-icons font-20">highlight_off</span>
                </button>
              </div>

              <div
                className="modal-body"
                style={{ maxHeight: "60vh", overflow: "auto" }}>
                <table className="inertable page-restTh">
                  <thead className="bg-lightblue">
                    <tr>
                      <th className="borderRight">
                        {selectedLanguage.LstLanguageCodes.UI_Page}
                      </th>
                      <th className="borderRight">
                        {selectedLanguage.LstLanguageCodes.UI_RestrictionType}
                      </th>
                      <th className="borderRight">
                        {selectedLanguage.LstLanguageCodes.UI_ReadersList}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {pageLevelFilteredArr.map((record, index) =>
                      record.pageLevelRestrictionHistoryDto.map(
                        (nestedRecord, nestedIndex) => (
                          <tr
                            className={`borderrow text-wrap-custom ${
                              nestedRecord.isChanged == true ? " bgYellow" : ""
                            } ${
                              nestedRecord.isDeleted == true
                                ? " foreColorRed"
                                : ""
                            }

                            `}
                            key={`${nestedRecord.page}-${nestedIndex}`} // Unique key for each nested record
                          >
                            <td className="pcs">{nestedRecord.pages && nestedRecord.pages.map((page) => `${page}`).join(", ")}</td>

                            <td className="cur">
                              {nestedRecord.category ===
                             "Selected Readers"
                                ? selectedLanguage.LstLanguageCodes
                                    .UI_SelectedReaders
                                : nestedRecord.category ===
                                  "Everyone Except Selected Readers"
                                ? selectedLanguage.LstLanguageCodes
                                    .UI_EveryOneExceptSelected
                                : selectedLanguage.LstLanguageCodes
                                    .UI_NoReaders}{" "}
                              <div
                                style={{
                                  display: "inline",
                                  fontWeight: "600",
                                }}>
                                {nestedRecord.isDeleted == true
                                  ? selectedLanguage.LstLanguageCodes.UI_Deleted
                                  : ""}
                              </div>
                            </td>
                            <td className="per">
                              {(nestedRecord.category ==
                               "Selected Readers" ||
                                nestedRecord.category ==
                                  "Everyone Except Selected Readers") &&
                              nestedRecord.readers.length > 0
                                ? nestedRecord.category !=
                                    "No Readers" &&
                                  nestedRecord.readers
                                    .map((reader) => `${reader}`)
                                    .join(", ")
                                : selectedLanguage.LstLanguageCodes
                                    .UI_ApplicableToAll}
                            </td>
                          </tr>
                        )
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
  );
};

export default PageLevelViewPopup;
