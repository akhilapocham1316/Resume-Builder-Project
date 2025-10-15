import React, { useEffect, useState } from 'react'

const Booking = () => {

    const initialBookingList = [
        {
            name: 'john',
            mobileNo: 9999988888,
            seatNo: "A1",
            isFavorite: false,
        },
        {
            name: 'tanu',
            mobileNo: 8888899999,
            seatNo: "A2",
            isFavorite: true,
        },
        {
            name: 'shannu',
            mobileNo: 9988999888,
            seatNo: "A3",
            isFavorite: false,
        },
        {
            name: 'vishu',
            mobileNo: 9998889988,
            seatNo: "B1",
            isFavorite: false,
        },
        {
            name: 'sara',
            mobileNo: 8998899988,
            seatNo: "B2",
            isFavorite: false,
        },
        {
            name: 'veera',
            mobileNo: 8899989988,
            seatNo: "B3",
            isFavorite: false,
        }
    ]

    const [bookingList, setBookingList] = useState(
        () => JSON.parse(localStorage.getItem('bookingList')) || initialBookingList
    );

    useEffect(() => {
        localStorage.setItem('bookingList', JSON.stringify(bookingList))
    }, [bookingList])

    // const handleClick = (seatNo) => {
    //     const updatedBookingList = BookingList.map((seat) => {
    //         if (seat.seatNo === seatNo) {
    //             return { ...seat, isFavorite: !seat.isFavorite };
    //         }
    //         return seat;
    //     })
    //     setBookingList(updatedBookingList);
    //     console.log(updatedBookingList)
    // }

    const handleSeatClick = (index) => {
        const updatedList = [...bookingList];
        updatedList[index].isFavorite = !updatedList[index].isFavorite;
        setBookingList(updatedList);
        console.log(updatedList[index].isFavorite)
    };

    return (
        <div className='p-box'>
            {/* {BookingList.map((seat) => (
                <div key={seat.seatNo}>
                    <h5
                        className={`box ${seat.isFavorite ? 'favorite' : ''}`}
                        onClick={() => handleClick(seat.seatNo)}
                    >
                        {seat.seatNo}
                    </h5>
                </div>
            ))} */}

            {bookingList.map((eachSeat, index) => (
                <div key={eachSeat.seatNo}>
                    <h5
                        className={`box ${eachSeat.isFavorite ? 'favorite' : ''}`}
                        onClick={() => handleSeatClick(index)}
                    >
                        {eachSeat.seatNo}
                    </h5>
                </div>
            ))}
        </div>
    )
}

export default Booking