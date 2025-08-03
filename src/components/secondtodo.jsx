function Secondtodo() {
  let firstcolumn = "Buy ilk";
  let secondcolumn = "14/10/2025";
  return (
    <div class="container ">
      <div class="row kgrow">
        <div class="col-6">
          {" "}
          <h4> {firstcolumn} </h4>
        </div>
        <div class="col-4">{secondcolumn} </div>
        <div class="col-2">
          <button type="button" class="btn btn-outline-danger  kgbutton">
            Danger
          </button>
        </div>
      </div>
    </div>
  );
}
export default Secondtodo;
