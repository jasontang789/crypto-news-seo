import { createClient } from '@sanity/client';

const client = createClient({
    projectId: '2etabdqt',
    dataset: 'production',
    useCdn: false,
    token: 'skMmzGE3AK23NmuxVaKJjQimyNdg85tPi2jJw4VYSWQCj9jyMymrxEPXEUfAA2LWPDkk1fzQT1nV5yOE9GYk2IWbMzvRHw7rkc5KHd53DDPztK6CyQWgSGRca6C0NmRHewZIKUgBOdPAm6IPs9S3A2JtRx4xtmuQ53nopt9leJibr544KA8q',
    apiVersion: '2024-01-01',
});

async function getAuthorAndCategories() {
    // Get the first author
    const authors = await client.fetch('*[_type == "author"][0]');

    // Get all categories
    const categories = await client.fetch('*[_type == "cryptoCategory"]');

    const categoryMap = categories.reduce((acc: any, cat: any) => {
        acc[cat.title] = cat._id;
        return acc;
    }, {});

    return { authorId: authors._id, categoryMap };
}

const articles = [
    {
        title: 'Bitcoin Consolidates Between $84K-$94K as Market Awaits Year-End Breakout',
        slug: 'bitcoin-consolidates-84k-94k-year-end',
        category: 'Bitcoin News',
        newsType: 'analysis',
        isBreakingNews: false,
        cryptoTags: ['BTC', 'Bitcoin', 'Trading', 'Market Analysis'],
        relatedCoins: ['BTC'],
        excerpt: 'Bitcoin has been range-bound for over a month as traders watch key support and resistance levels heading into 2026.',
        readTime: 4,
        content: `Bitcoin (BTC) has been trading in a narrow range between $84,000 and $94,000 for approximately one month, marking a period of consolidation after experiencing its worst quarter since 2018. Currently trading around $89,700, the leading cryptocurrency is down 22.54% in Q4 2025 and 5.25% year-to-date.

Technical analysts are closely monitoring several critical price levels. Primary support sits at $80,400 with extended support at $73,777. On the resistance side, immediate resistance is at $97,100 with the psychological barrier at $100,000.

Despite bearish sentiment attributed to ETF outflows and selling pressure from whale wallets, long-term holders over 5 years have shown "diamond hands," maintaining their positions through volatility.

Interestingly, the network hash rate dropped 4% recently—the sharpest decline since April 2024. Historically, miner capitulation has served as a contrarian bullish indicator, often preceding price recoveries.

Institutional players continue accumulating, with Digital Asset Treasuries acquiring 42,000 BTC in recent weeks, representing their largest accumulation since July 2025.`,
        seo: {
            metaTitle: 'Bitcoin Price Consolidates at $84K-$94K | December 2025 Analysis',
            metaDescription: 'Bitcoin trades in a tight range as Q4 2025 ends. Analysis of key support levels, resistance zones, and what\'s next for BTC heading into 2026.',
            keywords: ['bitcoin price', 'btc consolidation', 'bitcoin market analysis', 'cryptocurrency trading'],
        },
    },
    {
        title: 'Bitcoin Hash Rate Drops 4% as Miners Capitulate: Bullish Signal or Warning?',
        slug: 'bitcoin-hash-rate-drops-miner-capitulation',
        category: 'Bitcoin News',
        newsType: 'breaking',
        isBreakingNews: true,
        cryptoTags: ['BTC', 'Bitcoin Mining', 'Hash Rate', 'Network Security'],
        relatedCoins: ['BTC'],
        excerpt: 'The Bitcoin network experienced its sharpest hash rate decline since April 2024, historically a contrarian bullish indicator.',
        readTime: 3,
        content: `The Bitcoin network hash rate declined 4% in recent days, marking the most significant drop since April 2024. This decline signals what many analysts call "miner capitulation"—a phenomenon where less efficient mining operations shut down due to unprofitability.

Miner capitulation occurs when Bitcoin price declines make mining less profitable, energy costs eat into thin margins, and older, less efficient mining hardware becomes unprofitable. This forces smaller mining operations to shut down temporarily or permanently.

Historically, miner capitulation has preceded significant Bitcoin price rallies, including events in November 2018, March 2020, and April 2024. The logic behind this contrarian indicator includes weak hands exiting the market, network difficulty adjusting downward, reduced selling pressure from miners, and market participants recognizing capitulation as a potential bottom signal.

Publicly traded mining companies with efficient operations and strong balance sheets continue expanding, including Marathon Digital Holdings, Riot Platforms, and CleanSpark. These institutional miners view current conditions as opportunity rather than crisis.`,
        seo: {
            metaTitle: 'Bitcoin Hash Rate Plunges 4%: Is Miner Capitulation Bullish for BTC?',
            metaDescription: 'Bitcoin network hash rate drops 4% in December 2025. Explore what miner capitulation means for BTC price and why this could signal a market bottom.',
            keywords: ['bitcoin hash rate', 'miner capitulation', 'bitcoin mining', 'btc network security'],
        },
    },
    {
        title: 'Ethereum\'s Fusaka Upgrade: The Biggest Blockchain Enhancement Since The Merge',
        slug: 'ethereum-fusaka-upgrade-biggest-enhancement',
        category: 'DeFi & Ethereum',
        newsType: 'guide',
        isBreakingNews: false,
        cryptoTags: ['ETH', 'Ethereum', 'DeFi', 'Blockchain Upgrade', 'Fusaka'],
        relatedCoins: ['ETH'],
        excerpt: 'Ethereum\'s Fusaka upgrade promises enhanced speed, efficiency, and scalability through PeerDAS and increased block gas limits.',
        readTime: 5,
        content: `The Ethereum network is undergoing its most significant transformation since The Merge with the Fusaka upgrade, promising to revolutionize blockchain efficiency, speed, and cost-effectiveness for the thriving DeFi ecosystem.

Fusaka introduces two core improvements: PeerDAS (Peer Data Availability Sampling) for improved scalability and reduced costs, and Block Gas Limit Increases allowing more transactions per block and reduced network congestion.

Ethereum maintains approximately 63% of the overall DeFi market share, with Total Value Locked (TVL) reaching $99.4 billion in December 2025. The upgrade will enhance DeFi protocol performance with faster transaction finality, more efficient lending and borrowing, improved liquidity, and better support for complex smart contracts.

As of December 2025, nearly 29% of all ETH is staked, contributing to network security and deflationary pressure on supply. Layer 2 solutions with combined TVL of $43.3 billion stand to gain substantially from enhanced data availability and improved transaction throughput.

The upgrade comes as institutions increasingly embrace Ethereum-based DeFi, with Ethereum ETFs attracting $10 billion in inflows throughout 2025 and combined Bitcoin and Ethereum ETF assets exceeding $115 billion.`,
        seo: {
            metaTitle: 'Ethereum Fusaka Upgrade Explained: PeerDAS & Block Gas Limit Increases',
            metaDescription: 'Complete guide to Ethereum\'s Fusaka upgrade in December 2025. Learn how PeerDAS and block gas limit increases will transform DeFi scalability.',
            keywords: ['ethereum fusaka', 'eth upgrade', 'ethereum scalability', 'peerdas', 'ethereum defi'],
        },
    },
    {
        title: 'DeFi Goes Mainstream: How Traditional Finance Is Embracing Ethereum in 2025',
        slug: 'defi-institutional-adoption-ethereum-2025',
        category: 'DeFi & Ethereum',
        newsType: 'analysis',
        isBreakingNews: false,
        cryptoTags: ['DeFi', 'Ethereum', 'Institutional', 'Stablecoins', 'RWA'],
        relatedCoins: ['ETH', 'USDT', 'USDC'],
        excerpt: 'Traditional financial institutions are integrating DeFi faster than anticipated, with stablecoins and real-world asset tokenization leading the charge.',
        readTime: 5,
        content: `December 2025 marks a watershed moment for decentralized finance as institutional players integrate blockchain technology faster than market participants anticipated. The lines between traditional finance (TradFi) and DeFi continue blurring as major institutions embrace Ethereum-based innovations.

Stablecoins have emerged as the critical link, with dollar-backed stablecoins growing 50% in circulation throughout 2025, representing 30% of all on-chain crypto transaction volume with annual volumes exceeding $4 trillion. The GENIUS Act, passed in July 2025, established a federal framework for stablecoins including mandatory reserve transparency requirements and operational standards.

Tokenized real-world assets on blockchain networks exceeded tens of billions of dollars in 2025, driven primarily by U.S. Treasury tokenization, private credit markets, and real estate tokenization. Ethereum ETFs proved wildly successful with $10 billion in net inflows throughout the year.

Institutional-grade DeFi lending protocols experienced significant momentum, with platforms like Aave, Morpho, and Compound gaining renewed institutional interest. Layer 2 networks achieved $43.3 billion in Total Value Locked by November 2025, with projections to surpass Layer 1 by Q3 2026.

As 2025 concludes, the trajectory is clear: DeFi is no longer experimental technology but emerging financial infrastructure.`,
        seo: {
            metaTitle: 'Institutions Embrace DeFi: 2025\'s Breakthrough Year for Blockchain Finance',
            metaDescription: 'Discover how major financial institutions adopted DeFi in 2025, from stablecoin frameworks to real-world asset tokenization and Ethereum ETFs.',
            keywords: ['defi institutional', 'ethereum finance', 'stablecoin adoption', 'real world assets', 'ethereum etf'],
        },
    },
    {
        title: 'NFTs Shift From Speculation to Utility: Gaming and Real-World Applications Lead 2025',
        slug: 'nfts-shift-utility-gaming-real-world-2025',
        category: 'NFTs & Web3',
        newsType: 'analysis',
        isBreakingNews: false,
        cryptoTags: ['NFT', 'Web3', 'Gaming', 'Play-to-Earn', 'Phygital'],
        relatedCoins: ['ETH', 'SOL', 'MATIC'],
        excerpt: 'The NFT market evolved in 2025 from digital art to practical utilities including gaming assets, event tickets, and tokenized real estate.',
        readTime: 5,
        content: `December 2025 marks a significant inflection point for non-fungible tokens as the market shifts decisively from speculative digital art to practical, utility-driven applications across gaming, real-world assets, and Web3 infrastructure.

Ethereum retains commanding market leadership with 62% of weekly NFT sales volume ($33.7 million), though emerging competitors like BNB Chain, Mythos Chain, and Solana are making gains. Web3 gaming emerged as the primary driver of NFT adoption in 2025.

The new generation of Play-to-Earn 2.0 addresses previous criticisms with balanced economy design, true asset ownership, and focus on gameplay quality over earnings. Leading games include the Immutable X ecosystem with Gods Unchained, Illuvium, and Guild of Guardians.

"Phygital" NFTs—connecting physical products with digital tokens—gained significant traction in luxury goods authentication, event ticketing, and real estate. Major concerts and sports events are using NFT tickets to eliminate scalping and fraud while providing additional perks and collectible value.

AI integration revolutionized NFT generation with Dynamic NFTs (dNFTs) that evolve based on user interaction and iNFTs (Intelligent NFTs) with embedded AI personalities. NFTs are also evolving into financial instruments through collateralized lending platforms and fractional ownership.`,
        seo: {
            metaTitle: 'NFT Evolution 2025: From Digital Art to Gaming & Real-World Utility',
            metaDescription: 'How NFTs transformed in 2025 with practical applications in gaming, ticketing, and real-world assets. Explore Play-to-Earn 2.0 and phygital NFTs.',
            keywords: ['nft utility', 'web3 gaming', 'nft gaming', 'play to earn', 'phygital nfts'],
        },
    },
    {
        title: 'Solana Ecosystem Surges as Speed and Low Fees Attract Developers and Users',
        slug: 'solana-ecosystem-growth-defi-nft-2025',
        category: 'Altcoins',
        newsType: 'analysis',
        isBreakingNews: false,
        cryptoTags: ['SOL', 'Solana', 'Altcoins', 'DeFi', 'NFT'],
        relatedCoins: ['SOL', 'AVAX', 'MATIC'],
        excerpt: 'Solana\'s high-throughput blockchain continues gaining market share as developers prioritize speed and cost-effectiveness.',
        readTime: 4,
        content: `Solana (SOL) has solidified its position as a leading Ethereum alternative throughout 2025, with its high-performance blockchain attracting developers, users, and institutional participation across DeFi, NFTs, and emerging Web3 applications.

Solana's architecture provides distinct advantages with 65,000+ theoretical transactions per second, 400 millisecond average block time, and sub-cent transaction costs ($0.00025 average). The innovative Proof-of-History consensus combined with Proof-of-Stake enables time-stamped transactions, parallel processing, and energy-efficient operation.

Solana's DeFi Total Value Locked has grown substantially with leading protocols like Jupiter (DEX aggregator), MarginFi (lending/borrowing), and Solend (money market). The NFT market share is growing with $4.4 million in weekly sales, capturing fourth position among all blockchains.

The developer ecosystem expanded significantly in 2025 with improved programming ease using Rust, regular hackathons, and ecosystem grants. Major projects deployed include Helium (decentralized wireless), Audius (music streaming), Render Network (GPU rendering), and Hivemapper (mapping).

Network reliability dramatically improved with reduced downtime incidents and over 1,900 active validators. Looking ahead to 2026, the Firedancer client promises 1 million+ TPS capability, while the Saga smartphone drives physical adoption.`,
        seo: {
            metaTitle: 'Solana Ecosystem Growth 2025: DeFi, NFTs & Developer Adoption Surge',
            metaDescription: 'Explore Solana\'s remarkable ecosystem expansion in 2025. Discover why developers choose SOL for DeFi, NFTs over Ethereum.',
            keywords: ['solana ecosystem', 'sol price', 'solana defi', 'solana nft', 'blockchain scalability'],
        },
    },
];

