import Image from "next/image";
import COUNTRY_LIST from "./countries.json";

export default function SubmitPage() {
  return (
    <div className="public flex flex-col">
      {/* Hero section */}
      <div className="h-[512px] flex flex-col justify-center items-center bg-hero-img p-4">
        <div className="max-w-[768px] flex flex-col gap-10">
          <Image
            src={"/images/alma-logo.svg"}
            alt="alma"
            width={60}
            height={8}
          />
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold whitespace-normal md:whitespace-pre">
            {`Get An Assessment\nOf Your Immigration Case`}
          </h1>
        </div>
      </div>
      <form action="/submitted">
        <div className="flex flex-col items-center gap-16 text-center max-w-3xl py-16 px-16 mx-auto">
          {/* Visa Options section */}
          <div className="flex flex-col items-center gap-16">
            <div className="flex flex-col gap-4 items-center">
              <Image src="/images/info.png" alt="" width={80} height={80} />
              <h2 className="text-3xl font-bold">
                Want to understand your viso options?
              </h2>
              <h3 className="text-xl font-bold">
                Submit the form below and our team of experienced attorneys will
                review your information and send a preliminary assessment of
                your case based on your goals.
              </h3>
            </div>
            <div className="flex flex-col items-center gap-4 w-md">
              <input type="text" placeholder="First Name" required />
              <input type="text" placeholder="Last Name" required />
              <input type="text" placeholder="Email" required />
              <select required>
                <option value="">Country of Citizenship</option>
                {COUNTRY_LIST.map((country) => (
                  <option key={country.code} value={country.code}>
                    {country.name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="LinkedIn / Personal Website URL"
                required
              />
              <input type="file" placeholder="Select a resume" required />
            </div>
          </div>
          {/* Visa categories of interest section */}
          <div className="flex flex-col items-center gap-16">
            <div className="flex flex-col gap-4 items-center w-md">
              <Image src="/images/dice.png" alt="" width={80} height={80} />
              <h2 className="text-3xl font-bold">
                Visa categories of interest?
              </h2>
              <ul className="flex flex-col w-full gap-2 items-start">
                {["O-1", "EB-1A", "EB-2 NIW", "I don't know"].map((item) => (
                  <li key={item} className="flex items-center">
                    <input
                      id={item}
                      type="checkbox"
                      className="mr-2 leading-0"
                    />
                    <label htmlFor={item}>{item}</label>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {/* How can we help you section */}
          <div className="flex flex-col items-center gap-16">
            <div className="flex flex-col gap-4 items-center w-md">
              <Image src="/images/heart.png" alt="" width={80} height={80} />
              <h2 className="text-3xl font-bold">How can we help you?</h2>
              <textarea
                className="h-48"
                placeholder="What is your current status and when does it expire? What is yoru past immigration history? Are you looking for long-term permanent residency or short-term employment visa or both? Are there any timeline considerations?"
                required
              />
            </div>
          </div>
          {/* Submit button */}
          <div className="flex flex-col w-md">
            <button type="submit" className="form">
              Submit
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
