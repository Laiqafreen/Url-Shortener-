import { Box, Heading, Text, TextField, Button} from "@radix-ui/themes";
import { useRef } from "react";
import { apiClient } from "../../../shared/services/api-client";
import { useState } from "react";
export const UrlShort=()=>{
    const url=useRef();
    const [shortURL, setShortURL] = useState();
    const takeURL=async ()=>{
        const URL= url.current.value;
        try{
        const response=await apiClient.post('/short-url', {bigurl: URL});
        console.log("Response", response);
        if (response && response.data.shorturl){
            setShortURL(response.data.shorturl);
            console.log('short url is',response.data.shorturl);
        }
        else{
            console.log('some problem in short url');
        }
    }
    catch(err){
        console.log('some problem in short url', err);
    }
        console.log('Get the url', URL);
    };
    return (<Box width="400px" mx="auto" mt="6" height="64px">
            <Heading align="center">Url Shortener</Heading>
            
                <Box>
                    <Text as="label" size="3" weight="medium">BigURL</Text>
                    <TextField.Root  ref={url}
                    
                    type="text" 
                    placeholder="Type URL Here"
                    />
                     <Button onClick={takeURL} variant="classic" type="button" size="3" style={{margin:3}}>
                        Shorten Url
                    </Button>
                    <a href={shortURL}>{shortURL}</a>
                    </Box>
                    </Box>
    );
};