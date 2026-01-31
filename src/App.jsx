import React, { useState } from "react";

const App = () => {
  const [input1, setInput1] = useState("");
  const [input2, setInput2] = useState("");
  const [store, setStore] = useState([]);

  function changeHandler(e) {
    setInput1(e.target.value);
  }

  function changeHandler2(ev) {
    setInput2(ev.target.value);
  }

  function addHandler() {
    if (input1.length && input2.length != "") {
      setStore((prev) => {
        return [
          ...prev,
          {
            text: input1,
            date: input2,
          },
        ];
      });
    }
    setInput1("");
    setInput2("");
  }

  function deleteHandler(index) {
    const array = store.filter((item, i) => i !== index);
    setStore(array);
  }
  return (
    <div className="w-screen h-screen border-2">
      <h1 className="text-center text-3xl font-bold mt-4  ">Simple Todo APP</h1>
      <div className=" flex gap-5  justify-center mt-10">
        <input
          className="border-2 p-2 rounded shadow-2xl"
          type="text"
          placeholder="Enter todo"
          value={input1}
          onChange={(e) => changeHandler(e)}
        />
        <input
          className=" p-2 rounde shadow-2xl border-2"
          type="date"
          value={input2}
          onChange={(ev) => changeHandler2(ev)}
        />
        <button
          onClick={addHandler}
          className=" px-4 py-1 rounded-2xl bg-green-500 cursor-pointer"
        >
          Add
        </button>
      </div>

      {store.map((item, index) => {
        return (
          <div key={index} className="flex gap-20 justify-center mt-7">
            <p className="p-2 px-3 border-2 rounded ">{item.text}</p>
            <p className="p-2 border-2 rounded ">{item.date}</p>
            <button
              onClick={() => deleteHandler(index)}
              className="bg-red-600 rounded-2xl px-3 py-1 text-white cursor-pointer"
            >
              DELETE
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default App;
