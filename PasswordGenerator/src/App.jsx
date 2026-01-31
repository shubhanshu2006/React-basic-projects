import { useState, useCallback, useEffect, useRef } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  //useRef hook
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`";

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed, setPassword]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);
  return (
    <div className="w-full max-w-md mx-auto shadow-2xl rounded-2xl px-6 py-8 my-8 bg-gray-800/50 backdrop-blur-lg border border-gray-700/50 text-orange-500 transition-all duration-300 hover:shadow-orange-500/10 dark:bg-gray-900/60">
      <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500 text-center mb-8 tracking-tighter drop-shadow-sm">
        Password Generator
      </h1>
      
      <div className="flex shadow-lg rounded-xl overflow-hidden mb-6 ring-1 ring-gray-700/50 group focus-within:ring-2 focus-within:ring-orange-500/50 transition-all">
        <input
          type="text"
          value={password}
          className="outline-none w-full py-3 px-4 bg-gray-900/80 text-white placeholder-gray-500 font-mono text-lg tracking-wider"
          placeholder="Generated Password"
          readOnly
          ref={passwordRef}
        />
        <button
          onClick={copyPasswordToClipboard}
          className="outline-none bg-gradient-to-r from-blue-600 to-violet-600 text-white px-5 py-2 font-semibold hover:from-blue-700 hover:to-violet-700 transition-all duration-200 active:scale-95 flex items-center justify-center tracking-wide"
        >
          Copy
        </button>
      </div>

      <div className="flex flex-col gap-y-4 text-sm font-medium text-gray-300">
        <div className="flex items-center gap-x-4 bg-gray-900/40 p-3 rounded-xl border border-gray-700/30">
          <input
            type="range"
            min={6}
            max={100}
            value={length}
            className="cursor-pointer w-full h-2 bg-gray-700 rounded-lg appearance-none accent-orange-500 hover:accent-orange-400 transition-colors"
            onChange={(e) => {
              setLength(Number(e.target.value));
            }}
          />
          <label className="whitespace-nowrap min-w-[3rem] text-right text-orange-400 font-bold text-lg">{length}</label>
        </div>
        
        <div className="flex justify-between gap-x-4">
            <div className="flex items-center gap-x-3 w-full bg-gray-900/40 p-3 rounded-xl border border-gray-700/30 hover:bg-gray-800/60 transition-colors">
              <input
                type="checkbox"
                defaultChecked={numberAllowed}
                id="numberInput"
                className="w-5 h-5 accent-orange-500 cursor-pointer rounded focus:ring-orange-500 focus:ring-offset-gray-800"
                onChange={() => {
                  setNumberAllowed((prev) => !prev);
                }}
              />
              <label htmlFor="numberInput" className="cursor-pointer select-none flex-1">Include Numbers</label>
            </div>

            <div className="flex items-center gap-x-3 w-full bg-gray-900/40 p-3 rounded-xl border border-gray-700/30 hover:bg-gray-800/60 transition-colors">
              <input
                type="checkbox"
                defaultChecked={charAllowed}
                id="characterInput"
                className="w-5 h-5 accent-orange-500 cursor-pointer rounded focus:ring-orange-500 focus:ring-offset-gray-800"
                onChange={() => {
                  setCharAllowed((prev) => !prev);
                }}
              />
              <label htmlFor="characterInput" className="cursor-pointer select-none flex-1">Special Chars</label>
            </div>
        </div>
      </div>
    </div>
  );
}

export default App;
