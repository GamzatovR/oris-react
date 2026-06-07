import { DownOutlined } from '@ant-design/icons';
function SelectPitanie() {
    return (
      <div className="pitanie svo obshee">
        <label className="p">Питание</label>
        <select id="hotel-pitanie" className="mnogoSelectov">
          <option value="">Любое</option>
          <option value="On">Включено</option>
          <option value="Off">Не включено</option>
        </select>
        <DownOutlined />
      </div>
    );
}

export default SelectPitanie;