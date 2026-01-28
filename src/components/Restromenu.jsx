import React from "react";
import { useParams } from "react-router-dom";

function Restromenu() {
  let {id} = useParams();
  console.log(id);
  return <div>This is menue{id}</div>;
}

export default Restromenu;
