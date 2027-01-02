---
title: 컴플라이언스와 에너지
title_en: Compliance and Energy with a Neumann Hole
aliases: [노이만 구멍의 컴플라이언스, 구멍과 컴플라이언스의 부호, 에너지의 위상미분, compliance with a Neumann hole, topological derivative of the energy]
kind: corollary
field: partial-differential-equations
msc: ["49Q12", "35J20", "35B25"]
level: undergrad
summary: "재는 무게가 하중과 같을 때, 곧 컴플라이언스일 때 노이만 구멍의 위상미분은 2|grad u|² − 2fu 이다. 에너지의 위상미분을 적고, 구멍 자리에 하중이 없으면 컴플라이언스가 줄지 않는다는 것을 증명한다. 하중이 매끄러우면 위상미분을 영역 전체에서 적분한 값이 0 이어서, 늘 0 이 아니면 두 부호가 모두 나타난다."
requires: [topological-expansion-for-a-neumann-hole, adjoint-state, lax-milgram-theorem, poincare-friedrichs-inequality, poisson-problem-with-a-neumann-hole, topological-derivative, function-space-with-a-hole, restriction-and-zero-extension-in-l2, weak-solutions-near-smooth-data, square-integrable-functions-on-an-open-set, radial-neumann-hole, annulus-with-linear-data]
proof: full
sources:
  - ref: sturm-topological-sensitivities
    loc: "5.1절, 식 (5.1), (5.2) (p.20), 정리 5.8 (p.26)"
    checked: original
    note: "반선형 방정식에서 일반의 모양의 구멍에 노이만 조건을 주고, 해의 제곱을 구멍 밖에서 적분한 비용의 위상미분을 구한 정리이다. 재는 무게를 하중과 같게 두는 것과 (3), (4)는 이 항목에서 직접 증명한다."
  - ref: felli-liverani-ognibene-neumann-small-holes
    loc: "1절, 식 (1.2)와 그 뒤의 전개식 (p.3), 2절, 정리 2.12 의 (i) (p.10)"
    checked: original
    note: "평면의 둥근 구멍에서 노이만 고윳값의 변화의 첫째 항이 −πε²(2|∇φ|² − (λ − 1)φ²) 이다. 기울기의 제곱에 붙는 2 가 같다. 정리 2.12 의 고윳값은 바깥 경계에도 노이만 조건을 준 것이다. 바깥 경계에서 0 인 경우에는 첫째 항이 −πε²(2|∇u|² − Λu²) 이라는 Ozawa 의 결과가 p.3 에 소개되어 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$, $z$, $\rho_0$, $R$, $\varepsilon$, $\Omega_\varepsilon$, $V$, $f$, $f_0$, $u$, $U$, $u_\varepsilon$은 [[topological-expansion-for-a-neumann-hole|노이만 구멍의 점근 전개]]의 것이고 $h = f$라 하자. 그러면 $q = u$이고 $h_0 = f_0$, $Q = U$로 둘 수 있다. 이때의 $J$, 곧 [[adjoint-state|컴플라이언스]]를 $C$로 쓴다.
$$
\begin{aligned}
C(\Omega) &= \langle f, u \rangle, \\
C(\Omega_\varepsilon) &= \langle \operatorname{res}_{\Omega_\varepsilon}f, u_\varepsilon \rangle
\end{aligned}
$$
이다. **에너지**를 $E(\Omega) = -\frac{1}{2}C(\Omega)$, $E(\Omega_\varepsilon) = -\frac{1}{2}C(\Omega_\varepsilon)$으로 둔다. $E(\Omega)$는 $v \in \mathbf{H}^1_0(\Omega)$에서 $\frac{1}{2}\lVert \mathsf{D}v \rVert^2 - \langle f, v \rangle$의 최솟값이고, $E(\Omega_\varepsilon)$은 $v \in \mathbf{V}_\varepsilon$에서 $\frac{1}{2}\lVert \mathsf{D}v \rVert^2 - \langle \operatorname{res}_{\Omega_\varepsilon}f, v \rangle$의 최솟값이다. 위상미분은 구멍의 원에서 노이만 조건을 주는 방식과 $s(\varepsilon) = \pi\varepsilon^2$에 대한 것이다.

