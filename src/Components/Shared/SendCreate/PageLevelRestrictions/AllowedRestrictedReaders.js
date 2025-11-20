import { useEffect, useState, useRef, forwardRef } from "react";
import { useSelector } from "react-redux";
import {
  languageChange,
  currentSelectedLanguage,
} from "../../../../StateManagement/actions";
const AllowedRestrictedReaders = forwardRef(function AllowedRestrictedReaders(
  { onSelectCategory, selectedAllowedRestrictedReaders, selectedCategory },
  ref
) {
  const selectedLanguage = useSelector(currentSelectedLanguage);
  const categoryRef = useRef(selectedLanguage.LstLanguageCodes.UI_SelectCategory);
  const selectCategory = () => {
    onSelectCategory(categoryRef.current.value);
  };
  const [search, setSearch] = useState("");
  const [selectAll, setSelectAll] = useState(false);
  //const [results, setResults] = useState([]);
  const [checkReaders, setCheckReaders] = useState([]);

  const results = selectedAllowedRestrictedReaders.filter((reader) =>
    JSON.stringify(reader).toLowerCase().includes(search.toLowerCase())
  );
  useEffect(() => {
    setCheckReaders([]);
  }, [selectedAllowedRestrictedReaders]);
  const onSearchHandler = (event) => {
    setSearch(event.target.value);
  };
  useEffect(() => {
    categoryRef.current.value =
      selectedCategory !== ""
        ? selectedCategory
        : categoryRef.current
          ? categoryRef.current.value
          : "Select Category";
    if (selectedCategory !== "") onSelectCategory(selectedCategory);
  }, []);
  useEffect(() => {
    ref.current.map((element) => {
      if (element) {
        element.checked = false;
      }
    });
  }, [search]);
  useEffect(() => {
    let count = 0;
    checkReaders.forEach((reader) => {
      if (results.includes(reader)) {
        ref.current.map((element) => {
          if (element && reader === element.id) {
            element.checked = true;
            count++;
          }
        });
      }
    });
    if (count > 0 && count === results.length) {
      setSelectAll(true);
    }
  }, [results]);
  const handleSelectAll = (e) => {
    setSelectAll(e.target.checked);
    ref.current.map((item) => {
      if (item) {
        item.checked = e.target.checked;
      }
    });

    const selectedReaders = ref.current
      .filter(
        (element) =>
          element &&
          element.checked &&
          selectedAllowedRestrictedReaders.includes(element.id)
      )
      .map((element) => element.id);
    const unSelectedReaders = ref.current
      .filter(
        (element) =>
          element &&
          !element.checked &&
          selectedAllowedRestrictedReaders.includes(element.id)
      )
      .map((element) => element.id);
    const filteredSelectedRecords = checkReaders.filter(
      (element) => !unSelectedReaders.includes(element)
    );
    setCheckReaders((prev) => {
      const filtered = selectedReaders.filter(
        (reader) => !prev.includes(reader)
      );
      return [...filtered, ...filteredSelectedRecords];
    });
  };
  const handleSelectReader = (e) => {
    let flag = true;
    ref.current = ref.current.filter((ele) => ele != null);
    ref.current.map((item) => (flag = flag ? item.checked : flag));
    if (!flag) {
      setSelectAll(false);
    } else {
      setSelectAll(true);
    }
    const selectedReaders = ref.current
      .filter(
        (element) =>
          element &&
          element.checked &&
          selectedAllowedRestrictedReaders.includes(element.id)
      )
      .map((element) => element.id);
    const unSelectedReaders = ref.current
      .filter(
        (element) =>
          element &&
          !element.checked &&
          selectedAllowedRestrictedReaders.includes(element.id)
      )
      .map((element) => element.id);
    const filteredSelectedRecords = checkReaders.filter(
      (element) => !unSelectedReaders.includes(element)
    );
    setCheckReaders((prev) => {
      const filtered = selectedReaders.filter(
        (reader) => !prev.includes(reader)
      );
      return [...filtered, ...filteredSelectedRecords];
    });
  };
  useEffect(() => {
    setSelectAll(false);
  }, [results.length]);

  return (
    <div
      className="col-sm-12 col-md-4"
      style={{
        border: "1px solid #e7e5e5f5",
        maxHeight: "60vh",
        overflow: "auto",
      }}>
      <div className="bg-lightblue readers-head">
        <select
          className="bg-lightblue readers-head custom-selectr"
          style={{ width: "100%", textAlign: "center", fontWeight: "600" }}
          onChange={selectCategory}
          ref={categoryRef}>
          <option value="Select Category">{selectedLanguage.LstLanguageCodes.UI_SelectCategory}</option>
          <option value="Allowed Readers">{selectedLanguage.LstLanguageCodes.UI_AllowedReaders}</option>
          <option value="Restricted Readers">{selectedLanguage.LstLanguageCodes.UI_RestrictedReaders}</option>
        </select>
        <i className="fa fa-chevron-down" style={{marginRight:((selectedLanguage.Language == "it-it" || selectedLanguage.Language == "de-de"|| selectedLanguage.Language == "nl-nl") ? "-10px" : ((selectedLanguage.Language == "pt-pt" || selectedLanguage.Language == "es-es")? "-15px" : (selectedLanguage.Language == "fr-fr"?"-30px":(selectedLanguage.Language == "da-dk"?"-5px":""))))}}></i>
      </div>
      <div className="d-fles flex-column"  style={{wordBreak:"break-all"}}>
        <div className="res-pt6">
          <input
            type="search"
            className="SearchFiels w-100"
            placeholder={`${selectedLanguage.LstLanguageCodes.UI_Search}...`}
            onChange={onSearchHandler}
            style={{
              boxShadow: "none",
              padding: "8px 2px 8px 25px",
              border: "1px solid #e8e6e6",
            }}
          />
        </div>
        <div className="d-flex align-items-center pageborder-bottom">
          <div className="checkbox pt-2">
            <label className="ps-3 pl-0p">
              <input
                className="form-check-input notLevelOne "
                type="checkbox"
                id="restrictions1"
                value="Page level Restrictions"
                checked={selectAll}
                onChange={handleSelectAll}
              />
              <span className="cr" tabIndex="14">
                <i className="cr-icon material-icons">check</i>
              </span>
            </label>
          </div>
          <label className="mb-0">{selectedLanguage.LstLanguageCodes.UI_SelectAll}</label>
        </div>
        {results.map((reader, i) => {
          return (
            <div
              className="d-flex align-items-center pageborder-bottom"
              key={i}>
              <div className="checkbox pt-2">
                <label className="ps-3 pl-0p">
                  <input
                    className="form-check-input notLevelOne "
                    type="checkbox"
                    id={reader}
                    value="Page level Restrictions"
                    ref={(el) => (ref.current[i] = el)}
                    onChange={handleSelectReader}
                  />
                  <span className="cr" tabIndex="14">
                    <i className="cr-icon material-icons">check</i>
                  </span>
                </label>
              </div>
              <label className="mb-0">{reader}</label>
            </div>
          );
        })}
      </div>
    </div>
  );
});
export default AllowedRestrictedReaders;
