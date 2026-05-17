import { DownOutlined } from '@ant-design/icons';

function SelectTypeHotel(){
    return (
      <div className="typeHotel svo obshee">
        <label className="p">Тип отеля</label>
        <select id="type-Hotel" className="mnogoSelectov">
          <option>Любой</option>
          <option>Отель</option>
          <option>База отдыха</option>
          <option>Гостевой дом</option>
          <option>Апартаменты</option>
          <option>Вилла</option>
          <option>Хостел</option>
        </select>
        <DownOutlined />
      </div>
    );
}
export default SelectTypeHotel;