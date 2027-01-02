---
title: 동심원 디리클레 구멍
title_en: A Concentric Hole with a Dirichlet Condition
aliases: [원판의 가운데 디리클레 구멍, 로그로 작아지는 영향, concentric Dirichlet hole, logarithmic effect of a small hole]
kind: proposition
field: partial-differential-equations
msc: ["35J05", "49Q12", "35B25"]
level: undergrad
summary: "원판의 푸아송 방정식에서 가운데의 작은 원판 구멍의 원 위에서 해를 0으로 묶으면, 해의 적분이 줄어드는 양은 구멍의 넓이가 아니라 거의 1/ln(1/ε)에 비례한다. 넓이로 나눈 몫은 발산하고, 1/ln(1/ε)에 대한 위상미분은 구멍이 없는 해의 중심에서의 값의 제곱에 −2π를 곱한 것이다."
requires: [second-partial-derivatives, vector-fields-and-forms, natural-logarithm, topological-derivative, interior-and-closure, harmonic-function-in-rn, heine-borel-in-rn, maximum-principle-on-a-compact-set, integral-in-spherical-coordinates, antiderivative-and-integral-of-power, limits-of-exponential-logarithm-and-powers, function-diverges-to-infinity, radial-neumann-hole, removable-singularity-of-harmonic-functions]
proof: full
sources:
  - ref: afraites-et-al-dirichlet-obstacle-topological-sensitivity
    loc: "5절의 식 (5.1) (p.9), 식 (5.12)의 앞뒤 문단 (p.10)"
    checked: original
    note: "출처는 파동방정식에서 디리클레 조건을 주는 작은 장애물의 영향을 ρ(ε) = 1/|log ε|로 재고, 2차원의 바깥 문제에서 라플라시안의 기본해, 곧 로그가 첫 항을 정하기 때문이라고 설명한다. 이 항목은 푸아송 방정식, 원판, 하중 1, 가운데 구멍인 경우를 직접 풀어 같은 크기 함수를 얻는다. 계산과 증명은 여기서 새로 적었다."
  - ref: abatangelo-et-al-small-capacity-sets
    loc: "Proposition 1.6 의 증명, 식 (31) 앞의 문단 (p.13)"
    checked: original
    note: "출처는 안쪽 원에서 1, 바깥 원에서 0인 반지름만의 조화함수 log(r/R)/log(δ/R)로 작은 원판의 용량이 2π/log(R/δ)임을 계산한다. 이 항목의 해에서 u를 뺀 나머지는 이 함수의 상수배이다."
  - ref: amstutz-gangl-magnetostatic-topological-derivative
    loc: "1절 Introduction, 식 (1) 뒤의 문단 (p.2)"
    checked: original
    note: "출처는 처음에 구멍의 부피로 나누어 도입된 위상미분이, 나누는 함수를 f(ε)으로 넓힌 식 (1)의 꼴에서는 구멍의 경계에 디리클레 조건을 주는 경우도 다룰 수 있게 되었다고 적는다. (3)과 (4)가 그런 경우의 예이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 자연로그는 [[natural-logarithm|자연로그]], 첫 계수와 위상미분은 [[topological-derivative|위상미분]]의 것이다. $R$가 양수이고 $0 < \varepsilon < R$라 하자. 원점을 중심으로
$$
K_\varepsilon = \{x \in \mathbb{R}^2 : \varepsilon \le \lVert x \rVert \le R\}
$$
로 쓰고, $x \in \mathbb{R}^2$에서 $u(x)$를, $x \ne (0, 0)$에서 $u_\varepsilon(x)$를
$$
\begin{aligned}
u(x) &= \frac{R^2 - \lVert x \rVert^2}{4}, \\
u_\varepsilon(x) &= \frac{R^2 - \lVert x \rVert^2}{4} \\
&\quad - \frac{R^2 - \varepsilon^2}{4} \cdot \frac{\ln(R/\lVert x \rVert)}{\ln(R/\varepsilon)}
\end{aligned}
$$
로 정한다.

