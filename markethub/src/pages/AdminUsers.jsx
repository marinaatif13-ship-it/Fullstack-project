import { useEffect, useState } from "react";
import axios from "axios";
import { FaTrash } from "react-icons/fa";

function AdminUsers() {

    const [users, setUsers] = useState([]);

    const token = localStorage.getItem("token");

    const API = "http://localhost:5000";

    useEffect(() => {

        getUsers();

    }, []);

    const getUsers = async () => {

        try {

            const res = await axios.get(

                `${API}/api/admin/users`,

                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }

            );

            setUsers(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    const deleteUser = async (id) => {

        if (!window.confirm("Delete this user?")) return;

        try {

            await axios.delete(

                `${API}/api/admin/users/${id}`,

                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }

            );

            setUsers(users.filter(user => user._id !== id));

        } catch (err) {

            console.log(err);

        }

    };

    return (

        <div className="container py-5">

            <h2 className="mb-4">

                Users Management

            </h2>

            <table className="table table-bordered">

                <thead className="table-dark">

                    <tr>

                        <th>Name</th>

                        <th>Email</th>

                        <th>Role</th>

                        <th>Delete</th>

                    </tr>

                </thead>

                <tbody>

                    {users.map(user => (

                        <tr key={user._id}>

                            <td>{user.name}</td>

                            <td>{user.email}</td>

                            <td>

                                {user.isAdmin ? "Admin" : "User"}

                            </td>

                            <td>

                                <button

                                    className="btn btn-danger"

                                    onClick={() => deleteUser(user._id)}

                                >

                                    <FaTrash />

                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default AdminUsers;