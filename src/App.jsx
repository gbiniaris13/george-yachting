import "./App.css";

function App() {
  return (
    <>
      <div className="bg-black min-h-screen">
        <div className="min-h-[calc(100dvh-192px)] flex flex-col items-center justify-center p-4">
          <div className="text-center text-white pb-8">
            <span className="block the text-xs">THE</span>
            <span className="block george-yachts text-2xl">GEORGE YACHTS</span>
            <span className="block the text-xs">YACHT BROKERAGE</span>
          </div>
          <p className="text-white py-4">Luxury Yacht Charters & Sales</p>
          <p className="text-white text-center max-w-sm mx-auto">
            Our website is currently under update - we are enhancing your
            experience and elevating our digital presence. Based in Greece,
            George Yachts serves discerning clients with discretion,
            professionalism, and trusted international standards. The upgraded
            platform will soon reflect the full scope of our services.
          </p>

          <div className="flex flex-col items-center justify-start">
            <p className="underline text-white pt-4">
              For direct inquiries and availability:
            </p>
            <p className=" text-white">
              📞 Greece: +30 6970 380 999<br></br>📞 UK: +44 20 3769 2707
              <br></br>
              📞 USA (WhatsApp): +1 796 798 8798<br></br>✉️ Email:
              george@georgeyachts.com
            </p>
          </div>
          <p className="text-white text-center italic pt-8 max-w-sm mx-auto">
            George Yachts where luxury meets trust and “filotimon”, across
            Greece and the Mediterranean.
          </p>
        </div>
      </div>
    </>
  );
}

export default App;
