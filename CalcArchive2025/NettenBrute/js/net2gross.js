class N2G {
    static fillInputs = (m, e) => {
        let net = parseFloat(document.getElementById('brut_' + m).value)
        net = net < N2G.GetMinNetWage(m) ? N2G.GetMinNetWage(m) : net

        for (let i = (m + 1); i <= 12; i++) {
            document.getElementById('brut_' + i).value = net < N2G.GetMinNetWage(i - 1) ? N2G.GetMinNetWage(i - 1) : net
        }
        let snet = 0;
        for (let i = 1; i <= 12; i++) {
            const element = parseFloat(document.getElementById('brut_' + i).value)
            snet += element
        }
        document.getElementById("r13").getElementsByClassName("tg-3mwn")[0].innerText = snet.toLocaleString();
        document.getElementById("r14").getElementsByClassName("tg-3mwn")[0].innerText = (snet / (12)).toLocaleString();
        if (net) {
            N2G.Calculate()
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
        return gross > N2G.GetUpperLimit(m) ? N2G.GetUpperLimit(m) : gross;
    }

    static GetMinNetWage = (m) => {
        return m < 6 ? 22104.675 : 22104.675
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

    static Calculate = (month = 0) => {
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
            let net = parseFloat(document.getElementById('brut_' + (m + 1)).value)
            let row = document.getElementById("r" + (m + 1))
            let cols = row.getElementsByClassName("tg-3mwn")
            net = net < N2G.GetMinNetWage(m) ? N2G.GetMinNetWage(m) : net
            let brut = net

            let p14 = N2G.GetLimitedGross(brut, m) * .14;
            let p1 = N2G.GetLimitedGross(brut, m) * .01;
            let gvm = brut - p14 - p1;
            kgvm += gvm;
            let hgv = N2G.GetTax(kgvm, khgv);
            khgv += hgv
            let agvm = N2G.GetMinWage(m) * .85
            kagv += agvm;
            let agv = N2G.GetTax(kagv, kahgv)
            kahgv += agv
            let ogv = hgv - agv
            let dvm = brut - N2G.GetMinWage(m)
            let dv = dvm * 0.00759
            let net2 = gvm - ogv - dv;
            while (net2.toFixed(0) != net.toFixed(0)) {
                brut += 1
                p14 = N2G.GetLimitedGross(brut, m) * .14;
                p1 = N2G.GetLimitedGross(brut, m) * .01;

                kgvm -= gvm;
                gvm = brut - p14 - p1;
                kgvm += gvm;

                khgv -= hgv;
                hgv = N2G.GetTax(kgvm, khgv);
                khgv += hgv

                kagv -= agvm;
                agvm = N2G.GetMinWage(m) * .85
                kagv += agvm;

                kahgv -= agv
                agv = N2G.GetTax(kagv, kahgv)
                kahgv += agv

                ogv = hgv - agv
                dvm = brut - N2G.GetMinWage(m)
                dv = dvm * 0.00759
                net2 = gvm - ogv - dv;
            }
            let sgk_isveren = N2G.GetLimitedGross(brut, m) * .2075;
            let sgk_issizlik = N2G.GetLimitedGross(brut, m) * .02;
            let isveren_hissesi = N2G.GetLimitedGross(brut, m) * .05;
            let isveren_maliyet = brut + sgk_isveren + sgk_issizlik;
            let isveren_maliyet_indirimli = isveren_maliyet - isveren_hissesi

            var values = [p14, p1, gvm, kgvm, hgv, agv, ogv, dvm, dv, brut, sgk_isveren, sgk_issizlik, isveren_hissesi, isveren_maliyet, isveren_maliyet_indirimli];
            var options = { minimumFractionDigits: 2, maximumFractionDigits: 2 };

            for (var i = 0; i < values.length; i++) {
                if (values[i] < 0) values[i] = 0;
                cols[i].innerText = values[i].toLocaleString('tr-TR', options);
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

