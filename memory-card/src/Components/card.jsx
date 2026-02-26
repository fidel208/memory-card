export default function Card({ id, image, title, onClick }) {
  return (
    <div className="card" onClick={() => onClick(id)}>
      <img src={image} alt={title} />
      <p>{title}</p>
    </div>
  );
}
