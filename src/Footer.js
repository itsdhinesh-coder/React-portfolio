import React from 'react'
let year = new Date().getFullYear()

const Footer = () => {
  return (
    <footer>
        Designed, developed, and deployed by Dhinesh C | &copy; {year} All rights reserved
    </footer>
  )
}

export default Footer