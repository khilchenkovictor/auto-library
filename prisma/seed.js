import sections from '../server/database/section.json' with { type: 'json' };
import { prisma } from '../server/database/db.js';

async function main() {
    for (const section of sections) {
        await prisma.section.upsert({
            where: { id: section.id },
            update: { title: section.title },
            create: { id: section.id, title: section.title },
        });
    }

    console.log(`Seeded ${sections.length} sections`);
}

main()
    .catch((error) => {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());