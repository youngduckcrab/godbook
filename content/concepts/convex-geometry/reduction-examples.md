---
title: 격자와 이차형식을 축소하는 예
title_en: Examples of Reduction of Lattices and Quadratic Forms
aliases: [가우스 축소의 계산 예, 축소형식의 표, 두 제곱수의 합과 축소형식, examples of Gauss reduction, table of reduced forms, sums of two squares by reduction]
kind: proposition
field: convex-geometry
msc: ["11H55", "11E16", "11E25"]
level: undergrad
summary: "성분이 큰 ℤ-기저를 가우스 축소 기저로 고치는 계산, 4ac − b² 이 작은 축소형식의 표, m² + 1 의 약수가 서로소인 두 제곱수의 합이라는 것, 근 격자 𝔏(Dₙ) 의 에르미트 불변량을 적는다."
proof: full
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, real-power, greatest-common-divisor, divisibility, determinant, lattice-in-rn, successive-minima, gauss-reduced-basis-in-the-plane, reduced-binary-quadratic-forms, hermite-constant, root-lattices-a-and-d, hermite-constant-in-dimension-four-and-small-unimodular-lattices, sum-of-two-squares-theorem]
sources:
  - ref: hahnle-lattices-and-convex-bodies
    loc: "2장 Reduced bases 절의 처음, 두 벡터를 번갈아 줄이는 그림과 설명, chapter02-basis-reduction.tex:146–180"
    checked: original
    note: "한 벡터에서 다른 벡터의 정수배를 빼고 둘의 순서를 바꾸는 과정을 다른 기저로 그려 보인다. (1)은 같은 과정을 성분이 더 큰 기저에 쓴 것이다."
  - ref: hahnle-lattices-and-convex-bodies
    loc: "1장 Applying Minkowski's theorem 절, chapter01-basics.tex:393–427"
    checked: original
    note: "홀수인 소수가 두 제곱수의 합인 것은 4 로 나눈 나머지가 1 일 때라는 정리를 볼록체 정리로 증명한다. (3)은 m² + 1 의 약수에 대한 말이고, 이 항목은 축소형식으로 증명한다."
  - ref: schulze-pillot-quadratic-forms
    loc: "6.3절, Corollary 6.16 a), p.79"
    checked: original
    note: "어떤 정수가 두 제곱수의 합인지, 서로소인 두 제곱수의 합인지를 소인수로 가르는 오일러의 정리이다. (3)과 반례 '$m^2 + 1$의 약수가 아닌 두 제곱수의 합'이 다루는 것과 겹친다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
격자와 $\mathbb{Z}$-기저는 [[lattice-in-rn|ℝⁿ 의 격자]], 연속 최소는 [[successive-minima|연속 최소]], 가우스 축소 기저는 [[gauss-reduced-basis-in-the-plane|평면 격자의 가우스 축소 기저]], $[a, b, c]$와 $D(f)$, 축소형식과 고유동치는 [[reduced-binary-quadratic-forms|축소 이항이차형식과 류의 유한성]]의 것이다. $\gamma_n$과 $\gamma(\mathfrak{L})$은 [[hermite-constant|에르미트 상수]], $\mathfrak{L}(\mathrm{D}_n)$은 [[root-lattices-a-and-d|근 격자]]의 것이다.

1. (기저 고치기) $g_1 = (201, 37)$, $g_2 = (1648, 297)$이 정하는 $\mathbb{R}^2$의 격자를 $\mathfrak{L}$이라 하자. $b_1 = (1, 32)$, $b_2 = (40, 1)$은 $\mathfrak{L}$의 가우스 축소 기저이다. 따라서 $\lambda_1(\mathfrak{L}) = \sqrt{1025}$이고 $\lambda_2(\mathfrak{L}) = \sqrt{1601}$이다.
2. (축소형식의 표) $D(f) = D$인 축소형식 전체는 다음과 같다.

   | $D$ | 축소형식 |
   |---|---|
   | $3$ | $[1, 1, 1]$ |
   | $4$ | $[1, 0, 1]$ |
   | $7$ | $[1, 1, 2]$ |
   | $8$ | $[1, 0, 2]$ |
   | $15$ | $[1, 1, 4]$, $[2, 1, 2]$ |
   | $20$ | $[1, 0, 5]$, $[2, 2, 3]$ |

