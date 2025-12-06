export default function WaterButtons({ onAdd }) {
  return (
    <div>
      <button onClick={() => onAdd(250)}>+250 ml</button>
      <button onClick={() => onAdd(500)}>+500 ml</button>
    </div>
  );
}
