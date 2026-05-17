import { DownOutlined } from '@ant-design/icons';
function SelectFilters() {
    return (
      <div className="rashirennieFiltry svo obshee">
        <label className="p">Расширенные фильтры</label>
        <select id="shirokieFiltry" className="mnogoSelectov">
          <option>Первая линия</option>
          <option>Песчанный пляж</option>
          <option>Свой пляж</option>
          <option>Гарантия мест</option>
        </select>
        <DownOutlined />
      </div>
    );
}
export default SelectFilters;