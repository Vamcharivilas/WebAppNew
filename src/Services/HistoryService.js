import httpCommon from "../Services/http-common";
function DocumentsList(setTableData) {
  const jwtToken = localStorage.getItem("JWtToken");
   httpCommon
    .get("/docs", {
      withCredentials: true,
      credentials: "include",
      headers: {
        "Content-type": "application/json",
        Authorization: "Bearer " + jwtToken,
      },
    })
    .then((response) => {
        //setTableData(response.data);
        return response.data;
    })
    .catch((error) => {
      console.log("error" + error.message);
      return error.message;
    });
}
export default DocumentsList;
