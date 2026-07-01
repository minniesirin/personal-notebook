import { useEditor, EditorContent, EditorContext } from '@tiptap/react'
// import { FloatingMenu, BubbleMenu } from '@tiptap/react/menus'
import { useEffect, useMemo, useState } from 'react'
import StarterKit from '@tiptap/starter-kit'
import TextAlign from '@tiptap/extension-text-align'
import Highlight from '@tiptap/extension-highlight'
import { BulletList, OrderedList, ListItem } from '@tiptap/extension-list'
import MenuBar from './MenuBar'
import { useDebounce } from 'use-debounce';

function TextEditor() {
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
        content: '<p>Hello World!</p>', // initial content
        editorProps: {
            attributes: {
                class: "min-h-[100px] border rounded-lg m-4 p-4 focus:outline-none"
            }
        },
        onUpdate: ({ editor }) => {
            setContent(editor.getJSON())
        },
    })

    // Memoize the provider value to avoid unnecessary re-renders
    const providerValue = useMemo(() => ({ editor }), [editor])

    const fetchData = (data: any) => {
        // fetch here later
        console.log(data)
    }

    const [content, setContent] = useState({})

    const [debouncedEditor] = useDebounce(content, 1000);

    useEffect(() => {
        if (debouncedEditor) {
            // save
            fetchData(debouncedEditor)
        }
    }, [debouncedEditor]);

    return (
        <EditorContext.Provider value={providerValue}>
            <MenuBar />
            <EditorContent editor={editor} />
            {/* <FloatingMenu editor={editor}>This is the floating menu</FloatingMenu>
            <BubbleMenu editor={editor}>This is the bubble menu</BubbleMenu> */}
        </EditorContext.Provider>
    )
}

export default TextEditor