import "./MainContent.css";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

function MainContent({ children }: Props) {
  return <div className="main-content">{children}</div>;
}

export default MainContent;