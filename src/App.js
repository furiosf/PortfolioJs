import './App.css';
import picko from './assets/pic.jpg';

function App() {
  return (
    <div style={{width: "100vw", height: "100vh", display: 'flex', flexDirection: 'column', alignItems: 'center', 
        backgroundColor: "#6699cc"}}>

        <div style={{backgroundColor: "#000e1b", width: "100%", height: "5%"}}>

        </div>

        <div style={{display: 'flex', flexDirection: 'row',backgroundColor: "#02182e", width: "100%", height: "25%"}}>
          <div style={{width: "15%", height: "100%", backgroundColor: "white", display: "flex", justifyContent: "center"}}>
            <img style={{width: "250px", height:"250px"}} src={picko} alt="mypic" />
          </div>

          <div style={{paddingLeft: "25px", width: "85%", height: "100%", backgroundColor: "white"}}>
            <p style={{margin:"0px", marginTop:"70px",fontSize: "50px", color: "#02182e", fontFamily: 'monospace', fontWeight:'bold'}}>Shania Denise F. Furio</p>
            <p style={{margin:"0px",fontSize: "20px", color: "black", fontFamily: 'monospace', fontWeight:'bold'}}>BSIT-MWA Student | NU MOA</p>
            <div style={{paddingTop: "6px",display:"flex", gap: "7px"}}>
              <span style={{padding: "2px", color: "#af6191", border: "1px solid pink"}}>furiosf@students.nu-moa.edu.ph</span>
              <span style={{padding: "2px", color: "#6187d8", border: "1px solid #4486db"}}>github.com/furiosf</span>
            </div>
          </div>
        </div>

       
      
        <div style={{paddingLeft: "15px", backgroundColor: "#02182e", width: "100%", height: "65%"}}>
          <p style={{margin:"0px", marginTop:"30px",  marginLeft:"20px",fontSize: "50px", color: "white", fontFamily: 'monospace', fontWeight:'bold'}}>ABOUT ME</p>
          <hr/>

          <p style={{margin:"0px", marginTop:"10px",  marginLeft:"20px",fontSize: "25px", color: "white", fontFamily: 'monospace'}}>
            A 4th year student who's still exploring her passion and skills in this field. Networking and Information Systems are what I was last passionate about.
            </p>

            <br/><br/>

            <p style={{margin:"0px", marginTop:"30px",  marginLeft:"20px",fontSize: "50px", color: "white", fontFamily: 'monospace', fontWeight:'bold'}}>RATING MY IT EXPERIENCES</p>
          <hr/>

          <ul style={{margin:"0px", marginTop:"10px",  marginLeft:"20px",fontSize: "25px", color: "white", fontFamily: 'monospace'}}>
            <li>UI/UX ⭐</li>
            <li>Backend ⭐⭐</li>
            <li>Frontend ⭐⭐</li>
            <li>FullStack Coding ⭐</li>
            <li>Hardware ⭐</li>
            <li>Cisco ⭐⭐⭐⭐⭐</li>

            </ul>
        </div>

        <div style={{backgroundColor: "#000e1b", width: "100%", height: "5%"}}>

        </div>
    </div>
  );
}

export default App;
