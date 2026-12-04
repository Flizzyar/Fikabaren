export const formatPrice = (value) => `${value.toFixed(2).replace('.', ',')} kr`

export const formatDate = (iso) => {
    return new Intl.DateTimeFormat('sv-SE', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(new Date(iso))
}

export const fromNow = (iso) => {
    const date = new Date(iso)
    const now = new Date()
    const diffSeconds = Math.round((date - now) / 1000)

    const units = [
        ['year', 31536000],
        ['month', 2592000],
        ['week', 604800],
        ['day', 86400],
        ['hour', 3600],
        ['minute', 60],
        ['second', 1]
    ]

    const formatter = new Intl.RelativeTimeFormat('sv', {
        numeric: 'auto'
    })

    for (const [unit, seconds] of units) {
        if (Math.abs(diffSeconds) >= seconds || unit === 'second') {
            return formatter.format(Math.round(diffSeconds / seconds), unit)
        }
    }
}

export const today = () => {
    const day = new Intl.DateTimeFormat('sv-SE', {
        weekday: 'long'
    }).format(new Date())

    return day.charAt(0).toUpperCase() + day.slice(1)
}

export const isOpenNow = () => {
    const now = new Date()
    const day = now.getDay()
    const isWeekend = day === 0 || day === 6

    const open = isWeekend ? 9 : 7
    const close = isWeekend ? 17 : 19

    return now.getHours() >= open && now.getHours() < close
}
