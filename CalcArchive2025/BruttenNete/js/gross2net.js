class G2N {
    static fillInputs = (m, e) => {
        console.clear()
        let gross = parseFloat(document.getElementById('brut_' + m).value)
        gross = gross < G2N.GetMinWage(m - 1) ? G2N.GetMinWage(m - 1) : gross

        for (let i = (m + 1); i <= 12; i++) {
            document.getElementById('brut_' + i).value = gross < G2N.GetMinWage(i - 1) ? G2N.GetMinWage(i - 1) : gross
        }
        let sgross = 0;
        for (let i = 1; i <= 12; i++) {
            const element = parseFloat(document.getElementById('brut_' + i).value)
            sgross += element
        }

        document.getElementById("r13").getElementsByClassName("tg-3mwn")[0].innerText = sgross.toLocaleString();
        document.getElementById("r14").getElementsByClassName("tg-3mwn")[0].innerText = (sgross / (12)).toLocaleString();
        if (gross) {
            G2N.calculate()
        } else {
            let cols = document.getElementsByClassName("tg-3mwn");
            for (const element of cols) {
                let e = element;
                e.innerText = ''
            }
        }

    }

    static GetUpperLimit = (m) => {
        return m < 6 ? 195041.4 : 195041.4;
    }

    static GetLimitedGross = (gross, m) => {
        return gross > G2N.GetUpperLimit(m) ? G2N.GetUpperLimit(m) : gross;
    }

    static GetMinWage = (m) => {
        return m < 6 ? 26005.50 : 26005.50
    }

    static GetTax = (_kgvm, _khgv) => {
        let taxlimits = [158000, 330000, 1200000, 4300000]
        let perc = [0.15, 0.2, 0.27, 0.35, 0.4]
        if (_kgvm <= taxlimits[0]) return _kgvm * perc[0] - _khgv;
        else if (_kgvm <= taxlimits[1]) return (
            taxlimits[0] * perc[0] +
            (_kgvm - taxlimits[0]) * perc[1] - _khgv);
        else if (_kgvm <= taxlimits[2]) return (
            taxlimits[0] * perc[0] +
            (taxlimits[1] - taxlimits[0]) * perc[1] +
            (_kgvm - taxlimits[1]) * perc[2] - _khgv);
        else if (_kgvm <= taxlimits[3]) return (
            taxlimits[0] * perc[0] +
            (taxlimits[1] - taxlimits[0]) * perc[1] +
            (taxlimits[2] - taxlimits[1]) * perc[2] +
            (_kgvm - taxlimits[2]) * perc[3] - _khgv);
        else return (
            taxlimits[0] * perc[0] +
            (taxlimits[1] - taxlimits[0]) * perc[1] +
            (taxlimits[2] - taxlimits[1]) * perc[2] +
            (taxlimits[3] - taxlimits[2]) * perc[3] +
            (_kgvm - taxlimits[3]) * perc[4] - _khgv);
    }

    static calculate = (month = 0) => {
        console.log(month);
        let kgvm = 0;
        let khgv = 0;
        let kagv = 0;
        let kahgv = 0;
        let sum = new Array(15).fill(0);
        let avg = new Array(15).fill(0);
        let sum_row = document.getElementById("r13")
        let sum_cols = sum_row.getElementsByClassName("tg-3mwn")
        let avg_row = document.getElementById("r14")
        let avg_cols = avg_row.getElementsByClassName("tg-3mwn")
        for (let m = month; m < 12; m++) {
            let brut = parseFloat(document.getElementById('brut_' + (m + 1)).value)
            let row = document.getElementById("r" + (m + 1))
            let cols = row.getElementsByClassName("tg-3mwn")
            let p14 = G2N.GetLimitedGross(brut, m) * .14;
            let p1 = G2N.GetLimitedGross(brut, m) * .01;
            let gvm = brut - p14 - p1;
            kgvm += gvm;
            let hgv = G2N.GetTax(kgvm, khgv);
            khgv += hgv
            let agvm = G2N.GetMinWage(m) * .85
            kagv += agvm;
            let agv = G2N.GetTax(kagv, kahgv)
            kahgv += agv
            let ogv = hgv - agv
            let dvm = brut - G2N.GetMinWage(m)
            let dv = dvm * 0.00759
            let net = gvm - ogv - dv;
            let sgk_isveren = G2N.GetLimitedGross(brut, m) * .2075;
            let sgk_issizlik = G2N.GetLimitedGross(brut, m) * .02;
            let isveren_hissesi = G2N.GetLimitedGross(brut, m) * .05;
            let isveren_maliyet = brut + sgk_isveren + sgk_issizlik;
            let isveren_maliyet_indirimli = isveren_maliyet - isveren_hissesi
            // Örnek değerler
            var values = [p14, p1, gvm, kgvm, hgv, agv, ogv, dvm, dv, net, sgk_isveren, sgk_issizlik, isveren_hissesi, isveren_maliyet, isveren_maliyet_indirimli];
            console.log(values);
            // Ortak seçenekler
            var options = { minimumFractionDigits: 2, maximumFractionDigits: 2 };

            // Tüm değerleri dönüştür ve sütunlara ata
            for (var i = 0; i < values.length; i++) {
                if (values[i] < 0) values[i] = 0;
                var formattedValue = values[i].toLocaleString('tr-TR', options);
                cols[i].innerText = formattedValue;
                sum[i] += values[i]
                avg[i] = sum[i] / (m + 1)
                if (i == 3) {
                    sum[3] = sum[2]
                    avg[3] = sum[3] / (m + 1)
                }
                sum_cols[i + 1].innerText = sum[i].toLocaleString('tr-TR', options);
                avg_cols[i + 1].innerText = avg[i].toLocaleString('tr-TR', options);
            }
        }
    }
}

