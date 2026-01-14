import { useState } from "react";
import CreateGroup from "../components/CreateGroup";
import GroupList from "../components/GroupList";
import TripDetails from "../components/TripDetails";

export default function Trip() {
  const [title, setTitle] = useState("");
  const [members, setMembers] = useState([]);
  const [display, setDisplay] = useState(false);
  const [trips, setTrips] = useState([]);
  const [tripList, setTripList] = useState(true);
  const [tripDetails, setTripDetails] = useState(null);

  function handleAddTrip() {
    setTrips(prev => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title,
        members,
        expenses: []
      }
    ]);
  }

  function addExpenseToTrip(tripId, expense) {
    setTrips(prev =>
      prev.map(trip =>
        trip.id === tripId
          ? { ...trip, expenses: [...trip.expenses, expense] }
          : trip
      )
    );

    setTripDetails(prev =>
      prev && prev.id === tripId
        ? { ...prev, expenses: [...prev.expenses, expense] }
        : prev
    );
  }

  return (
    <>
      <section className="grid grid-cols-12 bg-black min-h-screen">

        <div className="col-span-4">
          <GroupList
            trips={trips}
            setTripList={setTripList}
            setTripDetails={setTripDetails}
          />

          {tripList && (
            <button
              className="bg-blue-500 text-white p-2 m-4"
              onClick={() => setDisplay(true)}
            >
              Go to Create Group
            </button>
          )}
        </div>

        <div className="col-span-8">
          {!tripList && tripDetails && (
            <TripDetails
              trip={tripDetails}
              onAddExpense={addExpenseToTrip}
            />
          )}
        </div>
      </section>

      <CreateGroup
        setTitle={setTitle}
        members={members}
        setMembers={setMembers}
        setDisplay={setDisplay}
        display={display}
        handleAddTrip={handleAddTrip}
      />
    </>
  );
}
