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

function Register() {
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

    async function handleRegister(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault()

        const username = formData.username
        const password = formData.password

        try {
            const res = await axios.post(`${import.meta.env.VITE_API_URL}/register`, {
                username,
                password
            })

            localStorage.setItem('token', res.data.token)

            return navigate('/notebook-list')
        }
        catch (err: any | AxiosError) {
            if (err.response) {
                const newIsError: Record<string, boolean> = {}
                const newErrorMessage: Record<string, string> = {}

                err.response.data.fields.forEach((field: string) => {
                    newIsError[field] = true
                    newErrorMessage[field] = err.response.data.message
                })
                
                await setIsError(prev => ({
                    ...prev,
                    ...newIsError
                }))

                await setErrorMessage(prev => ({
                    ...prev,
                    ...newErrorMessage
                }))

                console.log(isError, errorMessage)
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
                padding: '20px',
            }}>
                <CardHeader
                    title='Register'
                    sx={{
                        '& .MuiCardHeader-title': {
                            fontSize: '30px',
                            fontWeight: '600',
                            textAlign: 'center',
                        }
                    }}
                />
                <CardContent>
                    <Box
                        component='form'
                        onSubmit={handleRegister}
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
                        <Button type='submit' variant='contained'>register</Button>
                    </Box>
                    <Box sx={{ mt: '25px', display: 'flex', justifyContent: 'center', columnGap: '5px' }}>
                        Already have an account?
                        <Link href='/login'>
                            Log in
                        </Link>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    )
}

export default Register