'use client';
import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Popconfirm, message, Layout, Typography } from 'antd';

const { Content } = Layout;
const { Title } = Typography;

export default function SiswaCRUD() {
  const [siswas, setSiswas] = useState([
    { id: 1, nama: 'Aditya Pratama', email: 'aditya@gmail.com', kota: 'Jakarta', kelas: 'XII RPL 1' },
    { id: 2, nama: 'Putri Ayu Lestari', email: 'putriayu@gmail.com', kota: 'Bandung', kelas: 'XI RPL 2' },
    { id: 3, nama: 'Rizky Saputra', email: 'rizky@gmail.com', kota: 'Surabaya', kelas: 'X RPL 3' },
    { id: 4, nama: 'Dewi Anjani', email: 'dewi@gmail.com', kota: 'Yogyakarta', kelas: 'XII RPL 2' },
    { id: 5, nama: 'Budi Santoso', email: 'budi@gmail.com', kota: 'Medan', kelas: 'XI RPL 1' },
  ]);

  const [form] = Form.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [siswaEdit, setSiswaEdit] = useState(null);

  // Buka modal edit dan isi form
  const handleEdit = (siswa) => {
    setSiswaEdit(siswa);
    form.setFieldsValue({
      nama: siswa.nama,
      email: siswa.email,
      kota: siswa.kota,
      kelas: siswa.kelas,
    });
    setIsModalOpen(true);
  };

  // Simpan perubahan ke useState
  const handleUpdate = async () => {
    try {
      const values = await form.validateFields();
      const dataBaru = siswas.map((s) =>
        s.id === siswaEdit.id ? { ...s, ...values } : s
      );
      setSiswas(dataBaru);
      message.success('Data siswa berhasil diperbarui!');
      setIsModalOpen(false);
      setSiswaEdit(null);
    } catch (err) {
      message.error('Gagal memperbarui data siswa!');
    }
  };

  // Hapus siswa dari state
  const handleDelete = (id) => {
    const dataBaru = siswas.filter((s) => s.id !== id);
    setSiswas(dataBaru);
    message.success('Data siswa berhasil dihapus!');
  };

  const columns = [
    { title: 'Nama', dataIndex: 'nama', key: 'nama' },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'Kota Asal', dataIndex: 'kota', key: 'kota' },
    { title: 'Kelas', dataIndex: 'kelas', key: 'kelas' },
    {
      title: 'Aksi',
      key: 'aksi',
      render: (_, record) => (
        <>
          <Button type="primary" style={{ marginRight: 8 }} onClick={() => handleEdit(record)}>
            Edit
          </Button>
          <Popconfirm
            title="Yakin ingin menghapus siswa ini?"
            okText="Ya"
            cancelText="Tidak"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button danger>Hapus</Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  return (
    <Layout style={{ padding: '24px' }}>
      <Content>
        <Title level={2}>Manajemen Data Siswa</Title>
        <Table rowKey="id" dataSource={siswas} columns={columns} />

        <Modal
          title="Edit Data Siswa"
          open={isModalOpen}
          onCancel={() => setIsModalOpen(false)}
          onOk={handleUpdate}
          okText="Simpan"
        >
          <Form form={form} layout="vertical">
            <Form.Item label="Nama" name="nama" rules={[{ required: true, message: 'Nama tidak boleh kosong!' }]}>
              <Input />
            </Form.Item>
            <Form.Item label="Email" name="email" rules={[{ required: true, message: 'Email tidak boleh kosong!' }]}>
              <Input />
            </Form.Item>
            <Form.Item label="Kota Asal" name="kota" rules={[{ required: true, message: 'Kota tidak boleh kosong!' }]}>
              <Input />
            </Form.Item>
            <Form.Item label="Kelas" name="kelas" rules={[{ required: true, message: 'Kelas tidak boleh kosong!' }]}>
              <Input />
            </Form.Item>
          </Form>
        </Modal>
      </Content>
    </Layout>
  );
}
