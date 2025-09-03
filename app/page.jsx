"use client"

import { Table, message, Button } from 'antd';
import 'antd/dist/reset.css';

const columns = [
  {
    title: 'Nama Siswa',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Kelas',
    dataIndex: 'class',
    key: 'class',
  },
  {
    title: 'Nilai',
    dataIndex: 'score',
    key: 'score',
    sorter: (a, b) => a.score - b.score,
  },
  {
    title: 'Aksi',
    key: 'action',
    render: (_, record) => (
      <Button 
        type="primary" 
        onClick={() => {
          message.info(`Nama: ${record.name}, Nilai: ${record.score}`);
        }}
      >
        Lihat
      </Button>
    ),
  },
];

const dataSource = [
  { key: '1', name: 'lionel', class: 'XII-A', score: 100 },
  { key: '2', name: 'cheryl', class: 'XII-B', score: 96 },
  { key: '3', name: 'tepan', class: 'XII-A', score: 80 },
  { key: '4', name: 'felix', class: 'XII-C', score: 91 },
  { key: '5', name: 'pin pin', class: 'XII-B', score: 80 },
  { key: '6', name: 'pelik', class: 'XII-C', score: 98 },
  { key: '7', name: 'abi', class: 'XII-A', score: 75 },
  { key: '8', name: 'wiriya', class: 'XII-B', score: 82 },
  { key: '9', name: 'xues', class: 'XII-C', score: 90 },
  { key: '10', name: 'ken', class: 'XII-A', score: 85 },
  { key: '11', name: 'sunaryo', class: 'XII-B', score: 79 },
  { key: '12', name: 'Rina', class: 'XII-C', score: 93 },
  { key: '13', name: 'Doni', class: 'XII-A', score: 87 },
  { key: '14', name: 'Fira', class: 'XII-B', score: 84 },
  { key: '15', name: 'Dini', class: 'XII-C', score: 78 },
  { key: '16', name: 'Rio', class: 'XII-A', score: 94 },
];

const TableQuiz = () => {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: '#f0f2f5'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        width: '90%',
        maxWidth: '800px'
      }}>
        <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Daftar Nilai Siswa (Quiz)</h1>
        <Table
          columns={columns}
          dataSource={dataSource}
          pagination={{ pageSize: 5 }}
        />
      </div>
    </div>
  );
};

export default TableQuiz;
