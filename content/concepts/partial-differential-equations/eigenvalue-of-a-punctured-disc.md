---
title: 구멍 난 원판의 첫 고윳값
title_en: The First Eigenvalue of a Disc with a Hole
aliases: [구멍을 낸 북의 첫 고윳값, 원판에서의 첫 고윳값의 전개, first eigenvalue of a punctured disc, disc with a small Dirichlet hole]
kind: proposition
field: partial-differential-equations
msc: ["35P15", "33C10", "49Q12"]
level: undergrad
summary: "단위원판에 디리클레 조건의 작은 구멍을 낼 때 첫째 고윳값의 위상미분을 베셀 함수로 적는다. 가운데에서 가장 크고 그 값은 약 7.42이며, 가장자리로 갈수록 줄어든다. 수치로 셈한 고윳값과 견주어 로그의 수렴이 얼마나 느린지 본다."
requires: [open-ball, hole-with-dirichlet-condition, expansion-of-the-first-eigenvalue, laplacian-eigenvalues-on-a-disc, bessel-function, bessel-recurrence-relations, zeros-of-bessel-functions, dirichlet-eigenvalues-of-a-bounded-open-set, smoothness-of-eigenfunctions, classical-and-weak-solutions, weak-solution-of-the-dirichlet-problem, topological-derivative, small-holes-and-the-first-eigenvalue]
proof: full
sources:
  - ref: abatangelo-et-al-small-capacity-sets
    loc: "1절, Theorem 1.7 (p.4), Theorem 1.14 (p.6)"
    checked: original
    note: "평면에서 한 점으로 모이는 집합을 뺄 때의 고윳값의 일반적인 전개이다. Theorem 1.14 는 빼는 집합이 원판인 경우이다. 이 항목은 앞 정리를 원판에 쓰고 고유함수를 베셀 함수로 적어 계수를 셈한다."
  - ref: felli-liverani-ognibene-neumann-small-holes
    loc: "1. Introduction, 식 (1.2)와 그 뒤의 전개식 (p.3), 6절, Example 6.10 (pp.33–34)"
    checked: original
    note: "바깥 경계에서 0이고 원판 구멍의 원에 노이만 조건을 준 문제에서, 단순한 고윳값 Λ가 −πε²(2|∇u|² − Λu²)만큼 바뀌고 오차가 ε³|ln ε|²의 상수배 이하라는 Ozawa의 결과를 소개한 곳이다. 증명은 없다. 예 '노이만 조건의 구멍'의 수치는 가운데에서 이 식의 값 Λu²과 맞는다. 이 항목은 그 정리를 증명하지 않고 쓰지도 않는다. Example 6.10 은 바깥 경계에도 노이만 조건을 준 반지름 2 인 원판에서 고유함수를 베셀 함수 J₀ 으로 적고, 첫째 항의 부호가 바뀌는 구멍의 자리를 그림으로 보인다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$B = B((0, 0), 1)$은 $\mathbb{R}^2$의 [[open-ball|단위원판]], $\operatorname{J}_0$과 $\operatorname{J}_1$은 [[bessel-function|베셀 함수]], $j = j_{0,1}$은 $\operatorname{J}_0$의 가장 작은 양의 영점([[zeros-of-bessel-functions|베셀 함수의 영점]])이다. 디리클레 고윳값과 고유함수는 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]과 [[smoothness-of-eigenfunctions|고유함수의 매끄러움]]의 것이다. $z \in B$이고, $C(z, \varepsilon) \subseteq B$인 $\varepsilon > 0$에 대하여 $B_\varepsilon = B - C(z, \varepsilon)$으로 쓴다.

1. (구멍이 없을 때) $\lambda_1(B) = j^2$이고 $\lambda_1(B) < \lambda_2(B)$이다.
   $$
   U_1(x) = \frac{\operatorname{J}_0(j\lVert x \rVert)}{\sqrt\pi\,\operatorname{J}_1(j)}
   $$
   는 $\lambda_1(B)$의 고유함수이고 $\int_B U_1^2 = 1$이다.
2. (구멍을 낼 때)
   $$
   \begin{aligned}
   &\lim_{\varepsilon \to 0^+} \bigl(\lambda_1(B_\varepsilon) - j^2\bigr)\ln\frac1\varepsilon \\
   &\quad = \frac{2\operatorname{J}_0(j\lVert z \rVert)^2}{\operatorname{J}_1(j)^2}
   \end{aligned}
   $$
   이다. 곧 [[hole-with-dirichlet-condition|디리클레 조건을 준 구멍]]에 대한 첫째 고윳값의 $s(\varepsilon) = 1/\ln(1/\varepsilon)$에 대한 [[topological-derivative|위상미분]]은 오른쪽의 수이다.
