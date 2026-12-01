import db from "./database.js";
import { getClientCountry } from './ip.js';

export const saveOob = async (ip, ipData) => {
    try {
      await db.collection('oob').add({
        ip: ip, 
        country: ipData.country, 
        countryCode: ipData.countryCode,  
        city: ipData.city,
        proxy: ipData.proxy, 
        date: new Date()
      });
    } catch (error) {
      console.error("Error adding ip:", error);
    }
};

export const saveOobData = async (clientIP, clientUserAgent, queryParams, headers) => {
  let ipData = {};
      if (clientIP) {
        ipData = await getClientCountry(clientIP);
      }
      try {
      await db.collection('oob').add({
        headers: headers || "",
        query: queryParams || "",
        agent: clientUserAgent || "",
        ip: clientIP || "", 
        country: ipData.country || "", 
        countryCode: ipData.countryCode || "",  
        city: ipData.city || "",
        proxy: ipData.proxy || "", 
        date: new Date()
      });
    } catch (error) {
      console.error("Error adding ip:", error);
    }
};