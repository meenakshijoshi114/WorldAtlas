import countryFacts from "../api/countryData.json"
export const About=()=>{
    return (
        <section className="section-about container">
            <h2 className="conatiner-title">
                Here are the Intresting Facts.
                <br />
                We're proud of
            </h2>

            <div className="gradient-cards">
                {countryFacts.map((Country)=>{
                    const {id,countryName,capital,population,fact}=Country;
                    return (                   
                  <div className="card" key={id}>
                  <div className="container-card bg-blue-box">
                    <p className="card-title">{countryName}</p>
                <p>
                    <span className="card-description">{capital}</span>
                    {/* Delhi */}
                    </p>     
                    <p>
                    <span className="card-description">{population}</span>
                    {/* 87659823 */}
                    </p>     
                    <p>
                    <span className="card-description">{fact}</span>
                    {/* India is a democratic country. */}
                    </p>   
                    </div>       
                  </div>   
                    )
                })};
            
                               
            </div>
        </section>

    )
}