import { useState } from 'react';

function Tables() {
    const [users, setUsers] = useState([
        { id: 1, firstName: 'John', lastName: 'Doe', dob: '1990-05-15' },
        { id: 2, firstName: 'Jane', lastName: 'Smith', dob: '1993-11-22' },
        { id: 3, firstName: 'sameer ', lastName: 'ali', dob: '2005-12-10' },
        { id: 4, firstName: 'faria ', lastName: 'husssain', dob: '2007-11-22' },
        { id: 5, firstName: 'shahzain alam', lastName: 'Smith', dob: '2003-11-22' },
        { id: 6, firstName: 'sartaj', lastName: 'alam', dob: '2004-11-22' },
    ]);

    const handleEdit = (id) => console.log("Editing user:", id);
    const handleDelete = (id) => setUsers(users.filter(user => user.id !== id));
    const handleDownload = (id) => console.log("Downloading data for user:", id);

    return (
        <div className="table-container">
            <table className="custom-table">
                <thead>
                    <tr>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Date of Birth</th>
                        <th className="text-center">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.firstName}</td>
                            <td>{user.lastName}</td>
                            <td>{user.dob}</td>
                            <td>
                                <div className="action-buttons">
                                    {/* 💡 NOTICE THE CHANGES HERE: Using <i> tags instead */}
                                    <button onClick={() => handleEdit(user.id)} className="btn btn-edit" title="Edit">
                                        <i className="fa-solid fa-pen-to-square"></i>
                                    </button>
                                    <button onClick={() => handleDelete(user.id)} className="btn btn-delete" title="Delete">
                                        <i className="fa-solid fa-trash"></i>
                                    </button>
                                    <button onClick={() => handleDownload(user.id)} className="btn btn-download" title="Download">
                                        <i className="fa-solid fa-download"></i>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Tables;