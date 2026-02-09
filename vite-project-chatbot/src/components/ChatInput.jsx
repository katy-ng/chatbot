import { useState } from 'react'
import { Chatbot } from 'supersimpledev'
import './ChatInput.css'

export function ChatInput({messages,setMessages}){
  //when you write a function, write everything in normal JS (since it's in {})
  //however, if you want to create a component in the function, you must write the return statement in
  const [input,setInput] = useState(''); //React.useState always returns an array with two values (current values, updater function)
  function saveInput(event){
      setInput(event.target.value);  
  }

  function sendMessage(){
      //always copy data and then modify the copy, never directly modify anything -> makes React more efficient
      const newMessages = [
          ...messages, //... is the spread operator, copies an array
          {
              text:input,
              sender:'user',
              id:crypto.randomUUID()
          }
      ];
      setMessages(newMessages); //must store newly updated array with user message in var and make 2nd change happen to this new array, since state doesn't update data/HTML until end of function
      const response = Chatbot.getResponse(input);
      setMessages([
          ...newMessages, //... is the spread operator, copies an array
          {
              text:response,
              sender:'bot',
              id:crypto.randomUUID()
          }
      ]);

      setInput(''); //since input element has the value prop, it will set value = input (aka clears the box) after message is sent (controlled input)
  }
  
  return(
      <div className="input-container">
          <input 
              className="text-box"
              placeholder="Send a message" 
              size="30" 
              onChange={saveInput}
              value={input}
          />
          <button className="send-button" onClick={sendMessage}>Send</button>
      </div>
  )
};