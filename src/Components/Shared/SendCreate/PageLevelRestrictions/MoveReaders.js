export default function MoveReaders({ moveToCategory, moveToReaderslist }) {
  const moveReadersToCategory = () => {
    moveToCategory();
  };

  const moveToReaders = () => {
    moveToReaderslist();
  };

  return (
    <div className="col-sm-12 col-md-2 d-flex justify-content-center">
      <div className="page-midesection">
        <button
          type="button"
          className="btn btn-primary arrow-btn mb-3 res-rotate"
          data-bs-dismiss="modal"
          onClick={moveReadersToCategory}>
          <span className="material-icons"> double_arrow </span>
        </button>
        <button
          type="button"
          className="btn btn-danger arrow-btn res-rotate"
          data-bs-dismiss="modal"
          onClick={moveToReaders}>
          <span className="material-icons rotate"> double_arrow </span>
        </button>
      </div>
    </div>
  );
}
