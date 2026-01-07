import PeronsToFollow from "../../components/PeronsToFollow";



export default function SideBarRightPeople() {
  
  return (
    <div className="border-t">
      <h1 className="text-2xl font-bold p-2 pl-5">Follow </h1>
      <ul className="p-2">
        <PeronsToFollow img={"images/face-1.png"} name={"Khalid Alhadi"} skill={"Web Developer"} /> 
        <PeronsToFollow img={"images/face-2.png"} name={"Ahmad Alamary"} skill={"AI"} /> 
        <PeronsToFollow img={"images/face-3.png"} name={"Alia Almhasiny"} skill={"Data Anaysis"} /> 
        <PeronsToFollow img={"images/face-4.png"} name={"Mohamad"} skill={"Mobil Developer"} /> 
        <PeronsToFollow img={"images/face-5.png"} name={"Ali Alhadi"} skill={"Web Developer"} /> 
      </ul>
    </div>
  )
}
