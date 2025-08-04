import { useEffect, useState } from "react";

export default function Agents() {
    const [agents, setAgents] = useState([]);

    useEffect(()=>{
        fetch('api/agents')
        .then(res => res.json())
        .then(data =>{
            setAgents(data);
            console.log("Agents fetched:", data);
        })
    }, []);


  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Meet Our Agents</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {agents.map(agent => (
          <div key={agent.id} className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center">
            <img
              src={
                require('../images/' + (agent.image ))
              }
              alt={agent.image}
              className="w-24 h-24 rounded-full object-cover mb-4 shadow"
            />
            <h2 className="text-xl font-semibold text-gray-700">{agent.name}</h2>
            <p className="text-sm text-gray-500 mb-3">{agent.title}</p>
            <div className="text-sm text-center mb-4">
              <p>{agent.phone}</p>
              <p>{agent.email}</p>
            </div>
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full text-sm">
              Contact Agent
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}