import { useState } from "react";

export default function CreateGroup({
  setTitle,
  members,
  setMembers,
  setDisplay,
  display,
  
  handleAddTrip,

}) {
  const [addMember, setAddMember] = useState(false);
  const [memberInput, setMemberInput] = useState("");

  if (!display) return null;

  function addMemberHandler() {
    if (!memberInput.trim()) return;

    setMembers(prev => [...prev, memberInput.trim()]);

    setMemberInput("");
    
  }

  return (
    <div className="w-full min-h-screen flex flex-col gap-6 items-center p-6 bg-black">

      {/* Group Title */}
      <div className="flex flex-col">
        <label className="text-white text-lg mb-2">Group Title</label>
        <input
          className="p-2 w-72 rounded-md border border-gray-400 bg-black text-white"
          placeholder="Enter Group Title"
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      {/* Members */}
      <div className="flex flex-col gap-3 w-72">
        <label className="text-white text-lg">Participants</label>

        {/* Members List */}
        {members.length > 0 && (
          <div className=" p-2 flex flex-col gap-2 text-white">
            {members.map((m, i) => (
              <span key={i}>• {m}</span>
            ))}
          </div>
        )}

       
          <input
            autoFocus
            className="p-2 rounded-md border border-gray-400 bg-black text-white"
            placeholder={`${addMember? "Your name": "Participant Name"}`}
            value={memberInput}
            onChange={(e) => setMemberInput(e.target.value)}
          
          />
        

       <AddMember onAdd={addMemberHandler} />
       
       

        
        
      </div>

      {/* Create Group */}
      <button
        type="button"
        className="bg-green-600 text-white p-2 rounded-md w-72"
        onClick={() => {
          
          setDisplay(false);
          setMembers([]);   
       
          handleAddTrip(); 
        }}
      >
        Create Group
      </button>
    </div>
  );
}


function AddMember({onAdd} ){
  return(
    <>
      <button
            type="button"
            className="bg-blue-600 text-white p-2 rounded-md"
            onClick={onAdd}

            
          >
            Add Member
          </button>
    </>
    
  )

}