import DOMPurify from "dompurify";
import React, { useCallback, useState } from 'react';

// Import all required components from the library
import RichTextEditor, { BaseKit } from 'reactjs-tiptap-editor';
import { locale } from 'reactjs-tiptap-editor/locale-bundle';
import {
    BubbleMenuKatex,
    BubbleMenuExcalidraw,
    BubbleMenuMermaid,
    BubbleMenuDrawer
} from 'reactjs-tiptap-editor/bubble-extra';
import { Attachment } from 'reactjs-tiptap-editor/attachment';
import { Blockquote } from 'reactjs-tiptap-editor/blockquote';
import { Bold } from 'reactjs-tiptap-editor/bold';
import { BulletList } from 'reactjs-tiptap-editor/bulletlist';
import { Clear } from 'reactjs-tiptap-editor/clear';
import { Code } from 'reactjs-tiptap-editor/code';
import { CodeBlock } from 'reactjs-tiptap-editor/codeblock';
import { Color } from 'reactjs-tiptap-editor/color';
import { ColumnActionButton } from 'reactjs-tiptap-editor/multicolumn';
import { Emoji } from 'reactjs-tiptap-editor/emoji';
import { ExportPdf } from 'reactjs-tiptap-editor/exportpdf';
import { FontFamily } from 'reactjs-tiptap-editor/fontfamily';
import { FontSize } from 'reactjs-tiptap-editor/fontsize';
import { FormatPainter } from 'reactjs-tiptap-editor/formatpainter';
import { Heading } from 'reactjs-tiptap-editor/heading';
import { Highlight } from 'reactjs-tiptap-editor/highlight';
import { History } from 'reactjs-tiptap-editor/history';
import { HorizontalRule } from 'reactjs-tiptap-editor/horizontalrule';
import { Iframe } from 'reactjs-tiptap-editor/iframe';
import { Image } from 'reactjs-tiptap-editor/image';
import { ImportWord } from 'reactjs-tiptap-editor/importword';
import { Indent } from 'reactjs-tiptap-editor/indent';
import { Italic } from 'reactjs-tiptap-editor/italic';
import { LineHeight } from 'reactjs-tiptap-editor/lineheight';
import { Link } from 'reactjs-tiptap-editor/link';
import { MoreMark } from 'reactjs-tiptap-editor/moremark';
import { OrderedList } from 'reactjs-tiptap-editor/orderedlist';
import { SearchAndReplace } from 'reactjs-tiptap-editor/searchandreplace';
import { Strike } from 'reactjs-tiptap-editor/strike';
import { Table } from 'reactjs-tiptap-editor/table';
import { TaskList } from 'reactjs-tiptap-editor/tasklist';
import { TextAlign } from 'reactjs-tiptap-editor/textalign';
import { TextUnderline } from 'reactjs-tiptap-editor/textunderline';
import { Video } from 'reactjs-tiptap-editor/video';
import { TextDirection } from 'reactjs-tiptap-editor/textdirection';
import { Katex } from 'reactjs-tiptap-editor/katex';
import { Drawer } from 'reactjs-tiptap-editor/drawer';
import { Excalidraw } from 'reactjs-tiptap-editor/excalidraw';
import { Mermaid } from 'reactjs-tiptap-editor/mermaid';

// Import all required CSS
import 'reactjs-tiptap-editor/style.css';
import 'prism-code-editor-lightweight/layout.css';
import 'prism-code-editor-lightweight/themes/github-dark.css';
import 'katex/dist/katex.min.css';
import 'easydrawer/styles.css';
import 'react-image-crop/dist/ReactCrop.css';
import '@excalidraw/excalidraw/index.css';

// Utility functions
function convertBase64ToBlob(base64: string) {
    const arr = base64.split(',');
    const mime = arr[0].match(/:(.*?);/)![1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
}

function debounce(func: (...args: any[]) => void, wait: number) {
    let timeout: NodeJS.Timeout;
    return function (this: any, ...args: any[]) { // Explicitly typing 'this'
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

/* function debounce(func: (...args: any[]) => void, wait: number) {
    let timeout: NodeJS.Timeout;
    return function (...args: any[]) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
} */

// Editor extensions configuration
const extensions = [
    BaseKit.configure({
        placeholder: {
            showOnlyCurrent: true,
        },
        characterCount: {
            limit: 50_000,
        },
    }),
    History,
    SearchAndReplace,
    FormatPainter.configure({ spacer: true }),
    Clear,
    FontFamily.configure ({
        fontFamilyList: [
            'Changa',
            'Inter',
            'Comic Sans MS, Comic Sans',
            'serif',
            'cursive',
            'Arial',
            'Arial Black',
            'Georgia',
            'Impact',
            'Tahoma',
            'Times New Roman',
            'Verdana',
            'Courier New',
            'Lucida Console',
            'Monaco',
            'monospace'
        ]
    }),
    Heading.configure({ spacer: true }),
    FontSize,
    Bold,
    Italic,
    TextUnderline,
    Strike,
    MoreMark,
    Emoji,
    Color.configure({ spacer: true }),
    Highlight,
    BulletList,
    OrderedList,
    TextAlign.configure({ types: ['heading', 'paragraph'], spacer: true }),
    Indent,
    LineHeight,
    TaskList.configure({
        spacer: true,
        taskItem: {
            nested: true,
        },
    }),
    Link,
    Image.configure({
        upload: (files: File) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve(URL.createObjectURL(files));
                }, 500);
            });
        },
    }),
    Video.configure({
        upload: (files: File) => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve(URL.createObjectURL(files));
                }, 500);
            });
        },
    }),
    Blockquote,
    HorizontalRule,
    Code.configure({
        toolbar: false,
    }),
    CodeBlock,
    ColumnActionButton,
    Table,
    Iframe,
    ExportPdf.configure({ spacer: true }),
    ImportWord.configure({
        upload: (files: File[]) => {
            const f = files.map(file => ({
                src: URL.createObjectURL(file),
                alt: file.name,
            }));
            return Promise.resolve(f);
        },
    }),
    TextDirection,
    Attachment.configure({
        upload: (file: any) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            return new Promise((resolve) => {
                setTimeout(() => {
                    const blob = convertBase64ToBlob(reader.result as string);
                    resolve(URL.createObjectURL(blob));
                }, 300);
            });
        },
    }),
    Katex,
    Excalidraw,
    Mermaid.configure({
        upload: (file: any) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            return new Promise((resolve) => {
                setTimeout(() => {
                    const blob = convertBase64ToBlob(reader.result as string);
                    resolve(URL.createObjectURL(blob));
                }, 300);
            });
        },
    }),
    Drawer.configure({
        upload: (file: any) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            return new Promise((resolve) => {
                setTimeout(() => {
                    const blob = convertBase64ToBlob(reader.result as string);
                    resolve(URL.createObjectURL(blob));
                }, 300);
            });
        },
    }),
];

