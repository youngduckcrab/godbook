---
title: 낮은 차원에서 가장 조밀한 격자 채우기
title_en: Densest Lattice Packings in Low Dimensions
aliases: [원의 격자 채우기, 공의 격자 채우기, 4차원까지의 격자 채우기, 육각 격자의 채우기 밀도, densest lattice packing of circles, densest lattice packing of spheres in dimension three]
kind: theorem
field: convex-geometry
msc: ["52C17", "11H31", "52C15"]
level: undergrad
summary: "격자 채우기의 최대 밀도는 1차원에서 1, 2차원에서 π/√12, 3차원에서 π/√18, 4차원에서 π²/16 이고, 차례로 ℤ, 육각 격자, 𝔏(D₃), 𝔏(D₄) 가 이룬다. 격자가 아닌 채우기에 대해서는 말하지 않는다."
proof: full
requires: [real-number-arithmetic, square-root-exists, real-power, lattice-packing-density, root-lattices-a-and-d, square-and-hexagonal-lattices, volume-of-the-n-ball, hermite-constant, gauss-reduced-basis-in-the-plane, hermite-constant-in-dimension-three, hermite-constant-in-dimension-four-and-small-unimodular-lattices]
sources:
  - ref: cohn-packing-coding-ground-states
    loc: "1절, Exercise 1.1 과 그 앞의 문단, pp.5–6, 4절 Constructions, D_n 을 정한 뒤의 문단, p.11, 키싱 수의 문단, p.12"
    checked: original
    note: "D₃, D₄, D₅ 가 그 차원에서 가장 조밀한 격자 채우기임이 증명되어 있다고 적고 다른 문헌을 가리킨다. 이 항목은 5 차원을 다루지 않는다. Exercise 1.1 은 육각 격자의 층을 조밀하게 쌓는 방법이 셀 수 없이 많음을 보이라는 문제이고, 반례 '같은 밀도의 격자가 아닌 채우기'와 겹친다. 키싱 수가 2, 3, 4 차원에서 6, 12, 24 라는 말은 확인 질문 '육각 격자의 채우기에서 원 하나는 몇 개의 원과 맞닿는가?'의 세 수와 같다."
  - ref: de-laat-vallentin-breakthrough-in-sphere-packing
    loc: "1절 Introduction, p.1, 2.1절 Lattice Packings, p.2"
    checked: original
    note: "육각 격자의 원 채우기가 평면의 모든 채우기 가운데 가장 조밀하다는 투에의 정리와 3 차원의 케플러 추측의 역사를 적고, 1, 2, 3 차원에서 가장 조밀한 채우기를 주는 격자의 기저를 든다. 증명은 적지 않는다. 격자 채우기로 좁힌 것이 (1), (2), (3)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
[[lattice-packing-density|격자 채우기와 채우기 밀도]]의 $\delta(\mathfrak{L})$과 $\delta_n$을 쓴다. $\delta_n$은 $\mathbb{R}^n$의 격자가 정하는 채우기의 밀도의 상한이고, 중심이 격자를 이루지 않는 채우기는 이 항목에서 다루지 않는다. $\mathfrak{L}(\mathrm{D}_n)$은 [[root-lattices-a-and-d|근 격자]]의 것이다.

1. ($n = 1$) $\delta_1 = 1$이고, $\mathbb{R}^1$의 모든 격자 $\mathfrak{L}$에서 $\delta(\mathfrak{L}) = 1$이다.
2. ($n = 2$) $\delta_2 = \dfrac{\pi}{\sqrt{12}}$이다. $\mathbb{R}^2$의 격자 $\mathfrak{L}$이 $\delta(\mathfrak{L}) = \delta_2$를 만족하는 것은 정확히 $\mathfrak{L}$이 [[square-and-hexagonal-lattices|육각 격자]]일 때이다.
3. ($n = 3$) $\delta_3 = \dfrac{\pi}{\sqrt{18}}$이고 $\delta(\mathfrak{L}(\mathrm{D}_3)) = \delta_3$이다.
4. ($n = 4$) $\delta_4 = \dfrac{\pi^2}{16}$이고 $\delta(\mathfrak{L}(\mathrm{D}_4)) = \delta_4$이다.
:::

