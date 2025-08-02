const DealStats = ({ deals }) => {
  if (!deals || deals.length === 0) {
    return null;
  }

  const stats = {
    totalDeals: deals.length,
    lastUpdated: new Date(
      Math.max(...deals.map(deal => new Date(deal.updated_at).getTime()))
    ).toLocaleDateString(),
  };

  return (
    <div className="deal-stats bg-white rounded-lg shadow p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="text-sm font-medium text-gray-500">Total Deals</h3>
          <p className="text-2xl font-semibold text-gray-900">{stats.totalDeals}</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="text-sm font-medium text-gray-500">Last Updated</h3>
          <p className="text-sm text-gray-900">{stats.lastUpdated}</p>
        </div>
      </div>
    </div>
  );
};

export default DealStats;
