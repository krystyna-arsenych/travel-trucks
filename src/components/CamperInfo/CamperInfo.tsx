'use client'

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getCamperById } from "@/src/lib/api";

export default function CamperInfo() {
    const { camperId } = useParams<{ camperId: string }>()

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
            {data && <div><h1>{data.name}</h1>
                <div>
                <p>{data.rating} ({data.totalReviews} Reviews)</p>
                    <p>{data.location}</p>
                </div>
                <h2>€{data.price.toFixed(2)}</h2>
                <p>{data.description}</p>
                <h2>Vehicle details</h2>
                <ul><li>{data.transmission}</li>
                        {data.amenities.map((item) => (
                            <li key={item}>{item}</li>
                    ))}
                    <li>{data.engine}</li>
                    </ul>
                <ul><li>Form {data.form}</li>
                    <li>Length {data.length}</li>
                    <li>Width {data.width}</li>
                    <li>Height {data.height}</li>
                    <li>Tank {data.tank}</li>
                    <li>Consumption {data.consumption}</li></ul>
            </div>}
        </>
    )  
}