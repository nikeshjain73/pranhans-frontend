import axios from 'axios';
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import ProcessLoader from './ProcessLoader';

const SampleFile = ({ url, fileName }) => {

    const [disable, setDisable] = useState(false);

    const downloadSampleFile = () => {
        setDisable(true);

        axios({
            method: "get",
            url: url,
            headers: { "Content-Type": "application/x-www-form-urlencoded", Authorization: "Barrer " + localStorage.getItem('PAY_USER_TOKEN') },
        }).then((response) => {
            if (response?.data?.success === true) {
                const fileUrl = response.data.data.url;
                const link = document.createElement('a');
                link.href = fileUrl;
                link.setAttribute('download', `${fileName}.xlsx`);
                document.body.appendChild(link);
                link.click();
                toast.success(response?.data.message);
            }
            setDisable(false)
        }).catch((error) => {
            console.log(error, '!!');
            toast.error(error?.response?.data.message);
            setDisable(false)
        })
    }

    return (
        <button
            className="btn btn-refresh"
            type='button'
            onClick={downloadSampleFile}
            data-toggle="tooltip" data-placement="top" title="download format"
            disabled={disable}
        >
            {disable ? <ProcessLoader /> : <i className="fa-solid fa-download"></i>}
        </button>
    )
}

export default SampleFile