'use client'

import { useQuery } from "@tanstack/react-query"
import { useParams } from "next/navigation"
import { getReviews } from "@/src/lib/api"

export default function Reviews() {
    const {camperId} = useParams<{camperId: string}>()
    const { data, isError, isLoading } = useQuery({
        queryKey: ['reviews', camperId],
        queryFn: async () => {
            const res = await getReviews(camperId)
            return res.data
        }
    })

    return (
        <>
            {isLoading&&<p>Loading</p>}
            {isError && <p>Error</p>}
            {data && <div>
                <h2>Reviews</h2>
                <ul>{data.map((item) => (<li key={item.id}>
                    <p>{item.reviewer_name}</p>
                    <p>{item.reviewer_rating}</p>
                    <p>{item.comment}</p></li>))}</ul>
                
            </div>}
        </>
    )
}