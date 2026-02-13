import jsPDF from 'jspdf';
import { toPng } from 'html-to-image';
import type { DaggerheartCard } from '../types';
import { createRoot } from 'react-dom/client';
import { CardCanvas } from '../components/CardCanvas';

// Card dimensions in mm
const CARD_WIDTH = 63.5;
const CARD_HEIGHT = 88.9;
// const GAP = 0; // Unused
// 3 * 63.5 = 190.5mm. Fits in A4 width (210mm) with ~10mm margin.
// 3 * 88.9 = 266.7mm. Fits in A4 height (297mm) with ~15mm margin.

export async function exportToPdf(cards: DaggerheartCard[]) {
    const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
    });

    const hiddenContainer = document.createElement('div');
    hiddenContainer.style.position = 'absolute';
    hiddenContainer.style.top = '-9999px';
    hiddenContainer.style.left = '-9999px';
    document.body.appendChild(hiddenContainer);

    try {
        let col = 0;
        let row = 0;
        const marginX = (210 - (CARD_WIDTH * 3)) / 2;
        const marginY = (297 - (CARD_HEIGHT * 3)) / 2;

        for (let i = 0; i < cards.length; i++) {
            const card = cards[i];

            // Render card to DOM
            const cardContainer = document.createElement('div');
            // Must match the size in pixels that html-to-image expects or scale it.
            // CardCanvas uses 375px width in UI.
            // We generally want high res. 63.5mm @ 300dpi ~ 750px.
            // Let's force a size on the container.
            cardContainer.style.width = '750px';
            cardContainer.style.height = '1050px';
            hiddenContainer.appendChild(cardContainer);

            const root = createRoot(cardContainer);
            // We need to wrap it in a Promise to wait for render
            await new Promise<void>((resolve) => {
                root.render(
                    <CardCanvas
                        card={card}
                        onUpdate={() => { }} // Read-only
                    />
                );
                // Give it a moment to render images
                setTimeout(resolve, 500); // 500ms hack for now, better to use onLoad callback if possible
            });

            // Capture
            const dataUrl = await toPng(cardContainer, { quality: 0.95, pixelRatio: 1 });

            // Add to PDF
            // Position
            const x = marginX + (col * CARD_WIDTH);
            const y = marginY + (row * CARD_HEIGHT);

            doc.addImage(dataUrl, 'PNG', x, y, CARD_WIDTH, CARD_HEIGHT);

            // Update grid
            col++;
            if (col >= 3) {
                col = 0;
                row++;
            }

            // New page if full
            if (row >= 3 && i < cards.length - 1) {
                doc.addPage();
                col = 0;
                row = 0;
            }

            // Cleanup current card
            root.unmount();
            hiddenContainer.removeChild(cardContainer);
        }

        doc.save('daggerheart-cards.pdf');

    } catch (error) {
        console.error('Export failed', error);
    } finally {
        document.body.removeChild(hiddenContainer);
    }
}

export async function exportToPng(card: DaggerheartCard) {
    const hiddenContainer = document.createElement('div');
    hiddenContainer.style.position = 'absolute';
    hiddenContainer.style.top = '-9999px';
    hiddenContainer.style.left = '-9999px';
    document.body.appendChild(hiddenContainer);

    try {
        const cardContainer = document.createElement('div');
        // CardCanvas uses 375px width in UI.
        // We generally want high res. 63.5mm @ 300dpi ~ 750px.
        cardContainer.style.width = '750px';
        cardContainer.style.height = '1050px';
        hiddenContainer.appendChild(cardContainer);

        const root = createRoot(cardContainer);
        await new Promise<void>((resolve) => {
            root.render(
                <CardCanvas
                    card={card}
                    onUpdate={() => { }}
                />
            );
            setTimeout(resolve, 500);
        });

        const dataUrl = await toPng(cardContainer, { quality: 0.95, pixelRatio: 1 });

        const link = document.createElement('a');
        link.download = `${card.title || 'card'}.png`;
        link.href = dataUrl;
        link.click();

        root.unmount();
    } catch (error) {
        console.error('PNG Export failed', error);
    } finally {
        document.body.removeChild(hiddenContainer);
    }
}
