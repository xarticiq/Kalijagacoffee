export default function QuantitySelector({ quantity, onIncrease, onDecrease, size = 'normal' }) {
  const buttonSize = size === 'small' ? 'w-8 h-8 text-lg' : 'w-12 h-12 text-xl';
  const textSize = size === 'small' ? 'text-base w-12' : 'text-lg w-16';
  
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={onDecrease}
        className={`${buttonSize} rounded-full bg-primary-100 text-primary-700 hover:bg-primary-200 transition-colors font-bold flex items-center justify-center`}
      >
        −
      </button>
      <span className={`${textSize} text-center font-semibold text-gray-900`}>
        {quantity}
      </span>
      <button
        onClick={onIncrease}
        className={`${buttonSize} rounded-full bg-primary-600 text-white hover:bg-primary-700 transition-colors font-bold flex items-center justify-center`}
      >
        +
      </button>
    </div>
  );
}
