import axios from 'axios'
import { useEffect, useState } from 'react'

function NotebookList() {
  const [data, setData] = useState([])

  async function fetchData(){
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/notebook-list`, {
      headers: {
        'authorization': `Bearer ${localStorage.getItem('token')}`
      }
    })

    setData(res.data)
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <main style={{margin: '20px'}}>
      {data}
    </main>
  )
}

export default NotebookList