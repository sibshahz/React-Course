import { useState } from "react";

export default function LikeCounter() {
  const [like, setLike] = useState(25);
  function increaseLikes() {
    setLike(like + 1);
  }

  return (
    <>
      <span>Likes: {like}</span>
      <button onClick={increaseLikes}>Like!</button>
    </>
  );
}
