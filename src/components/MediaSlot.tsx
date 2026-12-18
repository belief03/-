import Image from "next/image";

type MediaSlotProps = {
  image: string | null;
  label: string;
};

export function MediaSlot({ image, label }: MediaSlotProps) {
  if (image) {
    return (
      <div className="media-frame">
        <Image
          src={image}
          alt={`${label}の写真`}
          width={800}
          height={1000}
          className="media-photo"
        />
      </div>
    );
  }

  return (
    <div className="media-slot" role="img" aria-label={`${label}の写真は未設定`}>
      <span>Photo</span>
    </div>
  );
}
