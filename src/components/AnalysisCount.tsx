import { useAnalysisStore } from "../store";


function CountComment () {
    
const countComment = useAnalysisStore((state) => state.history.length);

    if (countComment === 0) {
      return null;
    }
    const word = countComment === 1 ? "analysis" : "analyses";

    return (
      <p>
        {countComment} {word}
      </p>
    );
}
    

export default CountComment;