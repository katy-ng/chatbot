import { useEffect,useRef } from 'react'
import { ChatMessage } from './ChatMessage'
import './Messages.css'

function Messages({messages}){
    const messagesRef = useRef(null);

    useEffect(()=>{
        const chatContainerElem = messagesRef.current;
        if(chatContainerElem){
            chatContainerElem.scrollTop = chatContainerElem.scrollHeight;
        }
    }, [messages]);

    //map changes every value of array to a new value, according to a function
    //here, you wan to convert each object in messages to be a ChatMessage component
    return(
        <div className="chat-container" ref={messagesRef}>
            {messages.map((message)=>{
                return(
                    <ChatMessage 
                        text={message.text}
                        sender={message.sender}
                        key={message.id} //every piece of data needs its own key/id
                    />
                );
            })}
        </div>
    );
}

export default Messages;