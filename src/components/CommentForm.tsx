import { useState } from "react";
import { analyzeComment } from "../mockAnalyze";
import type { FormEvent } from "react";
import './CommentForm.css';
import { useAnalysisStore } from "../store";


function CommentForm()  {
    const [comment, setComment] = useState("");
    const isInputEmpty = comment.trim() === "";
    const addAnalysis = useAnalysisStore((state) => state.addAnalysis);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
      event.preventDefault();
      const result = analyzeComment(comment);
      addAnalysis(result);
    }

    return (
      <form onSubmit={handleSubmit} className="comment-form">
        <label htmlFor="comment">Your Comment</label>
        <textarea id="comment" className='comment' value={comment} onChange={(event) => setComment(event.target.value)} />
        <p>Character Count: {comment.length}</p>
        <button disabled={isInputEmpty} className="button">Analyze</button>
      </form>
    );
}




export default CommentForm;