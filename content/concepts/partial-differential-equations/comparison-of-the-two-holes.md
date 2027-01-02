---
title: 구멍의 두 조건 견주기
title_en: Comparing the Two Kinds of Holes
aliases: [노이만 구멍과 디리클레 구멍의 비교, 구멍의 조건에 따른 크기 함수, comparison of Neumann and Dirichlet holes]
kind: corollary
field: partial-differential-equations
msc: ["49Q12", "35B25", "35J25"]
level: undergrad
summary: "디리클레 구멍의 크기를 재는 1/ln(1/ε)은 노이만 구멍에 쓰는 넓이보다 0으로 훨씬 느리게 간다. 디리클레 구멍은 컴플라이언스를 키우지 않지만, 상태와 수반 상태의 값의 부호가 다르면 다른 선형 범함수는 커질 수 있다. 하중이 없는 조각에 낸 디리클레 구멍은 아무것도 바꾸지 않는다."
requires: [hole-with-dirichlet-condition, topological-expansion-for-a-dirichlet-hole, topological-derivative, radial-neumann-hole, radial-dirichlet-hole, limits-of-exponential-logarithm-and-powers, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, sobolev-space-h1-zero, product-and-change-of-variables-in-h1, multiplication-operators-on-l2-of-an-open-set, poincare-friedrichs-inequality, weak-problem-on-a-closed-subspace, lipschitz-functions-of-l2-elements, classical-and-weak-solutions]
proof: full
sources:
  - ref: amstutz-gangl-magnetostatic-topological-derivative
    loc: "식 (1) 아래의 문단 (p.2)"
    checked: original
    note: "출처는 구멍의 경계에 주는 조건이 공식에 큰 영향을 준다는 것과, 부피가 아닌 함수로 나누는 꼴이 디리클레 조건도 다룰 수 있게 한다는 것을 말로 적는다. 이 항목은 동심원의 예와 디리클레 구멍의 정리로 그 차이를 셈한다."
  - ref: sturm-topological-sensitivities
    loc: "Concluding remarks (p.26)"
    checked: original
    note: "출처는 구멍에 디리클레 조건을 줄 때의 위상미분이 노이만 조건의 경우와 아주 다르다고 적고 뒤의 연구로 남긴다."
  - ref: afraites-et-al-dirichlet-obstacle-topological-sensitivity
    loc: "6.1절의 첫 문단 (p.18)"
    checked: original
    note: "출처는 위상미분이 음수인 자리에서는 작은 구멍이 비용을 줄인다는 것을 자리를 고르는 경험적 규칙의 근거로 쓴다. 이 항목의 (2)는 푸아송 방정식에서 부호가 양수일 수도 있음을 함께 적는다."
  - ref: felli-liverani-ognibene-neumann-small-holes
    loc: "1. Introduction, 식 (1.5) 뒤의 문단 (p.4)"
    checked: original
    note: "출처는 고윳값의 변화가 노이만 조건의 구멍에서는 부호가 정해지지 않고, 디리클레 조건의 구멍에서는 영역에 대한 단조성 때문에 늘 양수라고 적어 둘을 견준다. 이 항목의 (2)는 고윳값이 아니라 선형 범함수의 부호를 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
크기 함수와 위상미분, 구멍을 내는 방식 (가)와 (나)는 [[topological-derivative|위상미분]]의 것이다. $0 < \varepsilon \le \frac{1}{2}$에서 $s(\varepsilon) = 1/\ln(1/\varepsilon)$, $t(\varepsilon) = \pi\varepsilon^2$으로 쓴다.

1. (크기 함수) $\varepsilon \to 0^+$일 때 $t(\varepsilon)/s(\varepsilon)$은 $0$으로 수렴한다. $R > 0$이라 하고 반지름이 $R$인 원판의 가운데에 구멍을 낼 때, [[radial-neumann-hole|동심원 노이만 구멍]]과 [[radial-dirichlet-hole|동심원 디리클레 구멍]]의 $C_\varepsilon$을 각각 $C_\varepsilon^{\mathrm{N}}$, $C_\varepsilon^{\mathrm{D}}$로 쓰면($C_0$은 두 항목에서 같은 수이다)
   $$
   \lim_{\varepsilon \to 0^+} \frac{C_\varepsilon^{\mathrm{N}} - C_0}{\varepsilon^2\ln(1/\varepsilon)\,(C_\varepsilon^{\mathrm{D}} - C_0)} = \frac{4}{R^2}
   $$
   이다.

