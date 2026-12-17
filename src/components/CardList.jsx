import CardItem from './CardItem.jsx'

// 카드 배열을 받아 격자로 그린다. 배열의 각 항목 → <CardItem /> (map)
export default function CardList({ cards }) {
  return (
    <ul className="card-grid">
      {cards.map((card) => (
        <li key={card.id}>
          <CardItem card={card} />
        </li>
      ))}
    </ul>
  )
}