async function importArticles() {
    console.log('🚀 Starting bulk article import...\n');

    try {
        const { authorId, categoryMap } = await getAuthorAndCategories();

        console.log(`✅ Found author ID: ${authorId}`);
        console.log(`✅ Found ${Object.keys(categoryMap).length} categories\n`);

        for (const article of articles) {
            console.log(`📝 Creating: ${article.title.substring(0, 50)}...`);

            const doc = {
                _type: 'cryptoNewsArticle',
                title: article.title,
                slug: {
                    _type: 'slug',
                    current: article.slug,
                },
                author: {
                    _type: 'reference',
                    _ref: authorId,
                },
                categories: [{
                    _type: 'reference',
                    _ref: categoryMap[article.category],
                    _key: Math.random().toString(36).substr(2, 9),
                }],
                cryptoTags: article.cryptoTags,
                relatedCoins: article.relatedCoins,
                excerpt: article.excerpt,
                content: [
                    {
                        _type: 'block',
                        _key: Math.random().toString(36).substr(2, 9),
                        style: 'normal',
                        children: [{
                            _type: 'span',
                            text: article.content,
                        }],
                    },
                ],
                isBreakingNews: article.isBreakingNews,
                newsType: article.newsType,
                seo: article.seo,
                publishedAt: new Date().toISOString(),
                readTime: article.readTime,
            };

            const result = await client.create(doc);
            console.log(`   ✅ Created with ID: ${result._id}\n`);
        }

        console.log('🎉 Successfully imported all articles!');
        console.log('\n📍 View them at: http://localhost:3333');

    } catch (error) {
        console.error('❌ Error importing articles:', error);
    }
}

importArticles();
