import Button from "@mui/material/Button"
import Card from "@mui/material/Card"
import CardActionArea from "@mui/material/CardActionArea"
import CardContent from "@mui/material/CardContent"
import Menu from "@mui/material/Menu"
import MenuItem from "@mui/material/MenuItem"
import MenuList from "@mui/material/MenuList"
import Typography from "@mui/material/Typography"
import { generateText, type JSONContent } from "@tiptap/core"
import Highlight from "@tiptap/extension-highlight"
import TextAlign from "@tiptap/extension-text-align"
import StarterKit from "@tiptap/starter-kit"
import axios, { AxiosError } from "axios"
import { EllipsisVertical } from "lucide-react"
import { useState } from "react"

interface NotebookListCardProps{
    notebookId: number
    title: string
    contentJSON: JSONContent
    last_modified_date: string
    onDelete: Function
}

function NotebookListCard(props: NotebookListCardProps) {
    const { notebookId, title, contentJSON, last_modified_date, onDelete } = props
    const last_modified = new Date(last_modified_date).toLocaleString()

    const [anchorElMenu, setAnchorElMenu] = useState<null | HTMLElement>(null)

    function handleOpenMenu(e: React.MouseEvent<HTMLButtonElement, MouseEvent>){
        setAnchorElMenu(e.currentTarget)
    }

    function handleCloseMenu(){
        setAnchorElMenu(null)
    }

    async function handleDelete(){
        try{
            const res = await axios.delete(`${import.meta.env.VITE_API_URL}/notebook/${notebookId}`, {
                headers: {
                    'authorization': `Bearer ${localStorage.getItem('token')}`
                }
            })

            onDelete(notebookId)
        }
        catch(err: any | AxiosError){
            console.log(err.response.message)
        }
    }

    let contentText = ''
    if(contentJSON.content) contentText = generateText(contentJSON, [StarterKit, TextAlign, Highlight])
    // console.log(contentText)

    return (
        <Card variant="outlined" sx={{
            width: '400px',
            height: '250px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column'
        }}
        >
            <Button onClick={handleOpenMenu} sx={{
                marginLeft: 'auto',
                marginRight: '10px',
                marginTop: '10px',
            }}
            >
                <EllipsisVertical />
            </Button>
            <Menu
                open={Boolean(anchorElMenu)}
                anchorEl={anchorElMenu}
                onClose={handleCloseMenu}
                keepMounted
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'center'
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'center'
                }}
            >
                <MenuList>
                    <MenuItem onClick={handleDelete}>Delete</MenuItem>
                </MenuList>
            </Menu>
            <CardActionArea href={`/notebook/${notebookId}`} sx={{
                width: '100%',
                height: '100%',
            }}
            >
                <CardContent sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    width: '100%',
                    height: '100%',
                    paddingX: '20px',
                    paddingTop: '5px',
                }}
                >
                    <Typography variant="h6" component="div" sx={{
                        display: '-webkit-box',
                        WebkitBoxOrient: 'vertical',
                        WebkitLineClamp: 1,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        fontWeight: 600
                    }}
                    >
                        {title}
                    </Typography>
                    <Typography variant="caption" component="div" sx={{
                        color: 'gray',
                        display: '-webkit-box',
                        WebkitBoxOrient: 'vertical',
                        WebkitLineClamp: 3,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        mb: 2
                    }}
                    >
                        {contentText}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'gray', mb: 1 }}>Last modified: {last_modified}</Typography>
                    <Button sx={{
                        height: '45px',
                        marginTop: 'auto',
                    }}
                    >
                        Click to edit
                    </Button>
                </CardContent>
            </CardActionArea>
        </Card>
    )
}

export default NotebookListCard