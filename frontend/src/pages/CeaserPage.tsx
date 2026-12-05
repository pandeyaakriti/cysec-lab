//frontend/src/pages/CeaserPage.tsx
import CipherInterface from "../components/CipherInterface";
function CaesarPage() {
  return (
    <CipherInterface
      title="Caesar Cipher"
      entry="001"
      description="A substitution cipher that shifts each letter by a fixed number of positions in the alphabet."
      endpoint="/api/caesar"
      showShift={true}
    />
  );
}

export default CaesarPage;
