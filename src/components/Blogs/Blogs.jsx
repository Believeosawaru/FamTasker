import parentKids from "../../assets/family-home.jpg"
import picTwo from "../../assets/person-pic-2.jpg"
import picThree from "../../assets/person-pic-4.jpg"

const Blogs = () => {

    const blogPosts = [
        {
        img: parentKids,
        title: "5 Fun Ways To Get Kids Excited About Chores",
        desc: "Tired of nagging? Discover new ways to make chores feel  like a game."
    },
    {
        img: picTwo,
        title: "How To Teach Responsibility Through Tasks",
        desc: "Simple household tasks can help kids build lifelong responsibility."
    },
    {
        img: picThree,
        title: "Best Rewards Ideas For Kids Of All Ages",
        desc: "Check out top-20 reward ideas from a recent survey."
    }    
    ]


    return (
        <>
        <h3 className="text-secondary marriweather text-2xl md:text-3xl text-center font-bold my-3 mt-15">Our <span className="text-primary">Blogs</span> And <span className="text-primary">Articles</span></h3>

        <div className="grid md:grid-cols-3 p-10">
            {
                blogPosts.map((post, i) => (
                <div key={i} className="md:mx-5">
                <img src={post.img} alt="" className="rounded-lg" />

                <h3 className="text-secondary font-bold text-lg marriweather my-2">{post.title}</h3>

                <p className="text-medium work-sans">{post.desc}</p>

                <button className="text-primary work-sans font-medium mb-7 mt-1">Learn more</button>
            </div>
                ))
            }
        </div>
        </>
    )
}

export default Blogs