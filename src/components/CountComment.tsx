type CommentCountProps = {
    count: number;
}

function CountComment ({count} : CommentCountProps) {
    if (count === 0) {
      return null;
    }
    const word = count === 1 ? "analysis" : "analyses";

    return (
        <>
        {count} {word}
        </>
    )
}
    

export default CountComment;