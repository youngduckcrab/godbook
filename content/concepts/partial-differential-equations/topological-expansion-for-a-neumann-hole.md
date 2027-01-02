---
title: 노이만 구멍의 점근 전개
title_en: Topological Expansion for a Neumann Hole
aliases: [노이만 구멍의 위상미분, 푸아송 방정식의 위상미분, 작은 구멍의 점근 전개, topological derivative for a Neumann hole, asymptotic expansion for a small Neumann hole]
kind: theorem
field: partial-differential-equations
msc: ["49Q12", "35B25", "35J25"]
level: undergrad
summary: "평면의 유계 열린집합에서 푼 푸아송 방정식의 해로 정해지는 선형 범함수가, 작은 원판을 도려내고 그 원에 노이만 조건을 줄 때 얼마나 바뀌는지를 구한다. 변화는 구멍의 넓이에 2⟨grad u, grad q⟩ − fq − hu 를 곱한 것이고, 나머지는 ε³ ln(R/ε) 의 상수배 이하이다. 상수를 모두 적어 증명한다."
requires: [open-set-in-metric-space, function-space-with-a-hole, l2-space-of-an-open-set, square-integrable-functions-on-an-open-set, restriction-and-zero-extension-in-l2, weak-solution-of-the-dirichlet-problem, poisson-problem-with-a-neumann-hole, inequalities-outside-a-small-disc, estimate-of-the-neumann-corrector, topological-derivative, weak-derivatives-of-classical-functions, divergence-theorem-on-familiar-regions, mean-value-inequality, integral-in-spherical-coordinates, corrector-for-a-neumann-hole, radial-neumann-hole, topological-derivative-of-domain-integrals]
proof: full
sources:
  - ref: sturm-topological-sensitivities
    loc: "5.1절, 식 (5.1), (5.2) (p.20), 보조정리 5.4, 식 (5.23) (p.24), 정리 5.8, 식 (5.29)–(5.31) (p.26)"
    checked: original
    note: "출처의 5절은 반선형 방정식에서 일반의 모양의 작은 구멍에 노이만 조건을 주고, 구멍 밖에서 적분한 u² 을 비용으로 하여 위상미분을 평균 수반 상태의 방법으로 구한다. 바깥 경계에서는 값이 0 이다. 식 (5.30)과 (5.31)의 항이 이 항목의 (3)의 −fq 와 기울기의 항에 해당하고, 수반 상태의 부호는 반대이다. 구멍 자리의 비용이 빠지는 데서 나오는 항, 곧 이 항목의 (3)의 −hu 에 해당하는 −u(z)² 은 (5.23)과 (5.30)에 적혀 있지 않다. 출처는 극한만 구하고 이 항목은 오차의 크기까지 구한다. 이 항목의 증명은 원판의 보정 함수를 식으로 써서 직접 한다."
  - ref: amstutz-gangl-magnetostatic-topological-derivative
    loc: "1절, 식 (1), (2)와 그다음 문단 (p.2)"
    checked: original
    note: "안쪽 재료의 계수가 0 으로 가면 구멍의 경계에 노이만 조건을 준 위상미분을 얻는다고 적은 곳이다. 출처의 본문은 비선형 정자기 방정식을 다룬다."
  - ref: baumann-sturm-higher-order-topological-derivatives
    loc: "2.2절, 명제 2.1 (pp.5–6)"
    checked: original
    note: "섭동된 수반 상태로 비용의 차를 적는 방법의 일반적인 꼴이다. 거기서는 섭동된 문제와 처음 문제가 같은 공간에 있다. 이 항목에서는 두 공간이 달라서 구멍의 몫을 따로 셈한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
**자리와 구멍.** $\Omega$는 $\mathbb{R}^2$의 유계 [[open-set-in-metric-space|열린집합]]이고 $z \in \Omega$이다. 양수 $\rho_0$과 $R$는 $C(z, \rho_0) \subseteq \Omega \subseteq B(z, R)$인 수이고 $0 < \varepsilon \le \frac{\rho_0}{2}$이다. $\Omega_\varepsilon = \Omega - C(z, \varepsilon)$과 $\mathbf{V}_\varepsilon$은 [[function-space-with-a-hole|구멍 바깥의 함수공간]]의 것이다. $J_V$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathcal{R}^2(V)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 것이다.