1. (컴플라이언스)
   $$
   \begin{aligned}
   \mathrm{D}^{\mathrm{top}}_{s}C(z) = {}&2\lVert \operatorname{grad} U(z) \rVert^2 \\
   &- 2f_0(z)U(z)
   \end{aligned}
   $$
   이다.
2. (에너지)
   $$
   \begin{aligned}
   \mathrm{D}^{\mathrm{top}}_{s}E(z) = {}&{-\lVert \operatorname{grad} U(z) \rVert^2} \\
   &+ f_0(z)U(z)
   \end{aligned}
   $$
   이다.
3. (하중이 없는 자리의 구멍) $B(z, \varepsilon)$에서 $f_0 = 0$이면
   $$
   C(\Omega_\varepsilon) \ge C(\Omega)
   $$
   이다. $f_0(z) = 0$이고 $\operatorname{grad} U(z) \ne 0$이면 $0$의 오른쪽 가까이의 $\varepsilon$에서 $C(\Omega_\varepsilon) > C(\Omega)$이다.
4. (영역 전체의 평균) $f = J_\Omega f_0$이고 $f_0 \in \mathcal{R}^2(\Omega)$가 $\Omega$에서 두 번 연속미분가능하다고 하자. 그러면 $V = \Omega$로 둘 수 있어 $\Omega$의 모든 점 $z$에서 (1)이 성립하고, 함수 $D = 2\lVert \operatorname{grad} U \rVert^2 - 2f_0U$는 $\Omega$에서 적분가능하며
   $$
   \int_\Omega D = 0
   $$
   이다. 따라서 $D$는 $\Omega$의 모든 점에서 $0$이거나, 양수인 점과 음수인 점을 모두 갖는다.
:::

:::english
Let $\Omega$, $z$, $\rho_0$, $R$, $\varepsilon$, $\Omega_\varepsilon$, $V$, $f$, $f_0$, $u$, $U$ and $u_\varepsilon$ be as in the entry on the topological expansion for a Neumann hole, and let $h = f$. Then $q = u$, and we may take $h_0 = f_0$ and $Q = U$. In this case $J$ is the compliance and is written $C$:
$$
\begin{aligned}
C(\Omega) &= \langle f, u \rangle, \\
C(\Omega_\varepsilon) &= \langle \operatorname{res}_{\Omega_\varepsilon}f, u_\varepsilon \rangle.
\end{aligned}
$$
The **energy** is $E(\Omega) = -\frac{1}{2}C(\Omega)$ and $E(\Omega_\varepsilon) = -\frac{1}{2}C(\Omega_\varepsilon)$. The number $E(\Omega)$ is the minimum of $\frac{1}{2}\lVert \mathsf{D}v \rVert^2 - \langle f, v \rangle$ over $v \in \mathbf{H}^1_0(\Omega)$, and $E(\Omega_\varepsilon)$ is the minimum of $\frac{1}{2}\lVert \mathsf{D}v \rVert^2 - \langle \operatorname{res}_{\Omega_\varepsilon}f, v \rangle$ over $v \in \mathbf{V}_\varepsilon$. Topological derivatives are for holes with a Neumann condition on the circle and for $s(\varepsilon) = \pi\varepsilon^2$.

1. (Compliance)
   $$
   \begin{aligned}
   \mathrm{D}^{\mathrm{top}}_{s}C(z) = {}&2\lVert \operatorname{grad} U(z) \rVert^2 \\
   &- 2f_0(z)U(z).
   \end{aligned}
   $$
2. (Energy)
   $$
   \begin{aligned}
   \mathrm{D}^{\mathrm{top}}_{s}E(z) = {}&{-\lVert \operatorname{grad} U(z) \rVert^2} \\
   &+ f_0(z)U(z).
   \end{aligned}
   $$
3. (A hole where there is no load) If $f_0 = 0$ on $B(z, \varepsilon)$, then
   $$
   C(\Omega_\varepsilon) \ge C(\Omega).
   $$
   If $f_0(z) = 0$ and $\operatorname{grad} U(z) \ne 0$, then $C(\Omega_\varepsilon) > C(\Omega)$ for all $\varepsilon$ near $0$ on the right.
