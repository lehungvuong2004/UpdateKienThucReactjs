import { Input, notification } from "antd";
import { Button } from "antd";
import "antd/dist/reset.css";

import { useState } from "react";
import { createUserapi } from "../service/api.service";

const UserForm = () => {
    // 1. Khởi tạo Hook thông báo (Quan trọng)
    const [api, contextHolder] = notification.useNotification();
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const handleSubmit = async () => {
        try {
            const res = await createUserapi(fullName, email, password, phone);

            // 2. Log ra xem cấu trúc thực tế trước khi IF
            console.log("Check response API:", res);

            // 3. Sửa điều kiện IF "thoáng" hơn
            // Chỉ cần có res.data (Axios luôn trả về data) và mã 201 (Created) hoặc 200 (OK)
            if (res.data) {
                api.success({
                    message: "Tạo thành công",
                    description: "User mới đã được tạo thành công!",
                    placement: "topRight",
                });

                // Reset form sau khi thành công
                setFullName("");
                setEmail("");
                setPassword("");
                setPhone("");
            } else {
                api.error({
                    message: "Lỗi",
                    description: "Không nhận được dữ liệu phản hồi.",
                });
            }
        } catch (error) {
            // 4. Bắt lỗi nếu gọi API thất bại (400, 500, Network Error)
            console.log("Lỗi API:", error);
            api.error({
                message: "Tạo thất bại",
                description:
                    error.response?.data?.message ||
                    error.message ||
                    "Có lỗi xảy ra",
            });
        }
    };

    return (
        <>
            {contextHolder}
            <div className="user__form">
                <div className="">
                    <div className="">
                        <span>Full name</span>
                        <Input
                            value={fullName}
                            onChange={(e) => {
                                setFullName(e.target.value);
                            }}
                        />
                    </div>
                    <div className="">
                        <span>Email</span>
                        <Input
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                            }}
                        />
                    </div>
                    <div className="">
                        <span>Password</span>
                        <Input.Password
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                            }}
                        />
                    </div>
                    <div className="">
                        <span>Phone Number</span>
                        <Input
                            value={phone}
                            onChange={(e) => {
                                setPhone(e.target.value);
                            }}
                        />
                    </div>
                    <div className="">
                        <Button type="primary" onClick={handleSubmit}>
                            Submit
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
};
export default UserForm;
