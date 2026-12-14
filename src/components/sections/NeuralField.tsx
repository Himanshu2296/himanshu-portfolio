import "./neural.css";

// Fixed coordinates keep server and client markup identical.
const nodes = [
  [8,72],[58,35],[101,80],[143,42],[205,68],[241,20],
  [292,52],[356,24],[386,77],[456,48],[509,86],[560,40],
];
const edges = [[0,1],[0,2],[1,2],[1,3],[2,3],[2,4],[3,4],[3,5],
  [4,5],[4,6],[5,6],[6,7],[6,8],[7,8],[7,9],[8,9],[8,10],[9,10],[9,11],[10,11]];

export default function NeuralField() {
  return (
    <div className="hj-field" aria-hidden="true">
      <svg viewBox="0 0 580 110" preserveAspectRatio="none" focusable="false">
        <g stroke="currentColor" strokeWidth=".8" opacity=".38">
          {edges.map(([a,b]) => (
            <line key={a+"-"+b} x1={nodes[a][0]} y1={nodes[a][1]}
              x2={nodes[b][0]} y2={nodes[b][1]} vectorEffect="non-scaling-stroke"/>
          ))}
        </g>
        <path d="M8 72L58 35L143 42L205 68L292 52L356 24L456 48L560 40"
          className="hj-signal" fill="none" stroke="currentColor" pathLength="100"/>
      </svg>
      {nodes.map(([x,y],i) => (
        <i key={x} style={{left:x/580*100+"%", top:y/110*100+"%", animationDelay:-i*.71+"s"}}/>
      ))}
      {Array.from({length:18},(_,i) => (
        <b key={i} style={{left:(i*37+9)%100+"%", top:(i*23+11)%100+"%",
          animationDelay:-i*.83+"s"}}/>
      ))}
    </div>
  );
}
