const ContactForm = () => {
    return (
        <form className="flex flex-col p-4">
            <label htmlFor="name" className="mb-2 text-white">Name:</label>
            <input type="text" id="name" className="mb-4 p-2 rounded" />

            <label htmlFor="email" className="mb-2 text-white">Email:</label>
            <input type="email" id="email" className="mb-4 p-2 rounded" />

            <label htmlFor="message" className="mb-2 text-white">Message:</label>
            <textarea id="message" className="mb-4 p-2 rounded"></textarea>

            <button type="submit" className="bg-blue-500 text-white p-2 rounded">Send</button>
        </form>
    );
}

export default ContactForm;