**하중과 해.** $f, h \in \mathbf{L}^2(\Omega)$이다. $V$는 $C(z, \rho_0) \subseteq V \subseteq \Omega$인 열린집합이고, 두 번 연속미분가능한 $f_0, h_0 \in \mathcal{R}^2(V)$가 있어 $\operatorname{res}_Vf = J_Vf_0$, $\operatorname{res}_Vh = J_Vh_0$이라 하자. $V$ 밖에서는 더 가정하지 않는다. $u, q \in \mathbf{H}^1_0(\Omega)$는 $\Omega$에서 각각
$$
-\operatorname{lap} u = f, \qquad -\operatorname{lap} q = h
$$
의 [[weak-solution-of-the-dirichlet-problem|약한 해]]이고, $U, Q : V \to \mathbb{R}$는 $\operatorname{res}_Vu = J_VU$, $\operatorname{res}_Vq = J_VQ$인 두 번 연속미분가능한 함수이다. $u_\varepsilon \in \mathbf{V}_\varepsilon$은 $f$의 [[poisson-problem-with-a-neumann-hole|노이만 구멍의 푸아송 문제]]의 해이다.

**범함수.**
$$
\begin{aligned}
J(\Omega) &= \langle h, u \rangle, \\
J(\Omega_\varepsilon) &= \langle \operatorname{res}_{\Omega_\varepsilon}h, u_\varepsilon \rangle
\end{aligned}
$$
으로 둔다. $f$와 $h$가 함수로 주어지면 각각 $hu$의 $\Omega$ 위의 적분과 $hu_\varepsilon$의 $\Omega_\varepsilon$ 위의 적분이다. 함수 $D : V \to \mathbb{R}$를
$$
\begin{aligned}
D = {}&2\langle \operatorname{grad} U, \operatorname{grad} Q \rangle \\
&- f_0Q - h_0U
\end{aligned}
$$
로 정한다.

1. (정확한 식) $g_U(\theta) = \langle \operatorname{grad} U(z + \varepsilon\,y(\theta)), y(\theta) \rangle$이고, $q_\varepsilon \in \mathbf{V}_\varepsilon$을 $h$의 노이만 구멍의 푸아송 문제의 해라 하면
   $$
   \begin{aligned}
   &J(\Omega_\varepsilon) - J(\Omega) \\
   &\quad = \int_{C(z,\varepsilon)} \bigl(\langle \operatorname{grad} U, \operatorname{grad} Q \rangle \\
   &\qquad\qquad\quad - f_0Q - h_0U\bigr) \\
   &\qquad + \Gamma_{g_U}(q_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}q)
   \end{aligned}
   $$
   이다. $y(\theta)$와 $\Gamma$는 [[inequalities-outside-a-small-disc|작은 원판 밖의 부등식]]의 것이다.
2. (전개) $\varepsilon$에 따르지 않는 실수 $C$가 있어, $0 < \varepsilon \le \frac{\rho_0}{2}$인 모든 $\varepsilon$에서
   $$
   \begin{aligned}
   &\bigl|J(\Omega_\varepsilon) - J(\Omega) - \pi\varepsilon^2D(z)\bigr| \\
   &\quad \le C\,\varepsilon^3\ln\frac{R}{\varepsilon}
   \end{aligned}
   $$
   이다. $C$는 다음과 같이 둘 수 있다.
   $$
   \begin{aligned}
   C = {}&\sqrt{2\pi}\,G_uA_q \\
   &+ 4\pi M_u\lVert \operatorname{grad} Q(z) \rVert \\
   &+ \frac{4\pi}{3}M_F
   \end{aligned}
   $$
   여기서 $M_u$는 $U$에 대하여, $A_q$는 $Q$에 대하여 [[estimate-of-the-neumann-corrector|보정한 해의 어림]]에서 정한 수이고, $G_u$는 $C(z, \frac{\rho_0}{2})$에서 $\lVert \operatorname{grad} U \rVert \le G_u$인 수이며, $M_F$는 $F = \langle \operatorname{grad} U, \operatorname{grad} Q \rangle - f_0Q - h_0U$로 쓸 때 $C(z, \frac{\rho_0}{2})$에서 $|F(x) - F(z)| \le M_F\lVert x - z \rVert$인 수이다.
