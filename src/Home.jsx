import React from 'react';
import "./Home.css";
import {MapPinHouse} from 'lucide-react';
import {Mail, PhoneCall} from 'lucide-react';
import girlImage from './girl.png';
import boyImage from './student.png';

import { APP_NAME, APP_DESCRIPTION , HEADING} from './app.js';
import "./app.js";

 const students = [
        {name:"snehal",email:"snehalkale@gmail.com",city:"nagar",gender:"female",MobileNo:"9934032032"},
        {name:"ram", email:"ramkakde@gmail.com",city:"pune", gender:"male",MobileNo:"8834032032"},
        {name:"sanika", email:"sanikakale@gmail.com",city:"pune", gender:"female",MobileNo:"992545232"},
        {name:"krushna", email:"krushanKale@gmail.com",city:"mumbai",gender:"male",MobileNo:"9004032032"},
        {name:"pooja",email:"poojakakde@gmail.com",city:"sambhajinagar",gender:"female",MobileNo:"883404232"},
        {name:"pragat",email:"pragat@gmail.com",city:"nagar",gender:"male",MobileNo:"9233432032"},

    ];
function Home() {
  return (
    <div>
        <h1 className='desc' style={{color:HEADING}}>{APP_NAME}</h1>
        <h3 className='desc'>{APP_DESCRIPTION}</h3>
        <div className="container">
            {students.map((studObj) => {
                return (
                    <div className="students-cards">
                   <h2 className='name'>{studObj.name}</h2>
                   <p className='p'><Mail/>&nbsp;{studObj.email}</p>
                   <p className='p'><MapPinHouse/>&nbsp;{studObj.city}</p>
                   <p className="p"><PhoneCall />&nbsp;{studObj.MobileNo}</p>
                   <span>
                    <img className="img" src={studObj.gender == "female" ? girlImage : boyImage} />
                   </span>
                   </div>

                );
            })}
        
        </div>
    </div>
  );
}

export default Home