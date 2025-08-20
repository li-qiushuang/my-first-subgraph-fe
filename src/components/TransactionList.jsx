import './TransactionList.css'

const TransactionList = ({ transactions }) => {
  console.log('transactions',transactions)
  return (
    <div className="transaction-list card">
      <h2 className="card-title">
        <i className="fas fa-exchange-alt"></i>
        Recent Transactions 
      </h2>
      
      <div className="table-container">
        <table className="transactions-table">
          <thead>
            <tr>
              <th>Transaction Hash</th>
              <th>Block</th>
              <th>Timestamp</th>
              <th>From</th>
              <th>To</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx, index) => (
              <tr key={index} className="transaction-row">
                <td className="tx-hash" title={tx.transactionHash}>
                  {tx.transactionHash.substring(0, 16)}...
                </td>
                <td className="tx-block">{tx.blockNumber}</td>
                <td className="tx-time">{tx.blockTimestamp}</td>
                <td className="tx-from" title={tx.from}>
                  {tx.from.substring(0, 10)}...
                </td>
                <td className="tx-to" title={tx.to}>
                  {tx.to.substring(0, 10)}...
                </td>
                <td className="tx-value">{tx.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div> 
    </div>
  )
}

export default TransactionList