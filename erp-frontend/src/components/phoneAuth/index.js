import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
//import { verifyNumber, unverifyNumber } from '../slices/verifySlice';
//import { useDispatch } from 'react-redux';
import { toast, ToastContainer } from 'react-toastify';
import {
  TextField,
  MenuItem,
  InputAdornment,
  Box,
  IconButton,
  Menu,
  ListItemIcon,
  ListItemText,
  Button
} from '@mui/material';
import { countries } from 'src/constant/constant';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SendIcon from '@mui/icons-material/Send';

const PhoneInputComponent = () => {
  const defaultCountry = countries.find(country => country.country === 'India');
  const [phoneLength, setPhoneLength] = useState(defaultCountry.phoneLength);
  const [selectedCountry, setSelectedCountry] = useState(defaultCountry);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [phoneCode, setPhoneCode] = useState(defaultCountry.phone);
  const navigate = useNavigate();
  //const dispatch = useDispatch();

  useEffect(() => {
    const matchedCountry = countries.find(country => country.phone === phoneCode);
    if (matchedCountry) {
      setSelectedCountry(matchedCountry);
      setPhoneLength(matchedCountry.phoneLength);
    }
  }, [phoneCode]);

  const handleCountryChange = (event, country) => {
    setSelectedCountry(country);
    setPhoneCode(country.phone);
    setAnchorEl(null);
  };

  const handlePhoneNumberChange = (event) => {
    setPhoneNumber(event.target.value);
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handlePhoneCodeChange = (event) => {
    setPhoneCode(event.target.value);
  };

  const extracted = (code)=>{
    return code.split("+")[1]
  }
  const handleSubmit = (event) => {
    event.preventDefault();

    if(phoneCode==="" || extracted(phoneCode) === ""){
      toast.warning("Please enter country phone code")
      return
    }
    const contactToString = phoneNumber.toString();
    if (contactToString.length === phoneLength) {
      //dispatch(verifyNumber());
      navigate("/verifyOtp");
      toast.success('Otp sent to mobile number');
    } else {
      toast.error('Invalid mobile number');
      //dispatch(unverifyNumber());
      return
    }
  };

  return (
    <Box>
      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          variant="outlined"
          label=""
          placeholder='Enter your phone number'
          value={phoneNumber}
          onChange={handlePhoneNumberChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Box display="flex" alignItems="center">
                  <IconButton style={{ filter: 'none' }} sx={{ backgroundColor: "transparent", borderRadius: '0', '&:hover': { backgroundColor: 'transparent' } }}>
                    {selectedCountry.icon}
                  </IconButton>
                  <IconButton onClick={handleMenuOpen} size="small" sx={{ marginLeft: '-8px', backgroundColor: 'transparent', borderRadius: '0', '&:hover': { backgroundColor: 'transparent' } }}>
                    <ExpandMoreIcon />
                  </IconButton>
                </Box>
                <TextField
                  value={phoneCode}
                  onChange={handlePhoneCodeChange}
                  variant="standard"
                  size="small"
                  sx={{ width: '40px', marginLeft: '8px' }}
                />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton type="submit" edge="end">
                  <SendIcon />
                </IconButton>
              </InputAdornment>
            ),
            style: { fontFamily: 'Arial, sans-serif', fontSize: '15px' }
          }}
        />
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          PaperProps={{
            sx: { maxHeight: '200px', overflowY: 'auto' }
          }}
        >
          {countries.map((country) => (
            <MenuItem key={country.code} onClick={(event) => handleCountryChange(event, country)} sx={{ maxHeight: '32px', minHeight: '32px', lineHeight: '32px' }}>
              <ListItemIcon>
                {country.icon}
              </ListItemIcon>
              <ListItemText primary={`${country.country} (${country.phone})`} />
            </MenuItem>
          ))}
        </Menu>
      </form>
      <ToastContainer/>
    </Box>
  );
};

export default PhoneInputComponent;





/*import { useState } from "react"
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { Box, Button } from "@mui/material";
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'
//import validator from 'validator' 
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";


const PhoneAuth = () => {
    const [number,setNumber] = useState("")
    const [valid,setValid] = useState(false)
    const navigate = useNavigate()
    //const phoneRegex = /^\+?[1-9]\d{1,14}$/;
    //const phoneRegex = /^(\+91[\-\s]?)?[6-9]\d{9}$/;
    const phoneRegex = /^(\+91|91|0)?[6-9]\d{9}$/;
    const handleChange = (value)=>{
      setNumber(value);
      console.log(value)
      const formattedNumber = value.replace(/[^\d+]/g, '')
      console.log(formattedNumber)
      setValid(phoneRegex.test(formattedNumber));
    }
    //const phoneRegex = /^\+(?:[0-9] ?){6,14}[0-9]$/;
    /*const handlePhoneChange = (value, country) => {
        setNumber(value);
        // Validate the phone number format
        setValid(phoneRegex.test(value));
      };
    /*const handleChange = (value)=>{
        //setNumber(value)
        //setValid(validateNumber(value))
    }*/
    /*const validateNumber = (phoneNumber)=>{
        const phoneNumberPattern = /^\d{10}$/
        return phoneNumberPattern.test(phoneNumber)
    }*/    
    /*const handleSubmit = (e)=>{
        e.preventDefault()
        console.log(number)
        console.log(valid)
        //const isValidateMobileNumber = validator.isMobilePhone(number)
        if(!valid){
            toast.error('Invalid mobile number');
            return
        }
        navigate("/verifyOtp")
        //console.log(isValidateMobileNumber)
        toast.success('Otp sent to mobile number')
        console.log(number)
    }
  return (
    <Box sx={{display:"flex",justifyContent:"center",alignItems:"center",gap:"8px"}}>
        <Typography varient="div" sx={{marginTop:"10px"}}> 
            <PhoneInput country={"in"} value={number} onChange={handleChange}/>
        </Typography>
        <Button variant="contained" type="button" sx={{marginTop:"10px"}} onClick={handleSubmit}>Continue</Button>
    </Box>
  )
}

export default PhoneAuth
/*
<Typography variant="h4" sx={{margin:"15px"}}>
            Create new account
</Typography>
<Typography variant="p" sx={{margin:"15px",fontSize:"18px"}}>Have an account?<span style={{color:"blue"}}>Login</span></Typography>
 <Card sx={{ maxWidth: "fit-content" }}>
      <CardContent>
        <Box  sx={{margin:"10px"}}>
            <PhoneInput country={"in"} value={number} onChange={handleChange}/>
            <Button variant="contained" type="button" onClick={handleSubmit} sx={{marginTop:"10px"}}>Continue</Button>
        </Box>
      </CardContent>
    </Card>
 */


