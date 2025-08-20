import { useState, useEffect } from 'react' 
import TransactionList from './components/TransactionList' 
import './App.css'

const GRAPH_API_URL = 'https://api.studio.thegraph.com/query/119072/my-first-subgraph/v1.1.2'

// 查询模板
const queries = {
  transfers: `
    query GetTransfers($first: Int = 10) {
      transfers(first: $first, orderBy: blockTimestamp, orderDirection: desc) {
        id
        from
        to
        amount
        blockNumber
        blockTimestamp
        transactionHash
      }
    }
  `,
};

function App() {
  const [contractData, setContractData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [dataType, setDataType] = useState('transfers') // 当前显示的数据类型

  // 从The Graph获取数据
  const fetchContractData = async ( variables = {}) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(GRAPH_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: queries.transfers,
          variables: { first: 10, ...variables },
        }),
      });

      const result = await response.json();

      if (result.errors) {
        throw new Error(result.errors[0].message);
      }

      // 直接设置GraphQL返回的数据
      setContractData(result.data); 
    } catch (err) {
      setError(err.message);
      console.error("GraphQL Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContractData('transfers');
  }, []);

  const refreshData = () => {
    fetchContractData('transfers');
  }

  if (loading) {
    return (
      <div className="app">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading contract data from The Graph...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="app">
        <div className="error">
          <h2>Error</h2>
          <p>{error}</p>
          <button onClick={refreshData}>Retry</button>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      {/* <Header /> */}
      <div className="dashboard">
        <div className="dashboard-header">
          <div className="header-row">
            <div>
              <h1>Contract Dashboard</h1>
              <p>Viewing {dataType} data from The Graph</p>
            </div>
          
            <button onClick={refreshData} className="refresh-btn">
              <i className="fas fa-sync-alt"></i>
              Refresh
            </button>
          </div>
        </div>   
        <TransactionList transactions={contractData[dataType] || []} type={dataType} /> 
      </div>
    </div>
  )
}

export default App