3. (두 제곱수의 합) $m$이 정수이고 자연수 $N$이 $m^2 + 1$의 약수이면, $N = x^2 + y^2$이고 [[greatest-common-divisor|최대공약수]]가 $1$인 정수 $x$, $y$가 있다.
4. ($\mathfrak{L}(\mathrm{D}_n)$의 에르미트 불변량) $n \ge 2$이면 $\gamma(\mathfrak{L}(\mathrm{D}_n)) = 2^{1 - 2/n}$이다. 따라서
   $$
   \begin{aligned}
   2^{3/5} &\le \gamma_5 \le 2^{2/3}, \\
   2^{2/3} &\le \gamma_6 \le 2^{5/6}
   \end{aligned}
   $$
   이다.
:::

:::english
Lattices, $\mathbb{Z}$-bases, successive minima, Gauss reduced bases, the forms $[a, b, c]$ with $D(f)$, reduced forms, proper equivalence, $\gamma_n$, $\gamma(\mathfrak{L})$ and $\mathfrak{L}(\mathrm{D}_n)$ are as in the corresponding entries.

1. (Improving a basis) Let $\mathfrak{L}$ be the lattice in $\mathbb{R}^2$ determined by $g_1 = (201, 37)$ and $g_2 = (1648, 297)$. Then $b_1 = (1, 32)$, $b_2 = (40, 1)$ is a Gauss reduced basis of $\mathfrak{L}$. Hence $\lambda_1(\mathfrak{L}) = \sqrt{1025}$ and $\lambda_2(\mathfrak{L}) = \sqrt{1601}$.
2. (Table of reduced forms) All reduced forms with $D(f) = D$ are as follows.

   | $D$ | reduced forms |
   |---|---|
   | $3$ | $[1, 1, 1]$ |
   | $4$ | $[1, 0, 1]$ |
   | $7$ | $[1, 1, 2]$ |
   | $8$ | $[1, 0, 2]$ |
   | $15$ | $[1, 1, 4]$, $[2, 1, 2]$ |
   | $20$ | $[1, 0, 5]$, $[2, 2, 3]$ |

3. (Sums of two squares) If $m$ is an integer and the natural number $N$ divides $m^2 + 1$, then $N = x^2 + y^2$ for some integers $x$, $y$ with greatest common divisor $1$.
4. (Hermite invariant of $\mathfrak{L}(\mathrm{D}_n)$) If $n \ge 2$, then $\gamma(\mathfrak{L}(\mathrm{D}_n)) = 2^{1 - 2/n}$. Hence
   $$
   \begin{aligned}
   2^{3/5} &\le \gamma_5 \le 2^{2/3}, \\
   2^{2/3} &\le \gamma_6 \le 2^{5/6}.
   \end{aligned}
   $$
:::

## 직관

(1)의 두 벡터는 거의 같은 방향을 가리키고 아주 깁니다. 이 기저만 보아서는 격자가 어떻게 생겼는지, 짧은 벡터가 있는지 알기 어렵습니다. 긴 벡터에서 짧은 벡터의 정수배를 빼는 일을 두 번 하면 거의 수직인 짧은 기저가 나옵니다. 정수의 최대공약수를 구하는 나눗셈을 벡터로 하는 셈입니다.

(3)은 축소가 정수의 문제를 푸는 모습을 보여 줍니다. $4ac - b^2 = 4$인 형식은 축소하면 $x^2 + y^2$ 하나뿐이므로, 그런 형식이 나타내는 수는 모두 두 제곱수의 합입니다. $N$을 나타내면서 $4ac - b^2 = 4$인 형식은 $m^2 + 1$이 $N$으로 나누어떨어진다는 것에서 바로 적을 수 있습니다.

## 증명

:::idea
(1)은 두 번의 뺄셈입니다. (3)은 $[N, 2m, l]$, $Nl = m^2 + 1$이라는 형식을 축소합니다.
:::

:::hint
(3)에서 $f(1, 0) = N$입니다. $f$가 $x^2 + y^2$과 고유동치이면 $(1, 0)$은 어디로 옮겨집니까?
:::

:::proof
**1의 증명.** $g_2 - 8g_1 = (40, 1) = b_2$이고 $g_1 - 5b_2 = (1, 32) = b_1$이다. 거꾸로 $g_1 = b_1 + 5b_2$, $g_2 = 8g_1 + b_2 = 8b_1 + 41b_2$이므로 두 열은 서로의 정수 계수 일차결합이고, $b_1, b_2$는 $\mathfrak{L}$의 $\mathbb{Z}$-기저이다. $\lVert b_1 \rVert^2 = 1 + 1024 = 1025$, $\lVert b_2 \rVert^2 = 1600 + 1 = 1601$, $\langle b_1, b_2 \rangle = 40 + 32 = 72$이다. $1025 \le 1601$이고 $2 \cdot 72 = 144 \le 1025$이므로 가우스 축소 기저이다. 연속 최소는 가우스 축소 기저의 (2)에서 나온다.

