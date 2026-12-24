import TeamList from './TeamList'
import TEAM_DATA from '../team'

import { useEffect } from 'react'

const Team = () => {
    useEffect(() => {
        document.title = "Qwale | Team"
    }, [])

    return(
        <>
            <div className="my-auto">
                <div className="flex flex-col mt-20">
                    <h2 className="text-foreground text-4xl sm:text-6xl font-outfit font-semibold text-center mb-4 sm:mt-12 mx-4">Meet our team</h2>
                </div>
            </div>

            <TeamList cards={TEAM_DATA} />
        </>
    )
}

export default Team
