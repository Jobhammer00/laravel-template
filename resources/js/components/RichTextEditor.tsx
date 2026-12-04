import type { Editor } from '@tiptap/react';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useEffect, useRef } from 'react';

type Props = {
    id?: string;
    label: string;
    /** HTML; the server keeps only what the toolbar makes. */
    value: string | null;
    onChange: (value: string | null) => void;
};

/** Null for an empty editor, like a question without text, so clearing it is no change. */
const html = (editor: Editor): string | null =>
    editor.isEmpty ? null : editor.getHTML();

const tools = [
    {
        label: 'Vet',
        text: 'B',
        style: 'font-extrabold',
        name: 'bold',
        run: (editor: Editor) => editor.chain().focus().toggleBold().run(),
    },
    {
        label: 'Cursief',
        text: 'I',
        style: 'italic',
        name: 'italic',
        run: (editor: Editor) => editor.chain().focus().toggleItalic().run(),
    },
    {
        label: 'Kop',
        text: 'Kop',
        style: '',
        name: 'heading',
        run: (editor: Editor) =>
            editor.chain().focus().toggleHeading({ level: 3 }).run(),
    },
    {
        label: 'Lijst',
        text: '• Lijst',
        style: '',
        name: 'bulletList',
        run: (editor: Editor) =>
            editor.chain().focus().toggleBulletList().run(),
    },
    {
        label: 'Genummerde lijst',
        text: '1. Lijst',
        style: '',
        name: 'orderedList',
        run: (editor: Editor) =>
            editor.chain().focus().toggleOrderedList().run(),
    },
];

export default function RichTextEditor({ id, label, value, onChange }: Props) {
    const onChangeRef = useRef(onChange);

    useEffect(() => {
        onChangeRef.current = onChange;
    });

    const editor = useEditor({
        content: value ?? '',
        // Re-render on every change, so the toolbar shows what is active.
        shouldRerenderOnTransaction: true,
        extensions: [
            StarterKit.configure({
                heading: { levels: [3] },
                blockquote: false,
                code: false,
                codeBlock: false,
                horizontalRule: false,
                link: false,
                strike: false,
                underline: false,
            }),
        ],
        editorProps: {
            attributes: {
                ...(id ? { id } : {}),
                'aria-label': label,
                class: 'min-h-[120px] px-3 py-2.5 text-[13.5px] outline-none [&_h3]:mt-2 [&_h3]:mb-1 [&_h3]:text-[15px] [&_h3]:font-bold [&_li]:my-0.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-2 [&_ul]:list-disc [&_ul]:pl-5',
            },
        },
        onUpdate: ({ editor }) => onChangeRef.current(html(editor)),
    });

    // A new value from outside, such as opening another question, replaces the text.
    useEffect(() => {
        if (editor && value !== html(editor)) {
            editor.commands.setContent(value ?? '', { emitUpdate: false });
        }
    }, [editor, value]);

    return (
        <div className="overflow-hidden rounded-lg border bg-card focus-within:ring-[3px] focus-within:ring-ring/50">
            <div
                className="flex gap-0.5 border-b bg-muted/30 p-1.5"
                role="toolbar"
                aria-label={`Opmaak van ${label}`}
            >
                {tools.map((tool) => (
                    <button
                        key={tool.name}
                        type="button"
                        className="h-7 rounded-md border border-transparent px-2 text-[13px] font-bold text-muted-foreground hover:bg-muted hover:text-foreground aria-pressed:bg-primary-muted aria-pressed:text-primary"
                        aria-label={tool.label}
                        title={tool.label}
                        aria-pressed={editor?.isActive(tool.name) ?? false}
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => editor && tool.run(editor)}
                    >
                        <span className={tool.style}>{tool.text}</span>
                    </button>
                ))}
            </div>
            <EditorContent editor={editor} />
        </div>
    );
}
