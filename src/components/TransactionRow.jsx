import React from 'react'

export default function TransactionRow({ date, account, description, type, amount, isCredit }) {
  return (
    <tr>
      <td>{date}</td>
      <td>{account}</td>
      <td>{description}</td>
      <td>{type}</td>
      <td>
        <span className={isCredit ? 'badge badge-success' : 'badge badge-danger'}>
          {isCredit ? `$ ${amount}` : `$ -${amount}`}
        </span>
      </td>
    </tr>
  )
}
