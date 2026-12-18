

import type { Camper } from "@/src/types/camper"
import Image from "next/image"
import Link from "next/link"
import { formLabels, capitalize } from "@/src/lib/labels"
import css from './CamperCard.module.css'
import { FaStar } from "react-icons/fa";
import { FaGasPump } from "react-icons/fa";
import { FaCarAlt } from "react-icons/fa";
import { BsDiagram3 } from "react-icons/bs";
import { CiMap } from "react-icons/ci";

interface CamperProps{
    camper: Camper
}

export default function CamperCard({camper}: CamperProps) {
    return (
        <li className={css.card}>
            <Image className={css.image} src={camper.coverImage} alt={camper.name} width={219} height={240}/>
            <div className={css.container}>
                <div className={css.header}>
                <h2 className={css.title}>{camper.name}</h2>
            <p className={css.text}>€{ camper.price.toFixed(2)}</p>
                </div>
                <div className={css.infoContainer}>
                    <p className={css.ratingLocation}>
                        <FaStar className={ css.star } /> {camper.rating} ({camper.totalReviews} Reviews)</p>
                    <p className={css.ratingLocation}><CiMap/>{camper.location}</p>
                </div>
            <p className={css.desc}>{camper.description}</p>
            <ul className={css.infoList}>
                    <li className={css.item}><FaGasPump className={ css.gasIcon } />{capitalize(camper.engine)}</li>
            <li className={css.item}><BsDiagram3/>{capitalize(camper.transmission)}</li>
            <li className={css.item}><FaCarAlt/>{formLabels[camper.form]}</li></ul>
            
                <Link className={css.link} href={`/catalog/${camper.id}`} target="_blank" rel="noopener noreferrer">Show more</Link>
            </div>
        </li>
    )
}