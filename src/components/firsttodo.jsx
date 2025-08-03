function FirstTodo() {
  return (
    <div className="container text-center">
      <div className="row kgrow">
        <div className="col-6">
          <input type="text" placeholder="Enter todo here" />
        </div>
        <div className="col-4">
          <input type="date" placeholder="12/32/12" />
        </div>
        <div className="col-2">
          <button type="button" className="btn btn-outline-success  kgbutton">
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default FirstTodo;
