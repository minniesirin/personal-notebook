import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import axios, { Axios, AxiosError } from 'axios'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'

function NotebookList() {
  const [list, setList] = useState([])
  const [isError, setIsError] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const navigate = useNavigate()

  async function fetchUserNotebookList(){
    try{
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/notebook-list`, {
        headers: {
          'authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })

      setList(res.data)
    }
    catch(err: any | AxiosError){
      console.log(err.response.message)
      navigate('/login')
    }
  }

  async function createNotebook(){
    try{
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/notebook`,
        {},
        {
          headers: {
            'authorization': `Bearer ${localStorage.getItem('token')}`
          }
        }
      )

      const notebookId = res.data.results.insertId
      navigate(`/notebook/${notebookId}`)
    }
    catch(err: any | AxiosError){
      console.log(err.response.message)
    }
  }

  useEffect(() => {
    fetchUserNotebookList()
  }, [])

  return (
    <main style={{margin: '20px'}}>
      <Box sx={{ my: 5 }}>
        <Button variant='contained' onClick={() => createNotebook()}>New notebook</Button>
      </Box>
      
      {!isError && list}
      {isError && errorMessage}
    </main>
  )
}

export default NotebookList