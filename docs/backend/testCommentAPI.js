async function testComment() {
    
    const response = await
 fetch("http://localhost:3006/comment", {
       
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: "demo_user",
            comment: "send me link",
            commentId: "demo-comment-001",
            product: "Demo Product"
        })
    });

    console.log("Status:", response.status);
    console.log("Response:", await response.text());
}

testComment().catch(error =>
 console.log("Error:",error.message));

