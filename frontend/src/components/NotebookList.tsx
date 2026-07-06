import axios, { AxiosError } from 'axios'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'

function NotebookList() {
  const [data, setData] = useState([])
  const [isError, setIsError] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const navigate = useNavigate();

  async function fetchData(){
    try{
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/notebook-list`, {
        headers: {
          'authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })

      setData(res.data)
    }
    catch(err: any | AxiosError){
      console.log(err)
      navigate('/login')
      // setIsError(true)
      // setErrorMessage(err.response.data.message)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <main style={{margin: '20px'}}>
      {!isError && data}
      {isError && errorMessage}
    </main>
  )
}

export default NotebookList