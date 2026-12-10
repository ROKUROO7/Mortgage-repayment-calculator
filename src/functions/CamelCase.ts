export function CamelCase(text: string) {
    return text
        .split(" ")
        .filter((word) => word.length !== 0)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join("")
}