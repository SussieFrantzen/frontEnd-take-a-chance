import "../../css/Stylesheet.css";
import takeAChanceText from "./TakeAChanceText";
export default function TakeAChance() {
    return (
        <div >
            <div className="page-container">
                <div className="box">
                    <h1 className="text-content">{takeAChanceText.title}</h1>

                    <p className="text-content">
                        {takeAChanceText.description}
                    </p>

                    <h2 className="text-content">
                        {takeAChanceText.introductionTitle}
                    </h2>

                    <p className="text-content">
                        {takeAChanceText.introduction}
                    </p>

                </div>
            </div>
        </div>
    );
}