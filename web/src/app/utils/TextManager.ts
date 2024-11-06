export default function formatString(Text: string, MaxLength: number) {
    if(Text) {
        // Check if the text length is greater than the specified max length
        if (Text.length > MaxLength) {
            // Truncate the text and add "..."
            return Text.slice(0, MaxLength - 3) + "...";
        }
        // If text is within the max length, return it as is
        return Text;
    }
}
