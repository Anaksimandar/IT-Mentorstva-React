const ListWheaterData = ({ data }) => {
  return (
    <div className="list-group">
      {data.map((item, index) => (
        <div key={index} className="list-group-item">
          <h5 className="mb-1">
            {item.city}, {item.country}
          </h5>
          <p className="mb-1">Temperature: {item.temperature}°C</p>
        </div>
      ))}
    </div>
  );
};

export default ListWheaterData;
