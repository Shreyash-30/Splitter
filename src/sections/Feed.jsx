import FeedCard from "../components/FeedCard.jsx";
import rating from "../assets/rating.png";

export default function Feed() {
  return (
    <>
      <section
        className=" w-full min-h-screen
      bg-[#377DF5]
      flex flex-col gap-6
      px-4 md:px-12"
      >
        <div className="flex justify-center mt-5">
          <h2 className="font-pt-serif-bold text-[#FFFFFF] leading-tight ">
            <span className="block text-4xl md:text-6xl mt-10  ">
              Trusted by 17 million people
            </span>
            <span className="block text-4xl md:text-6xl  text-center">
              across the world
            </span>
          </h2>
        </div>

        <div className=" flex-1 p-4 mb-2 justify-center items-center ">
          <div
            className=" grid
    grid-cols-1
    sm:grid-cols-3
    md:grid-cols-3
    gap-4 justify-center py-4 "
          >
            <FeedCard
              description="4.8 in the App Store"
              imageUrl="https://img.icons8.com/ios-filled/50/rating.png"
            />
            <FeedCard
              description="“Those apps that change our lives.”"
              imageUrl="https://framerusercontent.com/images/3UO63TA8JAJAA0R9p2GExWxhk.png?scale-down-to=1024&width=1431&height=357"
            />
            <FeedCard
              description="“A perfect app to organize expenses”"
              imageUrl="https://framerusercontent.com/images/MMXuxasHE7xs48kp74TokVyqek8.png?scale-down-to=1024&width=1420&height=339"
            />
          </div>
        </div>
      </section>
    </>
  );
}
