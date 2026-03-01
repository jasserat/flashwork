"use client";

import { DraftHandleValue, Editor, EditorState, Modifier, RichUtils, convertToRaw } from "draft-js";
import "draft-js/dist/Draft.css";
import draftToHtml from "draftjs-to-html";
import React, { useRef, useState } from "react";

import BoldIcon from "@/assets/icons/rte/BoldIcon";
import EmoticonIcon from "@/assets/icons/rte/EmoticonIcon";
import ItalicIcon from "@/assets/icons/rte/ItalicIcon";
import ListIcon from "@/assets/icons/rte/ListIcon";
import UnderlineIcon from "@/assets/icons/rte/UnderlineIcon";

type Props = {
    onChangeContent: (html: string) => void;
};

const DraftEditor: React.FC<Props> = ({ onChangeContent }) => {
    const [editorState, setEditorState] = useState(() => EditorState.createEmpty());
    const editorRef = useRef<Editor | null>(null);

    const handleKeyCommand = (command: string, editorState: EditorState): DraftHandleValue => {
        const newState = RichUtils.handleKeyCommand(editorState, command);
        if (newState) {
            updateEditorState(newState);
            return "handled";
        }
        return "not-handled";
    };

    const toggleInlineStyle = (style: string) => {
        updateEditorState(RichUtils.toggleInlineStyle(editorState, style));
    };

    const toggleBlockType = (blockType: string) => {
        updateEditorState(RichUtils.toggleBlockType(editorState, blockType));
    };

    const insertEmoji = (emoji: string) => {
        const contentState = editorState.getCurrentContent();
        const selectionState = editorState.getSelection();
        const newContentState = Modifier.insertText(contentState, selectionState, emoji);

        const newEditorState = EditorState.push(editorState, newContentState, "insert-characters");
        updateEditorState(newEditorState);
    };

    const updateEditorState = (newState: EditorState) => {
        setEditorState(newState);
        const raw = convertToRaw(newState.getCurrentContent());
        const html = draftToHtml(raw);
        onChangeContent(html);
    };

    return (
        <div className="border p-4 w-full max-w-full rounded-2xl">
            {/* Toolbar */}
            <div className="mb-2 space-x-2 flex flex-wrap">
                <button
                    type="button"
                    onClick={() => toggleInlineStyle("BOLD")}
                    className="px-2 py-1 border rounded"
                >
                    <BoldIcon />
                </button>
                <button
                    type="button"
                    onClick={() => toggleInlineStyle("ITALIC")}
                    className="px-2 py-1 border rounded"
                >
                    <ItalicIcon />
                </button>
                <button
                    type="button"
                    onClick={() => toggleInlineStyle("UNDERLINE")}
                    className="px-2 py-1 border rounded"
                >
                    <UnderlineIcon />
                </button>
                <button
                    type="button"
                    onClick={() => insertEmoji("😊")}
                    className="px-2 py-1 border rounded"
                >
                    <EmoticonIcon />
                </button>
                <button
                    type="button"
                    onClick={() => toggleBlockType("unordered-list-item")}
                    className="px-2 py-1 border rounded"
                >
                    <ListIcon />
                </button>
                <button
                    type="button"
                    onClick={() => toggleBlockType("ordered-list-item")}
                    className="px-2 py-1 border rounded"
                >
                    <ListIcon />
                </button>
            </div>

            {/* Editor */}
            <div
                className="border p-3 min-h-[200px] cursor-text rounded bg-white"
                onClick={() => editorRef.current?.focus()}
            >
                <Editor
                    ref={editorRef}
                    editorState={editorState}
                    handleKeyCommand={handleKeyCommand}
                    onChange={updateEditorState}
                />
            </div>
        </div>
    );
};

export default DraftEditor;
