import Contact from '../models/Contact.js';

export const createContact = async (req, res) => {
    const { name, email, subject, message } = req.body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
        return res.status(400).json({ 
            msg: 'All fields are required',
            missing: {
                name: !name,
                email: !email,
                subject: !subject,
                message: !message
            }
        });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ msg: 'Please provide a valid email address' });
    }

    try {
        // Create new contact
        const newContact = new Contact({ 
            name: name.trim(),
            email: email.trim().toLowerCase(),
            subject: subject.trim(),
            message: message.trim()
        });

        await newContact.save();
        res.status(201).json({ 
            msg: 'Message sent successfully! We will get back to you soon.',
            contact: {
                id: newContact._id,
                name: newContact.name,
                email: newContact.email,
                subject: newContact.subject,
                createdAt: newContact.createdAt
            }
        });
    } catch (err) {
        console.error('Error creating contact:', err);
        
        // Handle validation errors from MongoDB
        if (err.name === 'ValidationError') {
            return res.status(400).json({ 
                msg: 'Validation error',
                errors: Object.values(err.errors).map(e => e.message)
            });
        }

        // Handle other errors
        res.status(500).json({ 
            msg: 'Unable to send message. Please try again later.',
            error: process.env.NODE_ENV === 'development' ? err.message : undefined
        });
    }
};

export const getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.json(contacts);
    } catch (err) {
        console.error('Error fetching contacts:', err);
        res.status(500).json({ msg: 'Server error', error: err.message });
    }
};

export const deleteContact = async (req, res) => {
    const { id } = req.params;
    try {
        const deletedContact = await Contact.findByIdAndDelete(id);
        if (!deletedContact) {
            return res.status(404).json({ msg: 'Contact not found' });
        }
        res.json({ msg: 'Contact deleted successfully' });
    } catch (err) {
        console.error('Error deleting contact:', err);
        res.status(500).json({ msg: 'Server error', error: err.message });
    }
};

export const replyToContact = async (req, res) => {
    const { id } = req.params;
    const { content } = req.body;
    const adminId = req.user.id; // Assuming we have user info from auth middleware

    try {
        const contact = await Contact.findById(id);
        if (!contact) {
            return res.status(404).json({ msg: 'Contact not found' });
        }

        // Update contact with reply
        contact.reply = {
            content,
            repliedBy: adminId,
            repliedAt: new Date()
        };
        contact.status = 'responded';
        await contact.save();

        // Send email notification to user (you can implement this later)
        // await sendReplyEmail(contact.email, contact.name, content);

        res.json({ 
            msg: 'Reply sent successfully',
            contact
        });
    } catch (err) {
        console.error('Error sending reply:', err);
        res.status(500).json({ msg: 'Server error', error: err.message });
    }
};

export const getUserContacts = async (req, res) => {
    try {
        const userEmail = req.user.email; // Get email from authenticated user
        const contacts = await Contact.find({ email: userEmail })
            .sort({ createdAt: -1 })
            .select('-__v')
            .populate('reply.repliedBy', 'name email -_id');
        
        res.json(contacts);
    } catch (err) {
        console.error('Error fetching user contacts:', err);
        res.status(500).json({ msg: 'Server error', error: err.message });
    }
};