4. (Mean over the domain) Let $f = J_\Omega f_0$ with $f_0 \in \mathcal{R}^2(\Omega)$ twice continuously differentiable on $\Omega$. Then we may take $V = \Omega$, so (1) holds at every point $z$ of $\Omega$; the function $D = 2\lVert \operatorname{grad} U \rVert^2 - 2f_0U$ is integrable on $\Omega$ and
   $$
   \int_\Omega D = 0.
   $$
   Hence either $D$ is $0$ at all points of $\Omega$, or it takes both positive and negative values.
:::

## 직관

컴플라이언스는 하중이 판을 얼마나 처지게 하는지를 하중 자신으로 잰 값입니다. 작을수록 판이 뻣뻣합니다. 구멍을 내면 두 일이 함께 일어납니다. 힘이 지나갈 길이 좁아져 판은 물러지고, 구멍 자리에 있던 하중이 없어져 판이 져야 할 짐은 줄어듭니다. (1)의 두 항이 이 둘입니다.

짐이 없던 자리에 구멍을 내면 길만 좁아집니다. (3)은 그때 컴플라이언스가 줄어들 수 없다고 말합니다. 이것은 작은 구멍에서 어림으로만 맞는 말이 아니라 $\varepsilon \le \frac{\rho_0}{2}$인 모든 구멍에서 맞는 말입니다.

(4)는 짐이 매끄럽게 퍼져 있는 판에서는 두 효과가 영역 전체로 보아 정확히 비긴다고 말합니다. $D$가 늘 $0$인 경우가 아니면, 구멍을 내어 컴플라이언스가 줄어드는 자리와 늘어나는 자리가 둘 다 있습니다.

## 증명

:::idea
(1)과 (2)는 앞의 정리에 $h = f$를 넣은 것이다. (3)은 구멍이 없는 해의 제한을 구멍 난 문제의 최솟값 문제에 넣고, (4)는 약한 꼴에 해 자신을 넣는다.
:::

:::hint
(3)에서 $\operatorname{res}_{\Omega_\varepsilon}u$의 에너지와 $u$의 에너지를 견주어라. 하중의 항은 같다.
:::

:::proof
$E(\Omega)$가 최솟값이라는 것은 [[lax-milgram-theorem|랙스–밀그램 정리]]의 (4)를 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)과 함께 $\mathbf{H}^1_0(\Omega)$에 쓴 것이다. 약한 꼴에 $u$를 넣으면 $\lVert \mathsf{D}u \rVert^2 = \langle f, u \rangle$이므로 $u$에서의 값은 $-\frac{1}{2}\langle f, u \rangle$이다. $E(\Omega_\varepsilon)$에 관한 말은 [[poisson-problem-with-a-neumann-hole|노이만 구멍의 푸아송 문제]]의 (1)이다.

**(1), (2).** 노이만 구멍의 점근 전개의 (3)에 $h_0 = f_0$, $Q = U$를 넣으면 (1)이다. [[topological-derivative|위상미분]]의 (2)에 의해 $-\frac{1}{2}$을 곱하면 (2)이다.

