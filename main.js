document.addEventListener('DOMContentLoaded', function() {
    // Data for all profiles
    const profiles = {
        architect: {
            name: "Elena Vance",
            role: "Architect",
            location: "Nashik, India",
            profileImg: "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=300",
            bio: "I specialize in sustainable and user-centric architecture. My philosophy is to create spaces that not only look beautiful but also enhance the well-being of their inhabitants. With over a decade of experience, I've worked on residential, commercial, and public projects that prioritize harmony with the environment.",
            contact: {
                email: "mailto:elena.vance@example.com",
                instagram: "#",
                linkedin: "#",
                website: "#"
            },
            gallery: [
                "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=800",
                "https://images.unsplash.com/photo-1511315372238-55e197e88b55?q=80&w=800",
                "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=800",
                "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?q=80&w=800",
                "https://images.unsplash.com/photo-1556952587-0b441ac9b9b5?q=80&w=800",
                "https://images.unsplash.com/photo-1493663284031-b7e33ef2d92a?q=80&w=800",
            ]
        },
        photographer: {
            name: "Kenji Tanaka",
            role: "Photographer",
            location: "Kyoto, Japan",
            profileImg: "https://images.unsplash.com/photo-1520341280432-4749d4d7c16d?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=300",
            bio: "I am a visual storyteller, capturing raw emotions and authentic moments. My work focuses on portraiture and travel photography, aiming to document the beauty of human diversity and the world we live in. Each photo is a narrative waiting to be discovered.",
            contact: {
                email: "mailto:kenji.tanaka@example.com",
                instagram: "#",
                linkedin: "#",
                website: "#"
            },
            gallery: [
                "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800",
                "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=800",
                "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800",
                "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?q=80&w=800",
                "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800",
                "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800"
            ]
        },
        model: {
            name: "Sofia Rossi",
            role: "Model",
            location: "Milan, Italy",
            profileImg: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=300",
            bio: "With a passion for fashion and art, I strive to bring a unique energy and perspective to every photoshoot. I have experience in editorial, commercial, and runway modeling, and I thrive in collaborative environments that push creative boundaries.",
            contact: {
                email: "mailto:sofia.rossi@example.com",
                instagram: "#",
                linkedin: "#",
                website: "#"
            },
            gallery: [
                "https://images.unsplash.com/photo-1581338834647-b4fb3b248a21?q=80&w=800",
                "https://images.unsplash.com/photo-1611601322175-80415d143c3d?q=80&w=800",
                "https://images.unsplash.com/photo-1552695845-48b59b3992b7?q=80&w=800",
                "https://images.unsplash.com/photo-1531123414780-f74242c2b052?q=80&w=800",
                "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=800",
                "https://images.unsplash.com/photo-1610882193237-83c81c195537?q=80&w=800"
            ]
        },
        artist: {
            name: "Samuel Jones",
            role: "Artist",
            location: "New York, USA",
            profileImg: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=300",
            bio: "My canvas is a playground of abstract forms and vibrant colors. I explore themes of identity, memory, and the natural world through mixed media. My goal is to create art that resonates emotionally and sparks conversation.",
            contact: {
                email: "mailto:samuel.jones@example.com",
                instagram: "#",
                linkedin: "#",
                website: "#"
            },
            gallery: [
                "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?q=80&w=800",
                "https://images.unsplash.com/photo-1579541814924-49fef17c5120?q=80&w=800",
                "https://images.unsplash.com/photo-1501472312651-726afe119ff1?q=80&w=800",
                "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=800",
                "https://images.unsplash.com/photo-1541753866388-0b3c1a4318d1?q=80&w=800",
                "https://images.unsplash.com/photo-1525909002-15059b202149?q=80&w=800"
            ]
        }
    };

    // Check if we are on the profile page
    if (document.body.classList.contains('profile-page') || window.location.pathname.endsWith('profile.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const userKey = urlParams.get('user');
        const userData = profiles[userKey];

        if (userData) {
            // Update profile content
            document.title = `${userData.name} | Creativa`;
            document.getElementById('profile-name').textContent = userData.name;
            document.getElementById('profile-role').textContent = userData.role;
            document.getElementById('profile-location').innerHTML = `<i data-feather="map-pin"></i> ${userData.location}`;
            document.getElementById('profile-img').src = userData.profileImg;
            document.getElementById('profile-img').alt = `Profile picture of ${userData.name}`;
            document.getElementById('profile-bio').textContent = userData.bio;

            // Update social links
            const socialContainer = document.getElementById('profile-socials');
            socialContainer.innerHTML = `
                <a href="${userData.contact.email}"><i data-feather="mail"></i> Email</a>
                <a href="${userData.contact.instagram}" target="_blank"><i data-feather="instagram"></i> Instagram</a>
                <a href="${userData.contact.linkedin}" target="_blank"><i data-feather="linkedin"></i> LinkedIn</a>
                <a href="${userData.contact.website}" target="_blank"><i data-feather="link"></i> Website</a>
            `;
            
            // Set contact button link
            document.getElementById('contact-me-btn').href = userData.contact.email;

            // Populate gallery
            const galleryContainer = document.getElementById('profile-gallery');
            galleryContainer.innerHTML = ''; // Clear existing
            userData.gallery.forEach(imgUrl => {
                const img = document.createElement('img');
                img.src = imgUrl;
                img.alt = `${userData.name}'s portfolio work`;
                galleryContainer.appendChild(img);
            });
            
            // Re-run feather icons replacement
            feather.replace();
        } else {
            // Handle case where user is not found
            document.querySelector('.profile-page .container').innerHTML = '<h1>Profile not found.</h1><p><a href="index.html">Go back to homepage</a>.</p>';
        }
    }
});