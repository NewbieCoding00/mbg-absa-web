import { useState } from "react";
import type { FormEvent } from "react";
import './CommentForm.css';

function CommentForm() {
    const [comment, setComment] = useState("");
    const isInputEmpty = comment.trim() === "";

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
      event.preventDefault();
      console.log({comment});
    }

    return (
      <form onSubmit={handleSubmit}>
        <label htmlFor="comment">Your Comment</label>
        <textarea id="comment" className='comment' value={comment} onChange={(event) => setComment(event.target.value)} />
        <p>Character Count: {comment.length}</p>
        <button disabled={isInputEmpty}>Analyze</button>
      </form>
    );
}




export default CommentForm;