1. (해) $u_\varepsilon$은 $\mathbb{R}^2 - \{(0, 0)\}$에서 두 번 연속미분가능하고 $-\operatorname{lap} u_\varepsilon = 1$이며, $\lVert x \rVert = R$에서와 $\lVert x \rVert = \varepsilon$에서 $u_\varepsilon = 0$이다. $w : K_\varepsilon \to \mathbb{R}$가 연속이고 $K_\varepsilon$의 [[interior-and-closure|내부]]에서 두 번 연속미분가능하며 거기서 $-\operatorname{lap} w = 1$이고 두 원 위에서 $w = 0$이면, $K_\varepsilon$에서 $w = u_\varepsilon$이다.
2. (적분) $C_0 = \int_{C((0, 0), R)} u = \pi R^4/8$, $C_\varepsilon = \int_{K_\varepsilon} u_\varepsilon$으로 쓰고 $\Lambda = \ln(R/\varepsilon)$로 두면
   $$
   \begin{aligned}
   C_\varepsilon - C_0 &= -\frac{\pi R^4}{8\Lambda} \\
   &\quad + \frac{\pi\varepsilon^2(2R^2 - \varepsilon^2)}{8\Lambda} \\
   &\quad - \frac{\pi\varepsilon^4}{8}
   \end{aligned}
   $$
   이다.
3. (넓이로 나누면 발산한다) $(C_\varepsilon - C_0)/(\pi\varepsilon^2)$은 $0^+$에서 $-\infty$로 발산한다.
4. (위상미분) $0 < \varepsilon < 1$에서 $s(\varepsilon) = 1/\ln(1/\varepsilon)$로 정한 함수는 $1$보다 작은 양수까지의 구간에서 크기 함수이고, $s$에 대한 $C_\varepsilon$의 $C_0$에서의 첫 계수는
   $$
   -\frac{\pi R^4}{8} = -2\pi u((0, 0))^2
   $$
   이다. $\varepsilon$에서의 값이 $1/\ln(R/\varepsilon)$인 크기 함수에 대한 첫 계수도 같은 수이다.
5. (한 점에서의 수렴) $0 < \lVert x \rVert \le R$인 점 $x$마다 $\lim_{\varepsilon \to 0^+} u_\varepsilon(x) = u(x)$이다.
:::

:::english
Let $0 < \varepsilon < R$, $K_\varepsilon = \{x \in \mathbb{R}^2 : \varepsilon \le \lVert x \rVert \le R\}$, $u(x) = (R^2 - \lVert x \rVert^2)/4$ and, for $x \ne (0, 0)$,
$$
u_\varepsilon(x) = u(x) - \frac{R^2 - \varepsilon^2}{4} \cdot \frac{\ln(R/\lVert x \rVert)}{\ln(R/\varepsilon)}.
$$

1. $u_\varepsilon$ is twice continuously differentiable away from the origin, $-\operatorname{lap} u_\varepsilon = 1$, and $u_\varepsilon = 0$ on both circles. A continuous function on $K_\varepsilon$ that is twice continuously differentiable in the interior with $-\operatorname{lap} w = 1$ there and vanishes on both circles equals $u_\varepsilon$.
2. With $C_0 = \int_{C((0, 0), R)} u = \pi R^4/8$, $C_\varepsilon = \int_{K_\varepsilon} u_\varepsilon$ and $\Lambda = \ln(R/\varepsilon)$, we have $C_\varepsilon - C_0 = -\frac{\pi R^4}{8\Lambda} + \frac{\pi\varepsilon^2(2R^2 - \varepsilon^2)}{8\Lambda} - \frac{\pi\varepsilon^4}{8}$.
3. $(C_\varepsilon - C_0)/(\pi\varepsilon^2)$ diverges to $-\infty$ as $\varepsilon \to 0^+$.
4. With respect to the size function $s(\varepsilon) = 1/\ln(1/\varepsilon)$ the first coefficient of $C_\varepsilon$ at $C_0$ is $-\pi R^4/8 = -2\pi u((0, 0))^2$. The size function $1/\ln(R/\varepsilon)$ gives the same number.
5. For each $x$ with $0 < \lVert x \rVert \le R$, $u_\varepsilon(x) \to u(x)$ as $\varepsilon \to 0^+$.
:::

