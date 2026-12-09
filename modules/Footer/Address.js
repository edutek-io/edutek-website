import React from 'react'

export default function Address() {
    return (
        <div>
            <iframe
                title="Map"
                src="https://www.google.com/maps?q=S%E1%BB%91%2057%20H%E1%BB%93%20T%C3%B9ng%20M%E1%BA%ADu%2C%20Ph%C6%B0%E1%BB%9Dng%20S%C3%A0i%20G%C3%B2n%2C%20TP.%20H%E1%BB%93%20Ch%C3%AD%20Minh&output=embed&hl=vi"
                style={{
                    border: 0,
                    width: "100%",
                    height: "500px",
                }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
            // className="contrast-50 brightness-90"
            >
            </iframe>

        </div>
    )
}