3. (자리) (2)의 수는 모든 $z \in B$에서 양수이고 $\lVert z \rVert$가 커지면 작아진다. 따라서 가운데 $z = (0, 0)$에서만 가장 크고 그 값은 $\frac{2}{\operatorname{J}_1(j)^2}$이다.
4. (다른 크기의 원판) $p \in \mathbb{R}^2$, $\varrho > 0$이고 $z \in B(p, \varrho)$이면, $B(p, \varrho)$의 첫째 고윳값의 $z$에서의 $s$에 대한 위상미분은
   $$
   \frac{2\operatorname{J}_0\bigl(j\lVert z - p \rVert/\varrho\bigr)^2}{\varrho^2\operatorname{J}_1(j)^2}
   $$
   이다.
:::

:::english
Let $B = B((0, 0), 1)$ be the unit disc in $\mathbb{R}^2$, $\operatorname{J}_0$ and $\operatorname{J}_1$ Bessel functions, and $j = j_{0,1}$ the smallest positive zero of $\operatorname{J}_0$. Let $z \in B$ and write $B_\varepsilon = B - C(z, \varepsilon)$ for $\varepsilon > 0$ with $C(z, \varepsilon) \subseteq B$.

1. (Without a hole) $\lambda_1(B) = j^2$ and $\lambda_1(B) < \lambda_2(B)$. The function
   $$
   U_1(x) = \frac{\operatorname{J}_0(j\lVert x \rVert)}{\sqrt\pi\,\operatorname{J}_1(j)}
   $$
   is an eigenfunction for $\lambda_1(B)$ and $\int_B U_1^2 = 1$.
2. (With a hole)
   $$
   \begin{aligned}
   &\lim_{\varepsilon \to 0^+} \bigl(\lambda_1(B_\varepsilon) - j^2\bigr)\ln\frac1\varepsilon \\
   &\quad = \frac{2\operatorname{J}_0(j\lVert z \rVert)^2}{\operatorname{J}_1(j)^2}.
   \end{aligned}
   $$
   That is, the topological derivative of the first eigenvalue for holes with a Dirichlet condition with respect to $s(\varepsilon) = 1/\ln(1/\varepsilon)$ is the number on the right.
3. (The place) The number in (2) is positive for all $z \in B$ and decreases as $\lVert z \rVert$ increases. Hence it is greatest exactly at the centre $z = (0, 0)$, with value $\frac{2}{\operatorname{J}_1(j)^2}$.
4. (Discs of other sizes) If $p \in \mathbb{R}^2$, $\varrho > 0$ and $z \in B(p, \varrho)$, the topological derivative of the first eigenvalue of $B(p, \varrho)$ at $z$ with respect to $s$ is
   $$
   \frac{2\operatorname{J}_0\bigl(j\lVert z - p \rVert/\varrho\bigr)^2}{\varrho^2\operatorname{J}_1(j)^2}.
   $$
:::

## 직관

둥근 북의 가장 낮은 소리에서 막은 가운데가 가장 크게 움직이고 가장자리로 갈수록 적게 움직입니다. 그래서 가는 막대로 가운데를 고정할 때 소리가 가장 많이 높아지고, 가장자리에 가까운 자리를 고정할수록 적게 높아집니다. (3)은 막대가 아주 가늘 때의 이 비교를 첫 계수로 적은 것입니다.

가운데에서의 값 $\frac{2}{\operatorname{J}_1(j)^2}$은 약 $7.42$이고, 구멍이 없는 북의 첫째 고윳값 $j^2$은 약 $5.78$입니다. 첫 계수에 $\frac{1}{\ln(1/\varepsilon)}$을 곱한 것이 늘어나는 양의 어림인데, $\varepsilon = 10^{-4}$이어도 $\frac{1}{\ln(1/\varepsilon)}$은 약 $0.11$이므로 구멍의 영향은 작지 않습니다.

## 증명

:::idea
첫째 고유함수는 이미 알려진 베셀 함수의 식입니다. 크기를 맞추어 첫 고윳값의 점근 전개에 넣습니다.
:::

:::hint
$\int_B \operatorname{J}_0(j\lVert x \rVert)^2\,dx$는 원판 위의 라플라시안의 고윳값의 (4)에 있습니다.
:::

:::hint
(3)은 $\operatorname{J}_0' = -\operatorname{J}_1$과 $(x\operatorname{J}_1(x))' = x\operatorname{J}_0(x)$를 차례로 씁니다.
:::

