import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import CardHeader from "@mui/material/CardHeader"
import { blue } from '@mui/material/colors'
import Link from "@mui/material/Link"
import TextField from "@mui/material/TextField"
import axios, { AxiosError } from "axios"
import { useState } from "react"
import { useNavigate } from "react-router"

function Login() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    'username': '',
    'password': ''
  })

  const [isError, setIsError] = useState({
    'username': false,
    'password': false
  })

  const [errorMessage, setErrorMessage] = useState({
    'username': '',
    'password': ''
  })

  async function handleLogin(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    const username = formData.username
    const password = formData.password

    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/login`, {
        username,
        password
      })

      localStorage.setItem('token', res.data.token)

      return navigate('/notebook-list')
    }
    catch (err: any | AxiosError) {
      if (err.response) {
        err.response.data.fields.map((field: string) => {
          setIsError(prev => ({
            ...prev,
            [field]: true
          }))

          setErrorMessage(prev => ({
            ...prev,
            [field]: err.response.data.message
          }))
        })
      }
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement, Element>) {
    const name = e.target.name
    const value = e.target.value

    setFormData(prev => ({
      ...prev,
      [name]: value
    }))

    setIsError(prev => ({
      ...prev,
      [name]: false
    }))

    setErrorMessage(prev => ({
      ...prev,
      [name]: ''
    }))
  }

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
      <Card sx={{
        mt: '50px',
        width: '350px',
        height: '500px',
        bgcolor: blue[50],
        padding: '20px'
      }}>
        <CardHeader
          title='Login'
          sx={{
            '& .MuiCardHeader-title': {
              fontSize: '30px',
              fontWeight: '600',
              textAlign: 'center',
            }
          }}
        />
        <CardContent sx={{ flexGrow: 1 }}>
          <Box
            component='form'
            onSubmit={handleLogin}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              rowGap: '15px'
            }}
          >
            <TextField
              fullWidth
              type='text'
              id='username'
              name='username'
              label='username'
              onChange={handleChange}
              error={isError.username}
              helperText={errorMessage.username}
            />
            <TextField
              fullWidth
              type='password'
              id='password'
              name='password'
              label='password'
              onChange={handleChange}
              error={isError.password}
              helperText={errorMessage.password}
            />
            <Button type='submit' variant='contained'>log in</Button>
          </Box>
          <Box sx={{ mt: '25px', display: 'flex', justifyContent: 'center', columnGap: '5px' }}>
            Don't have an account?
            <Link href='/register'>
              Register
            </Link>
          </Box>
        </CardContent>
      </Card>
    </Box>
  )
}

export default Login