import { faInfoCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, Tooltip } from "recharts"

const ReviewAnalysis = (props) => {
    const { reviewAnalysis } = props;

    if (!reviewAnalysis || !reviewAnalysis.length) {
        return (
            <>
                <p>No reviews to analyse</p>
            </>
        )
    }

    return (
        <div className="h-full px-2 flex flex-wrap justify-center overflow-y-scroll overflow-x-hidden">
            <div className="review-analysis_title flex gap-2">
                <p className="text-2xl">Review Analysis</p>
                <div className="flex flex-wrap items-center text-sm review-analysis_tooltip">
                    <FontAwesomeIcon icon={faInfoCircle} />
                    <span className="tooltiptext">Review analysis of all the nearby restaurants</span>
                </div>
            </div>
            {
                reviewAnalysis.map((location, idx) => {
                    const scores = Object.entries(location.overall_scores)
                        .filter(([_, score]) => score !== 0)
                        .map(([quality, score]) => {
                            const scaledScore = ((score - -1) / (1 - (-1))) * 10; // data normalization (min-max) [0-1]

                            return {
                                quality,
                                score: (scaledScore).toFixed(2)
                            };
                        });

                    return (
                        <div key={idx} className="w-full flex flex-wrap gap-4 rounded-md bg-gray-100 p-2 my-2">
                            <p className="w-full text-xl">{location.name}</p>

                            <div className="w-full text-sm flex flex-wrap justify-center">
                                <RadarChart outerRadius={90} width={400} height={250} data={scores}>
                                    <PolarGrid />
                                    <PolarAngleAxis dataKey="quality" />
                                    <PolarRadiusAxis angle={30} domain={[0, 10]} />
                                    <Radar name={location.name} dataKey="score" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                                    <Tooltip />
                                </RadarChart>
                            </div>

                            {
                                (!!location.top_words && (location.top_words.length !== 0))
                                ?
                                    <div className="w-full flex flex-wrap gap-2">
                                        <p className="w-full underline">Top used words in reviews</p>
                                        {
                                            location.top_words?.map((word, idx) => (
                                                <div key={idx} className="px-2 py-1 text-white text-sm bg-gray-400 rounded-sm">{word}</div>
                                            ))
                                        }
                                    </div>
                                :   <></>
                            }

                        </div>
                    )
                })
            }
        </div>
    )
}

export default ReviewAnalysis