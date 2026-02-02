const TermsCondition = () => {
  const pdfUrl = "https://drive.google.com/file/d/1_7AeQnMyff63yYG-Le9GTu4xMZ1G18Va/view"; // Replace with your PDF link

  const handleDownloadPDF = () => {
    window.open(pdfUrl, "_blank");
  };

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* Header */}
        <div className="bg-white shadow-md p-6">
          <h1 className="text-md md:text-lg font-bold text-gray-800 mb-4 px-6 py-2 bg-gradient-to-r from-pink-600 to-black text-white text-start">
            Rules and Regulations | Terms and Conditions
          </h1>

          <p className="text-gray-700 leading-relaxed mb-4">
            Welcome to the Nepal School Football League (NSFL) 2026 Season - the next chapter in Nepal's structured school football journey. Building on the momentum and learnings from previous editions, the NSFL 2026 Season continues its commitment to strengthening school-level football through a competitive, organized, and professionally managed league format.
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            More than just a tournament, NSFL serves as a long-term platform to develop franchise-style school football clubs with strong identities on and off the field. Participating schools are encouraged to adopt creative team names and branding that reflect their character and values, fostering team spirit, pride, and community engagement.
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            To support this vision, NSFL's creative media partner <strong>One or Eight Pvt. Ltd.</strong> will assist teams in developing logos and visual assets, helping transform school teams into recognizable football clubs. Official player photoshoots will also be conducted prior to kick off to enhance player visibility and ensure consistent professional presentation across promotional platforms.
          </p>

          <p className="text-gray-700 leading-relaxed">
            We are pleased to have your school participating in the NSFL 2026 Season and appreciate your continued support in advancing grassroots football in Nepal.
          </p>
        </div>

        {/* Rules List */}
        <div className="bg-white shadow-lg rounded-lg p-6 space-y-6">
          
          {/* 1. Registration Payment */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">1. Registration Payment Clarification</h3>
            <ul className="space-y-1 text-gray-700">
              <li><strong>Registration Amount:</strong> NPR 60,000/-</li>
              <li><strong>Refundable Card Deposit:</strong> Rs 10,000/- (deductions will apply for any card penalties)</li>
              <li><strong>Total:</strong> 70,000/-</li>
            </ul>
            <p className="font-semibold mt-3 mb-2">Inclusions:</p>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>Identity Cards</li>
              <li>Participation in the league</li>
              <li>Medical Insurance Coverage</li>
              <li>Team profiles on the NSFL website</li>
              <li>Medals & trophies for winners and runners-up</li>
              <li>Certificates for winners, runners-up, and participating teams</li>
              <li>Individual bottle of water for players & officials during matches</li>
            </ul>
          </div>

          {/* 2. Match Duration */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">2. Match Duration</h3>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li><strong>Qualifier Matches:</strong> 60 minutes (two halves of 30 minutes with a 10-minute halftime)</li>
              <li><strong>League Matches:</strong> 60 minutes (two halves of 30 minutes with a 10-minute halftime)</li>
              <li><strong>Final:</strong> 80 minutes (two halves of 40 minutes with a 10-minute halftime). If drawn after 80 minutes, proceeds to extra time: Two halves of 10 minutes each (total 20 minutes), with no break in between. If still tied, winner decided by penalty shootout.</li>
            </ul>
          </div>

          {/* 3. Points System */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">3. Points System</h3>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li><strong>Win:</strong> 3 points</li>
              <li><strong>Draw:</strong> 1 point</li>
              <li><strong>Loss:</strong> 0 points</li>
            </ul>
          </div>

          {/* 4. Tie-Breaker */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">4. Tie-Breaker Criteria</h3>
            <p className="text-gray-700 mb-2">In case of equal points in the standings, the following criteria will be applied:</p>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>Goal Difference</li>
              <li>Goals Scored</li>
              <li>Goals Conceded</li>
              <li>Red Cards</li>
              <li>Yellow Cards</li>
            </ul>
            <p className="text-gray-600 text-sm mt-2 italic">** If all of the above are equal, the decision shall be made through penalty shootout.</p>
          </div>

          {/* 5. Substitution Policy */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">5. Substitution Policy</h3>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>A maximum of 5 substitutions are allowed per team, per match.</li>
              <li>An additional substitution is permitted in the case of a concussion or serious injury, subject to referee and medical team verification.</li>
              <li>Substitutions can occur during 3 stoppages (excluding halftime).</li>
            </ul>
          </div>

          {/* 6. Disciplinary Regulations */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">6. Disciplinary Regulations</h3>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>For every yellow card, a fine of 500/- NPR will be imposed, and for every red card, a fine of 1000/- NPR will be charged.</li>
              <li><strong>Yellow Card:</strong> Warning.</li>
              <li><strong>Two Yellow Cards in a Match:</strong> Automatic Suspension for the next match.</li>
              <li>Two yellow cards received across the league (in any matches) will result in a one-match suspension, effective from the match following the second yellow card.</li>
              <li><strong>Red Card:</strong> Suspension for the next match.</li>
            </ul>
          </div>

          {/* 7. Team Roster */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">7. Team Roster Requirements</h3>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>Each team must submit a roster with a minimum of 18 and maximum 23 players, along with 4 team officials.</li>
              <li>All players must be current students at the participating school and provide original valid identification.</li>
              <li>Each team is permitted a maximum of 4 officials on the team bench during matches.</li>
            </ul>
          </div>

          {/* 8. Match Kit */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">8. Match Kit Requirements</h3>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>Teams must have Home and Away Kits to prevent color clashes during matches.</li>
              <li>All teams must display the official NSFL logo on the right sleeve of their match jerseys.</li>
              <li>NSFL will provide the logo patches, which must be heat-pressed onto the kits.</li>
              <li>Schools may complete the heat-pressing independently or through Edumart, Sanepa, which offers professional heat-pressing services.</li>
            </ul>
          </div>

          {/* 9. Player Equipment */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">9. Player Equipment and Protocols</h3>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>All jersey numbers must be displayed on the back of the jersey and on the front of the shorts mandatorily.
                <ul className="list-none pl-4 mt-1">
                  <li>- Back of the Jersey: 8 inches</li>
                  <li>- Front of the Shorts: 4 inches</li>
                </ul>
              </li>
              <li>Football boots are strictly compulsory; no other footwear is allowed.</li>
              <li>Shin guards are mandatory for all players.</li>
              <li>On matchday, the home team will be positioned on the left side of the official desk, and the away team will be on the right side.</li>
            </ul>
          </div>

          {/* 10. Adherence */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">10. Adherence to Updated Rules and Code of Conduct</h3>
            <p className="text-gray-700">Schools confirm compliance with all NSFL regulations and Disciplinary Committee decisions.</p>
          </div>

          {/* 11. Player Registration */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">11. Player Registration Guidelines</h3>
            <p className="text-gray-700 mb-2"><strong>Squad limit:</strong> 23 players + 4 staff members (Coach/Manager)</p>
            <p className="text-gray-700 mb-2">Each player must provide:</p>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>School ID Card with photo, principal's seal, and signature.</li>
              <li>National ID/ Citizenship Certificate/ Academic Documents.</li>
            </ul>
          </div>

          {/* 12. Player Eligibility */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">12. Player Eligibility Criteria</h3>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>Only active, full-time students of the participating school are permitted to compete.</li>
              <li>A student shall not be allowed to represent more than one school during the same NSFL season.</li>
              <li>Students must be between 12 and 16 years of age, and born on or after 30th April, 2010 and on or before 30th April, 2014, in line with the Under-16 competition rules.</li>
              <li>In the event of a student migrating from one school to another, eligibility shall be granted only after the admission to the new school has been formally regularized and the student is certified as a bona fide student by the new institution.</li>
            </ul>
          </div>

          {/* 13. Violation */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">13. Violation of Eligibility & Disqualification</h3>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>Ineligible players will be disqualified for the season and barred from participation in the following year.</li>
              <li>Institutions violating eligibility rules may face annulled results, fines, or suspension from future tournaments.</li>
            </ul>
          </div>

          {/* 14. Commitment */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">14. Commitment to League Activities</h3>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>Schools must participate fully in all scheduled league activities, including fixtures draw, photoshoot, and official events.</li>
              <li>Schools confirm compliance with all NSFL regulations and Disciplinary Committee decisions.</li>
            </ul>
          </div>

          {/* 15. Match No Show */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">15. Match No Show and Official Communication Guidelines</h3>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>If a team fails to show up for a scheduled match, the opposing team will be awarded a walkover and a 3–0 victory.</li>
              <li>In the absence of prior communication, the present team must wait for the match commissioner's decision before leaving the field.</li>
              <li>If, for any reason, a team decides not to play an upcoming match, the team shall inform the organizers through an official email or letter, signed by the school principal or the team manager, at least two days prior to the scheduled match.</li>
              <li>Upon receiving valid communication, the opposing team will be notified and will not be required to attend the match.</li>
            </ul>
          </div>

          {/* 16. Protest */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">16. Protest Protocol</h3>
            <p className="text-gray-700 mb-2">Only the participating team representative appointed by the school is allowed to lodge their protest, if any, against any matter other than the decision of the referees/judges:</p>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>Protest shall be submitted by the registered team official in writing on the official letterhead to the organising committee within 2 hours of the conclusion of the match with a protest fee of Rs. 5,000/- (non-refundable).</li>
              <li>The protest received after the prescribed time limit shall not be entertained.</li>
              <li>Team/s leaving the playing field under protest shall be given 1 hour to provide a copy of the required documents and 24 hours to provide the original documents.</li>
              <li>The organiser's decision in the matter of protest shall be final and binding on all the teams and the participants.</li>
            </ul>
          </div>

          {/* 17. Player ID Card */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">17. Player ID Card Requirement</h3>
            <p className="text-gray-700 mb-2">Each player must carry a School ID Card with:</p>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>Photograph of the player.</li>
              <li>Attestation of the photograph under the seal by the Principal of the school. The signatures/seal of the attesting authority must be on the photograph.</li>
              <li>The player(s) not carrying Identity Cards shall not be allowed to participate in the league.</li>
              <li>No player or official will be allowed inside the venue without their NSFL ID.</li>
            </ul>
          </div>

          {/* 18. Team Representation */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">18. Team Representation Requirement</h3>
            <p className="text-gray-700">Every school should be accompanied by a registered team official. Under no circumstances will a team be allowed to participate in the league or enter the venue unless accompanied by a registered school official.</p>
          </div>

          {/* 19. Code of Conduct */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">19. Code of Conduct</h3>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>All players, officials, and institutions are expected to uphold fair play.</li>
              <li>Racial abuse, discriminatory behavior, or match-fixing will result in disqualification and possible legal action.</li>
            </ul>
          </div>

          {/* 20. Health & Safety */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">20. Health & Safety</h3>
            <p className="text-gray-700 mb-2">NSFL will provide basic medical support during matches. Schools are advised to bring a basic first aid kit including:</p>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>Pain relief spray</li>
              <li>Band-aids</li>
              <li>Antiseptic</li>
              <li>Ice packs</li>
            </ul>
            <p className="text-gray-600 text-sm mt-2 italic">This shared responsibility ensures prompt response to minor injuries and enhances player safety overall.</p>
          </div>

          {/* 21. Media Rights */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">21. Media and Photography Rights</h3>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>Participation grants NSFL rights to record and broadcast matches.</li>
              <li>Players may be featured on official media platforms.</li>
            </ul>
          </div>

          {/* 22. Franchise Identity */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">22. Franchise Identity & Branding</h3>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>A club-style identity with a team name and logo.</li>
              <li>One or Eight Pvt. Ltd. can assist in design.</li>
              <li>Player photoshoots will be conducted before the league starts.</li>
            </ul>
          </div>

          {/* 23. Prize Money */}
          <div className="border-b pb-4">
            <h3 className="font-bold text-gray-800 mb-3">23. Prize Money Distribution Policy</h3>
            <p className="text-gray-700 mb-2">Prize money must be split:</p>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              <li>50% to the school</li>
              <li>50% to players and coaching staff</li>
              <li>A breakdown report must be submitted for transparency.</li>
              <li>All participating schools are required to sign an official document acknowledging and agreeing to comply with all rules and regulations of the league.</li>
            </ul>
          </div>

          {/* 24. Closing */}
          <div className="bg-pink-50 p-4 rounded-lg">
            <h3 className="font-bold text-gray-800 mb-3">24. Closing Statement</h3>
            <p className="text-gray-700 mb-3">
              We sincerely thank each participating school for being a part of this landmark initiative. By working together, we can ensure the smooth execution of the Nepal School Football League and inspire a new generation of athletes across the country.
            </p>
            <p className="text-gray-700">
              We look forward to your full support and cooperation in upholding these rules and regulations. Together, we will make this a successful and professional sporting event that contributes meaningfully to the development of youth football through schools in Nepal.
            </p>
          </div>

          {/* Download Button */}
          <div className="flex justify-end mt-6">
            <button
              onClick={handleDownloadPDF}
              className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white text-sm font-medium rounded-lg hover:bg-pink-700 transition-colors shadow-lg"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TermsCondition;  