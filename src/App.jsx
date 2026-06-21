import { useState } from 'react'
import './App.css'
import EffectHook from './components/EffectHook'
import StateHook from './components/StateHook'
import { ThemeContext } from './context/ThemeContext';
import ContextHook from './components/ContextHook';
import RefHook from './components/RefHook';
import ReducerHook from './components/ReducerHook';
import MemoHook from './components/MemoHook';
import CallbackHook from './components/CallbackHook';
import ImperativeHandleHook from './components/ImperativeHandleHook';
import LayoutEffectHook from './components/LayoutEffectHook';
import IdHookComponent from './components/IdHookComponent';
import SearchWithTransition from './components/SearchWithTransition';
import DeferredSearch from './components/DeferredSearch';


function App() {
  const [toggle, setToggle] = useState(false);
  const theme = "light";

  return (
    // Empty tags are called fragments or React Fragments like - <></>
    <>
      <StateHook />

      <div className="m-2">
        <button type="button" onClick={() => setToggle(!toggle)}>Toggle Effect Hook</button>
        <br />
      </div>
      {toggle && <EffectHook />}

      <ThemeContext.Provider value={theme}>
        <ContextHook />
      </ThemeContext.Provider>

      <RefHook />

      <ReducerHook />

      <MemoHook />

      <CallbackHook />

      <ImperativeHandleHook />

      <LayoutEffectHook />

      <IdHookComponent />

      <SearchWithTransition />

      <DeferredSearch />
    </>
  )
}

export default App
