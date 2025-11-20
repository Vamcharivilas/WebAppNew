import { Tooltip as ReactTooltip } from 'react-tooltip';

const Tooltip = ({ id, content }) => (
  <>
    <strong
      className="seeMore"
      id={id}
      data-tooltip-html={content
        .split(", ")
        .map((line) => `${line}<br/>`)
        .join("")}
      data-tooltip-id={id}
      style={{ paddingLeft: "5px" }}
    >
      <i className="material-icons">more_horiz</i>
    </strong>

    <ReactTooltip
      id={id}
      className="seemore-tooltip"
      clickable
    />
  </>
);

export default Tooltip;
