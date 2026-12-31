export default function SimpleTag({children, className = ""}) {
    return(
        <tag-name className={className}>{children}</tag-name>
    )
}