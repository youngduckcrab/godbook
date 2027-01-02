---
title: 결합 적분방정식과 바깥 디리클레 문제
title_en: The Combined Field Integral Equation and the Exterior Dirichlet Problem
aliases: [결합층 적분방정식, 바깥 디리클레 문제의 존재, 헬름홀츠 방정식의 바깥 디리클레 문제, combined field integral equation, combined layer potential, CFIE, exterior Dirichlet problem for the Helmholtz equation]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35J25", "45B05", "35P25"]
level: grad
summary: "삼차원의 매끄러운 장애물 바깥에서 헬름홀츠 방정식의 방사하는 해를 이중층과 단일층의 결합으로 찾는다. 결합 상수가 0 이 아닌 실수이면 적분방정식이 모든 파수에서 정확히 하나의 해를 가지고, 그래서 연속인 경계값마다 바깥 문제의 해가 있다는 것을 증명한다."
requires: [single-layer-potential, double-layer-potential, normal-derivatives-of-layer-potentials, uniqueness-for-exterior-helmholtz-problems, radiation-condition, weakly-singular-integrals-on-a-smooth-surface, surface-integral-on-a-smooth-boundary, bounded-domain-with-smooth-boundary, divergence-theorem-on-smooth-domains, smooth-bump-functions, connected-space, maximum-principle-in-r3, invertible-operators-and-neumann-series, regularity-at-a-flat-boundary, classical-and-weak-solutions, regularity-up-to-the-boundary]
proof: full
sources:
  - ref: dalla-riva-luzzini-musolino-obstacle-scattering
    loc: "2절 정리 2.3 pp.7–8"
    checked: original
    note: "출처는 결합 상수를 1 − i Re k 로 잡고 횔더 공간의 밀도에서 작용소가 위상동형이라는 것을 증명한다. 기본해의 부호와 법선 쪽의 표시가 이 항목과 반대이다. 안쪽에서 그린의 첫째 등식의 허수부를 보는 것은 같은 생각이다. 이 항목은 η 를 0 이 아닌 임의의 실수로 두고 연속인 밀도를 쓰므로, 경계까지의 그린 등식 대신 얇은 층의 극한을 쓴다."
  - ref: betcke-et-al-combined-potential-operators
    loc: "1절 pp.1–2, 식 (1.1)–(1.6); 2.6절 식 (2.30) p.13, Lemma 2.9 p.14, Theorem 2.10 pp.14–15"
    checked: original
    note: "출처의 작용소는 이 항목의 것의 2 배로 정의되어 있어 A = I + D_k − iηS_k 가 이 항목의 T_k 의 2 배이고, 오른쪽도 2 배이다. 2.6절은 파수가 0 으로 갈 때를 다룬다. 반례 '파수가 $0$일 때 결합 상수를 $0$으로 두기'는 결합 상수의 극한이 0 이면 극한의 작용소가 상수함수를 0 으로 보낸다는 Theorem 2.10 과 같은 대상이다. 출처는 이차원과 삼차원의 립시츠 경계를 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$D \subseteq \mathbb{R}^3$은 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이고 $E = \mathbb{R}^3 - \overline{D}$는 [[connected-space|연결]]이라 하자. $D$는 연결이 아니어도 된다. $\nu$는 $D$의 바깥쪽 단위법벡터이고, $C(\partial D)$는 연속함수 $\partial D \to \mathbb{C}$의 공간이며 고른 노름을 준다. $\operatorname{SL}_k$, $\operatorname{Sl}_k$는 [[single-layer-potential|단일층 퍼텐셜]], $\operatorname{DL}_k$, $\operatorname{Dl}_k$는 [[double-layer-potential|이중층 퍼텐셜]]의 것이고, $\eta \ne 0$은 실수이다. $k \ge 0$에서
$$
\begin{aligned}
T_k &= \tfrac{1}{2}i_X + \operatorname{Dl}_k - i\eta\operatorname{Sl}_k \\
&: C(\partial D) \to C(\partial D)
\end{aligned}
$$
로 둔다. $i_X$는 $X = C(\partial D)$의 항등함수이고, $\eta$ 앞의 $i$는 허수단위이다. 방정식 $T_k\psi = g$를 **결합 적분방정식**(combined field integral equation), $\eta$를 결합 상수라 한다.

