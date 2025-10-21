import React from 'react'

const TablesPage = () => {
  return (
    <div>
        <h2>Таблицы:</h2>
                <table className="table table-hover table-responsive">
                    {/* table-responsive - чтобы контент удерживался */}
            {/* <table className="table"></table> */}
            <thead className="table-dark">
                <tr>
                    <th>ФИО</th>
                    <th>E-mail</th>
                    <th>Статус</th>
                </tr>
            </thead>
            <tbody>
                <tr className="table-success">
                    <td>Агаева А.Н.</td>
                    <td>reialla@yandex.ru</td>
                    <td><span className="badge bg-success">Пользователь активен</span></td>
                </tr>
                <tr className="table-warning">
                    <td>Агаева А.Н.</td>
                    <td>reialla@yandex.ru</td>
                    <td><span className="badge bg-warning">Пользователь заблокирован</span></td>
                </tr>
                <tr className="table-danger">
                    <td>Агаева А.Н.</td>
                    <td>reialla@yandex.ru</td>
                    <td><span className="badge bg-danger">Пользователь удален</span></td>
                </tr>
            </tbody>
        </table>
    </div>
  )
}

export default TablesPage