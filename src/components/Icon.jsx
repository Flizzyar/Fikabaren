import {
    Camera,
    Users,
    AtSign,
    ShoppingBag,
    X,
    Menu,
    Plus,
    Minus,
    Trash2,
    ArrowLeft,
    Star,
    HelpCircle
} from 'lucide-react'

const icons = {
    Camera,
    Users,
    AtSign,
    ShoppingBag,
    X,
    Menu,
    Plus,
    Minus,
    Trash2,
    ArrowLeft,
    Star,
    HelpCircle
}

export default function Icon({ name, size = 20, ...props }) {
    const Component = icons[name] || HelpCircle

    return (
        <Component
            size={size}
            aria-hidden="true"
            focusable="false"
            {...props}
        />
    )
}