**바깥 디리클레 문제.** $g \in C(\partial D)$가 주어질 때, $\overline{E}$에서 연속이고 $E$에서 두 번 연속미분가능하며 $E$에서 $\operatorname{lap}u + k^2u = 0$, $\partial D$에서 $u = g$이고, $k > 0$이면 [[radiation-condition|방사하는 해]]이며 $k = 0$이면 $\lVert x \rVert \to \infty$일 때 $u(x) \to 0$인 $u : \overline{E} \to \mathbb{C}$를 찾는 문제이다.

다음이 성립한다.

1. (**가역성**) 모든 $k \ge 0$에서 $T_k$는 전단사이고 역함수 $T_k^{-1}$은 유계 작용소이다.
2. (**존재와 유일성**) 모든 $k \ge 0$과 $g \in C(\partial D)$에서 바깥 디리클레 문제의 해가 정확히 하나 있다. $\psi = T_k^{-1}g$로 두면 해는 $E$에서
   $$
   u = \operatorname{DL}_k\psi - i\eta\operatorname{SL}_k\psi
   $$
   이다. $D$와 $k$만으로 정해지는 $C$가 있어 $\sup_{\overline{E}}|u| \le C\max_{\partial D}|g|$이다.
3. (**부드러운 장애물의 산란**) $k > 0$이고, $u^i$가 $\overline{D}$를 품는 열린집합에서 헬름홀츠 방정식을 만족하는 매끄러운 함수라 하자. $\overline{E}$에서 연속이고 $\partial D$에서 $u^s = -u^i$인 방사하는 해 $u^s$가 정확히 하나 있고, $\psi = -T_k^{-1}(u^i|_{\partial D})$이면 $\xi \in \mathbb{S}^2$에 대하여 고르게 $r \to \infty$일 때
   $$
   \begin{aligned}
   u^s(r\xi) &= \frac{e^{ikr}}{r}\bigl(A(\xi) + O(1/r)\bigr), \\
   A(\xi) &= \frac{1}{4\pi}\int_{\partial D}(\partial_{\nu(y)} - i\eta) \\
   &\qquad e^{-ik\langle \xi, y \rangle}\,\psi(y)\,d\sigma(y)
   \end{aligned}
   $$
   이다.