**2의 증명.** 축소 이항이차형식의 (3)에 의해 $3a^2 \le D$이고 $4ac = D + b^2$, $|b| \le a$이다. $D$와 $b$의 홀짝은 같다. $D \le 8$이면 $a = 1$이고, 이때 $b = -1$은 둘째 조건에 어긋나므로 $b$는 $D$가 짝수이면 $0$, 홀수이면 $1$이다. $c = \frac{1}{4}(D + b^2)$이 표의 값이다. $D = 15$와 $D = 20$이면 $a \le 2$이다. $a = 1$이면 같은 까닭으로 $[1, 1, 4]$와 $[1, 0, 5]$이다. $a = 2$이면 $8c = D + b^2$이다. $D = 15$일 때 $b = \pm 1$이고 $c = 2 = a$이므로 $b = 1$이다. $D = 20$일 때 $b \in \{0, 2, -2\}$ 가운데 $20 + b^2$이 $8$의 배수인 것은 $b = \pm 2$이고, $|b| = a$이므로 $b = 2$, $c = 3$이다. 얻은 형식은 모두 두 조건을 만족한다.

**3의 증명.** $Nl = m^2 + 1$인 자연수 $l$이 있다. $f = [N, 2m, l]$로 두면 $N > 0$이고 $D(f) = 4Nl - 4m^2 = 4$이므로 $f$는 양의 정부호이다. (2)와 축소 이항이차형식의 (2)에 의해 $f$는 $[1, 0, 1]$과 고유동치이다. 따라서 $\begin{pmatrix} p & q \\ r & s \end{pmatrix} \in SL_2(\mathbb{Z})$가 있어 모든 $x$, $y$에서 $f(x, y) = (px + qy)^2 + (rx + sy)^2$이고, $N = f(1, 0) = p^2 + r^2$이다. $ps - qr = 1$이므로 $p$와 $r$을 모두 나누는 자연수는 $1$뿐이다.

**4의 증명.** 근 격자의 (2)와 (3)에 의해 여부피와 $\lambda_1^2$이 모두 $2$이므로 $\gamma(\mathfrak{L}(\mathrm{D}_n)) = 2 \cdot 2^{-2/n}$이다. $n = 5$와 $n = 6$에서 이것은 $2^{3/5}$과 $2^{2/3}$이고, 위쪽 한계는 [[hermite-constant-in-dimension-four-and-small-unimodular-lattices|4차원의 에르미트 상수와 낮은 차원의 유니모듈러 격자]]의 (2)이다.
:::

## 예시와 반례

:::example[$65$를 두 제곱수의 합으로 쓰기]
$8^2 + 1 = 65$이므로 $m = 8$, $N = 65$, $l = 1$입니다. $[65, 16, 1]$은 $65x^2 + 16xy + y^2 = (8x + y)^2 + x^2$이므로 $65 = 8^2 + 1^2$입니다. $18^2 + 1 = 325 = 65 \cdot 5$를 쓰면 $[65, 36, 5]$이고, $65x^2 + 36xy + 5y^2 = (7x + 2y)^2 + (4x + y)^2$이므로 $65 = 7^2 + 4^2$입니다. $m$을 달리 잡으면 다른 표현이 나올 수 있습니다.
:::

:::counterexample[$m^2 + 1$의 약수가 아닌 두 제곱수의 합]
(3)의 역에서 서로소라는 조건을 빼면 거짓입니다. $9 = 3^2 + 0^2$은 두 제곱수의 합이지만 $m^2 + 1$은 $3$의 배수가 될 수 없으므로 $9$는 $m^2 + 1$의 약수가 아닙니다. 어느 자연수가 두 제곱수의 합인지는 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]가 말해 줍니다.
:::

## 확인 질문

:::check[$[2, 2, 3]$은 $1$을 나타내는가?]
아닙니다. 축소형식의 $a$는 둘 다 $0$은 아닌 정수에서 갖는 가장 작은 값이고 여기서는 $2$입니다. 같은 $D = 20$인 $[1, 0, 5]$는 $1$을 나타내므로, 이것으로도 두 형식이 고유동치가 아님을 알 수 있습니다.
:::

:::check[(4)의 $n = 5$에서 아래와 위의 한계는 얼마나 떨어져 있는가?]
$2^{3/5} \approx 1.516$이고 $2^{2/3} \approx 1.587$입니다. 모델 부등식만으로는 $\gamma_5$의 값이 정해지지 않습니다.
:::
