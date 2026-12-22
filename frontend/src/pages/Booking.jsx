
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageLayout from './PageLayout';

function Booking() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        destination: '',
        travelDate: '',
        people: 1
    });

    function handleSubmit(e) {
        e.preventDefault();

        localStorage.setItem('demoBooking', JSON.stringify(form));
        navigate('/payment');
    }

    return (
        <PageLayout title="Book Your Trip" description="Enter your travel information.">
            <form className="form-container" onSubmit={handleSubmit}>
                <label>Choose Destination</label>
                <select
                    value={form.destination}
                    onChange={e => setForm({ ...form, destination: e.target.value })}
                    required
                >
                    <option value="">Select destination</option>
                    <option value="Goa">Goa</option>
                    <option value="Kerala">Kerala</option>
                    <option value="Coorg">Coorg</option>
                    <option value="Manali">Manali</option>
                    <option value="Kashmir">Kashmir</option>
                </select>

                <label>Travel Date</label>
                <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={form.travelDate}
                    onChange={e => setForm({ ...form, travelDate: e.target.value })}
                    required
                />

                <label>Number of People</label>
                <input
                    type="number"
                    min="1"
                    max="20"
                    value={form.people}
                    onChange={e => setForm({ ...form, people: e.target.value })}
                    required
                />

                <button type="submit">Continue to Payment</button>
            </form>
        </PageLayout>
    );
}

export default Booking;
