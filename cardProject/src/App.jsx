import React from 'react'
import Card from './component/Card.jsx'


const App = () => {
  const jobOpenings = [
  {
    id: 1,
    brandLogo: "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/3:2/w_2560%2Cc_limit/google-logo.jpg",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "Frontend Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$72/hr",
    location: "Bengaluru, India",
  },
  {
    id: 2,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVByitatwVy2dZAVZOj2VNNhuoWzNrRZbBOfORmn5nzg&s",
    companyName: "Apple",
    datePosted: "5 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$88/hr",
    location: "Hyderabad, India",
  },
  {
    id: 3,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSn4ZFsQZqoTJLEEUpiGAfSU3L71ulPUIiXPKPFsu4LXqHevWTGbmV9aQw&s=10",
    companyName: "Meta",
    datePosted: "1 week ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$65/hr",
    location: "Mumbai, India",
  },
  {
    id: 4,
    brandLogo: "https://thumbs.dreamstime.com/b/icons-sample-psost-setting-428651105.jpg",
    companyName: "Amazon",
    datePosted: "3 days ago",
    post: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Entry Level",
    pay: "$60/hr",
    location: "Chennai, India",
  },
  {
    id: 5,
    brandLogo: "https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/15844974/netflixlogo.0.0.1466448626.png?quality=90&strip=all&crop=1.2535702951444%2C0%2C97.492859409711%2C100&w=2400",
    companyName: "Netflix",
    datePosted: "2 weeks ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$95/hr",
    location: "Remote",
  },
  {
    id: 6,
    brandLogo: "https://iprsoftwaremedia.com/219/files/202512/692f50633d6332b6efbbc605_nvidia-logo-vert-wht/nvidia-logo-vert-wht_thmb.png",
    companyName: "NVIDIA",
    datePosted: "4 days ago",
    post: "AI Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$84/hr",
    location: "Pune, India",
  },
  {
    id: 7,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQADZnlWkXz8QVaqNfwro6o_YXhhbHYHGJmlCCb_TIciQ&s",
    companyName: "Microsoft",
    datePosted: "10 days ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$90/hr",
    location: "Noida, India",
  },
  {
    id: 8,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9YVZC8aC7RpJqC9ThFC8wlrIXgMj7tKHkjZGash96-uVIZgUv9jaaQws&s=10",
    companyName: "Adobe",
    datePosted: "6 days ago",
    post: "UI/UX Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$70/hr",
    location: "Bengaluru, India",
  },
  {
    id: 9,
    brandLogo: "https://us1.discourse-cdn.com/openai1/original/4X/3/2/1/321a1ba297482d3d4060d114860de1aa5610f8a9.png",
    companyName: "OpenAI",
    datePosted: "8 weeks ago",
    post: "Full Stack Engineer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Remote",
  },
  {
    id: 10,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBJU9zqrwCa9ZKxj8xb6R2wZDDkn67SMeOf9HPd8CfAujzDZJxhq5WJfN1&s=10",
    companyName: "Salesforce",
    datePosted: "12 days ago",
    post: "Platform Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$78/hr",
    location: "Gurugram, India",
  },
];


  return (
    <div>
      <div className='parent'> 
      {jobOpenings.map(function(elem){
        return <Card key={elem.id} data={elem} />
      })}
      </div>

    </div>
  )
}

export default App