// The default content for the editor
// const DEFAULT = `<h1 dir="auto" style="text-align: center">Rich Text Editor</h1><h1 dir="auto" style="text-align: center">اكتب محتوى المقال هنا...</h1>`;

/* interface EditorProps {
    initialContent?: string;
} */

interface EditorProps {
    value: string; // This is the content passed from the parent
    onContentChange: (content: string) => void; // This is the callback to update the parent's state
}


const Editor: React.FC<EditorProps> = ({ /* initialContent */ value, onContentChange }) => {
    // const [content, setContent] = useState(initialContent || DEFAULT);
    const [theme, setTheme] = useState('light');
    const [disable, setDisable] = useState(false);

    const onValueChange = useCallback(
        debounce((newValue: string) => {
            onContentChange(newValue);
        }, 300), // Debouncing the change to prevent performance issues
        [onContentChange],
    );

    /* const editor = useEditor({
        extensions: extensions,
        content: value, // Use the prop directly to initialize content
        onUpdate: ({ editor }) => {
            // When the editor's content changes, we call our debounced handler
            onValueChange(editor.getHTML());
        },
        editorProps: {
            attributes: {
                class: `prose dark:prose-invert min-h-[500px] max-w-none`,
            },
        },
    }, [value]); */ // Re-initialize the editor if the value prop changes


    /* useEffect(() => {
        if (initialContent) {
            setContent(initialContent);
        }
    }, [initialContent]); */


    /* const onValueChange = useCallback(
        debounce((value: any) => {
            setContent(value);
        }, 300),
        [],
    ); */

    return (
        <main>
            <div
                style={{
                    maxWidth: 1024,
                    margin: '30px auto 30px',
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        gap: '12px',
                        marginBottom: 10,
                    }}
                    className="buttonWrap"
                >
                    <button onClick={() => locale.setLang('ar')}>Arabic</button>
                    <button onClick={() => locale.setLang('en')}>English</button>
                    <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
                        {theme === 'dark' ? 'Light' : 'Dark'}
                    </button>
                    <button onClick={() => setDisable(!disable)}>{disable ? 'Editable' : 'Readonly'}</button>
                </div>

                <RichTextEditor
                    output="html"
                    content={/* content */ value}
                    onChangeContent={onValueChange}
                    extensions={extensions}
                    dark={theme === 'dark'}
                    disabled={disable}
                    bubbleMenu={{
                        render({ extensionsNames, editor, disabled }) {
                            return <>
                                {extensionsNames.includes('katex') ? <BubbleMenuKatex disabled={disabled}
                                    editor={editor}
                                    key="katex"
                                /> : null}
                                {extensionsNames.includes('excalidraw') ? <BubbleMenuExcalidraw disabled={disabled}
                                    editor={editor}
                                    key="excalidraw"
                                /> : null}
                                {extensionsNames.includes('mermaid') ? <BubbleMenuMermaid disabled={disabled}
                                    editor={editor}
                                    key="mermaid"
                                /> : null}
                                {extensionsNames.includes('drawer') ? <BubbleMenuDrawer disabled={disabled}
                                    editor={editor}
                                    key="drawer"
                                /> : null}
                            </>;
                        },
                    }}
                />

                <h3 style={{
                    textAlign: 'center',
                    marginTop: 20,
                    fontSize: 20,
                }}>Viewable Area</h3>
                <p style={{
                    height: 500,
                    width: '100%',
                    borderRadius: 4,
                    borderColor: '#ccc',
                    overflowY: 'auto',
                    borderStyle: 'solid',
                    borderWidth: 1,
                    padding: 10,
                }} dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(value) }}></p>
            </div>
        </main>
    );
};

export default Editor;