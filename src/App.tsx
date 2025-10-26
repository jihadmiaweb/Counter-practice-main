import { useState } from "react"
import Counter from "./Component/Counter"
import TotalCount from "./Component/TotalCount"

const initialState = [
  {
    id: 1,
    value: 0
  },
  {
    id: 2,
    value: 0
  },
]

const App = () => {
  const [counters, setCounters] = useState (initialState)

  const handleIncrement = (counterId: number) => {
    setCounters((prevCount) =>
      prevCount.map((c) =>
        c.id === counterId ? { ...c, value: c.value + 1 } : c
      )
    );
  };
  const handleDecrement = (counterId: number) => {
    setCounters((prevCount) =>
      prevCount.map((c) =>
        c.id === counterId ? { ...c, value: c.value - 1 } : c
      )
    );
  };

  const handleReset = (counterId: number) => {
    setCounters((prevCount) =>
      prevCount.map((c) =>
        c.id === counterId ? { ...c, value: 0 } : c
      )
    );
  };
  

  const totalCount = counters.reduce((sum, c) => sum + c.value, 0);

  return (
    <div className="w-2xl m-auto">
      {counters.map((counter) => (
        <Counter
        key={counter.id}
        counter={counter}
        handleIncrement={() => handleIncrement(counter.id)}
        handleDecrement={() => handleDecrement(counter.id)}
        handleReset={() => handleReset(counter.id)}
        />
      ))}
      <div className="flex justify-center my-20 text-3xl font-bold py-4 bg-blue-300">
        <TotalCount totalCount={totalCount}/>
      </div>
    </div>
  )
}
  
export default App