**(3).** $v = \operatorname{res}_{\Omega_\varepsilon}u$는 $\mathbf{V}_\varepsilon$의 원소이고 $\lVert \mathsf{D}v \rVert \le \lVert \mathsf{D}u \rVert$이다([[function-space-with-a-hole|구멍 바깥의 함수공간]]의 (2)). $B(z, \varepsilon)$에서 $f_0 = 0$이므로 $\langle \operatorname{res}_{\Omega_\varepsilon}f, v \rangle = \langle f, u \rangle$이다([[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (3)). 그러므로
$$
\begin{aligned}
E(\Omega_\varepsilon) &\le \tfrac{1}{2}\lVert \mathsf{D}v \rVert^2 - \langle \operatorname{res}_{\Omega_\varepsilon}f, v \rangle \\
&\le \tfrac{1}{2}\lVert \mathsf{D}u \rVert^2 - \langle f, u \rangle = E(\Omega)
\end{aligned}
$$
이고, $-2$를 곱하면 첫 부등식이다. 둘째 말에서는 (1)의 값이 $2\lVert \operatorname{grad} U(z) \rVert^2 > 0$이다. 몫 $\frac{C(\Omega_\varepsilon) - C(\Omega)}{\pi\varepsilon^2}$이 양수로 수렴하므로 $0$의 오른쪽 가까이에서 양수이다.

**(4).** $V = \Omega$로 두면 노이만 구멍의 푸아송 문제의 (3)에서 얻는 $U$는 $\Omega$ 전체에서 정의되고 $J_\Omega U = u$이다. $z$를 바꾸어도 $U$는 같으므로 (1)은 모든 $z \in \Omega$에서 성립한다. [[weak-solutions-near-smooth-data|자료가 매끄러운 곳의 약한 해]]의 (2)에 의해 $U$, $\partial_1U$, $\partial_2U$는 $\mathcal{R}^2(\Omega)$([[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]])의 원소이고 $\mathsf{D}_ju = J_\Omega(\partial_jU)$이므로 $D$는 적분가능하고
$$
\begin{aligned}
\int_\Omega D &= 2\lVert \mathsf{D}u \rVert^2 - 2\langle f, u \rangle \\
&= 0
\end{aligned}
$$
이다. $D$는 연속이다. $D$가 $0$ 이상이고 어떤 점에서 양수이면 그 점을 중심으로 하는 작은 원판에서 어떤 양수 이상이므로 적분이 양수이다. 이것은 앞의 식에 어긋난다. $D$가 $0$ 이하이고 어떤 점에서 음수인 경우도 $-D$에 같은 말을 하면 된다.
:::

## 예시와 반례

:::example[고르게 누른 둥근 판]
$\Omega = B(0, R)$이고 $f = J_\Omega1$이면 $U(x) = \frac{1}{4}(R^2 - \lVert x \rVert^2)$이고
$$
\mathrm{D}^{\mathrm{top}}_{s}C(z) = \lVert z \rVert^2 - \frac{R^2}{2}
$$
입니다. 가운데에서는 $-\frac{R^2}{2}$로 [[radial-neumann-hole|동심원 노이만 구멍]]의 (4)와 맞습니다. 적분하면
$$
\begin{aligned}
&2\pi\int_0^R \Bigl(r^2 - \frac{R^2}{2}\Bigr)r\,dr \\
&\quad = 2\pi\Bigl(\frac{R^4}{4} - \frac{R^4}{4}\Bigr) = 0
\end{aligned}
$$
으로 (4)와도 맞습니다. 반지름이 $\frac{R}{\sqrt{2}}$인 원의 안쪽에 낸 작은 구멍은 컴플라이언스를 줄이고, 바깥쪽에 낸 작은 구멍은 늘립니다.
:::

:::example[일차함수의 에너지와 견주기]
[[annulus-with-linear-data|일차함수를 경계값으로 준 구멍 난 원판]]에서는 하중이 없고 바깥 경계값이 $0$이 아닙니다. 이 따름정리의 가정과 다르지만 수는 들어맞습니다. 거기서 기울기의 제곱의 적분의 변화를 $\pi\varepsilon^2$으로 나눈 극한은 $-2$입니다. 그 절반 $-1$은 (2)에서 $f_0 = 0$, $\lVert \operatorname{grad} U \rVert = 1$로 둔 값과 같습니다.
:::

:::counterexample[하중이 있는 자리의 구멍에 (3)을 쓰기]
고르게 누른 둥근 판의 가운데에 낸 작은 구멍은 컴플라이언스를 줄입니다. 구멍이 하중도 함께 없애기 때문입니다. (3)에서 $B(z, \varepsilon)$의 하중이 $0$이라는 가정을 뺄 수 없다는 뜻입니다.
:::

:::counterexample[(3)의 첫 부등식을 $>$로 바꾸기]
등호가 성립하는 경우가 있습니다. $\Omega = B(0, 1)$의 가운데 가까이에서 $0$이고 회전해도 그대로인 하중에서는 그곳의 $U$가 상수입니다. 거기에 드는 동심원 구멍을 내면 해가 구멍 밖에서 그대로이므로 $C(\Omega_\varepsilon) = C(\Omega)$입니다.
:::

## 확인 질문

:::check[$z$에서 $\operatorname{grad} U(z) = 0$이고 $f_0(z)U(z) > 0$이면 작은 구멍은 컴플라이언스를 늘리는가, 줄이는가?]
줄입니다. (1)의 값이 $-2f_0(z)U(z) < 0$이기 때문입니다.
:::

:::check[(4)에서 $f_0 = 0$이면 $D$는 어떻게 되는가?]
$u = 0$이므로 $D$는 모든 점에서 $0$입니다. 둘 가운데 앞의 경우입니다.
:::
