export default function VideoSection() {
  return (
    <section id='video' className='h-dvh w-full'>
      <video
        className='absolute h-full min-h-dvh w-full object-cover object-center'
        autoPlay
        muted
        playsInline
        loop
      >
        <source src='/assets/background-video.mp4'></source>
      </video>
    </section>
  );
}
