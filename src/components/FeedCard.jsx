export default function FeedCard({  description, imageUrl }) {
    return (
        <>
       <div className="border border-black w-96 h-60 border-radius-4xl bg-white border-white shadow-lg flex flex-col justify-start p-2 gap-2">
        <img src={imageUrl} alt="" className="w-full object-contain h-36" />
        <p className="font-pt-serif-bold text-[30px] text-center  text-black">{description}</p>
       </div>
        </>
    )
}