:::proof
$\Phi(x) = \operatorname{J}_0(j\lVert x \rVert)$로 쓴다. $\operatorname{J}_0(0) = 1$이다(베셀 함수의 (3)의 (iv)). $\Phi$는 [[laplacian-eigenvalues-on-a-disc|원판 위의 라플라시안의 고윳값]]의 $\Phi^{\mathrm{c}}_{0,1}$이다.

**1의 증명.** 그 항목의 (1)에 의해 $\Phi$는 $\mathbb{R}^2$에서 두 번 연속미분가능하고 $-\operatorname{lap}\Phi = j^2\Phi$이며 $\lVert x \rVert = 1$이면 $\Phi(x) = 0$이다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $J_B\Phi$는 오른쪽 변이 $j^2J_B\Phi$인 디리클레 문제의 약한 해이다. [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 (1)에 의해 이것은 모든 $v \in \mathbf{H}^1_0(B)$에서 $\langle \mathsf{D}v, \mathsf{D}J_B\Phi \rangle = j^2\langle v, J_B\Phi \rangle$라는 뜻이므로 $J_B\Phi \in E_{j^2}(B)$이다. 유계 열린집합의 디리클레 고윳값의 (6)에 의해 $(\lambda_i(B))$는 $j_{m,k}^2$을 $m = 0$이면 한 번, $m \ge 1$이면 두 번 적어 늘어놓은 것이고 $\lambda_1(B) = j^2$이다. 원판 위의 라플라시안의 고윳값의 (5)에 의해 $\mathsf{V}_{j^2}(D)$($D = C((0, 0), 1)$)는 $1$차원이므로, 그 (3)의 (ii)에 의해 $j_{m,k}^2 = j^2$인 짝은 $(0, 1)$뿐이다. 곧 $j^2$은 목록에 한 번만 나타나고 $\lambda_1(B) < \lambda_2(B)$이다.

원판 위의 라플라시안의 고윳값의 (4)에 의해 $\int_B \Phi^2 = \pi\operatorname{J}_1(j)^2$이고, $\Phi(0, 0) = 1$이므로 이 수는 양수이다. 아래 (3)의 증명에서 $\operatorname{J}_1(j) > 0$을 보인다. 그러므로 $U_1$은 고유함수이고 $\int_B U_1^2 = 1$이다.

**2의 증명.** (1)에 의해 [[expansion-of-the-first-eigenvalue|첫 고윳값의 점근 전개]]의 (3)을 쓸 수 있고
$$
2\pi U_1(z)^2 = \frac{2\operatorname{J}_0(j\lVert z \rVert)^2}{\operatorname{J}_1(j)^2}
$$
이다.

**3의 증명.** $0 < x < j$이면 $\operatorname{J}_0(x) \ne 0$이고, $\operatorname{J}_0$은 연속이며 $0$ 가까이에서 $1$에 가까우므로 $\operatorname{J}_0(x) > 0$이다. [[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (1)에 의해 $x\operatorname{J}_1(x)$의 도함수는 $x\operatorname{J}_0(x)$이므로 $x\operatorname{J}_1(x)$는 $(0, j]$에서 증가한다. 이 함수는 $0^+$에서 $0$으로 수렴하므로 $(0, j]$에서 $\operatorname{J}_1(x) > 0$이다. 같은 항목의 (2)에 의해 $\operatorname{J}_0' = -\operatorname{J}_1$이므로 $\operatorname{J}_0$은 $[0, j]$에서 감소한다. 그래서 $\operatorname{J}_0(j\lVert z \rVert)$는 $0 \le \lVert z \rVert < 1$에서 양수이고 $\lVert z \rVert$가 커지면 작아지며, 그 제곱도 그렇다.

**4의 증명.** $z' = \varrho^{-1}(z - p) \in B$라 하자. $B(p, \varrho) - C(z, \varepsilon)$은 $B - C(z', \varepsilon/\varrho)$를 $\varrho$배로 늘이고 $p$만큼 옮긴 것이므로, 유계 열린집합의 디리클레 고윳값의 (2)에 의해 두 영역의 첫째 고윳값의 변화는 $\varrho^{-2}$배의 관계에 있다. 따라서
$$
\begin{aligned}
&\bigl(\lambda_1(B(p, \varrho) - C(z, \varepsilon)) \\
&\qquad - \lambda_1(B(p, \varrho))\bigr)\ln\frac{\varrho}{\varepsilon}
\end{aligned}
$$
은 $0^+$에서 (2)의 수에서 $z$를 $z'$으로 바꾼 것의 $\varrho^{-2}$배로 수렴한다. $\ln\frac1\varepsilon$과 $\ln\frac{\varrho}{\varepsilon}$의 몫은 $1$로 수렴하므로 $\ln\frac{\varrho}{\varepsilon}$을 $\ln\frac1\varepsilon$로 바꾸어도 극한은 같다.
:::

## 예시와 반례

:::example[가운데 구멍을 수치로 셈하기]
단위원판의 가운데에 구멍을 낸 영역에서 첫째 고윳값을 프로그램으로 셈하고, 변화 $m = \lambda_1(B_\varepsilon) - j^2$을 어림 $\frac{7.4208}{\ln(1/\varepsilon)}$과 견주면 다음과 같습니다.

| $\varepsilon$ | $m$ | 어림 | $m\ln(1/\varepsilon)$ |
|---|---|---|---|
| $10^{-2}$ | $2.0620$ | $1.6114$ | $9.50$ |
| $10^{-4}$ | $0.9100$ | $0.8057$ | $8.38$ |
| $10^{-8}$ | $0.4278$ | $0.4028$ | $7.88$ |
| $10^{-12}$ | $0.2795$ | $0.2686$ | $7.72$ |

마지막 열은 $7.42$로 내려가지만 아주 느립니다. 어림과의 차에 $(\ln(1/\varepsilon))^2$을 곱하면 차례로 약 $9.56$, $8.85$, $8.47$, $8.35$여서, 오차가 $(\ln(1/\varepsilon))^{-2}$의 상수배 이하라는 앞 정리의 말과 어긋나지 않습니다. 이 표는 셈한 값일 뿐이고 증명에 쓰지 않습니다.
:::

:::example[앞의 어림과 견주기]
[[small-holes-and-the-first-eigenvalue|작은 구멍과 첫째 고윳값]]의 (1)을 가운데의 구멍에 쓰면 $M = U_1(0, 0)$이므로 늘어나는 양은 $\frac{4\pi M^2}{(1 - \pi\varepsilon M^2)\ln(1/\varepsilon)}$ 이하입니다. $4\pi M^2 = \frac{4}{\operatorname{J}_1(j)^2}$은 (2)의 수의 두 배입니다. 앞의 어림은 크기가 $\frac{1}{\ln(1/\varepsilon)}$이라는 것을 맞혔고, 이 명제는 곱해지는 수까지 정합니다.
:::

:::example[노이만 조건의 구멍]
구멍의 원에 노이만 조건을 주고 바깥의 원에서는 $0$이게 하면 변화의 크기가 다릅니다. 가운데에 구멍을 내고 원점에서의 거리에만 의존하는 해로 셈한 가장 작은 고윳값과 $j^2$의 차를 $\pi\varepsilon^2$으로 나누면, 프로그램으로 셈한 값은 $\varepsilon = 0.1$, $0.05$, $0.01$에서 차례로 약 $6.68$, $6.76$, $6.82$입니다. 한편 $j^2U_1(0, 0)^2$은 약 $6.83$입니다. 두 수가 가까운 것은 수치를 견주어 본 것이고, 이 강의에서는 노이만 구멍에서의 고윳값의 전개를 증명하지 않습니다.
:::

:::counterexample[$\varepsilon = 0.1$에서 첫 계수만으로 어림하기]
단위원판의 가운데에 반지름이 $0.1$인 구멍을 내면 첫째 고윳값은 약 $10.98$이고 변화는 약 $5.20$입니다. 첫 계수로 어림하면 $\frac{7.42}{\ln10}$, 곧 약 $3.22$여서 많이 모자랍니다. 위상미분은 $\varepsilon$이 $0$으로 갈 때의 극한이고, 로그로 나눈 어림은 구멍이 아주 작아야 맞아 갑니다.
:::

## 확인 질문

:::check[$z$가 단위원판의 가장자리로 가까이 가면 (2)의 수는 어디로 가는가?]
$0$으로 갑니다. $\operatorname{J}_0(j) = 0$이고 $\operatorname{J}_0$은 연속이기 때문입니다. 다만 $z$마다 따로 $\varepsilon \to 0$으로 보낸 극한이므로, 구멍의 크기를 그대로 두고 $z$만 가장자리로 보낼 때의 변화를 말하지는 않습니다.
:::

:::check[원판의 반지름을 두 배로 하면 가운데에서의 위상미분은 몇 배가 되는가?]
(4)에서 $\varrho = 2$이면 $\frac14$배입니다. 첫째 고윳값도 $\frac14$배가 되므로, 첫째 고윳값에 대한 비율은 그대로입니다.
:::