3. (위상미분) 구멍의 원에서 노이만 조건을 주는 방식과 크기 함수 $s(\varepsilon) = \pi\varepsilon^2$에 대하여 $J$의 $z$에서의 [[topological-derivative|위상미분]]이 있고
   $$
   \begin{aligned}
   &\mathrm{D}^{\mathrm{top}}_{s}J(z) \\
   &\quad = 2\langle \operatorname{grad} U(z), \operatorname{grad} Q(z) \rangle \\
   &\qquad - f_0(z)Q(z) - h_0(z)U(z)
   \end{aligned}
   $$
   이다.
4. (특별한 경우)
   - (i) $f_0(z) = h_0(z) = 0$이면 $\mathrm{D}^{\mathrm{top}}_{s}J(z) = 2\langle \operatorname{grad} U(z), \operatorname{grad} Q(z) \rangle$이다.
   - (ii) $\operatorname{grad} U(z)$와 $\operatorname{grad} Q(z)$가 수직이면, 특히 하나가 $0$이면 $\mathrm{D}^{\mathrm{top}}_{s}J(z) = -f_0(z)Q(z) - h_0(z)U(z)$이다.
:::

:::english
**The place and the hole.** Let $\Omega$ be a bounded open set in $\mathbb{R}^2$ and $z \in \Omega$. Let $\rho_0$ and $R$ be positive numbers with $C(z, \rho_0) \subseteq \Omega \subseteq B(z, R)$ and let $0 < \varepsilon \le \frac{\rho_0}{2}$. The set $\Omega_\varepsilon = \Omega - C(z, \varepsilon)$ and the space $\mathbf{V}_\varepsilon$ are those of the entry on the function space outside a hole. The notation $J_V$, $\mathcal{R}^2(V)$ and $\operatorname{res}_V$ is that of the entries on the $\mathbf{L}^2$ space of an open set, square-integrable functions on an open set, and restriction and zero extension in $\mathbf{L}^2$.

**Loads and solutions.** Let $f, h \in \mathbf{L}^2(\Omega)$. Let $V$ be an open set with $C(z, \rho_0) \subseteq V \subseteq \Omega$ and let $f_0, h_0 \in \mathcal{R}^2(V)$ be twice continuously differentiable with $\operatorname{res}_Vf = J_Vf_0$ and $\operatorname{res}_Vh = J_Vh_0$. Nothing more is assumed outside $V$. Let $u, q \in \mathbf{H}^1_0(\Omega)$ be the weak solutions in $\Omega$ of
$$
-\operatorname{lap} u = f, \qquad -\operatorname{lap} q = h
$$
respectively, and let $U, Q : V \to \mathbb{R}$ be the twice continuously differentiable functions with $\operatorname{res}_Vu = J_VU$ and $\operatorname{res}_Vq = J_VQ$. Let $u_\varepsilon \in \mathbf{V}_\varepsilon$ be the solution of the Poisson problem with a Neumann hole for $f$.

**The functional.** Put
$$
\begin{aligned}
J(\Omega) &= \langle h, u \rangle, \\
J(\Omega_\varepsilon) &= \langle \operatorname{res}_{\Omega_\varepsilon}h, u_\varepsilon \rangle.
\end{aligned}
$$
If $f$ and $h$ are given by functions, these are the integral of $hu$ over $\Omega$ and the integral of $hu_\varepsilon$ over $\Omega_\varepsilon$. Define $D : V \to \mathbb{R}$ by
$$
\begin{aligned}
D = {}&2\langle \operatorname{grad} U, \operatorname{grad} Q \rangle \\
&- f_0Q - h_0U.
\end{aligned}
$$

1. (Exact formula) Let $g_U(\theta) = \langle \operatorname{grad} U(z + \varepsilon\,y(\theta)), y(\theta) \rangle$ and let $q_\varepsilon \in \mathbf{V}_\varepsilon$ be the solution of the Poisson problem with a Neumann hole for $h$. Then
   $$
   \begin{aligned}
   &J(\Omega_\varepsilon) - J(\Omega) \\
   &\quad = \int_{C(z,\varepsilon)} \bigl(\langle \operatorname{grad} U, \operatorname{grad} Q \rangle \\
   &\qquad\qquad\quad - f_0Q - h_0U\bigr) \\
   &\qquad + \Gamma_{g_U}(q_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}q),
   \end{aligned}
   $$
   with $y(\theta)$ and $\Gamma$ as in the entry on inequalities outside a small disc.