## 직관

둥근 막의 가운데를 오려 내고 오린 가장자리를 자유롭게 두는 대신, 높이 $0$에 묶어 둔다고 합시다. 오려 낸 원판이 아주 작아도 둘레의 막은 함께 끌려옵니다. 끌려온 모양은 로그 함수이고, 그 크기는 거의 $1/\ln(R/\varepsilon)$에 비례합니다.

이 수는 $\varepsilon$이 작아져도 아주 천천히 작아집니다. $R = 1$일 때 $\varepsilon = 10^{-3}$에서 $1/\ln(1/\varepsilon)$은 약 $0.145$이고, $\varepsilon = 10^{-6}$으로 천 배 줄여도 그 절반인 약 $0.072$입니다. 넓이 $\pi\varepsilon^2$은 그동안 백만 배 작아집니다. 그래서 넓이로 나누면 발산하고, 위상미분을 얻으려면 로그로 정한 크기 함수를 써야 합니다.

## 증명

:::idea
푸아송 방정식의 해 $u$에서 두 원 사이의 로그 함수를 알맞은 배수만큼 빼어 안쪽 원에서도 $0$이 되게 합니다. 적분은 반지름의 적분으로 계산합니다.
:::

:::hint
$\lVert x \rVert = \varepsilon$에서 $u$의 값은 $\frac{R^2 - \varepsilon^2}{4}$입니다. 바깥 원에서 $0$이고 안쪽 원에서 이 값인 조화함수를 찾으세요.
:::

:::hint
(4)에서는 $\ln(1/\varepsilon)/\ln(R/\varepsilon)$의 극한을 먼저 구하세요.
:::

:::proof
$\Lambda = \ln(R/\varepsilon)$이고 $R/\varepsilon > 1$이므로 $\Lambda > 0$이다.

**1의 증명.** $\ln(R/\lVert x \rVert) = \ln R - \ln\lVert x \rVert$는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)에 의해 $\mathbb{R}^2 - \{(0, 0)\}$ 위의 조화함수이다. $u$는 다항식이고 $\operatorname{lap} u = -1$이므로 $\operatorname{lap} u_\varepsilon = -1$이다. $\lVert x \rVert = R$이면 $u(x) = 0$이고 $\ln 1 = 0$이므로 $u_\varepsilon(x) = 0$이다. $\lVert x \rVert = \varepsilon$이면 로그의 몫이 $1$이므로 $u_\varepsilon(x) = \frac{R^2 - \varepsilon^2}{4} - \frac{R^2 - \varepsilon^2}{4} = 0$이다.

$K_\varepsilon$은 닫히고 유계이므로 콤팩트이다([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)). $\varepsilon < \lVert x \rVert < R$인 점은 내부의 점이므로, $K_\varepsilon$의 경계의 점은 두 원 가운데 하나에 있다. 경계에서 $w = u_\varepsilon = 0$이고 내부에서 라플라시안이 같으므로 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (4)에 의해 $w = u_\varepsilon$이다.

