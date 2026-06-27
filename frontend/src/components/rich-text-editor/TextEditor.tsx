import { useEditor, EditorContent, EditorContext } from '@tiptap/react'
// import { FloatingMenu, BubbleMenu } from '@tiptap/react/menus'
import { useMemo } from 'react'
import StarterKit from '@tiptap/starter-kit'
import TextAlign from '@tiptap/extension-text-align'
import Highlight from '@tiptap/extension-highlight'
import { ListKit, BulletList, OrderedList, ListItem } from '@tiptap/extension-list'
import MenuBar from './MenuBar'


function TextEditor() {
    const editor = useEditor({
        extensions: [
            StarterKit,
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
            Highlight.configure({
                multicolor: true,
            }),
            ListKit,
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
        }
    })

    // Memoize the provider value to avoid unnecessary re-renders
    const providerValue = useMemo(() => ({ editor }), [editor])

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