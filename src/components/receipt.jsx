function Receipt({name, email, address, phone}){
    return(
        <section>
            <div>
                <p>Name:{name}</p>
                <p>Email:{email}</p>
                <p>Residential Address: {address}</p>
                <p>Phone Number: {phone}</p>
            </div>
        </section>
    )
}

export default Receipt