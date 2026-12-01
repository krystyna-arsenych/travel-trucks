
import type { Camper } from "@/src/types/camper"
import Image from "next/image"
import Link from "next/link"
import { formLabels, capitalize } from "@/src/lib/labels"

interface CamperProps{
    camper: Camper
}

export default function CamperCard({camper}: CamperProps) {
    return (
        <li>
            <Image src={camper.coverImage} alt={camper.name} width={300} height={300}></Image>
            <h2>{camper.name}</h2>
            <p>{ camper.price}</p>
            <p>{camper.rating}</p>
            <p>{ camper.totalReviews}</p>
            <p>{camper.location}</p>
            <p>{camper.description}</p>
            <p>{capitalize(camper.engine)}</p>
            <p>{capitalize(camper.transmission)}</p>
            <p>{formLabels[camper.form]}</p>
                <Link href={`/catalog/${camper.id}`} target="_blank" rel="noopener noreferrer">Show more</Link>
            </li>
    )
}