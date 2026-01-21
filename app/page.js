'use client';

import styled from 'styled-components';
import { useState } from 'react';
import { Header, Button as BaseButton } from 'project-uts-copy';

/* ================== STYLES ================== */

const Page = styled.main`
  font-family: 'Poppins', sans-serif;
`;

const CustomHeader = styled.header`
  width: 100%;
  background: #800000;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  position: sticky;
  top: 0;
  z-index: 100;
`;

const Logo = styled.div`
  font-weight: 700;
  font-size: 1.5rem;
`;

const Nav = styled.nav`
  display: flex;
  gap: 2rem;
  justify-content: center;
  flex: 1;
`;

const NavLink = styled.a`
  color: white;
  text-decoration: none;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

const UserActions = styled.div`
  display: flex;
  gap: 1rem;
`;

const Hero = styled.section`
  min-height: calc(100vh - 72px);
  background: linear-gradient(135deg, #800000, #2c1a1a);
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 2rem;
`;

const Title = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  max-width: 600px;
  font-size: 1.1rem;
  opacity: 0.9;
  margin-bottom: 2rem;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
`;

/* OVERRIDE BUTTON LIBRARY */
const WhiteTextButton = styled(BaseButton)`
  color: white !important;
  border-color: white !important;

  &:hover {
    background: white !important;
    color: #800000 !important;
  }
`;

const Section = styled.section`
  padding: 4rem 2rem;
  max-width: 1100px;
  margin: auto;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const Card = styled.div`
  background: linear-gradient(135deg, #800000, #2c1a1a);
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0,0,0,0.08);
  text-align: left;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: white; /* Teks di card putih */

  transition: all 0.3s ease; /* smooth transition untuk efek hover */

  &:hover {
    transform: translateY(-10px); /* sedikit terangkat */
    box-shadow: 0 20px 40px rgba(0,0,0,0.2); /* shadow lebih besar */
  }
`;

const CardImage = styled.img`
  width: 100%;
  border-radius: 12px;
  margin-bottom: 1rem;
`;

const CardTitle = styled.h3`
  font-size: 1.0rem;
  margin-bottom: 0.5rem;
`;

const CardDescription = styled.p`
  font-size: 0.65rem;
  color: #f0f0f0;
`;

const CardPrice = styled.p`
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #f0f0f0;
`;

const OrderButton = styled(BaseButton)`
  background-color: #f0f0f0;
  color: #800000;
  fobnt-weight: 600;

  &:hover {
    background-color: #f0f0f0;
    color: #800000;
    transform: translateY(-2px);
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 2rem;
  font-size: 0.9rem;
  color: #f9f9f; /* putih terang agar kontras di background maroon */
`;

const ContactSection = styled.section`
  padding: 4rem 2rem;
  text-align: center;
  background: linear-gradient(135deg, #800000, #2c1a1a);
  color: white;
`;

const ContactTitle = styled.h2`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  text-align: center;
`;

const ContactForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 2rem;
`;

const Input = styled.input`
  padding: 0.75rem 1rem;
  border-radius: 8px;
  border: 1px solid #180303;
`;

const Textarea = styled.textarea`
  padding: 0.75rem 1rem;
  border-radius: 8px;
  border: 1px solid #d1d1d1;
  resize: vertical;
`;

const SubmitButton = styled(BaseButton)`
  background-color: #800000;
  color: white;
  font-weight: 600;

  &:hover {
    background-color: #a30000;
    transform: translateY(-2px);
  }
`;

const FlexWrapper = styled.div`
  display: flex;
  gap: 2rem;
  flex-wrap: wrap; /* supaya responsif di layar kecil */
`;

const AboutText = styled.div`
  flex: 1; /* ambil 50% kira-kira */
  min-width: 250px;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const AboutWrapper = styled.div`
  display: flex;
  gap: 2rem;
  flex-wrap: wrap; /* responsive untuk layar kecil */
`;

const LeftColumn = styled.div`
  flex: 1;
  min-width: 250px;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const RightColumn = styled.div`
  flex: 1;
  min-width: 250px;
  display: flex;
  flex-direction: column;
`;

const Footer = styled.footer`
  background: #2c1a1a;
  color: white;
  text-align: center;
  padding: 1.5rem;
  font-size: 0.9rem;
`;

/* ================== PAGE ================== */

export default function LandingPage() {
   const [selectedMenu, setSelectedMenu] = useState(null);

   const menuItems = [
    { 
      image: '/images/kentang_ati.jpg', 
      title: 'Sambel Goreng Kentang dan Ati', 
      description: 'Kentang dan ati ayam dimasak dengan sambel khas DapoerKu, rasa pedas manis yang pas, cocok untuk makan siang atau malam.', 
      price: 'Rp 25.000'
    },
    { 
      image: '/images/udang.jpg', 
      title: 'Udang Goreng Asam Manis', 
      description: 'Udang segar digoreng renyah lalu disiram saus asam manis, memberikan kombinasi rasa gurih dan segar yang nikmat.', 
      price: 'Rp 30.000'
    },
    { 
      image: '/images/ayam.jpg', 
      title: 'Ayam Kecap', 
      description: 'Potongan ayam dimasak dengan kecap manis pilihan dan rempah alami, rasa manis dan gurih yang pas di lidah.', 
      price: 'Rp 28.000'
    },
    { 
      image: '/images/sop.jpg', 
      title: 'Sop Ayam Rumahan', 
      description: 'Sup ayam hangat dengan kaldu kaya rasa, irisan ayam dan sayuran segar, cocok dinikmati kapan saja.', 
      price: 'Rp 22.000'
    },
    { 
      image: '/images/Oseng-Tempe.jpg', 
      title: 'Oseng Tempe Pedas', 
      description: 'Tempe segar ditumis dengan bumbu pedas khas DapoerKu, gurih dan pedas pas, cocok disantap dengan nasi hangat.', 
      price: 'Rp 18.000'
    },
    { 
      image: '/images/cumii.jpg', 
      title: 'Cumi Sambal Ijo', 
      description: 'Cumi segar dimasak dengan sambal ijo pedas dan rempah, rasa segar dan gurih yang mantap di lidah.', 
      price: 'Rp 35.000'
    },
  ];

  return (
    <Page>
      {/* HEADER */}
      <CustomHeader>
        <Logo>DapoerKu</Logo>
         <Nav>
          <NavLink href="#">Beranda</NavLink>
          <NavLink href="#">Menu</NavLink>
          <NavLink 
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            const aboutSection = document.getElementById("about");
            if (aboutSection) {
              aboutSection.scrollIntoView({ behavior: "smooth" });
            }
          }}
          >
            Tentang 
          </NavLink>
        </Nav>

        <UserActions>
          <NavLink href="#">Login</NavLink>
          <NavLink href="#">Sign in</NavLink>
        </UserActions>
      </CustomHeader>

      {/* HERO */}
      <Hero>
        <Title>DapoerKu</Title>
        <Subtitle>
          Platform pemesanan makanan homemade yang praktis, higienis,
          dan langsung dari dapur terbaik ke rumah Anda.
        </Subtitle>

        <ButtonGroup>
          <BaseButton 
          label="Lihat Menu" 
          variant="default" 
          onClick={() => {
            const menuSection = document.getElementById("menu");
            if (menuSection) {
              menuSection.scrollIntoView({ behavior: "smooth" });
            }
          }}
          />
          <WhiteTextButton 
          label="Hubungi Kami" 
          variant="outline" 
          onClick={() => {
            const contactSection = document.getElementById("contact");
            if (contactSection) {
              contactSection.scrollIntoView({ behavior: "smooth" });
            }
          }}
          />
        </ButtonGroup>
      </Hero>

      {/* MENU */}
      <Section id="menu">
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Menu Kami</h2>
        <Grid>
          {menuItems.map((item, idx) => (
            <Card key={idx}>
              <CardImage src={item.image} alt={item.title} />
              <CardTitle>{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
              <CardPrice>{item.price}</CardPrice>
              <OrderButton 
              label="Pesan Sekarang" 
              variant="default" 
              onClick={() => {
                setSelectedMenu(item);
                const orderSection = document.getElementById("order");
                if (orderSection) {
                  orderSection.scrollIntoView({ behavior: "smooth" });
                }
              }}
            />
            </Card>
          ))}
        </Grid>
      </Section>

      <ContactSection id="order">
        <ContactTitle>Form Pemesanan</ContactTitle>
        <p>Isi form berikut untuk memesan makanan pilihan Anda:</p>
        
        <ContactForm>
          <Input type="text" placeholder="Nama Anda" required />
          <Input type="email" placeholder="Email" required />
          <Input type="text" value={selectedMenu?.title || ''} placeholder="Menu Pesanan" readOnly />
          <Input type="number" placeholder="Jumlah" required />
          <Textarea placeholder="Catatan (opsional)" rows={3} />
          <SubmitButton label="Kirim Pesanan" variant="default" />
        </ContactForm> 
      </ContactSection>

      {/* FEATURES */}
      <Section id="about">
        <AboutWrapper>
          {/* Kiri: Tentang DapoerKu */}
          <LeftColumn>
            <h2 style={{ fontWeight: 600, marginBottom: '1rem' }}>
              Tentang DapoerKu
            </h2>
            <p>
              Dapoerku didirikan sebagai usaha kuliner rumahan sejak 2020, berawal dari kecintaan pada masakan tradisional dan homemade. 
              Berfokus pada makanan sehat dan cita rasa autentik, Dapoerku lahir dari inspirasi resep keluarga yang diwariskan turun-temurun.
            </p>
          </LeftColumn>

          {/* Kanan: Kenapa Harus DapoerKu + card */}
          <RightColumn>
            <h2 style={{ fontWeight: 600, marginBottom: '1rem' }}>
              Kenapa Harus DapoerKu?
            </h2>
            <Grid>
              <Card>
                <h3>Makanan Fresh</h3>
                <p>Dimasak setelah pesanan masuk, bukan makanan stok.</p>
              </Card>
              <Card>
                <h3>Dapur Terverifikasi</h3>
                <p>Setiap penjual melewati proses kurasi dan verifikasi.</p>
              </Card>
              <Card>
                <h3>Pengiriman Cepat</h3>
                <p>Didukung kurir lokal agar makanan cepat sampai.</p>
              </Card>
              <Card>
                <h3>Menu Variatif</h3>
                <p>Beragam pilihan menu homemade yang selalu fresh.</p>
              </Card>
            </Grid>
          </RightColumn>
        </AboutWrapper>
      </Section>

      <ContactSection id="contact">
        <ContactTitle>Kontak Kami</ContactTitle>
        <p>Hubungi kami jika anda memiliki pertanyaan atau ingin informasi lebih lanjut.</p>
        <br></br>
        <ContactInfo>
        <span>📞 Telepon: 0812-3456-7890</span>
        <span>✉️ Email: info@dapoerku.com</span>
        <span>📍 Alamat: Jl. Mawar No. 12, Banyuwangi</span>
        </ContactInfo>
      </ContactSection>

      {/* FOOTER */}
      <Footer>
        © {new Date().getFullYear()} DapoerKu — Sistem Pemesanan Makanan Homemade
      </Footer>
    </Page>
  );
}
