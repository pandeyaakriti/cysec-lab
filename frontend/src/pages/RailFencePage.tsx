//frontend/src/pages/RailFencePage.tsx
import CipherInterface from "../components/CipherInterface";

function RailFencePage() {
  return (
    <CipherInterface
      title="Rail Fence Cipher"
      entry="002"
      description="A transposition cipher that rearranges characters across two alternating rails."
      endpoint="/api/rail-fence"
    />
  );
}

export default RailFencePage;
