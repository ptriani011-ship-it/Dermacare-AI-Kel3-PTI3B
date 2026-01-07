document.addEventListener('DOMContentLoaded', () => {
    // 1. DISCLAIMER
    const modal = document.getElementById('disclaimer-modal');
    const closeBtn = document.getElementById('close-disclaimer');
    if (closeBtn) { 
        closeBtn.onclick = () => {
            modal.style.display = 'none';
            modal.classList.add('hidden');
        };
    }

    // 2. KAMUS FUNGSI KANDUNGAN (REASONING)
    const fungsiSkincare = {
        'Retinol': 'Mempercepat regenerasi sel kulit dan menyamarkan kerutan.',
        'Peptide': 'Meningkatkan elastisitas dan kekencangan kulit.',
        'Vitamin C': 'Mencerahkan kulit dan sebagai antioksidan kuat.',
        'Hyaluronic Acid': 'Memberikan hidrasi mendalam dan mengunci kadar air.',
        'Sunscreen SPF 50+': 'Melindungi kulit dari kerusakan UV dan pigmentasi.',
        'Broad Spectrum Sunscreen': 'Perlindungan maksimal dari sinar UVA dan UVB.',
        'Mineral Sunscreen': 'Perlindungan UV yang lembut untuk kulit sensitif/Rosacea.',
        'Niacinamide': 'Mengontrol minyak, memperkecil pori, dan mencerahkan.',
        'Zinc PCA': 'Menyeimbangkan produksi sebum dan anti-inflamasi.',
        'Salicylic Acid': 'Eksfoliasi ke dalam pori untuk mengatasi jerawat dan komedo.',
        'Clay Mask': 'Menyerap minyak berlebih dan membersihkan pori secara mendalam.',
        'Oil-free Moisturizer': 'Melembapkan tanpa menyumbat pori-pori.',
        'Gel Moisturizer': 'Hidrasi ringan yang tidak memicu minyak berlebih.',
        'Alpha Arbutin': 'Menghambat produksi melanin untuk memudarkan noda hitam.',
        'Tranexamic Acid': 'Mengatasi melasma dan PIH yang membandel.',
        'Centella Asiatica': 'Menenangkan kemerahan dan mempercepat penyembuhan kulit.',
        'Collagen Booster': 'Merangsang produksi protein untuk kekenyalan kulit.',
        'Benzoyl Peroxide (low dose)': 'Membunuh bakteri jerawat di dalam kulit.',
        'Benzoyl Peroxide': 'Mengatasi jerawat meradang dan bernanah.',
        'Anti-inflammatory Serum': 'Meredakan peradangan kulit yang parah.',
        'Allantoin': 'Mengurangi iritasi dan menenangkan kulit.',
        'Panthenol': 'Melembapkan dan memperbaiki barrier kulit.',
        'Madecassoside': 'Senyawa aktif untuk pemulihan jaringan kulit.',
        'Azelaic Acid': 'Meredakan kemerahan Rosacea dan menghaluskan kulit.',
        'Ceramide': 'Memperkuat lapisan pelindung (barrier) alami kulit.',
        'Glycerin': 'Menjaga kelembapan di lapisan terluar kulit.',
        'Squalane': 'Minyak alami yang menghaluskan dan melindungi kulit.',
        'AHA (Lactic/Glycolic Acid)': 'Eksfoliasi permukaan kulit untuk tekstur lebih halus.',
        'Caffeine': 'Menyegarkan kulit kusam dan mengurangi sembab.',
        'Cholesterol': 'Lemak esensial untuk memperbaiki barrier kulit.',
        'Fatty Acids': 'Menjaga kelembutan dan kesehatan barrier kulit.',
        'Urea (low dose)': 'Melembutkan kulit yang sangat kasar.',
        'Barrier Repair Cream': 'Krim intensif untuk memperbaiki kulit yang rusak.',
        'Lightweight Moisturizer': 'Pelembap ringan agar kulit tetap bernapas.',
        'Tea Tree Oil': 'Anti-bakteri alami untuk jerawat.'
    };

    // 3. BASIS PENGETAHUAN LENGKAP (K1 - K30)
    const basisPengetahuan = {
        'k1': { penyakit: "Aging Skin (Fine Lines & Wrinkles)", info: "Kondisi alami akibat penurunan kolagen dan elastisitas seiring bertambahnya usia.", solusi: ["Retinol", "Peptide", "Vitamin C", "Hyaluronic Acid", "Sunscreen SPF 50+"] },
        'k2': { penyakit: "Oily Skin", info: "Kelenjar sebum yang terlalu aktif menghasilkan minyak berlebih di permukaan wajah.", solusi: ["Niacinamide", "Zinc PCA", "Salicylic Acid", "Clay Mask", "Oil-free Moisturizer"] },
        'k3': { penyakit: "Hyperpigmentation", info: "Terjadinya penumpukan melanin yang tidak merata akibat sinar UV atau bekas luka.", solusi: ["Vitamin C", "Alpha Arbutin", "Tranexamic Acid", "Niacinamide", "Sunscreen SPF 50+"] },
        'k4': { penyakit: "Mild Inflammatory Acne", info: "Peradangan ringan pada pori-pori yang tersumbat, ditandai bintik merah.", solusi: ["Salicylic Acid", "Tea Tree Oil", "Centella Asiatica", "Niacinamide"] },
        'k5': { penyakit: "Loss of Skin Elasticity", info: "Melemahnya jaringan ikat kulit sehingga wajah tampak kurang kenyal.", solusi: ["Peptide", "Collagen Booster", "Retinol", "Vitamin C"] },
        'k6': { penyakit: "Nodulocystic Acne", info: "Bentuk jerawat parah yang berada jauh di bawah jaringan kulit dan meradang.", solusi: ["Salicylic Acid", "Benzoyl Peroxide (low dose)", "Centella Asiatica", "Anti-inflammatory Serum"] },
        'k7': { penyakit: "Skin Inflammation", info: "Reaksi kekebalan kulit terhadap iritasi yang memicu kemerahan dan rasa tidak nyaman.", solusi: ["Centella Asiatica", "Allantoin", "Panthenol", "Madecassoside"] },
        'k8': { penyakit: "Melasma", info: "Gangguan pigmentasi kronis yang dipengaruhi hormon dan paparan matahari.", solusi: ["Tranexamic Acid", "Alpha Arbutin", "Vitamin C", "Niacinamide", "Sunscreen SPF 50+"] },
        'k9': { penyakit: "Enlarged Pores", info: "Kondisi pori-pori yang tampak jelas akibat produksi minyak berlebih atau kulit yang mulai kendur.", solusi: ["Niacinamide", "Salicylic Acid", "Retinol (low dose)", "Clay Mask"] },
        'k10': { penyakit: "Symmetrical Melasma", info: "Bercak pigmentasi yang muncul secara sejajar di kedua sisi wajah.", solusi: ["Tranexamic Acid", "Azelaic Acid", "Vitamin C", "Sunscreen SPF 50+"] },
        'k11': { penyakit: "Progressive Melasma", info: "Kondisi bercak gelap yang terus meluas jika tidak segera ditangani dengan pelindung UV.", solusi: ["Tranexamic Acid", "Alpha Arbutin", "Niacinamide", "Broad Spectrum Sunscreen"] },
        'k12': { penyakit: "Dry Skin", info: "Kurangnya kadar air dan minyak alami pada lapisan epidermis kulit.", solusi: ["Ceramide", "Hyaluronic Acid", "Glycerin", "Squalane"] },
        'k13': { penyakit: "Pustular Acne", info: "Jerawat yang meradang dan memiliki puncak berisi nanah akibat bakteri.", solusi: ["Benzoyl Peroxide", "Salicylic Acid", "Tea Tree Oil", "Centella Asiatica"] },
        'k14': { penyakit: "Comedonal Acne", info: "Sumbatan minyak dan sel kulit mati di dalam folikel rambut tanpa peradangan hebat.", solusi: ["Salicylic Acid", "Retinol", "Niacinamide", "Clay Mask"] },
        'k15': { penyakit: "Uneven Skin Tone", info: "Distribusi warna kulit yang tidak merata di area wajah, membuatnya tampak kusam.", solusi: ["Vitamin C", "Niacinamide", "Alpha Arbutin", "AHA (Lactic/Glycolic Acid)"] },
        'k16': { penyakit: "Skin Aging (Collagen Loss)", info: "Hilangnya fondasi struktur kulit (kolagen) sehingga kulit tampak lebih tipis.", solusi: ["Retinol", "Peptide", "Vitamin C", "Collagen Booster", "Sunscreen SPF 50+"] },
        'k17': { penyakit: "Combination Skin", info: "Memiliki area berminyak di T-Zone namun kering atau normal di area pipi.", solusi: ["Niacinamide", "Hyaluronic Acid", "Ceramide", "Lightweight Moisturizer"] },
        'k18': { penyakit: "Tired & Dull Skin", info: "Kulit yang kehilangan kilau alaminya akibat kurang tidur, stres, atau polusi.", solusi: ["Vitamin C", "Niacinamide", "Caffeine", "Hyaluronic Acid"] },
        'k19': { penyakit: "Irritated Skin", info: "Kondisi kulit yang bereaksi terhadap faktor eksternal seperti suhu atau bahan kimia.", solusi: ["Centella Asiatica", "Panthenol", "Allantoin", "Madecassoside"] },
        'k20': { penyakit: "Compromised Skin Barrier", info: "Rusaknya pelindung terluar kulit yang menyebabkan rasa gatal dan sensitivitas tinggi.", solusi: ["Ceramide", "Cholesterol", "Fatty Acids", "Squalane"] },
        'k21': { penyakit: "Rosacea-Prone Skin", info: "Kulit sensitif yang ditandai dengan kemerahan persisten dan pembuluh darah terlihat.", solusi: ["Azelaic Acid", "Niacinamide (low dose)", "Centella Asiatica", "Mineral Sunscreen"] },
        'k22': { penyakit: "Rough Skin Texture", info: "Permukaan kulit yang kasar akibat penumpukan sel kulit mati yang tidak tereksfoliasi.", solusi: ["AHA (Lactic Acid)", "Urea (low dose)", "Niacinamide", "Hyaluronic Acid"] },
        'k23': { penyakit: "Post-Inflammatory Hyperpigmentation (PIH)", info: "Noda hitam yang tertinggal setelah jerawat atau luka sembuh.", solusi: ["Niacinamide", "Tranexamic Acid", "Alpha Arbutin", "Vitamin C"] },
        'k24': { penyakit: "Post-Inflammatory Erythema (PIE)", info: "Bekas jerawat berwarna kemerahan akibat pelebaran pembuluh darah lokal.", solusi: ["Centella Asiatica", "Azelaic Acid", "Niacinamide", "Panthenol"] },
        'k25': { penyakit: "Closed Comedones", info: "Pori-pori yang tertutup total oleh sebum, sering disebut sebagai bruntusan.", solusi: ["Salicylic Acid", "Retinol (low dose)", "Niacinamide", "Clay Mask"] },
        'k26': { penyakit: "Skin Sagging", info: "Kondisi kulit yang mulai turun/mengendur karena gravitasi dan hilangnya elastisitas.", solusi: ["Peptide", "Retinol", "Vitamin C", "Collagen Booster"] },
        'k27': { penyakit: "Hormonal Acne", info: "Jerawat yang siklus munculnya dipengaruhi oleh perubahan hormon tubuh.", solusi: ["Salicylic Acid", "Niacinamide", "Zinc PCA", "Azelaic Acid"] },
        'k28': { penyakit: "Over-Exfoliated Skin", info: "Kulit yang menjadi tipis dan merah akibat penggunaan bahan aktif yang terlalu keras.", solusi: ["Ceramide", "Panthenol", "Hyaluronic Acid", "Barrier Repair Cream"] },
        'k29': { penyakit: "Dehydrated Oily Skin", info: "Kulit memproduksi banyak minyak untuk mengompensasi kurangnya kadar air di dalam.", solusi: ["Hyaluronic Acid", "Niacinamide", "Glycerin", "Gel Moisturizer"] },
        'k30': { penyakit: "Maskne (Acne Mechanica)", info: "Jerawat yang muncul akibat kelembapan dan gesekan antara kulit dengan masker.", solusi: ["Salicylic Acid", "Centella Asiatica", "Niacinamide", "Lightweight Moisturizer"] }
    };

    const btnDiagnosa = document.getElementById('btn-diagnosa');
    const btnReset = document.getElementById('btn-reset');
    const resultSection = document.getElementById('result-section');
    const selectionSection = document.getElementById('gejala-selection');
    const loading = document.getElementById('loading');
    const headerPara = document.querySelector('header p');
    const mainTitle = document.querySelector('header h1'); // Menangkap judul H1

    // 4. LOGIKA UTAMA
    if (btnDiagnosa) {
        btnDiagnosa.addEventListener('click', () => {
            const selected = Array.from(document.querySelectorAll('#gejala-container input:checked'))
                                  .map(el => el.value);

            if (selected.length === 0) {
                alert("Silakan pilih minimal 1 kondisi kulit.");
                return;
            }

            selectionSection.classList.add('hidden');
            loading.classList.remove('hidden');

            setTimeout(() => {
                
                if (mainTitle) mainTitle.textContent = "Hasil Analisis Kulit Wajah";
                headerPara.textContent = "Analisis Selesai! Mohon baca panduan penggunaan dengan teliti.";
                
                let diagnosaHTML = "";
                let setSolusi = new Set();
                let detailKandunganHTML = "";

                selected.forEach(kode => {
                    const data = basisPengetahuan[kode];
                    if (data) {
                        diagnosaHTML += `
                            <div style="margin-bottom: 15px; background: #fff; padding: 12px; border-radius: 8px; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
                                <strong style="color: #0d9488; font-size: 0.95rem;">${data.penyakit}</strong>
                                <p style="font-size: 0.85rem; color: #64748b; margin: 5px 0 0 0; line-height: 1.4;">${data.info}</p>
                            </div>
                        `;
                        data.solusi.forEach(s => setSolusi.add(s));
                    }
                });

                Array.from(setSolusi).forEach(s => {
                    detailKandunganHTML += `
                        <div style="margin-bottom: 12px; border-left: 3px solid #0d9488; padding-left: 12px;">
                            <span style="background: #0d9488; color: white; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase;">${s}</span>
                            <p style="font-size: 0.85rem; margin: 4px 0 0 0; color: #334155; line-height: 1.4;">${fungsiSkincare[s] || 'Membantu pemulihan kondisi kulit.'}</p>
                        </div>
                    `;
                });

                document.getElementById('hasil-penyakit').innerHTML = diagnosaHTML;
                
                const recommendationBox = document.querySelector('.recommendation-box');
                const listKandunganTeks = Array.from(setSolusi).join(", ");

                recommendationBox.innerHTML = `
                    <div style="margin-bottom: 20px; padding: 15px; background: #f0fdf4; border-radius: 10px; border: 1px solid #dcfce7;">
                        <p style="font-size: 0.9rem; color: #166534; margin: 0; line-height: 1.6;">
                            <strong>Disarankan Menggunakan:</strong> Skincare yang memiliki kandungan <strong>${listKandunganTeks}</strong>.
                        </p>
                    </div>
                    
                    <div style="margin-bottom: 25px;">
                        <strong style="color: #64748b; font-size: 0.7rem; display: block; margin-bottom: 12px; text-transform: uppercase; letter-spacing: 1px;">Kenapa Bahan Ini Dipilih?</strong>
                        ${detailKandunganHTML}
                    </div>

                    <div style="background: #fff1f2; padding: 15px; border-radius: 10px; border: 1px solid #fecdd3;">
                        <strong style="color: #be123c; font-size: 0.85rem; display: block; margin-bottom: 8px; text-transform: uppercase;">⚠️ PENTING: Cara Penggunaan Aman</strong>
                        <ul style="font-size: 0.8rem; color: #9f1239; margin: 0; padding-left: 1.2rem; line-height: 1.5;">
                            <li><strong>Jangan Gunakan Sekaligus:</strong> Jika ada lebih dari 2 bahan aktif (seperti Retinol + Vitamin C + AHA), jangan pakai dalam satu waktu.</li>
                            <li><strong>Metode Selang-Seling:</strong> Gunakan Vitamin C di pagi hari, dan Retinol atau AHA di malam hari.</li>
                            <li><strong>Wajib Sunscreen:</strong> Penggunaan bahan aktif membuat kulit lebih sensitif terhadap matahari. Jangan pernah lewatkan Sunscreen!</li>
                        </ul>
                    </div>
                `;

                // TOMBOL RESET STYLE
                btnReset.style.backgroundColor = "#0d9488"; 
                btnReset.style.color = "white";
                btnReset.style.border = "none";
                btnReset.style.padding = "12px 20px";
                btnReset.style.borderRadius = "8px";
                btnReset.style.fontWeight = "700";
                btnReset.style.cursor = "pointer";
                btnReset.style.width = "100%";
                btnReset.style.marginTop = "20px";
                btnReset.style.transition = "all 0.3s ease";
                btnReset.textContent = "ULANGI DIAGNOSA";

                loading.classList.add('hidden');
                resultSection.classList.remove('hidden');
            }, 1500);
        });
    }

    if (btnReset) {
        btnReset.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            // KEMBALIKAN JUDUL KE AWAL
            if (mainTitle) mainTitle.textContent = "Analisis Kulit Wajah";
            
            headerPara.textContent = "Pilih satu atau lebih kondisi kulit yang Anda rasakan saat ini untuk memulai diagnosa.";
            document.querySelectorAll('input[type="checkbox"]').forEach(el => el.checked = false);
            resultSection.classList.add('hidden');
            selectionSection.classList.remove('hidden');
        });
    }
});