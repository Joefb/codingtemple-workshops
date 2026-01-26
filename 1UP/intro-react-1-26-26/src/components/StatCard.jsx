const StatCard = ({ title, value }) => {
  return (
    <div className='card'>
      <p className='cardTitle'>{title}</p>
      <p className='cardValue'>{value}</p>
    </div>
  )
}

export default StatCard
