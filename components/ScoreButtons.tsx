type Props = {
  onRun: (runs: number) => void;
  onWicket: () => void;
  onReset: () => void;
};

export default function ScoreButtons({
  onRun,
  onWicket,
  onReset,
}: Props) {
  const buttonStyle =
    "bg-blue-600 hover:bg-blue-700 text-white text-2xl font-bold p-4 rounded-xl";

  return (
    <div className="grid grid-cols-3 gap-4 mt-8">
      <button className={buttonStyle} onClick={() => onRun(0)}>• Dot</button>
      <button className={buttonStyle} onClick={() => onRun(1)}>1</button>
      <button className={buttonStyle} onClick={() => onRun(2)}>2</button>

      <button className={buttonStyle} onClick={() => onRun(3)}>3</button>
      <button className={buttonStyle} onClick={() => onRun(4)}>4</button>
      <button className={buttonStyle} onClick={() => onRun(6)}>6</button>

      <button className="bg-red-600 text-white text-2xl p-4 rounded-xl" onClick={onWicket}>
        Wicket
      </button>

      <button className="bg-gray-700 text-white text-2xl p-4 rounded-xl" onClick={onReset}>
        Reset
      </button>
    </div>
  );
}