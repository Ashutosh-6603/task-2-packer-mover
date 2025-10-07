import SectionHeader from "../common/SectionHeader";

export default function Partners() {
  return (
    <section className="py-16 bg-white">
      <div className="container-size mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <SectionHeader
            number={"06"}
            firstHalf={"Our"}
            secondHalf={"Partners"}
          />
          <p className="italic text-gray-600 leading-relaxed mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maeconas
            venenatis
            <br />
            ante mauris congue dui.
          </p>
        </div>
      </div>
    </section>
  );
}
