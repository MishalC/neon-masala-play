var e=`// Test words for the ?talk page (#415). Made up for the test, and thrown away with it.
VAR sat = false
VAR asked = false

=== first ===
You must be Mala. We saw your lamp in the window last night.
+ [Come, sit for a bit.]
    ~ sat = true
    Only a minute, then. My rice is on. # worried
    This house was dark for so long. It is good to see it lit.
+ [Good morning. Who are you?]
    ~ asked = true
    From the farm next door. You will hear my hens before you see me. # laugh
+ [I'm still unpacking.]
    Of course. The house will wait for you, and so will I.
- I left two eggs on your step. Bring me a jar one day, if you like.
+ [I will. Thank you.]
    No hurry.
+ [What would you like in it?]
    Surprise me. Not too hot. # laugh
- -> END

=== second ===
{
- sat:
    Your step is a good place to sit. I brought my tea this time.
- asked:
    You asked who I am. Ask the hens, they will tell you I talk too much. # laugh
- else:
    Are the boxes empty yet? No? Mine took a year. # laugh
}
+ [Sit with me.]
    ~ sat = true
    Now I am in no hurry at all. # laugh
+ [I have to water the garden.]
    Go, go. The plants don't wait.
- -> END
`;export{e as default};