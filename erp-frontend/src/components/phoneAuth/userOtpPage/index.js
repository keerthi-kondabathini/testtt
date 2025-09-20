import React, { useRef, useState } from 'react'
import { Box, Button, Card, CardContent, Typography } from '@mui/material'
const UserOtp = () => {
    const [otp,setOtp] = useState(["","","",""])
    const inputRefs = useRef([])
    const handleChange = (index,value)=>{
        const newOtp = [...otp]
        newOtp[index]=value //save value at current index
        if(value&&index<otp.length-1){
            inputRefs.current[index+1].focus() //move focus to next point
        }
        setOtp(newOtp) //update state
    }
    const handleKeyDown=(index,e)=>{
        if(e.key==="Backspace" && index>0 && !otp[index]){
            const newOtp = [...otp]
            newOtp[index-1]="" //clear prev digit
            inputRefs.current[index-1].focus() //focus prev digit
            setOtp(newOtp) //update state
        }
    }
    const handleOnClick = ()=>{
        console.log(otp)
    }
  return (
    <div className='container'>
      <Card sx={{minWidth:"320px",padding:"15px",boxShadow:1}}> 
      <CardContent>
        <Typography variant='h4' sx={{fontSize:"24px",marginBottom:"10px",fontWeight:"bold"}}>Verify your mobile number</Typography>
        <Typography varient="p" sx={{fontSize:"16px",color:"gray",marginBottom:"10px"}}>Enter the verification code sent to your phone</Typography>
        <Typography variant='div' className='otp-container'>
            {
                otp.map((digit,index)=>(
                    <input key={index} className='otp-input' type='text' maxLength={1} value={digit} autoFocus={index===0}
                    ref = {(ref)=>(inputRefs.current[index]=ref)}
                    onChange={(e)=>handleChange(index,e.target.value)}
                    onKeyDown={(e)=>handleKeyDown(index,e)}
                    />
                ))
            }
        </Typography>
        </CardContent>
        <Typography component="p" sx={{color:'gray',margin:'10px',fontSize:'15px'}}>
            Haven`t received the email?
            <Box component="span" sx={{ color: 'blue',marginLeft:'5px' }}>
                Send again
            </Box>
        </Typography>
        <Box sx={{textAlign:"center"}}>
            <Button variant='contained' sx={{width:'100%'}} type='button' onClick={handleOnClick}>Verify</Button>
        </Box>
      </Card>
    </div>
  )
}

export default UserOtp
