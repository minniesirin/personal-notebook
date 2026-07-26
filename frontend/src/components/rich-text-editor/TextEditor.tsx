import { useEditor, EditorContent, EditorContext } from '@tiptap/react'
// import { FloatingMenu, BubbleMenu } from '@tiptap/react/menus'
import { useEffect, useMemo, useState } from 'react'
import StarterKit from '@tiptap/starter-kit'
import TextAlign from '@tiptap/extension-text-align'
import Highlight from '@tiptap/extension-highlight'
import { BulletList, OrderedList, ListItem } from '@tiptap/extension-list'
import MenuBar from './MenuBar'
import { useDebounce } from 'use-debounce';
import { useParams } from 'react-router'
import axios, { AxiosError } from 'axios'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'

function TextEditor() {
    const { notebookId } = useParams()

    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                bulletList: false,
                listItem: false,
                listKeymap: false,
                orderedList: false
            }),
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
            Highlight.configure({
                multicolor: true,
            }),
            ListItem,
            BulletList.configure({
                HTMLAttributes: {
                    class: 'list-disc ml-4'
                }
            }),
            OrderedList.configure({
                HTMLAttributes: {
                    class: 'list-decimal ml-4'
                }
            })
        ], // define your extension array
        content: `Notebook ${notebookId}`, // initial content
        editorProps: {
            attributes: {
                class: "min-h-[100px] border rounded-lg m-4 p-4 focus:outline-none"
            }
        },
        onUpdate: ({ editor }) => {
            setData(editor.getJSON())
        },
    })

    // Memoize the provider value to avoid unnecessary re-renders
    const providerValue = useMemo(() => ({ editor }), [editor])

    const loadData = async () => {
        try{
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/notebook/${notebookId}`, {
                headers: {
                    'authorization': `Bearer ${localStorage.getItem('token')}`
                }
            })

            // console.log(res.data.message)
            // console.log(res.data.notebookContent)

            const notebookTitle = res.data.notebookTitle
            const jsonContent = res.data.notebookContent

            setTitle(notebookTitle)
            if(JSON.stringify(jsonContent) != '{}') editor.commands.setContent(jsonContent)
        }
        catch(err){
            console.log(err)
        }
    }

    const saveData = async (notebookContent: any) => {
        try{
            const res = await axios.patch(
                `${import.meta.env.VITE_API_URL}/notebook/${notebookId}`,
                {
                    notebookContent
                },
                {
                    headers: {
                        'authorization': `Bearer ${localStorage.getItem('token')}`
                    }
                }
            )

            // console.log(res.data.message)
        }
        catch(err: any | AxiosError){
            console.log(err.response.message)
        }
    }

    const [title, setTitle] = useState('')
    const [data, setData] = useState({})
    const [isLoaded, setIsLoaded] = useState(false)

    const [debouncedEditor] = useDebounce(data, 1000);

    useEffect(() => {
        loadData().then(() => setIsLoaded(true))
    }, [])

    useEffect(() => {
        if (debouncedEditor && isLoaded) {
            // autosave
            saveData(debouncedEditor)
        }
    }, [debouncedEditor]);

    return (
        <EditorContext.Provider value={providerValue}>
            <Box sx={{ paddingX: '40px', paddingY: '30px' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant='h5'>{title}</Typography>
                    <Button variant='contained' onClick={() => saveData(data)}>Save</Button>
                </Box>
                
                <MenuBar />
                <EditorContent editor={editor} />
            </Box>
            
            {/* <FloatingMenu editor={editor}>This is the floating menu</FloatingMenu>
            <BubbleMenu editor={editor}>This is the bubble menu</BubbleMenu> */}
        </EditorContext.Provider>
    )
}

export default TextEditor