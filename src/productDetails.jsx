import { useParams } from "react-router-dom";

export function ProductDetails() {
    const { id } = useParams();
  


    return (
        <div>
          <h1>product Details , {id}</h1>
        </div>
    );
}