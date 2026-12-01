'use client'

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { getCamperById } from "@/src/lib/api";
import Image from "next/image";
import { formLabels, capitalize } from "@/src/lib/labels";

export default function CamperInfo() {
    const { camperId } = useParams<{ camperId: string }>()
    const [image, setImage] = useState(0)

    const { data, isError, isLoading } = useQuery({
        queryKey: ['camper', camperId],
        queryFn: async () => {
            const res = await getCamperById(camperId)
            return res.data
        }
    })

    return (
        <>
            {isLoading && <p>Loading</p>}
            {isError && <p>Error</p>}
            
            {data && <div>
                <div>
                    <Image src={data.gallery[image].original} alt={data.name} width={638} height={505}/>
                    <ul> {data.gallery.map((item, index) => (<li key={item.id}>
                       <button type="button" onClick = {()=>setImage(index)}> <Image src={item.thumb} alt={data.name} width={136} height={144} /></button></li>))}
                    </ul>
                </div>
                <h1>{data.name}</h1>
                <div>
                <p>{data.rating} ({data.totalReviews} Reviews)</p>
                    <p>{data.location}</p>
                </div>
                <h2>€{data.price.toFixed(2)}</h2>
                <p>{data.description}</p>
                <h2>Vehicle details</h2>
                <ul><li>{capitalize(data.transmission)}</li>
                        {data.amenities.map((item) => (
                            <li key={item}>{capitalize(item)}</li>
                    ))}
                    <li>{capitalize(data.engine)}</li>
                    </ul>
                <ul><li>Form: {formLabels[data.form] ?? data.form}</li>
                    <li>Length: {data.length}</li>
                    <li>Width: {data.width}</li>
                    <li>Height: {data.height}</li>
                    <li>Tank: {data.tank}</li>
                    <li>Consumption: {data.consumption}</li></ul>
            </div>}
        </>
    )  
}