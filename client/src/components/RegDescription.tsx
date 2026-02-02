import Button from "./Button";

const RegDescription = () => {
    const handleDownloadBooklet = () => {
        window.open("https://drive.google.com/file/d/1Wbu7BAQk20R5yj25wUnZSaDu9DG8NOIz/view?usp=sharing", "_blank");
    };

    return (
        <>
          <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 space-y-14">
      
          {/* Header */}
          <div className="bg-white shadow-md  p-6 ">
            <h1 className="text-md md:text-lg font-bold   text-gray-800 mb-4 px-6 py-2 bg-gradient-to-r from-pink-600 to-black text-white text-start">
              NSFL 2026 Registration Overview
            </h1>

      
            <p className="text-gray-700 leading-relaxed">
              Registration is now open for <strong>15 school teams</strong> inside
              Kathmandu Valley for the upcoming{" "}
              <strong>Nepal School Football League (NSFL) 2026 Season</strong>.
            </p>
      
            <div className="mt-4 p-4 bg-red-50 border-l-4 border-red-500 rounded">
              <p className="text-sm text-red-700">
                <strong>Note:</strong> The NSFL 2025 Champions will automatically
                qualify and retain their position in the league.
              </p>
            </div>
      
            <p className="text-xl font-semibold mt-6 text-pink-900">
              16 Teams. One League. Endless Glory.
            </p>
          </div>
      
          {/* Eligibility */}
          <div className="bg-white shadow-lg rounded-lg p-6">
            <h2 className="text-md md:text-lg font-bold mb-6 text-gray-800 uppercase border-b-2 border-pink-500 pb-3">
              Eligibility & Key Information
            </h2>
      
            <ul className="grid gap-2 text-gray-700">
              <li className="flex items-start gap-3 p-2 bg-gray-50 rounded-lg hover:bg-pink-50 transition-colors">
                <span><strong>Age Category:</strong> Under 16 (U-16)</span>
              </li>
              <li className="flex items-start gap-3 p-2 bg-gray-50 rounded-lg hover:bg-pink-50 transition-colors">
                <span><strong>Team Registration Deadline:</strong> 28th Feb, 2026</span>
              </li>
              <li className="flex items-start gap-3 p-2 bg-gray-50 rounded-lg hover:bg-pink-50 transition-colors">
                <span><strong>Players & Officials Registration Deadline:</strong> 30th March, 2026</span>
              </li>
              <li className="flex items-start gap-3 p-2 bg-gray-50 rounded-lg hover:bg-pink-50 transition-colors">
                <span>
                  <strong>Player Eligibility:</strong> <span>Born on or after <strong>30th April, 2010</strong></span><span>    &nbsp;| &nbsp;   Born on or before <strong>30th April, 2014</strong></span>


               
                </span>
              </li>
              <li className="flex items-start gap-3 p-2 bg-gray-50 rounded-lg hover:bg-pink-50 transition-colors">
                <span>
                  <strong>Squad:</strong> Minimum 18 players | Maximum 23 players | 4 Officials
                </span>
              </li>
              <li className="flex items-start gap-3 p-2 bg-gray-50 rounded-lg hover:bg-pink-50 transition-colors">
                <span><strong>Qualifiers Start:</strong> 9th May, 2026</span>
              </li>
              <li className="flex items-start gap-3 p-2 bg-gray-50 rounded-lg hover:bg-pink-50 transition-colors">
                <span><strong>League Start:</strong> 6th June, 2026</span>
              </li>
            </ul>
          </div>
      
          {/* Payment */}
          <div className="bg-white shadow-md  p-6 ">
            <h2 className="text-xl font-semibold mb-6 text-gray-800 uppercase">
              Payment Details
            </h2>
      
            <div className="space-y-6 text-gray-700">
              <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded">
                <strong>Registration Fee:</strong> NPR 60,000/-
              </div>
      
              <div className="p-4 bg-yellow-50 border-l-4 border-yellow-500 rounded">
                <strong>Cards Deposit:</strong> NPR 10,000/- (deductions will apply for any card penalties)
           

              </div>
              <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded">
                <strong>Total Deposit:</strong> NPR 70,000/- 
              </div>

      
              <div>
                <h3 className="font-semibold mb-3">Inclusions</h3>
                <ul className="list-disc pl-6 space-y-2">
                <li>Identity Cards.</li>
                <li>Participation in the league</li>
                  <li>Medical Insurance Coverage</li>
                  <li>Team profiles on the NSFL website</li>
                  <li>Medals & trophies for winners and runners-up</li>
                  <li>Certificates for winners, runners-up, and participating teams.
                  </li>
                  <li>Individual bottle of water for players & officials during matches.</li>
                </ul>
              </div>
            </div>
          </div>
      
          {/* CTA */}
          <div className="text-center">
            <Button title="Download NSFL Brochure" onClick={handleDownloadBooklet} />
          </div>
        </div>
      </section>
        </>
      
 
     
      
    );
  };
  
export default RegDescription;
  