**2의 증명.** [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)와 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (2), (3)을 쓴다. $C_0 = 2\pi\int_0^R \frac{\rho(R^2 - \rho^2)}{4}\,d\rho = \frac{\pi R^4}{8}$이고
$$
\begin{aligned}
&2\pi\int_\varepsilon^R \frac{\rho(R^2 - \rho^2)}{4}\,d\rho \\
&\quad = \frac{\pi R^4}{8} - \frac{\pi R^2\varepsilon^2}{4} + \frac{\pi\varepsilon^4}{8} \\
&\quad = \frac{\pi(R^2 - \varepsilon^2)^2}{8}
\end{aligned}
$$
이다. $\frac{\rho^2}{2}\ln\frac{R}{\rho} + \frac{\rho^2}{4}$의 도함수는 $\rho\ln\frac{R}{\rho} - \frac{\rho}{2} + \frac{\rho}{2} = \rho\ln\frac{R}{\rho}$이므로
$$
\int_\varepsilon^R \rho\ln\frac{R}{\rho}\,d\rho = \frac{R^2 - \varepsilon^2}{4} - \frac{\varepsilon^2\Lambda}{2}
$$
이다. 따라서
$$
\begin{aligned}
C_\varepsilon &= \frac{\pi(R^2 - \varepsilon^2)^2}{8} \\
&\quad - \frac{\pi(R^2 - \varepsilon^2)}{2\Lambda} \\
&\qquad \cdot \Bigl( \frac{R^2 - \varepsilon^2}{4} - \frac{\varepsilon^2\Lambda}{2} \Bigr) \\
&= \frac{\pi(R^2 - \varepsilon^2)^2}{8} \\
&\quad - \frac{\pi(R^2 - \varepsilon^2)^2}{8\Lambda} \\
&\quad + \frac{\pi\varepsilon^2(R^2 - \varepsilon^2)}{4}
\end{aligned}
$$
이다. 첫 항과 셋째 항의 합은
$$
\begin{aligned}
&\frac{\pi}{8}\bigl( R^4 - 2R^2\varepsilon^2 + \varepsilon^4 + 2R^2\varepsilon^2 - 2\varepsilon^4 \bigr) \\
&\quad = \frac{\pi R^4}{8} - \frac{\pi\varepsilon^4}{8}
\end{aligned}
$$
이므로
$$
\begin{aligned}
C_\varepsilon - C_0 &= -\frac{\pi(R^4 - 2R^2\varepsilon^2 + \varepsilon^4)}{8\Lambda} \\
&\quad - \frac{\pi\varepsilon^4}{8}
\end{aligned}
$$
이고, 이것을 정리하면 진술의 식이다.