:::english
We use $\delta(\mathfrak{L})$ and $\delta_n$ from the entry on lattice packings. $\delta_n$ is the supremum of the densities of packings determined by lattices in $\mathbb{R}^n$; packings whose centres do not form a lattice are not treated here. $\mathfrak{L}(\mathrm{D}_n)$ is the root lattice.

1. ($n = 1$) $\delta_1 = 1$, and $\delta(\mathfrak{L}) = 1$ for every lattice $\mathfrak{L}$ in $\mathbb{R}^1$.
2. ($n = 2$) $\delta_2 = \dfrac{\pi}{\sqrt{12}}$. A lattice $\mathfrak{L}$ in $\mathbb{R}^2$ satisfies $\delta(\mathfrak{L}) = \delta_2$ if and only if $\mathfrak{L}$ is a hexagonal lattice.
3. ($n = 3$) $\delta_3 = \dfrac{\pi}{\sqrt{18}}$ and $\delta(\mathfrak{L}(\mathrm{D}_3)) = \delta_3$.
4. ($n = 4$) $\delta_4 = \dfrac{\pi^2}{16}$ and $\delta(\mathfrak{L}(\mathrm{D}_4)) = \delta_4$.
:::

## 직관

동전을 책상에 늘어놓을 때 바둑판처럼 놓으면 네 동전 사이에 빈 곳이 큽니다. 한 줄씩 반 칸 밀어 놓으면 세 동전 사이의 작은 빈 곳만 남습니다. 뒤의 것이 육각 격자이고, 격자로 놓는 방법 가운데 이것이 가장 조밀하다는 것이 (2)입니다.

공을 쌓을 때도 비슷합니다. 바닥에 공을 바둑판처럼 깔고 그 위의 층을 네 공 사이의 오목한 곳에 놓기를 되풀이하면 $\mathfrak{L}(\mathrm{D}_3)$과 닮은 배치가 됩니다. 바닥을 육각 격자로 깔고 세 공 사이의 오목한 곳에 쌓아도 같은 배치를 얻을 수 있습니다.

이 항목의 값은 모두 격자 채우기에 관한 것입니다. 중심을 격자가 아니게 놓으면 더 조밀해질 수 있는지는 다른 물음이고, 여기의 증명은 그것에 답하지 않습니다.

## 증명

:::idea
$\delta_n = \kappa_n(\gamma_n/4)^{n/2}$에 앞 단원에서 구한 $\gamma_1$, $\gamma_2$, $\gamma_3$, $\gamma_4$를 넣습니다.
:::

:::hint
$\kappa_1 = 2$, $\kappa_2 = \pi$, $\kappa_3 = \frac{4}{3}\pi$, $\kappa_4 = \frac{1}{2}\pi^2$입니다.
:::

:::proof
격자 채우기와 채우기 밀도의 (4)에 의해 $\delta_n = \kappa_n(\gamma_n/4)^{n/2}$이고, $\delta(\mathfrak{L}) = \delta_n$은 $\gamma(\mathfrak{L}) = \gamma_n$과 동치이다. $\kappa_n$의 값은 [[volume-of-the-n-ball|n차원 공의 부피]]의 (2)에서 나온다.

**1의 증명.** [[hermite-constant|에르미트 상수]]의 (5)에 의해 모든 격자에서 $\gamma(\mathfrak{L}) = \gamma_1 = 1$이고 $\delta_1 = 2 \cdot \bigl(\frac{1}{4}\bigr)^{1/2} = 1$이다.