2. (Expansion) There is a real number $C$ independent of $\varepsilon$ such that for all $0 < \varepsilon \le \frac{\rho_0}{2}$
   $$
   \begin{aligned}
   &\bigl|J(\Omega_\varepsilon) - J(\Omega) - \pi\varepsilon^2D(z)\bigr| \\
   &\quad \le C\,\varepsilon^3\ln\frac{R}{\varepsilon}.
   \end{aligned}
   $$
   One may take
   $$
   \begin{aligned}
   C = {}&\sqrt{2\pi}\,G_uA_q \\
   &+ 4\pi M_u\lVert \operatorname{grad} Q(z) \rVert \\
   &+ \frac{4\pi}{3}M_F.
   \end{aligned}
   $$
   Here $M_u$ and $A_q$ are the numbers defined in the entry on estimates for the corrected solution, for $U$ and for $Q$ respectively; $G_u$ is a number with $\lVert \operatorname{grad} U \rVert \le G_u$ on $C(z, \frac{\rho_0}{2})$; and, writing $F = \langle \operatorname{grad} U, \operatorname{grad} Q \rangle - f_0Q - h_0U$, $M_F$ is a number with $|F(x) - F(z)| \le M_F\lVert x - z \rVert$ on $C(z, \frac{\rho_0}{2})$.
3. (Topological derivative) For holes with a Neumann condition on the circle and the size function $s(\varepsilon) = \pi\varepsilon^2$, the topological derivative of $J$ at $z$ exists and
   $$
   \begin{aligned}
   &\mathrm{D}^{\mathrm{top}}_{s}J(z) \\
   &\quad = 2\langle \operatorname{grad} U(z), \operatorname{grad} Q(z) \rangle \\
   &\qquad - f_0(z)Q(z) - h_0(z)U(z).
   \end{aligned}
   $$
4. (Special cases)
   - (i) If $f_0(z) = h_0(z) = 0$, then $\mathrm{D}^{\mathrm{top}}_{s}J(z) = 2\langle \operatorname{grad} U(z), \operatorname{grad} Q(z) \rangle$.
   - (ii) If $\operatorname{grad} U(z)$ and $\operatorname{grad} Q(z)$ are orthogonal, in particular if one of them is $0$, then $\mathrm{D}^{\mathrm{top}}_{s}J(z) = -f_0(z)Q(z) - h_0(z)U(z)$.
:::

## 직관

판에 열을 넣고($f$) 온도를 어떤 무게로 재어($h$) 모두 더한 값이 $J$입니다. 판의 한 점에 작은 구멍을 뚫으면 이 값이 얼마나 바뀔까요? 정리의 답은 구멍을 뚫기 전의 두 해 $u$와 $q$만으로 적혀 있습니다. 방정식을 두 번 풀어 두면 $z$를 옮겨 가며 값을 읽기만 하면 됩니다.

항마다 까닭이 있습니다.

- $-h_0U$는 구멍 자리의 온도를 더 이상 재지 않아서 생깁니다.
- $-f_0Q$는 구멍 자리에 넣던 열이 없어져서 생깁니다. $Q(z)$는 $z$에 넣은 열이 $J$에 얼마나 이바지하는지를 나타냅니다.
- $2\langle \operatorname{grad} U, \operatorname{grad} Q \rangle$는 열이 구멍을 지나갈 수 없어서 생깁니다. 반은 (1)의 원판 위의 적분에서 옵니다. 나머지 반은 구멍 바깥에서 흐름이 비켜 가는 데서, 곧 보정 함수에서 옵니다. 보정 함수를 잊으면 $2$가 아니라 $1$을 얻습니다.

구멍의 자리에서 온도가 고르면, 곧 $\operatorname{grad} U(z) = 0$이면 막힐 흐름이 없으므로 셋째 항이 사라집니다.

## 증명

