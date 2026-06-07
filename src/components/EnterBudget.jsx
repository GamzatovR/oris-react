import { useState } from "react";
import { DownOutlined } from "@ant-design/icons";

function EnterBudget() {

  const [open, setOpen] = useState(false);

  return (
    <div className="filter-group obshee budget">

      <div className="budget-header" onClick={() => setOpen(prev => !prev)} >
        <span>Бюджет (РУБ)</span>

        <DownOutlined className={open ? "arrowing activeing" : "arrowing"} />
      </div>


      {open && (
        <div className="budget-body">

          <div className="price-input">

            <input type="number" placeholder="От" min={0}/>

            <span>—</span>

            <input type="number" placeholder="До" min={0}/>

          </div>

        </div>
      )}

    </div>
  );
}
export default EnterBudget;