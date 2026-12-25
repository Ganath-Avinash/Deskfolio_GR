const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
)
export const Shuffle = () => <Icon><path d="M3 7h4l9 10h5m0 0-3-3m3 3-3 3M3 17h4l2.5-2.8M13 9.8 16 7h5m0 0-3-3m3 3-3 3" /></Icon>
export const Pen = () => <Icon><path d="m14 4 6 6-9 9H5v-6zM12 6l6 6M4 22h16" /></Icon>
export const Sticker = () => <Icon><path d="M20 13V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h7zM20 13h-5a2 2 0 0 0-2 2v5" /></Icon>
export const Eraser = () => <Icon><path d="m4 15 9-10 7 6-8 9H8zM9 9l7 6M8 20h12" /></Icon>
export const Drag = () => <Icon><path d="M20 12H4m0 0 5-5m-5 5 5 5" /></Icon>
export const Lamp = () => <Icon><path d="M9 3h6l4 9H5zM12 12v7M8 21h8" /></Icon>
export const Resize = () => <Icon><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" /></Icon>
export const Contents = () => <Icon><path d="M4 6h10M4 12h10M4 18h10M18 6h2M18 12h2M18 18h2" /></Icon>
export const Trash = () => <Icon><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" /></Icon>
