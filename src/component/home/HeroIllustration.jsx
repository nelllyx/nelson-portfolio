import illustration from "./nelson-illustration.svg";

// Kept on its own so the image can be swapped later. The SVG is a flat illustration
// traced from Nelson's photo (public/IMG_4490.JPG), with the face drawn from its landmarks.
const HeroIllustration = ({ className }) => (
    <div className={className}>
        <img
            src={illustration}
            width="693"
            height="1000"
            alt="Illustration of Nelson in a grey T-shirt with his arms crossed"
        />
    </div>
);

export default HeroIllustration;