**4의 증명.** $0 < \varepsilon < 1$이면 $\ln(1/\varepsilon) = -\ln\varepsilon > 0$이다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (2)에 의해 $\ln\varepsilon$은 $0^+$에서 $-\infty$로 발산하므로, $\ln(1/\varepsilon)$과 $\Lambda = \ln R + \ln(1/\varepsilon)$은 $\infty$로 발산하고 역수는 $0$으로 수렴한다([[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (3), (9)의 (i), (10)의 (i)). 따라서 $s$와 $1/\Lambda$는 크기 함수이다. (2)에 의해
$$
\begin{aligned}
&\Lambda(C_\varepsilon - C_0) = -\frac{\pi R^4}{8} \\
&\quad + \frac{\pi\varepsilon^2(2R^2 - \varepsilon^2 - \varepsilon^2\Lambda)}{8}
\end{aligned}
$$
이고, $\varepsilon^2\Lambda = \varepsilon^2\ln R - \varepsilon^2\ln\varepsilon$은 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $0$으로 수렴하므로 오른쪽은 $-\pi R^4/8$로 수렴한다. 이것이 $1/\Lambda$에 대한 첫 계수이다. 또
$$
\frac{1/\Lambda}{s(\varepsilon)} = \frac{\ln(1/\varepsilon)}{\Lambda} = 1 - \frac{\ln R}{\Lambda}
$$
는 $1$로 수렴하므로 [[topological-derivative|위상미분]]의 (3)의 (i)에 의해 $s$에 대한 첫 계수도 같은 수이다. $u((0, 0)) = R^2/4$이므로 $2\pi u((0, 0))^2 = \pi R^4/8$이다.

**3의 증명.** $\pi\varepsilon^2/s(\varepsilon) = -\pi\varepsilon^2\ln\varepsilon$은 같은 (5)에 의해 $0$으로 수렴하고, (4)의 첫 계수는 음수이다. 위상미분의 (3)의 (iii)에 의해 $(C_\varepsilon - C_0)/(\pi\varepsilon^2)$은 $-\infty$로 발산한다.

**5의 증명.** $x$를 고정하면 $\ln(R/\lVert x \rVert)$는 $\varepsilon$에 따르지 않는 수이고 $\frac{R^2 - \varepsilon^2}{4}$은 $\frac{R^2}{4}$으로, $1/\Lambda$는 $0$으로 수렴한다. 따라서 $u_\varepsilon(x) - u(x)$는 $0$으로 수렴한다.
:::

## 예시와 반례

:::example[넓이가 백만분의 일인 구멍]
$R = 1$, $\varepsilon = 10^{-3}$이면 구멍의 넓이는 원판의 넓이의 $10^{-6}$배입니다. (2)에 의해 $C_\varepsilon/C_0$은 약 $0.855$이므로 해의 적분은 약 $14.5$퍼센트 줄어듭니다. 같은 구멍의 원 위에서 노이만 조건을 주면 [[radial-neumann-hole|동심원 노이만 구멍]]의 (3)에 의해 줄어드는 비율은 약 $4\varepsilon^2 = 4 \times 10^{-6}$입니다.
:::

:::example[한 점에서 얼마나 느리게 수렴하는가]
$R = 1$이고 $\lVert x \rVert = \frac{1}{10}$이면 $u(x) = 0.2475$입니다. $u(x) - u_\varepsilon(x)$는 $\frac{1 - \varepsilon^2}{4} \cdot \frac{\ln 10}{\ln(1/\varepsilon)}$이므로 $\varepsilon = 10^{-n}$에서 약 $\frac{1}{4n}$입니다. $n = 2$이면 약 $0.125$, $n = 10$이면 $0.025$입니다.
:::

:::counterexample[수렴은 고르지 않다]
(5)의 수렴은 점마다의 수렴이고, $K_\varepsilon$에서 한꺼번에 고르게 작아지지는 않습니다. $\lVert x \rVert = \varepsilon$이면 $u_\varepsilon(x) = 0$이므로 $u(x) - u_\varepsilon(x) = \frac{R^2 - \varepsilon^2}{4}$이고, 이것은 $\frac{R^2}{4}$으로 갑니다. 노이만 조건을 주었을 때 $K_\varepsilon$ 전체에서 차가 $\frac{\varepsilon^2}{2}\ln\frac{R}{\varepsilon}$ 이하인 것과 다릅니다.
:::

## 확인 질문

:::check[구멍이 한 점으로 줄어든 문제는 왜 구멍이 없는 문제와 같은 값으로 가는가?]
(4)에 의해 $C_\varepsilon$은 $C_0$으로 수렴합니다. 한 점에서만 값을 $0$으로 묶으라는 조건은 극한에서 사라집니다. [[removable-singularity-of-harmonic-functions|조화함수의 제거가능 특이점]]의 (3)에 따르면 원판의 중심에서도 값을 정해 주는 디리클레 문제는 그 값이 경계값의 평균일 때만 풀립니다.
:::

:::check[하중이 1이 아니라 상수 c이면 (4)의 첫 계수는 어떻게 되는가?]
해는 $cu$와 $cu_\varepsilon$이므로 해의 적분의 첫 계수는 $-c\pi R^4/8$입니다. 하중과 해를 곱한 것의 적분을 보면 $-c^2\pi R^4/8$이고, 이것은 구멍이 없는 해의 중심에서의 값 $cR^2/4$의 제곱에 $-2\pi$를 곱한 것입니다.
:::
