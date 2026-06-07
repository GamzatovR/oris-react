import { Link } from "react-router-dom";

const NotFound = () => (
  <div>
    <h1>404</h1>
    <p>Страница не найдена</p>
    <Link to="/tours">Вернуться к турам</Link>
  </div>
);
export default NotFound;