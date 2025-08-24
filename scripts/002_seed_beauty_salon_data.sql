-- Insert sample services
INSERT INTO public.services (name, description, duration, price, category, image_url) VALUES
('Classic Facial', 'Deep cleansing facial with moisturizing treatment', 60, 85.00, 'facial', '/images/services/facial.jpg'),
('Hair Cut & Style', 'Professional haircut with styling', 45, 65.00, 'hair', '/images/services/haircut.jpg'),
('Manicure & Pedicure', 'Complete nail care with polish', 90, 55.00, 'nails', '/images/services/manicure.jpg'),
('Deep Tissue Massage', 'Therapeutic massage for muscle tension relief', 75, 95.00, 'massage', '/images/services/massage.jpg'),
('Eyebrow Threading', 'Precise eyebrow shaping', 20, 25.00, 'beauty', '/images/services/eyebrows.jpg'),
('Hair Coloring', 'Professional hair coloring service', 120, 125.00, 'hair', '/images/services/coloring.jpg'),
('Anti-Aging Facial', 'Advanced facial treatment for mature skin', 90, 110.00, 'facial', '/images/services/anti-aging.jpg'),
('Gel Manicure', 'Long-lasting gel nail polish', 45, 40.00, 'nails', '/images/services/gel-nails.jpg');

-- Insert sample staff
INSERT INTO public.staff (name, specialties, bio, image_url) VALUES
('Sarah Johnson', ARRAY['Hair Styling', 'Hair Coloring'], 'Expert hair stylist with 8 years of experience in modern cuts and coloring techniques.', '/images/staff/sarah.jpg'),
('Maria Rodriguez', ARRAY['Facial Treatments', 'Skincare'], 'Licensed esthetician specializing in anti-aging and acne treatments.', '/images/staff/maria.jpg'),
('Emma Chen', ARRAY['Nail Art', 'Manicure', 'Pedicure'], 'Creative nail artist known for intricate designs and perfect finishes.', '/images/staff/emma.jpg'),
('Lisa Thompson', ARRAY['Massage Therapy', 'Wellness'], 'Certified massage therapist focusing on therapeutic and relaxation techniques.', '/images/staff/lisa.jpg');
