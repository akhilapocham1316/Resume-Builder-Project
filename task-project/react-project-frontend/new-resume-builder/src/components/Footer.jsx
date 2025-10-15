import React from 'react'
import { FaTwitter, FaInstagram, FaGoogle, FaLinkedinIn, FaGithub, FaFacebook } from 'react-icons/fa';

const Footer = () => {
    return (
        <>
            <footer className="text-center text-white" style={{ backgroundColor: "#BDBDBD" }}>
                <div className="container p-4 pb-0">
                    <section className="mb-4">
                        <a
                            className="btn btn-primary btn-floating m-1"
                            style={{ backgroundColor: "#3b5998",borderRadius: '50%' }}
                            href="#!"
                            role="button">
                            <FaInstagram />
                        </a>
                        <a
                            className="btn btn-primary btn-floating m-1"
                            style={{ backgroundColor: "#55acee" ,borderRadius: '50%' }}
                            href="#!"
                            role="button"
                        >  <FaTwitter /></a>
                        <a
                            className="btn btn-primary btn-floating m-1"
                            style={{ backgroundColor: "#dd4b39",borderRadius: '50%'  }}
                            href="#!"
                            role="button"
                        ><FaGoogle /></a>
                        <a
                            className="btn btn-primary btn-floating m-1"
                            style={{ backgroundColor: "#ac2bac",borderRadius: '50%'  }}
                            href="#!"
                            role="button"
                        ><FaFacebook /></a>
                        <a
                            className="btn btn-primary btn-floating m-1"
                            style={{ backgroundColor: "#0082ca",borderRadius: '50%'  }}
                            href="#!"
                            role="button"
                        ><FaLinkedinIn /></a>
                        <a
                            className="btn btn-primary btn-floating m-1"
                            style={{ backgroundColor: "#333333",borderRadius: '50%'  }}
                            href="#!"
                            role="button"
                        ><FaGithub /></a>
                    </section>
                </div>

                <div className="text-dark p-3" style={{ backgroundColor: "rgba(0, 0, 0, 0.2)" }}>
                    © 2020 Copyright:
                    <a href="https://mdbootstrap.com/">Motivity Labs</a>
                </div>
            </footer>
        </>
    )
}

export default Footer




