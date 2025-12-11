import UserForm from "../user/userform";
import UserTable from "../user/usertable";

function UserPage() {
    return(
        <>
        <div className="">
            <UserForm />
            <UserTable />
        </div>
        </>
    )
}
export default UserPage;