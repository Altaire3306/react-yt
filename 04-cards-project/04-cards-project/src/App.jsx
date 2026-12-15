import React from 'react'
import Card from './components/card'
import user from './components/user'

const jobOpenings= [
  {
    logo: "https://static.vecteezy.com/system/resources/previews/046/861/647/non_2x/google-logo-transparent-background-free-png.png",
    company: "Google",
    post: "Senior UI/UX Developer",
    datePosted: "5 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Bangalore, India"
  },
  {
    logo: "https://www.logo.dev/search/brands/microsoft.com/logo.png",
    company: "Microsoft",
    post: "Frontend Developer",
    datePosted: "2 days ago",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$95/hr",
    location: "Hyderabad, India"
  },
  {
    logo: "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
    company: "Amazon",
    post: "Backend Engineer",
    datePosted: "1 day ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$110/hr",
    location: "Mumbai, India"
  },
  {
    logo: "https://www.pinterest.com/pin/220183869276998946/",
    company: "Netflix",
    post: "Product Designer",
    datePosted: "7 days ago",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$85/hr",
    location: "Remote"
  },
  {
    logo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Spotify_logo_without_text.svg/1280px-Spotify_logo_without_text.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail",
    company: "Spotify",
    post: "Data Analyst",
    datePosted: "3 days ago",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$65/hr",
    location: "Pune, India"
  },
  {
    logo: "https://logo.clearbit.com/adobe.com",
    company: "Adobe",
    post: "Graphic Designer",
    datePosted: "4 days ago",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: "$90/hr",
    location: "Delhi, India"
  },
  {
    logo: "https://logo.clearbit.com/uber.com",
    company: "Uber",
    post: "Software Engineer",
    datePosted: "6 days ago",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$100/hr",
    location: "Gurgaon, India"
  },
  {
    logo: "https://logo.clearbit.com/airbnb.com",
    company: "Airbnb",
    post: "UX Researcher",
    datePosted: "2 days ago",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$75/hr",
    location: "Remote"
  },
  {
    logo: "https://logo.clearbit.com/salesforce.com",
    company: "Salesforce",
    post: "Cloud Solutions Architect",
    datePosted: "8 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$130/hr",
    location: "Bangalore, India"
  },
  {
    logo: "https://logo.clearbit.com/flipkart.com",
    company: "Flipkart",
    post: "Machine Learning Engineer",
    datePosted: "3 days ago",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$80/hr",
    location: "Bangalore, India"
  }
];

const App = () => {
  return (
    <div className="parent">
      {jobOpenings.map(function(elem, idx) {

        return <div key={idx}>
          <Card company={elem.company} post={elem.post}
        logo={elem.logo} date={elem.datePosted} 
        tag1={elem.tag1} tag2={elem.tag2}
        pay={elem.pay} location={elem.location}/>
        </div>;
      })}
      
    </div>
  )
}

export default App
