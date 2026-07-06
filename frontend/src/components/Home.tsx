import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import heroImage from "@/assets/images/hero-section-img.jpg"
import Button from "@mui/material/Button"
import { useNavigate } from "react-router"

function Home() {
  const navigate = useNavigate();

  return (
    <Box sx={{
      minHeight: '90vh',
      display: 'flex',
      boxSizing: 'border-box'
    }}
    >
      <Box
        sx={{
          flexGrow: 1,
          flexShrink: 1,
          flexBasis: 0,
        }}
      >
        <Box
          sx={{
            boxSizing: 'border-box',
            padding: '40px',
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            rowGap: '15px'
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: '600' }}>
            Create your personal notebook
          </Typography>
          <Box>
            <Button variant="contained" onClick={() => navigate('/notebook-list')}>Get started</Button>
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          boxSizing: 'border-box',
          flexGrow: 1,
          flexShrink: 1,
          flexBasis: 0,        
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover'
        }}
      >
      </Box>
    </Box>
  )
}

export default Home