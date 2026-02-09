import botPFP from '../assets/bot.jpg'
import userPFP from '../assets/anon-icon.jpg'
import './ChatMessage.css'

export function ChatMessage({text,sender}){
    //what a chat message will look like
    return(
        <div className={sender==='user' ? 'user-message' : 'bot-message'}>
            {sender === 'bot' && <img src={botPFP} className="pfp"/>}
            <p className="message-text">
                {text}
            </p>
            {sender === 'user' && <img src={userPFP} className="pfp"/>}
        </div>
    )
};