**2의 증명.** [[gauss-reduced-basis-in-the-plane|평면 격자의 가우스 축소 기저]]의 (4)에 의해 $\gamma_2 = \frac{2}{\sqrt{3}}$이고 $\gamma(\mathfrak{L}) = \gamma_2$는 $\mathfrak{L}$이 육각 격자라는 것과 동치이다. $\delta_2 = \pi \cdot \frac{1}{2\sqrt{3}} = \frac{\pi}{\sqrt{12}}$이다.

**3의 증명.** [[hermite-constant-in-dimension-three|3차원의 에르미트 상수]]의 (2)에 의해 $\gamma_3 = 2^{1/3}$이고 $\mathfrak{L}(\mathrm{D}_3)$이 이 값을 갖는다. $\gamma_3^{3/2} = \sqrt{2}$이고 $4^{3/2} = 8$이므로
$$
\delta_3 = \frac{4\pi}{3} \cdot \frac{\sqrt{2}}{8} = \frac{\pi\sqrt{2}}{6} = \frac{\pi}{\sqrt{18}}
$$
이다.

**4의 증명.** [[hermite-constant-in-dimension-four-and-small-unimodular-lattices|4차원의 에르미트 상수와 낮은 차원의 유니모듈러 격자]]의 (1)에 의해 $\gamma_4 = \sqrt{2}$이고 $\mathfrak{L}(\mathrm{D}_4)$가 이 값을 갖는다. $\delta_4 = \frac{\pi^2}{2} \cdot \frac{2}{16} = \frac{\pi^2}{16}$이다.
:::

## 예시와 반례

:::example[네 값의 크기]
차례로 $1$, $0.9069$, $0.7405$, $0.6169$입니다. 정수점에 공을 놓은 밀도 $\frac{\kappa_n}{2^n}$은 $1$, $0.7854$, $0.5236$, $0.3084$이므로 $4$차원에서는 $\mathfrak{L}(\mathrm{D}_4)$가 $\mathbb{Z}^4$보다 두 배 조밀합니다.
:::

:::counterexample[같은 밀도의 격자가 아닌 채우기]
$3$차원에서 밀도가 $\frac{\pi}{\sqrt{18}}$인 채우기가 모두 격자 채우기인 것은 아닙니다. 육각 격자로 깐 층을 쌓을 때 오목한 곳을 고르는 방법이 층마다 둘 있습니다. 어떻게 고르든 층의 높이는 같으므로 밀도도 같습니다. 두 방법을 번갈아 쓰면 셋째 층이 첫째 층의 바로 위에 놓입니다. 이때 첫째 층의 중심에서 둘째 층의 중심으로 가는 벡터를 한 번 더 더하면 중심이 아닌 점에 닿으므로 중심 전체는 격자가 아닙니다.
:::

## 확인 질문

:::check[육각 격자의 채우기에서 원 하나는 몇 개의 원과 맞닿는가?]
$6$개입니다. $B(0, \frac{1}{2}\lambda_1)$과 맞닿는 원의 중심은 가장 짧은 벡터이고, [[square-and-hexagonal-lattices|정사각 격자와 육각 격자]]의 (4)의 (ii)에 의해 $6$개입니다. $\mathfrak{L}(\mathrm{D}_3)$과 $\mathfrak{L}(\mathrm{D}_4)$에서는 $2n(n-1)$에 의해 $12$개와 $24$개입니다.
:::

:::check[(3)에서 $\gamma_3$ 대신 모델 부등식이 주는 $\gamma_3 \le \frac{4}{3}$만 알면 $\delta_3$에 대해 무엇을 말할 수 있는가?]
$\delta_3 \le \frac{4\pi}{3} \cdot \bigl(\frac{1}{3}\bigr)^{3/2} = \frac{4\pi}{9\sqrt{3}} \approx 0.806$입니다. 맞는 한계이지만 $0.7405$보다 커서 값을 정하지 못합니다.
:::
