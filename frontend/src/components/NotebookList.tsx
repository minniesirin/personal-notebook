import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import axios, { Axios, AxiosError } from 'axios'
import { useEffect, useState } from 'react'
import { useAsyncError, useNavigate } from 'react-router'
import NotebookListCard from './NotebookListCard'
import Modal from '@mui/material/Modal'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'

interface NotebookItem{
  id: number
  title: string
  content: any
  last_modified: string
}

function NotebookList() {
  const [list, setList] = useState([])
  const [isError, setIsError] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [title, setTitle] = useState('My notebook')

  const navigate = useNavigate()

  async function fetchUserNotebookList(){
    try{
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/notebook-list`, {
        headers: {
          'authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })

      setList(res.data.selectedRows)

      // console.log(res.data.selectedRows)
    }
    catch(err: any | AxiosError){
      console.log(err.response.message)
      navigate('/login')
    }
  }

  async function createNotebook(e: React.SubmitEvent<HTMLFormElement>){
    e.preventDefault()

    try{
      setIsModalOpen(false)

      const res = await axios.post(`${import.meta.env.VITE_API_URL}/notebook`,
        {
          title
        },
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

  function handleItemDelete(deletedId: Number){
    setList((prev) => prev.filter((item: NotebookItem) => item.id != deletedId))
  }

  useEffect(() => {
    fetchUserNotebookList()
  }, [])

  return (
    <main style={{margin: '20px'}}>
      <Box sx={{ my: 5 }}>
        <Button variant='contained' onClick={() => setIsModalOpen(true)}>New notebook</Button>
      </Box>

      <Modal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      >
        <Box
          component='form'
          onSubmit={createNotebook}
          sx={{
          width: '400px',
          padding: '20px',
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          flexDirection: 'column',
          rowGap: '20px',
          backgroundColor: 'white'
        }}>
          <Typography variant='h6'>Create new notebook</Typography>
          <TextField 
            required
            variant='outlined' 
            id="notebook-title" 
            label="Title" 
            defaultValue="My notebook"
            onChange={(e) => setTitle(e.target.value)}
          />
          <Button variant='contained' type='submit'>Create</Button>
        </Box>
      </Modal>

      <Box sx={{
        mt: 4,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(420px, 1fr))',
        rowGap: 2,
        placeItems: 'center'
      }}>
        {
          list.map((l: NotebookItem)  => {
            return <NotebookListCard 
                      key={l.id} 
                      notebookId={l.id} 
                      title={l.title} 
                      contentJSON={l.content} 
                      last_modified_date={l.last_modified}
                      onDelete={handleItemDelete}
                    />
          })
        }
      </Box>
    </main>
  )
}

export default NotebookList