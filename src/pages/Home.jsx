import Navbar from "../components/Navbar";
import Testimonials from "../components/Testimonials/Testimonials";
import FAQ from "../components/FAQs/Faqs";
import Blogs from "../components/Blogs/Blogs";
import Footer from "../components/Footer";

import personOne from "../assets/person-pic-1.jpg"
import personTwo from "../assets/person-pic-2.jpg"
import personThree from "../assets/person-pic-3.jpg"
import personFour from "../assets/person-pic-4.jpg"
import personFive from "../assets/person-pic-5.jpg"
import heroImg from "../assets/test.jpg"
import familyHome from "../assets/family-home.jpg"
import kidsHome from "../assets/test-two.jpg"

import pieChart from "../assets/pie-chart.svg"
import dashboard from "../assets/dashboard.svg"
import leaderboard from "../assets/leaderboard.svg"
import profile from "../assets/profile.svg"
import bell from "../assets/bell.svg"
import reward from "../assets/reward.svg"

const Home = () => {
    return (<>
    <Navbar />

    <main className="text-center md:text-left px-13 my-10">
        <div className="block md:flex space-around place-items-top">
            <div className="md:pr-20">
                <h1 className="text-3xl md:text-4xl font-extrabold text-secondary marriweather md:mt-15">Make <span className="text-primary">Family</span> Tasks Fun And Organized</h1>

        <p className="mt-3 text-gray-800 work-sans md:text-[20px]">Say goodbye to chores struggles, with our family task app, parents can easily assign tasks, track progress and reward their kids for their hard work</p>

        <div className="flex mt-3 place-items-center">
            <div className="flex -space-x-2 md:space-x-0">
                <img className="rounded-full h-10 w-10 object-cover border-2 border-white" src={personOne} alt="User's Image" />
                <img className="rounded-full h-10 w-10 object-cover border-2 border-white" src={personTwo} alt="User's Image" />
                <img className="rounded-full h-10 w-10 object-cover border-2 border-white" src={personThree} alt="User's Image" />
                <img className="rounded-full h-10 w-10 object-cover border-2 border-white" src={personFour} alt="User's Image" />
                <img className="rounded-full h-10 w-10 object-cover border-2 border-white" src={personFive} alt="User's Image" />
            </div>

            <p className="text-secondary ml-20 font-bold work-sans md:ml-4">Join 500+ families already using <span className="text-primary">Fam</span><span className="text-secondary">Tasker</span></p>
        </div>

        <button className="bg-primary text-white p-2 px-10 rounded-sm mt-5 work-sans">Get Started</button>
            </div>
            
            <div>
                <img src={heroImg} className="my-3 mt-6 md:w-220" alt="" />
            </div>
        </div>

        <div className="flex justify-center gap-4 mt-10 text-center">
            <div>
                <h3 className="text-2xl md:text-3xl text-primary font-bold mono-trust">12K</h3>
                <p className="text-sm md:text-lg work-sans">Families Joined</p>
            </div>

            <div>
                <h3 className="text-2xl md:text-3xl text-primary font-bold mono-trust">19K</h3>
                <p className="text-sm md:text-lg work-sans">Award Winnings</p>
            </div>

            <div>
                <h3 className="text-2xl md:text-3xl text-primary font-bold mono-trust">24K</h3>
                <p className="text-sm md:text-lg work-sans">Happy Clients</p>
            </div>

            <div>
                <h3 className="text-2xl md:text-3xl text-primary font-bold mono-trust">5K</h3>
                <p className="text-sm md:text-lg work-sans">Reviews</p>
            </div>
        </div>
    </main>

    <section className="text-center bg-secondary text-white p-10">
        <h3 className="font-bold text-2xl md:text-3xl marriweather">Features Our <span className="text-primary">Users</span> Love</h3>

        <p className="my-2 work-sans">Our app is packed with tools designed to simplify family life.</p>

        <div className="grid sm:grid-cols-3">
            <div className="p-5 border bg-white text-gray-800 rounded m-2 grid place-items-center">
                <img src={pieChart} alt="Assign Task Illustration" className="bg-gray-200 p-3 rounded-2xl mb-2" width={80} />
                <h4 className="text-lg font-bold my-2 marriweather">Assign Task</h4>

                <p className="text-[15px] work-sans">Effotless delegate chores to your children with just a few taps.</p>
            </div>

            <div className="p-5 border bg-white text-gray-800 rounded m-2 grid place-items-center">
                 <img src={leaderboard} alt="Track Progress Illustration" className="bg-gray-200 p-3 rounded-2xl mb-2" width={80} />
                <h4 className="text-lg font-bold my-2 marriweather">Track Progress</h4>
                <p className="text-[15px] work-sans">Monitor task completion sttaus and celebrate milestones together.</p>
            </div>

            <div className="p-5 border bg-white text-gray-800 rounded m-2 grid place-items-center">
                 <img src={profile} alt="Custom Profile Illustration" className="bg-gray-200 p-3 rounded-2xl mb-2" width={80} />
                <h4 className="text-lg font-bold my-2 marriweather">Custom Profile</h4>
                <p className="text-[15px] work-sans">Personalize each family member's account with avatar and preference.</p>
            </div>

            <div className="p-5 border bg-white text-gray-800 rounded m-2 grid place-items-center">
                 <img src={bell} alt="Reminders Illustration" className="bg-gray-200 p-3 rounded-2xl mb-2" width={80} />
                <h4 className="text-lg font-bold my-2 marriweather">Reminders</h4>
                <p className="text-[15px] work-sans">Never miss a task with timely reminders for both parents and kids.</p>
            </div>

            <div className="p-5 border bg-white text-gray-800 rounded m-2 grid place-items-center">
                 <img src={dashboard} alt="Family Dashboard Illustration" className="bg-gray-200 p-3 rounded-2xl mb-2" width={80} />
                <h4 className="text-lg font-bold my-2 marriweather">Family Dashboard</h4>
                <p className="text-[15px] work-sans">A shared dashboard showing all tasks assigned and completion status.</p>
            </div>

            <div className="p-5 border bg-white text-gray-800 rounded m-2 grid place-items-center">
                 <img src={reward} alt="Reward System Illustration" className="bg-gray-200 p-3 rounded-2xl mb-2" width={80} />
                <h4 className="text-lg font-bold my-2 marriweather">Reward System</h4>
                <p className="text-[15px] work-sans">Motivate your kids with fun rewards like points, badges or family treats.</p>
            </div>
        </div>
    </section>

    <aside className="">
       <section className="flex flex-col md:flex-row md:items-center md:justify-between p-10 gap-10 md:mt-10">

  <div className="grid place-items-center md:w-1/2">
    <img src={familyHome} alt="Family Picture" className="rounded-sm w-full max-w-md" />
  </div>

  <div className="md:px-0 md:w-1/2 work-sans md:mr-10">
    <h3 className="marriweather text-[20px] md:text-[26px] font-bold text-secondary leading-tight">
      Effortless <span className="text-primary">Family</span> Management For Busy <span className="text-primary">Parents</span>
    </h3>

    <p className="my-2 text-sm md:text-base">
      No more missed deadlines or forgotten chores. Just a simple effective way to manage your family day to day activities.
    </p>

    <h5 className="marriweather text-lg font-bold mt-4">Key Benefits</h5>

    <div className="mt-2 text-sm space-y-2">
      <div className="flex">
        <p className="text-primary pr-3">&#10004;</p>
        <p>Stay organized. Keep track of every family member's task in one place.</p>
      </div>

      <div className="flex">
        <p className="text-primary pr-3">&#10004;</p>
        <p>Save Time. Assign tasks effortlessly, reducing time spent on reminders.</p>
      </div>

      <div className="flex">
        <p className="text-primary pr-3">&#10004;</p>
        <p>Reduce stress. Eliminate confusion and ensure nothing is forgotten.</p>
      </div>
    </div>

    <button className="bg-primary text-white py-1 px-10 mb-10 rounded-sm mt-4 md:mt-6">
      Learn More
    </button>
  </div>

      </section>

       <section className="flex flex-col md:flex-row-reverse md:items-center md:justify-between p-10 gap-10">

  <div className="grid place-items-center md:w-1/2">
    <img src={kidsHome} alt="Kids Picture" className="rounded-sm w-full max-w-md" />
  </div>

  <div className="md:px-0 md:w-1/2 work-sans md:ml-10">
    <h3 className="marriweather text-[20px] md:text-[26px] font-bold text-secondary leading-tight">
      Make <span className="text-primary">Tasks</span> Fun And Rewarding For <span className="text-primary">Kids</span>
    </h3>

    <p className="my-2 text-sm md:text-base">
      Chores don't have to be boring. With the family calendar, kids can manage their tasks, track progress, and earn rewards.
    </p>

    <h5 className="marriweather text-lg font-bold mt-4">Key Benefits</h5>

    <div className="mt-2 text-sm space-y-2">
      <div className="flex">
        <p className="text-primary pr-3">&#10004;</p>
        <p>Fun and engaging — stay motivated with tasks that feel like a game.</p>
      </div>

      <div className="flex">
        <p className="text-primary pr-3">&#10004;</p>
        <p>Reward system — earn points and badges for completing tasks on time.</p>
      </div>

      <div className="flex">
        <p className="text-primary pr-3">&#10004;</p>
        <p>Sense of accomplishment — feel proud of their contribution to the family.</p>
      </div>
    </div>

    <button className="bg-primary text-white py-1 px-10 mb-10 rounded-sm mt-4 md:mt-6">
      Learn More
    </button>
  </div>

</section>

    </aside>

    <article className="bg-secondary py-10 mt-5">
        <h4 className="text-white marriweather text-center text-2xl font-bold px-10 pt-5">What Our <span className="text-primary">Clients</span> Are Saying</h4>

        
    <Testimonials />

    </article>

    <FAQ />

    <Blogs />

    <section className="bg-secondary p-6 md:p-10 m-10 rounded-md text-white">
        <h3 className="marriweather font-bold text-[21px] md:text-[28px]">Join <span className="text-primary">Families</span> Transforming The Way That Stay <span className="text-primary">Organized</span></h3>

        <p className="work-sans my-2 mt-3">Don't wait to bring order and fun to your daily routine.</p>

        <button className="bg-primary p-1 px-8 rounded-md">Get Started</button>
    </section>

    <Footer />
    </>)
}

export default Home;