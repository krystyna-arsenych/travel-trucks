'use client'

import { useParams } from "next/navigation"
import { useMutation } from "@tanstack/react-query"
import { postBookingForm } from "@/src/lib/api"
import type { Booking } from "@/src/types/camper"

export default function BookingForm() {
    const { camperId } = useParams<{ camperId: string }>()

    const { mutate, isPending, isSuccess, isError, data } = useMutation({
        mutationFn: async (values: Booking) => {
            const res = await postBookingForm(camperId, values)
            return res.data
        }
    })
    const handleSubmit = (e:React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        const form = e.currentTarget
        const formData = new FormData(form)
        const name = String(formData.get('name')?? "")
        const email = String(formData.get('email') ?? "")

        mutate({ name, email },
            { onSuccess: () => form.reset() })
        
    }
   
    return (
        <form onSubmit={handleSubmit}>
            <h2>Book your campervan now</h2>
            <p>Stay connected! We are always ready to help you.</p>
            <input type="text" name="name" required placeholder="Name*"/>
            <input type="email" name="email" required placeholder="Email*"/>
            <button type="submit" disabled={isPending}>Send</button>
            {isSuccess && data && <p>{data.message}</p>}
            {isError && <p>Something went wrong. Please try again.</p>}
        </form>
    )
}