import { DownOutlined } from '@ant-design/icons';
function SelectRating() {
    return (
      <div className="rating svo obshee">
        <label className="p">Рейтинг</label>
        <select id="ratingy" className="mnogoSelectov">
          <option value="">Любой</option>
          <option value={3.0}>3,0 и более</option>
          <option value="3.5">3,5 и более</option>
          <option value={4.0}>4,0 и более</option>
          <option value="4.5">4,5 и более</option>
        </select>
        <DownOutlined />
      </div>
    );
}

export default SelectRating;