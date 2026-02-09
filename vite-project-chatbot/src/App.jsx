import { useState } from 'react'
import { ChatInput} from './components/ChatInput.jsx'
import Messages from './components/Messages.jsx'
import './App.css'

function App(){
  //create messages, an array of objects that contain data for each message's text and sender
  const messagesArray = useState([{ //allows you to use functions (like [0] and [1] that modify the HTML when the array changes)
      text:'Ask me anything!',
      sender:'bot',
      id:'id1'
  }]);
  const messages = messagesArray[0]; //current data
  //when called, replaces original messages array with new, updated array (MUST be called "set" + array name)
  //must use this specific function and React.useState bc else, HTML will not update
  const setMessages = messagesArray[1]; //updater function
  //these two lines can be combined -> const [messages,setMessages] = messagesArray; -> Array Destructuring (1st var gets array's 1st val, 2nd var gets 2nd val)
  //can further shortcut by destructuring array when making it -> const [messages,setMessages]=react.useState...

  return(
      <div className="app-container">
          <Messages messages={messages}/>
          <ChatInput messages={messages} setMessages={setMessages}/>
      </div>
  );
}

export default App
