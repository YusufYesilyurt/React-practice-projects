import "./app.css";
import usePageBottom from "./usePageBottom";

function App() {
  const bottom = usePageBottom();
  console.log("bottom::", bottom);
  let arr = [];
  for (let i = 0; i < 100; i++) {
    arr.push(`${i}`);
  }
  return (
    <>
      <div className="App">
        <h2>Sayfanın altına ulaşıp ulaşılmadığını kontrol ediyoruz</h2>

        <div className="numbers">
          {arr.map((num, index) => (
            <h3 key={index}>{num}</h3>
          ))}
        </div>

        <h4 className="bottom">
          {bottom ? "Sayfanın altına ulaşıldı" : "Sayfanın altına daha var"}
        </h4>
      </div>
    </>
  );
}

export default App;
