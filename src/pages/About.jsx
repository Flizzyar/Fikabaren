import { Bar, Line } from 'react-chartjs-2'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js'

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
)

const team = [
    {
        name: 'Birgitta Lind',
        role: 'Grundare & bagare',
        image: '/images/about/team-1.webp'
    },
    { name: 'Jonas Ek', role: 'Konditor', image: '/images/about/team-2.webp' },
    {
        name: 'Amira Haddad',
        role: 'Barista',
        image: '/images/about/team-3.webp'
    },
    {
        name: 'Pelle Sundin',
        role: 'Kafévärd',
        image: '/images/about/team-4.webp'
    }
]

const years = ['2019', '2020', '2021', '2022', '2023', '2024', '2025']

export default function About() {
    return (
        <div className="page">
            <h1 className="page-title">Om Fikabaren</h1>

            <img
                src="/images/about/interior.webp"
                alt="Interiören på Fikabaren"
                className="about-hero"
                width="1200"
                height="800"
                loading="eager"
            />

            <section className="about-text" aria-label="Om Fikabaren">
                <p>
                    Fikabaren startades 1998 av Birgitta Lind i en gammal
                    mjölkbutik. Det som började med en ugn och tre sorters
                    bullar har vuxit till ett av stadens mest älskade kaféer.
                </p>
                <p>
                    Vi tror på enkla råvaror, långa jäsningar och att fika är
                    något man ska ta sig tid för. Därför har vi inga take
                    away-muggar i plast och vi skänker allt som blir över till
                    det lokala härbärget.
                </p>
            </section>

            <section aria-labelledby="statistics-title">
                <h2 id="statistics-title">Fikabaren i siffror</h2>

                <div className="charts">
                    <figure className="chart">
                        <figcaption>
                            Antal bakade kanelbullar per år, i tusental.
                        </figcaption>
                        <Bar
                            role="img"
                            aria-label="Stapeldiagram över bakade kanelbullar från 2019 till 2025. Antalet ökar från 42 till 92 tusen."
                            data={{
                                labels: years,
                                datasets: [
                                    {
                                        label: 'Bakade kanelbullar (tusental)',
                                        data: [42, 38, 51, 64, 71, 80, 92],
                                        backgroundColor: '#c7a17a'
                                    }
                                ]
                            }}
                            options={{
                                responsive: true,
                                plugins: {
                                    title: {
                                        display: true,
                                        text: 'Bakade kanelbullar'
                                    }
                                }
                            }}
                        />
                    </figure>

                    <figure className="chart">
                        <figcaption>
                            Genomsnittligt antal sålda koppar kaffe per dag och
                            år.
                        </figcaption>
                        <Line
                            role="img"
                            aria-label="Linjediagram över sålda koppar kaffe per dag från 2019 till 2025. Antalet ökar från 180 till 355."
                            data={{
                                labels: years,
                                datasets: [
                                    {
                                        label: 'Koppar kaffe per dag',
                                        data: [
                                            180, 120, 210, 260, 300, 320, 355
                                        ],
                                        borderColor: '#6b4226'
                                    }
                                ]
                            }}
                            options={{
                                responsive: true,
                                plugins: {
                                    title: {
                                        display: true,
                                        text: 'Koppar kaffe per dag'
                                    }
                                }
                            }}
                        />
                    </figure>
                </div>
            </section>

            <section aria-labelledby="team-title">
                <h2 id="team-title">Vi som jobbar här</h2>

                <div className="team">
                    {team.map((m) => (
                        <article key={m.name} className="team-member">
                            <img
                                src={m.image}
                                alt={`Porträtt av ${m.name}`}
                                width="1000"
                                height="1000"
                                loading="lazy"
                            />
                            <h3 className="team-name">{m.name}</h3>
                            <p className="muted">{m.role}</p>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    )
}