(2)와 (3)에서 $\Omega$, $z$, $\rho_0$, $f$, $h$, $u$, $q$, $J$, $u_\varepsilon$은 [[hole-with-dirichlet-condition|디리클레 조건을 준 구멍]]의 설정을 따른다. $J_V$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 것이고, 원소 사이의 부등호는 [[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]의 것이다.

2. (부호) $0 < \varepsilon \le \rho_0$이라 하자. $h = f$이거나, $f \ge 0$이고 $h \ge 0$이면 $J(u_\varepsilon) \le J(u)$이다. 한편 $f$와 $h$가 $z$의 둘레에서 [[topological-expansion-for-a-dirichlet-hole|디리클레 구멍의 위상미분]]의 가정을 만족하고 $u(z)q(z) < 0$이면, $0$의 오른쪽 가까이의 모든 $\varepsilon$에서 $J(u_\varepsilon) > J(u)$이다. $\Omega = B((0, 0), 1)$, $z = (-\frac{1}{2}, 0)$이고 $f$와 $h$가 $x$에서의 값이 각각 $1$, $8x_1$인 함수가 주는 원소이면 그러하다.
3. (하중이 없는 조각) $\Omega = \Omega_1 \cup \Omega_2$이고 $\Omega_1$, $\Omega_2$가 서로소인 열린집합이며 $z \in \Omega_1$이고 $C(z, \rho_0) \subseteq \Omega_1$이라 하자. $\operatorname{res}_{\Omega_1}f = 0$이면 $0 < \varepsilon \le \rho_0$인 모든 $\varepsilon$에서 $u_\varepsilon = u$이고 $J(u_\varepsilon) = J(u)$이다.
:::

:::english
For $0 < \varepsilon \le \frac{1}{2}$ put $s(\varepsilon) = 1/\ln(1/\varepsilon)$ and $t(\varepsilon) = \pi\varepsilon^2$.

1. $t(\varepsilon)/s(\varepsilon) \to 0$ as $\varepsilon \to 0^+$. If $C_\varepsilon^{\mathrm{N}}$ and $C_\varepsilon^{\mathrm{D}}$ are the integrals of the solutions for the concentric Neumann and Dirichlet holes in the disc of radius $R$, and $C_0$ is their common value without a hole, then
   $$
   \lim_{\varepsilon \to 0^+} \frac{C_\varepsilon^{\mathrm{N}} - C_0}{\varepsilon^2\ln(1/\varepsilon)\,(C_\varepsilon^{\mathrm{D}} - C_0)} = \frac{4}{R^2}.
   $$

In (2) and (3) we use the setting of a hole with a Dirichlet condition.

2. Let $0 < \varepsilon \le \rho_0$. If $h = f$, or if $f \ge 0$ and $h \ge 0$, then $J(u_\varepsilon) \le J(u)$. If $f$ and $h$ satisfy the hypotheses of the theorem on the topological derivative for a Dirichlet hole and $u(z)q(z) < 0$, then $J(u_\varepsilon) > J(u)$ for all sufficiently small $\varepsilon > 0$. This happens for $\Omega = B((0, 0), 1)$, $z = (-\frac{1}{2}, 0)$ and the loads given by the functions $1$ and $8x_1$.
3. Let $\Omega = \Omega_1 \cup \Omega_2$ with disjoint open sets $\Omega_1$, $\Omega_2$ and $C(z, \rho_0) \subseteq \Omega_1$. If $\operatorname{res}_{\Omega_1}f = 0$, then $u_\varepsilon = u$ and $J(u_\varepsilon) = J(u)$ for all $0 < \varepsilon \le \rho_0$.
:::

## 직관

노이만 구멍은 재료를 도려내기만 하고, 디리클레 구멍은 도려낸 가장자리를 높이 $0$에 묶습니다. 동심원의 예에서 앞의 것의 영향은 넓이의 크기이지만, 뒤의 것은 멀리까지 막을 끌어내리고 그 영향은 $1/\ln(1/\varepsilon)$의 크기입니다.

| $\varepsilon$ | $\pi\varepsilon^2$ | $1/\ln(1/\varepsilon)$ |
|---|---|---|
| $10^{-1}$ | 약 $3 \times 10^{-2}$ | 약 $0.434$ |
| $10^{-3}$ | 약 $3 \times 10^{-6}$ | 약 $0.145$ |
| $10^{-6}$ | 약 $3 \times 10^{-12}$ | 약 $0.072$ |

$1/\ln(1/\varepsilon)$을 $0.1$까지 줄이려면 $\varepsilon = e^{-10}$, 곧 약 $4.5 \times 10^{-5}$이어야 합니다. 그래서 디리클레 구멍의 어림에서 나머지가 첫 항에 견주어 작아지려면 구멍이 매우 작아야 하고, 로뱅 상수를 넣은 식이 실제 셈에는 훨씬 낫습니다.

부호도 조심해야 합니다. 디리클레 구멍이 값을 키우지 않는다고 (2)가 보장하는 것은 컴플라이언스처럼 하중과 재는 무게가 같거나 둘 다 $0$ 이상일 때입니다. 그 밖에는 상태와 수반 상태의 값의 부호를 보아야 합니다.

## 증명

:::idea
(1)은 이미 구한 두 첫 계수를 나눈 것입니다. (2)는 디리클레 구멍의 정리를 부호로 읽습니다. (3)에서는 $u$를 $\Omega_1$에서만 남긴 원소를 약한 꼴의 식에 넣어 $u$가 $\Omega_1$에서 $0$임을 봅니다.
:::

:::hint
(3)에서 $\Omega_1$의 지시함수는 $\Omega$에서 매끄럽습니다. 이 함수를 $u$에 곱한 원소를 시험해 보세요.
:::

:::proof
**1의 증명.** $t(\varepsilon)/s(\varepsilon) = -\pi\varepsilon^2\ln\varepsilon$은 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $0$으로 수렴한다. 동심원 노이만 구멍의 (4)에 의해 $(C_\varepsilon^{\mathrm{N}} - C_0)/(\pi\varepsilon^2)$은 $-R^2/2$로, 동심원 디리클레 구멍의 (4)에 의해 $\ln(1/\varepsilon)(C_\varepsilon^{\mathrm{D}} - C_0)$은 $-\pi R^4/8$로 수렴한다. 뒤의 극한이 $0$이 아니므로 $0$의 오른쪽 가까이에서 나눌 수 있고, 몫의 극한은
$$
\pi \cdot \frac{-R^2/2}{-\pi R^4/8} = \frac{4}{R^2}
$$
이다.

**2의 증명.** 앞의 말은 디리클레 조건을 준 구멍의 (3)과 (5)이다. $u(z)q(z) < 0$이면 디리클레 구멍의 위상미분의 (2)에 의해 $(J(u_\varepsilon) - J(u))/s(\varepsilon)$은 양수 $-2\pi u(z)q(z)$로 수렴하므로 $0$의 오른쪽 가까이에서 양수이고, $s(\varepsilon) > 0$이다.

예에서 $u$는 $\frac{1 - \lVert x \rVert^2}{4}$이, $q$는 $x_1(1 - \lVert x \rVert^2)$이 준다. 두 다항식은 단위원 위에서 $0$이고, $-\operatorname{lap}$을 하면 $1$과 $8x_1$이기 때문이다($x_1\lVert x \rVert^2$의 라플라시안은 $8x_1$이다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)). $u(z) = \frac{3}{16}$이고 $q(z) = -\frac{3}{8}$이므로 $u(z)q(z) < 0$이다.

