import { useState } from 'react';
import { post } from './api';

export default function useForm(path, initial) {
  const [values, setValues] = useState(initial);
  const [status, setStatus] = useState({ ok: true, text: '' });
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ ok: true, text: '' });
    const result = await post(path, values);
    setLoading(false);
    setStatus({ ok: result.ok, text: result.message });
    if (result.ok) setValues(initial);
  };

  return { values, onChange, onSubmit, status, loading };
}
