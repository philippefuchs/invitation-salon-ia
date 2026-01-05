import React from 'react';
import { Speaker } from '../App';

interface Props {
    dateLieu: string;
    subject: string;
    speakers: Speaker[];
}

const InvitationTemplate: React.FC<Props> = ({ dateLieu, subject, speakers }) => {
    // --- CONSTANTS FROM AUDIT ---
    const BG_COLOR = '#fcfafb';
    const SCALE = 1000 / 1916;

    const photoY = 598 * SCALE; // ~312px (Center of the circle)
    const nameTopY = 755 * SCALE;  // ~394px (Top of naming text)

    const speakerX = [
        216 * SCALE,
        585 * SCALE,
        938 * SCALE
    ];

    const maskStyle: React.CSSProperties = {
        position: 'absolute',
        backgroundColor: BG_COLOR,
        zIndex: 1
    };

    return (
        <div style={{
            width: '1000px',
            height: '562px',
            position: 'relative',
            overflow: 'hidden',
            fontFamily: "'Inter', sans-serif",
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            userSelect: 'none',
            backgroundImage: 'url(/invitation.png)',
            backgroundSize: '100% 100%',
            backgroundColor: BG_COLOR
        }}>
            {/* --- INVISIBLE MASKS --- */}

            {/* Mask Date/Lieu line */}
            <div style={{ ...maskStyle, top: '65px', left: '35px', width: '450px', height: '45px' }} />

            {/* Mask Sujet block */}
            <div style={{ ...maskStyle, top: '140px', left: '35px', width: '530px', height: '110px', backgroundColor: 'white' }} />

            {/* Surgical Masks for individual speakers */}
            {speakerX.map((x, i) => (
                <React.Fragment key={`mask-${i}`}>
                    {/* Mask original photo circle */}
                    <div style={{
                        ...maskStyle,
                        top: (photoY - 75) + 'px',
                        left: (x - 75) + 'px',
                        width: '150px',
                        height: '150px',
                        borderRadius: '50%',
                        zIndex: 2
                    }} />
                    {/* Mask original text areas below photo */}
                    <div style={{
                        ...maskStyle,
                        top: (nameTopY - 5) + 'px',
                        left: (x - 100) + 'px',
                        width: '200px',
                        height: '110px',
                        zIndex: 2
                    }} />
                </React.Fragment>
            ))}

            {/* Mask original logos area */}
            <div style={{ ...maskStyle, bottom: '15px', left: '30px', width: '600px', height: '80px', zIndex: 2 }} />

            {/* --- CONTENT OVERLAYS --- */}

            {/* Date et Lieu */}
            <div style={{
                position: 'absolute',
                top: '71px',
                left: '38px',
                zIndex: 10
            }}>
                <p style={{
                    fontSize: '24px',
                    fontWeight: 500,
                    margin: 0,
                    color: '#1a1a1a',
                    letterSpacing: '-1.1px'
                }}>
                    {dateLieu}
                </p>
            </div>

            {/* Sujet */}
            <div style={{
                position: 'absolute',
                top: '150px',
                left: '38px',
                width: '510px',
                zIndex: 10
            }}>
                <h2 style={{
                    fontSize: '34px',
                    lineHeight: '1.2',
                    fontWeight: 700,
                    margin: 0,
                    color: '#1a1a1a',
                    whiteSpace: 'pre-line',
                    fontFamily: "'Outfit', sans-serif"
                }}>
                    {subject}
                </h2>
            </div>

            {/* Precisely Positioned Speakers */}
            {speakerX.map((x, i) => {
                const speaker = speakers[i];
                if (!speaker) return null;
                return (
                    <div key={speaker.id} style={{
                        position: 'absolute',
                        left: (x - 100) + 'px', // Centering 200px width container on x
                        top: (photoY - 72.5) + 'px', // Top edge of the 145px circle starting so center is at photoY
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        width: '200px',
                        zIndex: 10
                    }}>
                        {/* Photo Avatar */}
                        <div style={{
                            width: '145px',
                            height: '145px',
                            borderRadius: '50%',
                            overflow: 'hidden',
                            border: '2px solid white',
                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                            backgroundColor: '#fff',
                            marginBottom: (nameTopY - photoY - 72.5) + 'px' // Calculate gap so text starts exactly at nameTopY
                        }}>
                            <img src={speaker.image} alt={speaker.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>

                        {/* Text Labels */}
                        <div style={{ width: '220px' }}>
                            <p style={{ fontWeight: 800, fontSize: '15.5px', margin: '0 0 3px 0', color: '#1a1a1a' }}>{speaker.name}</p>
                            <p style={{ color: '#444', fontSize: '12.5px', margin: 0, lineHeight: 1.25, fontWeight: 500, opacity: 0.9 }}>{speaker.role}</p>
                            <p style={{ color: '#444', fontSize: '12.5px', margin: 0, fontWeight: 500, opacity: 0.9 }}>{speaker.company}</p>
                        </div>
                    </div>
                );
            })}

            {/* Partner Logos */}
            <div style={{
                position: 'absolute',
                bottom: '22px',
                left: '42px',
                width: '580px',
                height: '55px',
                zIndex: 10,
                display: 'flex',
                alignItems: 'center',
                mixBlendMode: 'multiply'
            }}>
                <img src="/logos.png" style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} alt="Partner Logos" />
            </div>
        </div>
    );
};

export default InvitationTemplate;
