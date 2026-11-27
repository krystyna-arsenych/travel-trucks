import CamperInfo from "@/src/components/CamperInfo/CamperInfo"
import Reviews from "@/src/components/Reviews/Reviews"
import BookingForm from "@/src/components/BookingForm/BookingForm"

export default function CamperPage() {
    return (
        <>
            <CamperInfo />
            <Reviews/>
            <BookingForm/>
        </>
    )
    
}