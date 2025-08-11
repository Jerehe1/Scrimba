function Contacts({ img, name, phoneNum, email }) {
  return (
    <div className="contacts">
      <article className="contact-card">
        <img 
          src={img}
          alt={`Photo of ${name}`}
        />
        <h3>{name}</h3>
        <div className="info-group">
          <img 
            src="./images/phone-icon.png" 
            alt="phone icon" 
          />
          <p>{phoneNum}</p>
        </div>
        <div className="info-group">
          <img 
            src="./images/mail-icon.png" 
            alt="mail icon"
          />
          <p>{email}</p>
        </div>  
      </article>
    </div>
  )
}

export default Contacts;