
import { PlusIcon, MinusIcon, ArrowPathIcon } from "@heroicons/react/24/solid";
import Count from "./Count";
import Button from "./Button";

export default function Counter({handleDecrement, handleIncrement, handleReset, counter}: any) {


  return (
    <div className="flex flex-col items-center justify-center mt-20">
       <Count count={counter.value} />
      <div className="flex gap-6">
        {/* Increase */}
        <Button onClick={handleIncrement}>
          <PlusIcon className="w-6 h-6 text-white" />
        </Button>

        {/* Decrease */}
        <Button onClick={handleDecrement} type="danger">
          <MinusIcon className="w-6 h-6 text-white" />
        </Button>

        {/* Reset */}
        <Button
          type="reset"
          onClick={handleReset}
        >
          <ArrowPathIcon className="w-6 h-6 text-white" />
        </Button>
      </div>
    </div>
  );
}