:::idea
$J(\Omega_\varepsilon)$에서 $\operatorname{res}_{\Omega_\varepsilon}u$를 재던 값을 빼고, $h$를 $q_\varepsilon$의 약한 꼴로 바꾼다. 그러면 차가 원 위의 적분 $\Gamma_{g_U}(q_\varepsilon)$이 된다. $q_\varepsilon$의 자리에 $q$, 보정 함수, 나머지를 차례로 넣는다.
:::

:::hint
$\Gamma_{g_U}(\operatorname{res}_{\Omega_\varepsilon}q)$는 $Q\operatorname{grad} U$에 발산 정리를 쓰면 원판 위의 적분이 된다.
:::

:::hint
보정 함수는 원 위에서 $\varepsilon\langle \operatorname{grad} Q(z), y(\theta) \rangle$이다. $\int_0^{2\pi} \langle b, y(\theta) \rangle\langle b', y(\theta) \rangle\,d\theta = \pi\langle b, b' \rangle$를 써라.
:::

:::proof
$b = \operatorname{grad} U(z)$, $b' = \operatorname{grad} Q(z)$, $\Lambda = \ln\frac{R}{\varepsilon}$로 쓴다.

**(1).** 원은 뺄 수 있는 집합이므로([[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)의 (ii)) 𝐋² 에서의 제한과 영 연장의 (3)에 의해
$$
\begin{aligned}
&J(\Omega_\varepsilon) - J(\Omega) \\
&\quad = \langle \operatorname{res}_{\Omega_\varepsilon}h,\, u_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}u \rangle \\
&\qquad - \int_{C(z,\varepsilon)} h_0U
\end{aligned}
$$
이다. $v = u_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}u$는 $\mathbf{V}_\varepsilon$의 원소이다. $q_\varepsilon$의 약한 꼴에 이 $v$를 넣고, 내적의 대칭성과 노이만 구멍의 푸아송 문제의 (3)을 쓰면
$$
\begin{aligned}
&\langle \operatorname{res}_{\Omega_\varepsilon}h, v \rangle \\
&\quad = \langle \mathsf{D}v, \mathsf{D}q_\varepsilon \rangle \\
&\quad = \langle \mathsf{D}q_\varepsilon,\, \mathsf{D}(u_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}u) \rangle \\
&\quad = \Gamma_{g_U}(q_\varepsilon)
\end{aligned}
$$
이다. $\Gamma_{g_U}(q_\varepsilon) = \Gamma_{g_U}(\operatorname{res}_{\Omega_\varepsilon}q) + \Gamma_{g_U}(q_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}q)$이다. $\operatorname{res}_Vq = J_VQ$이므로 작은 원판 밖의 부등식의 (4)를 $w = Q$에 쓸 수 있고
$$
\begin{aligned}
&\Gamma_{g_U}(\operatorname{res}_{\Omega_\varepsilon}q) \\
&\quad = \varepsilon\int_0^{2\pi} g_U(\theta)\,Q(z + \varepsilon\,y(\theta))\,d\theta
\end{aligned}
$$
이다. 이것은 $C(z, \varepsilon)$을 포함하는 열린집합 $V$에서 연속미분가능한 벡터장 $Q\operatorname{grad} U$가 원을 지나 나가는 양이므로, [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (2)의 (i)과 (ii)에 의해
$$
\begin{aligned}
&\int_{C(z,\varepsilon)} \operatorname{div}(Q\operatorname{grad} U) \\
&\quad = \int_{C(z,\varepsilon)} \bigl(\langle \operatorname{grad} U, \operatorname{grad} Q \rangle \\
&\qquad\qquad\quad - f_0Q\bigr)
\end{aligned}
$$
와 같다. 세 식을 모으면 (1)이다.

**(2).** $F$는 $V$에서 연속미분가능하므로 [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (4)에 의해 $M_F$가 있고, $G_u$는 콤팩트 집합 위의 연속함수의 상계이다. (1)의 오른쪽을 세 몫으로 나눈다.

*원판 위의 적분.* $C(z, \varepsilon)$의 넓이는 $\pi\varepsilon^2$이고, $\lVert x - z \rVert$의 적분은 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)에 의해 $2\pi\int_0^\varepsilon r^2\,dr = \frac{2\pi}{3}\varepsilon^3$이므로
$$
\begin{aligned}
&\Bigl|\int_{C(z,\varepsilon)} F - \pi\varepsilon^2F(z)\Bigr| \\
&\quad \le \frac{2\pi}{3}M_F\,\varepsilon^3
\end{aligned}
$$
이다.

*보정 함수의 몫.* 보정한 해의 어림을 $h$와 $q$에 쓰면
$$
q_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}q = Z_{b'} + e_\varepsilon
$$
이고 $\lVert \mathsf{D}e_\varepsilon \rVert \le A_q\varepsilon^2\sqrt{\Lambda}$이다. $Z_{b'}$은 원 가까이에서 연속미분가능한 함수가 주고 그 함수의 원 위의 값은 $\varepsilon\langle b', y(\theta) \rangle$이다([[corrector-for-a-neumann-hole|일차함수의 노이만 보정 함수]]의 (1)). 작은 원판 밖의 부등식의 (4)에 의해
$$
\begin{aligned}
&\Gamma_{g_U}(Z_{b'}) \\
&\quad = \varepsilon^2\int_0^{2\pi} g_U(\theta)\langle b', y(\theta) \rangle\,d\theta
\end{aligned}
$$
이다. $g_U(\theta)$를 $\langle b, y(\theta) \rangle$로 바꾸면 적분은 $\pi\langle b, b' \rangle$이다. $|g_U(\theta) - \langle b, y(\theta) \rangle| \le M_u\varepsilon$이므로
$$
\begin{aligned}
&\bigl|\Gamma_{g_U}(Z_{b'}) - \pi\varepsilon^2\langle b, b' \rangle\bigr| \\
&\quad \le 2\pi M_u\lVert b' \rVert\,\varepsilon^3
\end{aligned}
$$
이다.

*나머지의 몫.* $|g_U(\theta)| \le G_u$이므로 작은 원판 밖의 부등식의 (3)에 의해
$$
\begin{aligned}
|\Gamma_{g_U}(e_\varepsilon)| &\le G_u\,\varepsilon\sqrt{2\pi\Lambda}\cdot A_q\,\varepsilon^2\sqrt{\Lambda} \\
&= \sqrt{2\pi}\,G_uA_q\,\varepsilon^3\Lambda
\end{aligned}
$$
이다.

$F(z) + \langle b, b' \rangle = D(z)$이므로 세 몫을 더하면 왼쪽은
$$
\begin{aligned}
&\varepsilon^3\Bigl(\sqrt{2\pi}\,G_uA_q\Lambda + 2\pi M_u\lVert b' \rVert \\
&\qquad + \frac{2\pi}{3}M_F\Bigr)
\end{aligned}
$$
이하이다. $\Lambda > \frac{1}{2}$, 곧 $1 < 2\Lambda$이므로 이 수는 $C\varepsilon^3\Lambda$ 이하이다.

**(3).** (2)의 양변을 $\pi\varepsilon^2$으로 나누면 오른쪽은 $\frac{C}{\pi}\varepsilon\Lambda$이다. $t > 0$에서 $\ln t = 2\ln\sqrt{t} \le 2\sqrt{t}$이므로 $\varepsilon\Lambda \le 2\sqrt{R\varepsilon}$이고, 이것은 $0$으로 간다.

**(4).** (3)에 넣는다.
:::

## 예시와 반례

:::example[끝까지 셈할 수 있는 경우]
$\Omega = B(0, 1)$, $z = 0$이고 $r = \lVert x \rVert$로 씁니다.
$$
\begin{aligned}
U(x) &= (1 - r^2)(1 + x_1), \\
Q(x) &= (1 - r^2)(2 + 3x_1)
\end{aligned}
$$
이면 $f_0 = 4 + 8x_1$, $h_0 = 8 + 24x_1$입니다. 가운데에서 $U = 1$, $Q = 2$, $\operatorname{grad} U = (1, 0)$, $\operatorname{grad} Q = (3, 0)$이므로
$$
D(0) = 2\cdot3 - 4\cdot2 - 8\cdot1 = -10
$$
입니다. 구멍 난 영역의 해는 $\ln r$의 상수배와 $\frac{x_1(1 - r^2)}{r^2}$의 상수배를 $U$에 더한 것이고, 적분하면
$$
\begin{aligned}
&J(\Omega_\varepsilon) - J(\Omega) \\
&\quad = -\frac{2\pi\varepsilon^2}{1 + \varepsilon^2}\Bigl(5 + 20\varepsilon^2 \\
&\qquad - 26\varepsilon^4 + 7\varepsilon^6 \\
&\qquad - 8(\varepsilon^2 + \varepsilon^4)\ln\frac{1}{\varepsilon}\Bigr)
\end{aligned}
$$
입니다. $\pi\varepsilon^2$으로 나눈 값은 $\varepsilon = 0.1$에서 약 $-9.923$, $\varepsilon = 0.01$에서 약 $-9.996$입니다. 이 예에서 나머지는 $\varepsilon^4\ln\frac{1}{\varepsilon}$의 상수배 이하로, (2)가 보장하는 것보다 작습니다.
:::

:::example[가운데에서 벗어난 구멍]
$\Omega = B(0, R)$이고 $f = h = J_\Omega1$이면 $U(x) = Q(x) = \frac{1}{4}(R^2 - \lVert x \rVert^2)$이고 $\operatorname{grad} U(x) = -\frac{1}{2}x$입니다. 그래서 모든 $z \in \Omega$에서
$$
\begin{aligned}
\mathrm{D}^{\mathrm{top}}_{s}J(z) &= \frac{\lVert z \rVert^2}{2} - \frac{R^2 - \lVert z \rVert^2}{2} \\
&= \lVert z \rVert^2 - \frac{R^2}{2}
\end{aligned}
$$
입니다. $z = 0$이면 $-\frac{R^2}{2}$로, [[radial-neumann-hole|동심원 노이만 구멍]]의 (4)와 같습니다. 거기서는 가운데의 구멍만 셈할 수 있었지만 이제 어느 자리든 됩니다. $\lVert z \rVert > \frac{R}{\sqrt{2}}$이면 부호가 바뀝니다.
:::

:::counterexample[해를 그대로 둔 채 구멍만 도려내기]
$u$를 $u_\varepsilon$으로 바꾸지 않고 $hu$의 $\Omega_\varepsilon$ 위의 적분만 셈하면 계수는 $-h_0(z)U(z)$입니다([[topological-derivative-of-domain-integrals|영역 적분의 위상미분]]의 (1)을 $C(z, \rho_0)$ 위의 적분에 씁니다). 위의 예에서 $z = 0$이면 $-\frac{R^2}{4}$로 참값의 절반이고, $\lVert z \rVert$가 $\frac{R}{\sqrt{2}}$보다 크면 부호까지 틀립니다.
:::

:::counterexample[구멍 자리에 하중이 처음부터 없는 경우와 섞기]
$-f_0(z)Q(z)$는 구멍이 그 자리의 하중까지 없앤다는 데서 나옵니다. 처음부터 $z$ 가까이에 하중이 없던 판에서는 $f_0(z) = 0$이므로 이 항이 없습니다. $\Omega = B(0, 1)$의 가운데 가까이에서만 $0$이고 회전해도 그대로인 하중 $f$와 $h = J_\Omega1$을 생각하면, 그 하중이 없는 원판보다 작은 구멍을 내어도 해는 구멍 밖에서 그대로이고 $J(\Omega_\varepsilon) - J(\Omega)$는 정확히 $-\pi\varepsilon^2U(0)$입니다. 정리의 식도 $-h_0(0)U(0) = -U(0)$을 줍니다. 여기에 $f = J_\Omega1$일 때의 식을 가져다 쓰면 있지도 않던 하중을 없앤 몫까지 세게 됩니다.
:::

## 확인 질문

:::check[크기 함수를 $\varepsilon^2$으로 바꾸면 위상미분은 어떻게 되는가?]
$\pi$배가 됩니다. $\pi\varepsilon^2D(z) = \varepsilon^2\cdot\pi D(z)$이기 때문입니다. 다른 글의 공식과 견줄 때에는 무엇으로 나누었는지 먼저 보아야 합니다.
:::

:::check[$D(z) = 0$이면 구멍을 내어도 $J$가 바뀌지 않는가?]
그렇다고 할 수 없습니다. 변화가 $\varepsilon^3\ln\frac{R}{\varepsilon}$의 상수배 이하라는 것만 알 수 있습니다. $B(0, R)$에서 $f = h = J_\Omega1$이면 $\lVert z \rVert = \frac{R}{\sqrt{2}}$인 점들이 이런 자리입니다.
:::
