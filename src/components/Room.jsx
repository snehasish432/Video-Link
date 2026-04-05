import React, { useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';

const Room = () => {
    const { id } = useParams();
    const meetingRef = useRef(null);

    useEffect(() => {
        if (meetingRef.current) {
            const appID = 1802188833;
            const serverSecret = "20bd16dcb94a62c692e41fbcdd827da1";

            const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
                appID,
                serverSecret,
                id,
                Date.now().toString(),
                "Video-Link"
            );

            const zp = ZegoUIKitPrebuilt.create(kitToken);

            zp.joinRoom({
                container: meetingRef.current,
                sharedLinks: [
                    {
                        name: 'Invite Link',
                        url: `http://localhost:5173/room/${id}`,
                    },
                ],
                scenario: {
                    mode: ZegoUIKitPrebuilt.OneONOneCall,
                },
            });
        }
    }, [id]);

    const copyLink = () => {
        navigator.clipboard.writeText(`http://localhost:5173/room/${id}`);
        alert("Link copied!");
    };

    return (
        <div className="w-screen h-screen bg-gray-900 text-white flex flex-col overflow-hidden">

            <div className="flex justify-between items-center px-6 py-4 bg-gray-800 shadow-lg flex-shrink-0">
                <h1 className="text-xl font-semibold">Video-Link</h1>

                <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-300">
                        Room ID: {id}
                    </span>

                    <button 
                        onClick={copyLink}
                        className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm transition"
                    >
                        Copy Link
                    </button>
                </div>
            </div>

            <div className="flex-1 relative">
                <div 
                    ref={meetingRef} 
                    className="absolute inset-0"
                />
            </div>

        </div>
    )
}

export default Room;