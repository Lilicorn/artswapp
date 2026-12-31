export default function Tags({children, className = ""}) {
    return <tags-div className={className}>
        {children}
    </tags-div>
}