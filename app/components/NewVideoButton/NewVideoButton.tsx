import type { ButtonHTMLAttributes } from "react"
import "./NewVideoButton.css"

interface Props extends ButtonHTMLAttributes<HTMLButtonElement>{}

export default function NewVideoButton(props: Props) {
    return <button className="new-video-button" onClick={props.onClick}>X</button>
}