4. (파수에 대한 연속성) $k, k' \ge 0$이면
   $$
   \begin{aligned}
   &\lVert T_k - T_{k'} \rVert_{\mathrm{op}} \le |\partial D| \\
   &\quad \cdot \Bigl(\frac{|k^2 - k'^2|}{8\pi} + |\eta|\frac{|k - k'|}{4\pi}\Bigr)
   \end{aligned}
   $$
   이다. $k$를 $T_k^{-1}$로 보내는 사상은 작용소 노름에 관하여 연속이고, $\lVert T_k^{-1} \rVert_{\mathrm{op}}$은 $[0, k_1]$($k_1 > 0$)에서 유계이다.
5. (경계까지 매끄러움) $g$가 매끄러운 함수 $\widetilde{g} : \mathbb{R}^3 \to \mathbb{C}$의 제한이면, (2)의 해 $u$의 모든 차수의 편도함수는 $\overline{E}$까지 연속으로 늘어난다.
:::

:::english
Let $D \subseteq \mathbb{R}^3$ be bounded and open with smooth boundary and $E = \mathbb{R}^3 - \overline{D}$ connected ($D$ need not be), $\nu$ the unit normal pointing out of $D$, and $C(\partial D)$ the complex continuous functions with the uniform norm. Let $\eta \ne 0$ be real and, for $k \ge 0$, $T_k = \frac{1}{2}i_X + \operatorname{Dl}_k - i\eta\operatorname{Sl}_k$ on $C(\partial D)$, where $i_X$ is the identity map of $X = C(\partial D)$ and $i$ the imaginary unit. $T_k\psi = g$ is the **combined field integral equation** with coupling constant $\eta$.

**Exterior Dirichlet problem.** Given $g \in C(\partial D)$, find $u$ continuous on $\overline{E}$ and twice continuously differentiable in $E$ with $\operatorname{lap}u + k^2u = 0$ in $E$, $u = g$ on $\partial D$, $u$ outgoing if $k > 0$, and $u(x) \to 0$ as $\lVert x \rVert \to \infty$ if $k = 0$.

1. (**Invertibility**) For every $k \ge 0$, $T_k$ is bijective with bounded inverse.
2. (**Existence and uniqueness**) For every $k \ge 0$ and $g \in C(\partial D)$ the exterior Dirichlet problem has exactly one solution, $u = \operatorname{DL}_k\psi - i\eta\operatorname{SL}_k\psi$ in $E$ with $\psi = T_k^{-1}g$, and $\sup_{\overline{E}}|u| \le C\max|g|$ with $C$ depending only on $D$ and $k$.
3. (**Scattering by a sound-soft obstacle**) Let $k > 0$ and let $u^i$ be a smooth solution of the Helmholtz equation near $\overline{D}$. There is exactly one outgoing $u^s$ continuous on $\overline{E}$ with $u^s = -u^i$ on $\partial D$. With $\psi = -T_k^{-1}(u^i|_{\partial D})$, $u^s(r\xi) = \frac{e^{ikr}}{r}(A(\xi) + O(1/r))$ uniformly in $\xi \in \mathbb{S}^2$, where $A(\xi) = \frac{1}{4\pi}\int_{\partial D}(\partial_{\nu(y)} - i\eta)e^{-ik\langle \xi, y \rangle}\,\psi(y)\,d\sigma(y)$.
4. (Dependence on the wave number) $\lVert T_k - T_{k'} \rVert_{\mathrm{op}} \le |\partial D|\bigl(\frac{|k^2 - k'^2|}{8\pi} + |\eta|\frac{|k - k'|}{4\pi}\bigr)$; $T_k^{-1}$ depends continuously on $k \ge 0$ in operator norm and is bounded for $k \in [0, k_1]$.
5. (Smoothness up to the boundary) If $g$ is the restriction of a smooth $\widetilde{g} : \mathbb{R}^3 \to \mathbb{C}$, all partial derivatives of the solution $u$ of (2) extend continuously to $\overline{E}$.
:::

## 직관

바깥에서 음장을 찾는 문제를 곡면 위의 미지함수 하나를 찾는 문제로 바꿉니다. 이중층 퍼텐셜은 바깥에서 늘 헬름홀츠 방정식과 방사 조건을 만족하므로, 남은 일은 경계값뿐입니다. 점프 관계에 의해 바깥쪽 경계값은 $\frac{1}{2}\psi + \operatorname{Dl}_k\psi$이므로 $\frac{1}{2}\psi + \operatorname{Dl}_k\psi = g$를 풀면 될 것 같습니다.

그런데 이 방정식은 어떤 파수에서 풀리지 않습니다. 곡면의 안쪽에도 퍼텐셜이 있고, 안쪽의 공기가 저 혼자 울리는 파수에서는 바깥에 아무 소리도 내지 않는 밀도가 생기기 때문입니다. 바깥 문제에는 잘못이 없고, 찾는 꼴을 잘못 고른 것입니다.

$-i\eta\operatorname{SL}_k$를 섞으면 이 울림이 사라집니다. 바깥이 조용한 밀도 $\psi$가 있다고 합시다. 점프 관계를 읽으면 안쪽 음장은 경계에서 $u = -\psi$, $\partial_\nu u = -i\eta\psi$, 곧 $\partial_\nu u = i\eta u$를 만족합니다. 이것은 벽이 에너지를 한쪽 방향으로만 나르는 조건입니다. $\eta > 0$이면 벽으로 에너지가 계속 빠져나가고 $\eta < 0$이면 계속 들어옵니다. 안쪽에는 소리의 샘도 흡수도 없으므로 오가는 양은 $0$이어야 하고, 따라서 $\psi = 0$입니다.

허수단위가 중요한 까닭이 여기에 있습니다. $\eta$ 자리에 순허수를 넣어 전체를 실수 계수로 만들면 벽은 에너지를 나르지 않고, 안쪽의 울림이 남는 파수가 생깁니다.

## 증명

:::idea
$T_k$는 $\frac{1}{2}$배의 항등함수에 콤팩트 작용소를 더한 것이므로 단사만 보이면 됩니다. $T_k\psi = 0$이면 결합 퍼텐셜이 바깥에서 사라지고, 점프 관계가 안쪽의 두 경계값을 정하며, 안쪽의 에너지 흐름이 $\psi = 0$을 강제합니다.
:::

:::hint
$E$에서 $u = 0$이면 $E$ 쪽의 값과 법선도함수가 모두 $0$입니다. 이중층과 단일층의 점프를 더해 $D$ 쪽의 것을 구하세요.
:::

:::hint
실벡터장 $\operatorname{Im}(\overline{u}\operatorname{grad}u)$는 안쪽에서 발산이 $0$입니다. $u$의 도함수가 경계까지 연속이라는 보장이 없으므로, 경계에서 $0$이 되는 함수를 곱해 발산 정리를 쓰고 얇은 층의 극한을 잡으세요.
:::

:::hint
(5)에서는 $u - \widetilde{g}$를 경계 가까이로 자른 함수가 푸아송 방정식의 디리클레 문제의 약한 해라는 것을 쓰세요. 오른쪽에 그 함수 자신이 들어 있어 정칙성을 두 단계씩 올릴 수 있습니다.
:::

:::proof
**유일성.** 해가 둘이면 차 $u$는 $g = 0$인 해이다. $k > 0$이면 [[uniqueness-for-exterior-helmholtz-problems|바깥 문제의 유일성]]의 (1)에 의해 $u = 0$이다. $k = 0$이면 $u$의 실수부와 허수부는 $E$에서 조화이다. $\overline{D} \subseteq B(0, R)$일 때 콤팩트 집합 $\overline{E} \cap C(0, R)$에 [[maximum-principle-in-r3|최대 원리]]의 (3)의 (i)을 쓰면 그 절댓값은 반지름이 $R$인 구면에서의 최댓값 이하이고, $R \to \infty$로 보내면 $u = 0$이다.

**(1).** $\operatorname{Dl}_k - i\eta\operatorname{Sl}_k$는 약한 특이 핵의 작용소이므로 [[weakly-singular-integrals-on-a-smooth-surface|매끄러운 곡면의 약한 특이 적분]]의 (5)에 의해 $T_k$가 단사임을 보이면 된다. $T_k\psi = 0$이라 하고 $\mathbb{R}^3 - \partial D$에서
$$
u = \operatorname{DL}_k\psi - i\eta\operatorname{SL}_k\psi
$$
로 두자.

*바깥.* 이중층 퍼텐셜의 (3)과 단일층 퍼텐셜의 (2)에 의해 $u$는 $E$ 쪽에서 경계값이 $T_k\psi = 0$인 $\overline{E}$의 연속함수로 늘어난다. 두 퍼텐셜의 (1)과 그 증명에 의해, $k > 0$이면 $|\partial_ru - iku|$가 $r^{-2}$의 상수배 이하이므로 $u$는 방사하는 해이고, $k = 0$이면 $u \to 0$이다. 유일성에 의해 $E$에서 $u = 0$이다.

*안쪽의 경계값.* $D$ 쪽의 경계값은 $E$ 쪽의 것에서 $\psi$를 뺀 것이므로 $-\psi$이다. $E$에서 $\operatorname{grad}u = 0$이므로 [[normal-derivatives-of-layer-potentials|층 퍼텐셜의 법선도함수]]의 (2)에서 이중층의 몫은 차에 $0$을 주고, (1)에서 $\partial_\nu^-\operatorname{SL}_k\psi - \partial_\nu^+\operatorname{SL}_k\psi = \psi$이다. 따라서 $h \to 0+$일 때 $z \in \partial D$에 대하여 고르게
$$
\begin{aligned}
&\langle \nu(z), \operatorname{grad}u(z - h\nu(z)) \rangle \\
&\quad \to -i\eta\psi(z)
\end{aligned}
$$
이다.

*에너지의 흐름.* $D$에서 $u = u_1 + iu_2$($u_1$, $u_2$는 실함수)라 하고
$$
\begin{aligned}
V &= \operatorname{Im}(\overline{u}\operatorname{grad}u) \\
&= u_1\operatorname{grad}u_2 - u_2\operatorname{grad}u_1
\end{aligned}
$$
라 하자. $k^2$이 실수이므로 $\operatorname{div}V = u_1\operatorname{lap}u_2 - u_2\operatorname{lap}u_1 = 0$이다. $G$를 $D$의 정의함수, $N$을 $\partial D$에서 $\nu$와 같고 $\partial D$의 둘레에서 $-\lVert \operatorname{grad}G \rVert^{-1}\operatorname{grad}G$와 같은 매끄러운 벡터장이라 하자(경계가 매끄러운 유계 열린집합의 (2)의 (iii)). $D$에서 $F = \langle N, V \rangle$로 두고 $\partial D$에서 $F = \eta|\psi|^2$으로 둔다. $F$는 $\overline{D}$에서 연속이다. 실제로 $x \in D$이고 $h = \operatorname{dist}(x, \partial D)$가 작으면 $x = z - h\nu(z)$인 $z \in \partial D$가 있고(약한 특이 적분의 (3)의 (iii)), $N$은 립시츠이므로 상수 $L'$으로
$$
\begin{aligned}
&|F(x) - \langle \nu(z), V(x) \rangle| \\
&\quad \le L'h\,|u(x)|\,\lVert \operatorname{grad}u(x) \rVert
\end{aligned}
$$
이다. $u$는 $D$에서 유계이고, 법선도함수의 (3)과 단일층 퍼텐셜의 (3)에 의해 $h\lVert \operatorname{grad}u(x) \rVert$는 $h \to 0$일 때 고르게 $0$으로 간다. 또
$$
\begin{aligned}
&\langle \nu(z), V(x) \rangle \\
&\ = \operatorname{Im}\bigl(\overline{u(x)}\,\langle \nu(z), \operatorname{grad}u(x) \rangle\bigr)
\end{aligned}
$$
는 고르게 $\operatorname{Im}\bigl(-\overline{\psi(z)} \cdot (-i\eta\psi(z))\bigr) = \eta|\psi(z)|^2$으로 간다. 이 둘과 $\lVert z - p \rVert \le 2\lVert x - p \rVert$($p \in \partial D$)에서 $F$의 연속성이 나온다.

$\zeta$와 $\zeta_\delta(t) = \zeta(t/\delta)$를 [[surface-integral-on-a-smooth-boundary|경계 위의 적분]]의 (2)의 것이라 하자. $\zeta_\delta(G)V$는 $\partial D$의 둘레에서 $0$이므로 $\overline{D}$에서 연속미분가능하고 경계에서 $0$이다. [[divergence-theorem-on-smooth-domains|발산 정리]]와 $\operatorname{div}V = 0$에서
$$
\begin{aligned}
0 &= \int_D\operatorname{div}(\zeta_\delta(G)V) \\
&= \int_D\zeta_\delta'(G)\langle \operatorname{grad}G, V \rangle \\
&= -\int_D\zeta_\delta'(G)\lVert \operatorname{grad}G \rVert F
\end{aligned}
$$
이다. 마지막 등식은 $G < \delta$인 $D$의 점이 모두 위의 둘레에 들 만큼 $\delta$가 작을 때 성립한다. $\delta \to 0$으로 보내면 경계 위의 적분의 (2)에 의해
$$
\eta\int_{\partial D}|\psi|^2\,d\sigma = 0
$$
이다. $\eta \ne 0$이므로 $\psi = 0$이다(같은 항목의 (1)).

**(2).** 유일성은 보였다. $\psi = T_k^{-1}g$이고 $u = \operatorname{DL}_k\psi - i\eta\operatorname{SL}_k\psi$이면 (1)의 *바깥*에서 본 대로 $u$는 방정식과 먼 곳의 조건을 만족하고 $E$ 쪽의 경계값이 $T_k\psi = g$이다. 두 퍼텐셜의 크기의 어림과 $\lVert \psi \rVert_\infty \le \lVert T_k^{-1} \rVert_{\mathrm{op}}\lVert g \rVert_\infty$에서 크기의 어림이 나온다. 상수가 $\eta$에 따르지 않게 하려면 $\eta = 1$로 만든 식을 쓴다. 해는 하나이므로 $\eta$를 어떻게 골라도 같은 $u$이다.

**(3).** $g = -u^i|_{\partial D}$에 (2)를 쓴다. $A$의 식은 이중층 퍼텐셜의 (1)의 식에서 단일층 퍼텐셜의 (1)의 식의 $i\eta$배를 뺀 것이다.

**(4).** $T_k - T_{k'}$의 핵은 $\partial_{\nu(y)}(\Phi_k - \Phi_{k'})(x - y) - i\eta(\Phi_k - \Phi_{k'})(x - y)$이고, 단일층 퍼텐셜의 (4)에 의해 크기가 $\frac{1}{8\pi}|k^2 - k'^2| + \frac{1}{4\pi}|\eta||k - k'|$ 이하이다. 약한 특이 적분의 (2)의 (i)에서 노름의 어림이 나온다. [[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]]의 (5)에 의해 역은 연속이고, $[0, k_1]$은 콤팩트이므로 노름은 유계이다.

**(5).** $\overline{D} \subseteq B(0, R)$이라 하고 $\Omega = B(0, R) - \overline{D}$라 하자. $\Omega$는 경계가 매끄러운 유계 열린집합이다(경계가 매끄러운 유계 열린집합의 (5)). [[smooth-bump-functions|매끄러운 범프 함수]] $\chi : \mathbb{R}^3 \to [0, 1]$을, $\overline{D}$의 둘레에서 $1$이고 $B(0, R)$에 포함되는 어떤 콤팩트 집합 밖에서 $0$이게 잡는다. $v = u - \widetilde{g}$이고 $w = \chi v$라 하자. $w$는 $\overline{\Omega}$에서 연속, $\Omega$에서 매끄럽고 $\partial\Omega$에서 $0$이며
$$
\begin{aligned}
-\operatorname{lap}w &= k^2w + f, \\
f &= \chi(\operatorname{lap}\widetilde{g} + k^2\widetilde{g}) \\
&\quad - 2\langle \operatorname{grad}\chi, \operatorname{grad}v \rangle \\
&\quad - v\operatorname{lap}\chi
\end{aligned}
$$
이다. $\operatorname{grad}\chi$와 $\operatorname{lap}\chi$는 $\partial\Omega$의 둘레에서 $0$이므로 $f$의 실수부와 허수부는 [[regularity-at-a-flat-boundary|경계까지 미분가능한 함수]]의 공간 $C^\infty(\overline{\Omega})$의 원소이다. 아래에서는 실수부와 허수부를 따로 보고, $\mathbf{H}^m$은 $\mathbf{H}^m(\Omega)$이다. $k^2w + f$는 유계인 연속함수이므로 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $J_\Omega w$는 디리클레 문제의 약한 해이고 $\mathbf{H}^1$의 원소이다. $J_\Omega w \in \mathbf{H}^m$이면 오른쪽도 $\mathbf{H}^m$의 원소이므로 [[regularity-up-to-the-boundary|경계까지의 정칙성]]의 (1)의 (ii)에 의해 $J_\Omega w \in \mathbf{H}^{m+2}$이다. 되풀이하면 모든 $m$에서 $J_\Omega w \in \mathbf{H}^m$이고, 같은 항목의 (6)에 의해 $J_\Omega w = J_\Omega U$인 $U \in C^\infty(\overline{\Omega})$가 있다. $w$와 $U$는 연속이므로 같다. $\partial D$의 둘레에서 $u = w + \widetilde{g}$이므로 (5)가 성립한다.
:::

## 예시와 반례

:::example[단위구면의 상수 자료]
$D = B(0, 1)$, $g = 1$이라 합시다. 상수는 $T_k$의 고유벡터이고
$$
\begin{aligned}
&T_k1 = \tau_01, \\
&\tau_0 = e^{ik}\Bigl(\cos k - (1 + i\eta)\frac{\sin k}{k}\Bigr)
\end{aligned}
$$
입니다. $\cos k - \frac{\sin k}{k}$와 $\eta\frac{\sin k}{k}$는 실수이고 동시에 $0$일 수 없으므로 $\tau_0 \ne 0$입니다. 밀도는 $\psi = 1/\tau_0$이고 해는 $u(x) = e^{ik(r - 1)}/r$입니다. $k = \eta = 1$이면 $\tau_0 = 0.5454 - 0.7081i$입니다. (3)의 식으로 $A$를 셈하면 $\frac{1}{4\pi}\int_{\mathbb{S}^2}e^{-ik\langle \xi, y \rangle}d\sigma(y) = \frac{\sin k}{k}$이므로
$$
\begin{aligned}
A &= \psi\Bigl(\cos k - \frac{\sin k}{k} - i\eta\frac{\sin k}{k}\Bigr) \\
&= e^{-ik}
\end{aligned}
$$
이고, 해의 식에서 바로 읽은 값과 같습니다.
:::

:::counterexample[파수가 $0$일 때 결합 상수를 $0$으로 두기]
$k = 0$, $\eta = 0$이면 작용소는 $\frac{1}{2}i_X + \operatorname{Dl}_0$입니다. 이중층 퍼텐셜의 (2)에 의해 $\operatorname{Dl}_01 = -\frac{1}{2}$이므로 이 작용소는 상수를 $0$으로 보냅니다. 어떤 $D$에서도 단사가 아닙니다. 까닭은 먼 곳의 크기에 있습니다. 이중층 퍼텐셜은 $1/\lVert x \rVert^2$만큼 작아지는데, 경계값이 $1$인 구면 바깥의 해 $1/\lVert x \rVert$은 그보다 느리게 작아집니다. 단일층을 섞으면 모자란 $1/\lVert x \rVert$의 항이 들어옵니다.
:::

:::counterexample[바깥이 연결이 아니고 빈 곳이 울리는 파수일 때]
$D$가 $1 < \lVert x \rVert < 2$인 점의 집합이면 $E$는 안쪽의 공 $B(0, 1)$과 바깥의 두 조각입니다. $k = \pi$이면 $T_\pi$는 전사가 아닙니다. $e(x) = \frac{\sin\pi r}{\pi r}$는 $B(0, 1)$에서 방정식을 만족하고 $r = 1$에서 $0$입니다. $T_\pi\psi = g$라 하고 $u$를 결합 퍼텐셜이라 하면, $r < \rho$인 공에서 발산 정리를 써서 $\int_{\partial B(0, \rho)}(u\,\partial_re - e\,\partial_ru)\,d\sigma = 0$입니다. $\rho \to 1$일 때 $e$는 $1 - \rho$의 상수배 이하이고 $(1 - \rho)\lVert \operatorname{grad}u \rVert \to 0$이므로 둘째 항이 사라지고, $\partial_re = -1$이므로 $\int_{\partial B(0, 1)}g\,d\sigma = 0$이 남습니다. 그러므로 $g = 1$은 상에 들지 않습니다.
:::

## 확인 질문

:::check[$\eta$ 를 음수로 잡아도 (1)이 성립하나요?]
성립합니다. 증명의 마지막에서 $\eta\int|\psi|^2 = 0$만 쓰므로 부호는 상관이 없습니다. 안쪽 문제에서 에너지가 벽으로 나가는지 들어오는지만 바뀝니다. 그러나 방정식이 얼마나 잘 풀리는지는 부호와 크기에 따라 달라질 수 있습니다.
:::

:::check[$u^i$ 가 $D$ 안의 점 $y_0$ 에 놓인 점원 $\Phi_k(x - y_0)$ 이면 (3)을 쓸 수 있나요? 해는 무엇인가요?]
$u^i$가 $\overline{D}$를 품는 열린집합에서 해가 아니므로 (3)의 가정에는 맞지 않습니다. 그래도 경계값 $g = -u^i$는 연속이므로 (2)를 쓸 수 있습니다. $-\Phi_k(x - y_0)$는 $E$에서 방사하는 해이고 경계값이 $g$이므로 유일성에 의해 이것이 해입니다. 컴퓨터로 적분방정식을 푸는 프로그램을 시험할 때 답을 아는 문제로 자주 씁니다.
:::
