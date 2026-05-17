import { DownOutlined } from '@ant-design/icons';
function EnterBudget(){
    return (
      <div className="filter-group obshee">
        <div className="budget-header" id="budgetToggle">
          Бюджет (РУБ)
        </div>
        <DownOutlined />


        <div className="budget-body" id="budgetBody">
          <input type="number" id="budgetMin" placeholder="От" min={0} />
          <input type="number" id="budgetMax" placeholder="До" min={0} />
        </div>
      </div>
    );
}
export default EnterBudget;