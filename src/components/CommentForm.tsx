import { useState } from "react";
import type { AnalysisResult } from "../types";
import { analyzeComment } from "../mockAnalyze";
import type { FormEvent } from "react";
import './CommentForm.css';

type CommentFormProps = {
  onAnalyze: (result: AnalysisResult) => void;
};


function CommentForm({onAnalyze} : CommentFormProps)  {
    const [comment, setComment] = useState("");
    const isInputEmpty = comment.trim() === "";

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
      event.preventDefault();
      const result = analyzeComment(comment);
      onAnalyze(result);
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