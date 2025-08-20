import React from "react";

type Props = {
  name: string;
};

const Children_Comp: React.FC<Props> = ({ name }) => {
  return (
    <h1>
      Họ và tên bên component con: <b>{name}</b>
    </h1>
  );
};

export default Children_Comp;