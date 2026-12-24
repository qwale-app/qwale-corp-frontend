import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Link } from 'react-router-dom'

import { QwaleIcon, TwitterIcon, LinkedinIcon, GithubIcon } from './Icons'

const TeamCard = ({card}) => {
    const {name, description, socials, position, img} = card
    const fallback = name.match(/\w+/g).map(s => s[0]).join('').toUpperCase()

    return(
        <Card className="max-w-[24rem] mx-auto">
            <Avatar className="flex flex-col w-14 h-14 mt-5 ml-5">
                <AvatarImage src={img || `https://api.dicebear.com/7.x/lorelei/svg?seed=${encodeURIComponent(name)}&backgroundColor=e0e0e0`} />
                <AvatarFallback>{fallback}</AvatarFallback>
            </Avatar>
            <CardHeader>
                <CardTitle className="line-clamp-1 font-outfit">{name}</CardTitle>
                <CardDescription>{position}</CardDescription>
                <div className="pt-3 flex flex-row">
                    {(socials && socials.qwale) && <Link to={`https://qwale.app/u/${socials.qwale}`}><QwaleIcon className="h-6 fill-muted-foreground hover:fill-card-foreground transition-colors mr-1" /></Link>}
                    {(socials && socials.twitter) && <Link to={`https://twitter.com/${socials.twitter}`}><TwitterIcon className="h-6 fill-muted-foreground hover:fill-card-foreground transition-colors mr-1" /></Link>}
                    {(socials && socials.linkedin) && <Link to={`https://www.linkedin.com/in/${socials.linkedin}`}><LinkedinIcon className="h-6 fill-muted-foreground hover:fill-card-foreground transition-colors mr-1" /></Link>}
                    {(socials && socials.github) && <Link to={`https://github.com/${socials.github}`}><GithubIcon className="h-6 fill-muted-foreground hover:fill-card-foreground transition-colors mr-1" /></Link>}
                </div>
            </CardHeader>
            <CardContent>
                <p className="line-clamp-2">{description}</p>
            </CardContent>
        </Card>
    )
}

export default TeamCard
