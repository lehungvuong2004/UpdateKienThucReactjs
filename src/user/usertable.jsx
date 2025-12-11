import React, { useState, useEffect } from "react";
import { Table } from "antd";
import { fetchAlluser } from "../service/api.service";

const UserTable = () => {
    const [datauser, setDatauser] = useState([]);

    const columns = [
        { title: "ID", dataIndex: "_id" },
        { title: "Full Name", dataIndex: "fullName" },
        { title: "Email", dataIndex: "email" },
    ];

    const loaduser = async () => {
        console.log("Loading user...");
        const res = await fetchAlluser();

        console.log("Data to be set:", res.data.data);

        // setDatauser(res.data.data); // cập nhật table
    };

    loaduser();

    // Log đúng cách
    useEffect(() => {
        console.log("Data user updated:", datauser);
    }, [datauser]);

    return <Table columns={columns} dataSource={datauser} />;
};

export default UserTable;
