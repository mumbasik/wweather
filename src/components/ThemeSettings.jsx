import { useDispatch, useSelector } from 'react-redux';
import {
  setBackgroundColor,
  setTextColor,
} from '../features/weather/weatherSlice';

export default function ThemeSettings() {
  const dispatch = useDispatch();
  const { textColor, backgroundColor } = useSelector((state) => state.weather);

  return (
    <div className="card">
      <h2>User Settings</h2>
      <div className="settingsGrid">
        <label>
          <span>Text Color</span>
          <input
            type="color"
            value={textColor}
            onChange={(event) => dispatch(setTextColor(event.target.value))}
          />
        </label>

        <label>
          <span>Background Color</span>
          <input
            type="color"
            value={backgroundColor}
            onChange={(event) => dispatch(setBackgroundColor(event.target.value))}
          />
        </label>
      </div>
    </div>
  );
}