**3의 증명.** $\Omega_1$에서 $1$, $\Omega_2$에서 $0$인 함수 $\chi : \Omega \to \mathbb{R}$는 매끄럽고 유계이며 편도함수가 모두 $0$이다. [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (3)의 (i)과 [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (1)에 의해 $v = \mathsf{M}_\chi u$는 $\mathbf{H}^1_0(\Omega)$의 원소이고 $\mathsf{D}_jv = \mathsf{M}_\chi(\mathsf{D}_ju)$이다. [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 (1)에 의해 $\mathsf{M}_\chi\mathsf{M}_\chi = \mathsf{M}_\chi$이고 $\mathsf{M}_\chi$는 내적의 두 자리 사이에서 옮길 수 있으므로
$$
\begin{aligned}
\lVert \mathsf{D}v \rVert^2 &= \langle \mathsf{D}v, \mathsf{D}u \rangle \\
&= \langle v, f \rangle \\
&= \langle u, \mathsf{M}_\chi f \rangle
\end{aligned}
$$
이다. $\Omega_1$은 $\Omega$에서 경계를 갖지 않으므로 그 항목의 (4)의 (ii)에 의해 $\mathsf{M}_\chi f = \operatorname{ext}_\Omega(\operatorname{res}_{\Omega_1}f) = 0$이다. 따라서 $\mathsf{D}v = 0$이고 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (1)에 의해 $v = 0$, 곧 $\operatorname{ext}_\Omega(\operatorname{res}_{\Omega_1}u) = 0$이다. 그러므로 $\operatorname{res}_{\Omega_1}u = 0$이고, $B(z, \varepsilon) \subseteq \Omega_1$이므로 $\operatorname{res}_{B(z, \varepsilon)}u = 0$이다. 곧 $u \in W_\varepsilon$이고 [[weak-problem-on-a-closed-subspace|닫힌 부분공간으로 좁힌 약한 문제]]의 (2)의 (i)에 의해 $u_\varepsilon = P_\varepsilon u = u$이다.
:::

## 예시와 반례

:::example[양수가 나오는 예의 수치]
(2)의 예에서 로뱅 상수는 $\ln\frac{3}{4}$이고 첫 항은 $\frac{2\pi \cdot \frac{9}{128}}{\ln(3/(4\varepsilon))}$입니다. $\varepsilon = 0.01$이면 약 $0.1023$이고, 구멍이 있는 문제를 컴퓨터로 풀어 얻은 값은 약 $0.1022$입니다. 여기서 $J(v)$는 왼쪽 반에서 음수인 무게 $8x_1$로 잰 적분이므로, 왼쪽에서 막이 내려가면 $J$는 커집니다.
:::

:::example[같은 반지름, 다른 결과]
반지름이 $1$인 원판의 가운데에 $\varepsilon = 10^{-3}$인 구멍을 내면 $C_0 = \pi/8$은 노이만 조건에서 약 $1.57 \times 10^{-6}$, 디리클레 조건에서 약 $0.0568$만큼 줄어듭니다. 비율은 약 $2.76 \times 10^{-5}$이고, (1)이 말하는 $4\varepsilon^2\ln(1/\varepsilon)$과 거의 같습니다.
:::

:::counterexample[디리클레 구멍의 영향이 언제나 더 큰 것은 아니다]
(1)은 가운데에서 해가 $0$이 아닌 예입니다. 단위원판에서 하중과 무게가 모두 $8x_1$이어서 해가 $x_1(1 - \lVert x \rVert^2)$으로 주어지면, 가운데의 디리클레 구멍이 주는 변화는 거의 $-2\pi\varepsilon^2$으로, 넓이와 같은 크기입니다. (3)처럼 영향이 전혀 없을 수도 있습니다.
:::

## 확인 질문

:::check[디리클레 구멍을 내면 범함수가 언제나 작아지는가?]
아닙니다. $h = f$이거나 두 하중이 모두 $0$ 이상이면 커지지 않습니다. 그 밖에는 $u(z)q(z)$의 부호를 보아야 하고, 그 수가 음수이면 작은 구멍에서 범함수가 커집니다. $u(z)q(z) = 0$이면 디리클레 구멍의 위상미분만으로는 부호를 알 수 없습니다.
:::

:::check[(3)에서 h가 Ω₁에서 0이고 f는 0이 아니면 어떻게 되는가?]
같은 증명으로 $q$가 $\Omega_1$에서 $0$이므로 $q \in W_\varepsilon$입니다. 디리클레 조건을 준 구멍의 (3)에 의해 $J(u_\varepsilon) = J(u)$입니다. 이때 $u_\varepsilon$은 $u$와 다를 수 있지만 $J$는 그 차이를 보지 못합니다.
:::
