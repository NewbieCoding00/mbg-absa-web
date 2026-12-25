import { useState } from "react";
import { analyzeComment } from "../mockAnalyze";
import type { FormEvent } from "react";
import './CommentForm.css';
import { useAnalysisStore } from "../store";


function CommentForm()  {
    const [comment, setComment] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const isInputEmpty = comment.trim() === "";
    const addAnalysis = useAnalysisStore((state) => state.addAnalysis);
    const [errorMessage, setHasError] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
      event.preventDefault();
  

      try {
      setIsLoading(true);
      setHasError(false); 
      const result = await analyzeComment(comment);
      addAnalysis(result);
     } catch { 
      setHasError(true); 
      } finally {
      setIsLoading(false);}
    }
    
    return (
      <form onSubmit={handleSubmit} className="comment-form">
        <label htmlFor="comment">Your Comment</label>
        <textarea
          id="comment"
          className="comment"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />
        <p>Character Count: {comment.length}</p>
        <button disabled={isInputEmpty || isLoading} className="button">
          {isLoading ? "Analyzing..." : "Analyze"}
        </button>
        {errorMessage ? <p role="alert">Analysis Failed. Please try again.</p> : null}
      </form>
    ); 
};




export default CommentForm;