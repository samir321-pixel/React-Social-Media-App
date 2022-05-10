import React, { useState } from "react";
import useStyles from './styles';
import { TextField, Button, Typography, Paper } from "@material-ui/core";

const Form = () => {
    const [postData, setPostData] = useState({ creator: '', 'title': '', 'message': '', 'tags': '', 'selectedFile': '' });
    const classes = useStyles();
    const handleSubmit = () => {

    }
    return (
        <Paper className={classes.paper}>
            <form autoComplete="off" noValidate className={classes.form} onSubmit={handleSubmit}>
                <Typography variant="h6">Creating a Memory</Typography>
                <TextField name="creator"variant="outlined" label="Creator"fullWidthvalue={postData.creator}onChange={(e) => setPostData({ ...postData, creator: e.target.value })}></TextField>
                <TextField name="title"variant="outlined" label="Title"fullWidthvalue={postData.creator}onChange={(e) => setPostData({ ...postData, title: e.target.value })}></TextField>
                <TextField name="message"variant="outlined" label="Message"fullWidthvalue={postData.creator}onChange={(e) => setPostData({ ...postData, message: e.target.value })}></TextField>
                <TextField name="tags"variant="outlined" label="Tags"fullWidthvalue={postData.creator}onChange={(e) => setPostData({ ...postData, tags: e.target.value })}></TextField>
                <div className={classes.fileInput}>
                    
                </div>
            </form>
        </Paper>
    )
}

export default Form;