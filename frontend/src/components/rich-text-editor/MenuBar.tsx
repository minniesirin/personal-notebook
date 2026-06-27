import './style.scss'
import { useCurrentEditor } from "@tiptap/react"
import { AlignCenter, AlignLeft, AlignRight, Bold, Heading1, Heading2, Heading3, Highlighter, Italic, List, ListOrdered, Strikethrough } from 'lucide-react'
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

function MenuBar() {
    const { editor } = useCurrentEditor()

    if (!editor) {
        return null
    }

    const Options = [
        {
            icon: <Heading1 className="size-4" />,
            action: () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
            isActive: editor.isActive("heading", { level: 1 }),
        },
        {
            icon: <Heading2 className="size-4" />,
            action: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
            isActive: editor.isActive("heading", { level: 2 }),
        },
        {
            icon: <Heading3 className="size-4" />,
            action: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
            isActive: editor.isActive("heading", { level: 3 }),
        },
        {
            icon: <Bold className="size-4" />,
            action: () => editor.chain().focus().toggleBold().run(),
            isActive: editor.isActive("bold"),
        },
        {
            icon: <Italic className="size-4" />,
            action: () => editor.chain().focus().toggleItalic().run(),
            isActive: editor.isActive("italic"),
        },
        {
            icon: <Strikethrough className="size-4" />,
            action: () => editor.chain().focus().toggleStrike().run(),
            isActive: editor.isActive("strike"),
        },
        {
            icon: <AlignLeft className="size-4" />,
            action: () => editor.chain().focus().setTextAlign("left").run(),
            isActive: editor.isActive({ textAlign: "left" }),
        },
        {
            icon: <AlignCenter className="size-4" />,
            action: () => editor.chain().focus().setTextAlign("center").run(),
            isActive: editor.isActive({ textAlign: "center" }),
        },
        {
            icon: <AlignRight className="size-4" />,
            action: () => editor.chain().focus().setTextAlign("right").run(),
            isActive: editor.isActive({ textAlign: "right" }),
        },
        {
            icon: <List className="size-4" />,
            action: () => editor.chain().focus().toggleBulletList().run(),
            isActive: editor.isActive("bulletList"),
        },
        {
            icon: <ListOrdered className="size-4" />,
            action: () => editor.chain().focus().toggleOrderedList().run(),
            isActive: editor.isActive("orderedList"),
        },
        {
            icon: <Highlighter className="size-4" />,
            action: () => editor.chain().focus().toggleHighlight({ color: '#e3eb09' }).run(),
            isActive: editor.isActive("highlight", { color: '#e3eb09' }),
        },
    ];

    return (
        <ToggleButtonGroup>
            {Options.map((option, index) => (
                <ToggleButton key={index} value="bold" aria-label="bold" aria-pressed={option.isActive} onClick={option.action}>
                    {option.icon}
                </ToggleButton>
            ))}
        </ToggleButtonGroup>
    )
}

export default MenuBar