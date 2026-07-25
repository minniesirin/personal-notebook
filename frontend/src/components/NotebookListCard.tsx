import Button from "@mui/material/Button"
import Card from "@mui/material/Card"
import CardActionArea from "@mui/material/CardActionArea"
import CardContent from "@mui/material/CardContent"
import Typography from "@mui/material/Typography"
import { generateText, type JSONContent } from "@tiptap/core"
import Highlight from "@tiptap/extension-highlight"
import TextAlign from "@tiptap/extension-text-align"
import StarterKit from "@tiptap/starter-kit"

interface NotebookListCardProps{
    notebookId: number
    title: string
    contentJSON: JSONContent
    last_modified: string
}

function NotebookListCard(props: NotebookListCardProps) {
    const { notebookId, title, contentJSON, last_modified } = props

    let contentText = ''
    if(contentJSON.content) contentText = generateText(contentJSON, [StarterKit, TextAlign, Highlight])
    // console.log(contentText)

    return (
        <Card variant="outlined" sx={{
            width: '400px',
            height: '220px',
            overflow: 'hidden'
        }}
        >
            <CardActionArea href={`/notebook/${notebookId}`} sx={{
                width: '100%',
                height: '100%',
                padding: '20px',
            }}
            >
                <CardContent sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    width: '100%',
                    height: '100%',
                    padding: 0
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
                        mt: 'auto'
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