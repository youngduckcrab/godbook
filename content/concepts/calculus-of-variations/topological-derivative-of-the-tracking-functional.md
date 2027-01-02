---
title: 목표 추적 범함수의 위상미분
title_en: Topological Derivative of the Tracking Functional
aliases: [추적형 비용의 위상미분, 목표와의 차를 재는 비용의 위상미분, topological derivative of a tracking-type functional, tracking-type cost]
kind: theorem
field: calculus-of-variations
msc: ["49Q12", "35J25", "49K20"]
level: undergrad
summary: "푸아송 방정식의 해와 목표 함수의 차의 제곱을 적분한 비용이 작은 구멍으로 얼마나 바뀌는지를 구한다. 수반 상태의 하중은 해에서 목표를 뺀 것이다. 노이만 구멍에서는 구멍 자리의 비용이 없어지는 몫이 더해지고, 디리클레 구멍에서는 비용을 구멍 안에서 재든 재지 않든 위상미분이 같다."
requires: [open-set-in-metric-space, l2-space-of-an-open-set, square-integrable-functions-on-an-open-set, restriction-and-zero-extension-in-l2, weak-solution-of-the-dirichlet-problem, shape-derivative-of-the-tracking-functional, topological-derivative, function-space-with-a-hole, poisson-problem-with-a-neumann-hole, topological-expansion-for-a-neumann-hole, estimate-of-the-neumann-corrector, conductivity-inclusion-problem, topological-expansion-for-an-inclusion, hole-with-dirichlet-condition, logarithmic-profile, part-removed-by-a-dirichlet-hole, weak-problem-on-a-closed-subspace, mean-value-inequality, limits-of-exponential-logarithm-and-powers, radial-neumann-hole]
proof: full
sources:
  - ref: baumann-gangl-sturm-complete-topological-expansion
    loc: "1절, 식 (1.1), (1.2) (p.2), 6.1절, Theorem 6.1의 식 (6.2) (p.28)"
    checked: original
    note: "출처는 해와 목표의 차의 제곱을 적분한 비용과 기울기의 차를 쓰는 비용을 함께 다루고, 작은 물체 안에서 하중만 바뀔 때의 위상미분을 모든 차수까지 구한다. 첫 차수의 위상미분은 하중의 차에 수반 상태의 값을 곱한 것이다. 이 항목은 하중이 아니라 영역이나 전도율을 바꾸고 첫 차수만 구한다. 출처의 비용에는 앞의 1/2이 없다."
  - ref: sturm-topological-sensitivities
    loc: "1절, 식 (C)와 (S) (p.2), 5.1절, 식 (5.1) (p.20), 보조정리 5.4, 식 (5.23) (p.24), Theorem 5.8 (p.26)"
    checked: original
    note: "1절의 비용 (C)는 영역 전체에서 재고, 작은 물체의 계수와 하중이 바뀔 때의 위상미분을 구한다. 5절은 노이만 조건을 준 구멍에서 해의 제곱을 구멍 밖에서만 적분한 비용 (5.1)을 다루며, 앞의 1/2 이 없는 것을 빼면 목표가 0 인 경우의 이 항목의 (1)에 해당한다. 구멍 자리의 비용이 빠지는 데서 나오는 −u(z)² 은 (5.23)과 (5.30)에 적혀 있지 않고, 이 항목의 (1)에는 그에 해당하는 항이 있다. 증명은 선형 범함수의 전개에서 직접 얻는다."
  - ref: afraites-et-al-dirichlet-obstacle-topological-sensitivity
    loc: "2절, 식 (2.5) (p.4), Theorem 5.10 (p.17)"
    checked: original
    note: "출처의 비용은 파동방정식의 복소수 값 해의 허수부의 제곱을 장애물 밖과 시간에서 적분한 것의 절반이다. 디리클레 조건을 준 작은 구멍에서 그 첫 항이 1/|log ε| 의 크기임을 증명한다. 이 항목의 (3)은 푸아송 방정식에서 목표와의 차의 제곱을 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^2$의 유계 [[open-set-in-metric-space|열린집합]]이고 $z \in \Omega$이다. 양수 $\rho_0$과 $R$는 $C(z, \rho_0) \subseteq \Omega \subseteq B(z, R)$인 수이고, $V$는 $C(z, \rho_0) \subseteq V \subseteq \Omega$인 열린집합이다. $J_V$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathcal{R}^2(V)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 것이고, 위상미분과 구멍을 내는 방식 (가), (나), (다)는 [[topological-derivative|위상미분]]의 것이다.

**상태와 목표.** $f \in \mathbf{L}^2(\Omega)$이고, 두 번 연속미분가능한 $f_0 \in \mathcal{R}^2(V)$가 있어 $\operatorname{res}_Vf = J_Vf_0$이라 하자. $u_{\mathrm{d}} \in \mathcal{R}^2(\Omega)$는 $V$에서 두 번 연속미분가능한 함수이다. $u \in \mathbf{H}^1_0(\Omega)$는 $-\operatorname{lap} u = f$의 [[weak-solution-of-the-dirichlet-problem|약한 해]]이고
$$
h = u - J_\Omega u_{\mathrm{d}} \in \mathbf{L}^2(\Omega)
$$
로 쓴다. 비용은 [[shape-derivative-of-the-tracking-functional|목표 추적 범함수]]의 값
$$
J(\Omega) = \tfrac12\lVert u - J_\Omega u_{\mathrm{d}} \rVert^2
$$
이다. $q \in \mathbf{H}^1_0(\Omega)$는 그 항목의 (1)의 수반 상태, 곧 $-\operatorname{lap} q = h$의 약한 해이다. $U, Q : V \to \mathbb{R}$는 $\operatorname{res}_Vu = J_VU$, $\operatorname{res}_Vq = J_VQ$인 두 번 연속미분가능한 함수이다. $V$에서 $h_0 = U - u_{\mathrm{d}}$로 쓰면 $\operatorname{res}_Vh = J_Vh_0$이다.

1. (노이만 구멍) $0 < \varepsilon \le \frac{\rho_0}{2}$이고 $\Omega_\varepsilon = \Omega - C(z, \varepsilon)$이며 $u_\varepsilon$은 $f$의 [[poisson-problem-with-a-neumann-hole|노이만 구멍의 푸아송 문제]]의 해라 하자. 구멍을 낸 비용을 구멍 밖에서 재어
   $$
   J(\Omega_\varepsilon) = \tfrac12\lVert u_\varepsilon - J_{\Omega_\varepsilon}u_{\mathrm{d}} \rVert^2
   $$
   으로 둔다. 그러면 $\varepsilon$에 따르지 않는 실수 $C$가 있어
   $$
   \begin{aligned}
   &\bigl|J(\Omega_\varepsilon) - J(\Omega) - \pi\varepsilon^2D_{\mathrm{N}}\bigr| \\
   &\quad \le C\,\varepsilon^3\ln\frac{R}{\varepsilon}
   \end{aligned}
   $$
   이다. 여기서
   $$
   \begin{aligned}
   D_{\mathrm{N}} = {}&2\langle \operatorname{grad} U(z), \operatorname{grad} Q(z) \rangle \\
   &- f_0(z)Q(z) \\
   &- \tfrac12\bigl(U(z) - u_{\mathrm{d}}(z)\bigr)^2
   \end{aligned}
   $$
   이다. 따라서 (가)의 방식과 $s(\varepsilon) = \pi\varepsilon^2$에 대한 위상미분은 $D_{\mathrm{N}}$이다.
2. (전도율이 다른 원판) $k > 0$이고 $s(\varepsilon) = \pi\varepsilon^2$이라 하자. $C(z, \varepsilon)$의 전도율을 $1$에서 $k$로 바꾼 문제([[conductivity-inclusion-problem|전도율이 다른 원판의 문제]])의 해와 $u_{\mathrm{d}}$의 차로 잰 비용의, (다)의 방식에 대한 위상미분은
   $$
   \frac{2(1 - k)}{1 + k}\langle \operatorname{grad} U(z), \operatorname{grad} Q(z) \rangle
   $$
   이다.
3. (디리클레 구멍) $P_\varepsilon$은 [[hole-with-dirichlet-condition|디리클레 조건을 준 구멍]]의 에너지 사영이고 $0 < \varepsilon \le \rho_0/8$, $\varepsilon \le \frac12$이라 하자. 비용을 재는 두 방법
   $$
   \begin{aligned}
   j(\varepsilon) &= \tfrac12\lVert P_\varepsilon u - J_\Omega u_{\mathrm{d}} \rVert^2, \\
   j^\circ(\varepsilon) &= \tfrac12\lVert \operatorname{res}_{\Omega_\varepsilon}(P_\varepsilon u) - J_{\Omega_\varepsilon}u_{\mathrm{d}} \rVert^2
   \end{aligned}
   $$
   을 생각한다. 앞의 것은 구멍 안에서 해를 $0$으로 보고 $\Omega$ 전체에서 재고, 뒤의 것은 구멍 밖에서만 잰다. 그러면
   $$
   j(\varepsilon) - j^\circ(\varepsilon) = \tfrac12\int_{C(z, \varepsilon)} u_{\mathrm{d}}^2
   $$
   이고, $s(\varepsilon) = 1/\ln(1/\varepsilon)$에 대한 (나)의 방식의 위상미분은 어느 쪽으로 재어도
   $$
   -2\pi\,U(z)Q(z)
   $$
   이다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^2$ be a bounded open set, $z \in \Omega$, $C(z, \rho_0) \subseteq \Omega \subseteq B(z, R)$ with $\rho_0, R > 0$, and let $V$ be open with $C(z, \rho_0) \subseteq V \subseteq \Omega$.

**State and target.** Let $f \in \mathbf{L}^2(\Omega)$ with $\operatorname{res}_Vf = J_Vf_0$ for a twice continuously differentiable $f_0 \in \mathcal{R}^2(V)$, and let $u_{\mathrm{d}} \in \mathcal{R}^2(\Omega)$ be twice continuously differentiable on $V$. Let $u \in \mathbf{H}^1_0(\Omega)$ be the weak solution of $-\operatorname{lap} u = f$, put $h = u - J_\Omega u_{\mathrm{d}}$, and let the cost be $J(\Omega) = \frac12\lVert u - J_\Omega u_{\mathrm{d}} \rVert^2$. Let $q \in \mathbf{H}^1_0(\Omega)$ be the adjoint state, that is, the weak solution of $-\operatorname{lap} q = h$. Let $U, Q : V \to \mathbb{R}$ be the twice continuously differentiable functions giving $u$ and $q$ on $V$.

1. (Neumann hole) Let $0 < \varepsilon \le \frac{\rho_0}{2}$, $\Omega_\varepsilon = \Omega - C(z, \varepsilon)$, let $u_\varepsilon$ solve the Poisson problem with a Neumann hole, and measure the cost outside the hole: $J(\Omega_\varepsilon) = \frac12\lVert u_\varepsilon - J_{\Omega_\varepsilon}u_{\mathrm{d}} \rVert^2$. Then there is a real number $C$ independent of $\varepsilon$ with
   $$
   \begin{aligned}
   &\bigl|J(\Omega_\varepsilon) - J(\Omega) - \pi\varepsilon^2D_{\mathrm{N}}\bigr| \\
   &\quad \le C\,\varepsilon^3\ln\frac{R}{\varepsilon},
   \end{aligned}
   $$
   where
   $$
   \begin{aligned}
   D_{\mathrm{N}} = {}&2\langle \operatorname{grad} U(z), \operatorname{grad} Q(z) \rangle \\
   &- f_0(z)Q(z) \\
   &- \tfrac12\bigl(U(z) - u_{\mathrm{d}}(z)\bigr)^2.
   \end{aligned}
   $$
   Hence the topological derivative for $s(\varepsilon) = \pi\varepsilon^2$ is $D_{\mathrm{N}}$.
2. (Inclusion) Let $k > 0$ and $s(\varepsilon) = \pi\varepsilon^2$. If the conductivity of $C(z, \varepsilon)$ is changed from $1$ to $k$, the topological derivative of the cost is
   $$
   \frac{2(1 - k)}{1 + k}\langle \operatorname{grad} U(z), \operatorname{grad} Q(z) \rangle.
   $$
3. (Dirichlet hole) Let $P_\varepsilon$ be the energy projection for a hole with a Dirichlet condition, $0 < \varepsilon \le \rho_0/8$ and $\varepsilon \le \frac12$. Put
   $$
   \begin{aligned}
   j(\varepsilon) &= \tfrac12\lVert P_\varepsilon u - J_\Omega u_{\mathrm{d}} \rVert^2, \\
   j^\circ(\varepsilon) &= \tfrac12\lVert \operatorname{res}_{\Omega_\varepsilon}(P_\varepsilon u) - J_{\Omega_\varepsilon}u_{\mathrm{d}} \rVert^2.
   \end{aligned}
   $$
   Then $j(\varepsilon) - j^\circ(\varepsilon) = \frac12\int_{C(z, \varepsilon)} u_{\mathrm{d}}^2$, and for $s(\varepsilon) = 1/\ln(1/\varepsilon)$ the topological derivative is $-2\pi\,U(z)Q(z)$ for either way of measuring.
:::

## 직관

판의 온도를 원하는 분포 $u_{\mathrm{d}}$에 가깝게 만들고 싶다고 합시다. 비용은 실제 온도와 원하는 온도의 차를 제곱해 더한 것입니다. 구멍을 내면 온도가 조금 바뀌고, 비용의 변화는 거의 (온도의 변화) × (지금의 차)를 더한 것입니다. 그래서 재는 무게가 $h = u - u_{\mathrm{d}}$인 선형 범함수로 바꾸어 생각할 수 있고, 수반 상태의 하중도 $h$가 됩니다. 온도의 변화를 제곱한 항은 더 작아서 첫 계수에 나타나지 않습니다.

노이만 구멍에는 한 가지가 더 있습니다. 구멍 자리에서는 비용을 재지 않으므로 그 자리에 있던 $\frac12(U - u_{\mathrm{d}})^2$만큼 비용이 줄어듭니다. 이 항은 $0$ 이하입니다. 맞추기 어려운 자리를 잘라 내어 비용을 줄이는 셈이므로, 이것이 바라는 일인지는 문제마다 따져야 합니다. 디리클레 구멍에서는 구멍 자리의 비용을 세는지가 넓이 $\pi\varepsilon^2$ 정도의 차이만 만들고, $1/\ln(1/\varepsilon)$에 견주면 보이지 않습니다.

## 증명

:::idea
비용의 차를 $h$로 재는 선형 범함수의 차와 이차항으로 나눕니다. 선형인 부분은 앞 단원들의 전개가 맡고, 이차항은 해의 변화의 $\mathbf{L}^2$ 노름의 제곱이라 더 작습니다.
:::

:::hint
(1)에서 구멍 밖의 $u_\varepsilon - u_{\mathrm{d}}$를 $h$와 $u_\varepsilon - u$의 합으로 쓰고 제곱을 펼치십시오.
:::

:::hint
(3)에서는 닫힌 부분공간으로 좁힌 약한 문제의 (4)를 씁니다. 비용을 이차 범함수로 적으면 그 정리의 수반 방정식이 $-\operatorname{lap} q = h$가 됩니다.
:::

:::proof
$h_0$은 $V$에서 두 번 연속미분가능하고, $U$와 $u_{\mathrm{d}}$의 $V$로의 제한이 $\mathcal{R}^2(V)$의 원소이므로 $h_0$도 그렇다. 그래서 $h$는 [[topological-expansion-for-a-neumann-hole|노이만 구멍의 점근 전개]]의 가정을 만족한다.

**1의 증명.** $I(\Omega) = \langle h, u \rangle$, $I(\Omega_\varepsilon) = \langle \operatorname{res}_{\Omega_\varepsilon}h, u_\varepsilon \rangle$으로 쓰고 $r = u_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}u$라 하자. $u_\varepsilon - J_{\Omega_\varepsilon}u_{\mathrm{d}} = \operatorname{res}_{\Omega_\varepsilon}h + r$이므로
$$
\begin{aligned}
J(\Omega_\varepsilon) = {}&\tfrac12\lVert \operatorname{res}_{\Omega_\varepsilon}h \rVert^2 \\
&+ \langle \operatorname{res}_{\Omega_\varepsilon}h, r \rangle + \tfrac12\lVert r \rVert^2
\end{aligned}
$$
이다. 구멍의 원은 부피가 $0$이므로 𝐋² 에서의 제한과 영 연장의 (3)에 의해
$$
\begin{aligned}
\tfrac12\lVert \operatorname{res}_{\Omega_\varepsilon}h \rVert^2 &= J(\Omega) - \tfrac12\int_{C(z, \varepsilon)} h_0^2, \\
\langle \operatorname{res}_{\Omega_\varepsilon}h, r \rangle &= I(\Omega_\varepsilon) - I(\Omega) \\
&\quad + \int_{C(z, \varepsilon)} h_0U
\end{aligned}
$$
이다. 더하면
$$
\begin{aligned}
&J(\Omega_\varepsilon) - J(\Omega) \\
&\quad = I(\Omega_\varepsilon) - I(\Omega) \\
&\qquad + \int_{C(z, \varepsilon)} \bigl(h_0U - \tfrac12h_0^2\bigr) + \tfrac12\lVert r \rVert^2
\end{aligned}
$$
이다.

오른쪽의 세 부분을 차례로 어림한다. 노이만 구멍의 점근 전개의 (2)에 의해 $I(\Omega_\varepsilon) - I(\Omega)$는 $\pi\varepsilon^2\bigl(2\langle \operatorname{grad} U, \operatorname{grad} Q \rangle - f_0Q - h_0U\bigr)(z)$와 $\varepsilon^3\ln\frac{R}{\varepsilon}$의 상수배 이하만큼 다르다. $G = h_0U - \frac12h_0^2$은 $V$에서 연속미분가능하므로, [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (4)에 의해 $C(z, \frac{\rho_0}{2})$의 모든 점에서 $|G(x) - G(z)| \le M_G\lVert x - z \rVert$인 실수 $M_G$가 있다. 따라서 가운데 적분은 $\pi\varepsilon^2G(z)$와 $\pi M_G\varepsilon^3$ 이하만큼 다르다. [[estimate-of-the-neumann-corrector|보정한 해의 어림]]의 (2)에 의해 $\varepsilon$에 따르지 않는 실수 $K$가 있어
$$
\begin{aligned}
\tfrac12\lVert r \rVert^2 &\le \tfrac12K^2\varepsilon^4\ln\frac{R}{\varepsilon} \\
&\le \tfrac14K^2\rho_0\,\varepsilon^3\ln\frac{R}{\varepsilon}
\end{aligned}
$$
이다. $\frac{R}{\varepsilon} > 2$([[function-space-with-a-hole|구멍 바깥의 함수공간]])이므로 $\ln\frac{R}{\varepsilon} > \frac12$이고 $\varepsilon^3 \le 2\varepsilon^3\ln\frac{R}{\varepsilon}$이다. 세 어림을 더하면 나머지는 $\varepsilon^3\ln\frac{R}{\varepsilon}$의 상수배 이하이고, $\pi\varepsilon^2$의 계수는
$$
\begin{aligned}
&\bigl(2\langle \operatorname{grad} U, \operatorname{grad} Q \rangle \\
&\qquad - f_0Q - h_0U\bigr)(z) \\
&\quad + \bigl(h_0U - \tfrac12h_0^2\bigr)(z) = D_{\mathrm{N}}
\end{aligned}
$$
이다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $\varepsilon\ln\frac{R}{\varepsilon}$은 $0^+$에서 $0$으로 수렴하므로 $D_{\mathrm{N}}$이 첫 계수이다.

**2의 증명.** [[topological-expansion-for-an-inclusion|전도율이 다른 원판의 점근 전개]]의 (4)에서 $g = J_\Omega u_{\mathrm{d}}$로 둔 것이다. $B(z, \rho_0) \subseteq V$이므로 $f$와 $g$는 그 정리의 뜻으로 $z$ 가까이에서 매끄럽다.

**3의 증명.** $\operatorname{res}_{B(z, \varepsilon)}(P_\varepsilon u) = 0$이므로 𝐋² 에서의 제한과 영 연장의 (3)에 의해
$$
j(\varepsilon) = j^\circ(\varepsilon) + \tfrac12\int_{C(z, \varepsilon)} u_{\mathrm{d}}^2
$$
이다.

$v \in \mathbf{H}^1_0(\Omega)$에서 $F(v) = \frac12\lVert v - J_\Omega u_{\mathrm{d}} \rVert^2$으로 두면
$$
\begin{aligned}
F(v) = {}&\tfrac12\langle v, v \rangle - \langle J_\Omega u_{\mathrm{d}}, v \rangle \\
&+ \tfrac12\lVert J_\Omega u_{\mathrm{d}} \rVert^2
\end{aligned}
$$
이다. [[weak-problem-on-a-closed-subspace|닫힌 부분공간으로 좁힌 약한 문제]]의 (4)에서 $b(v, w) = \langle v, w \rangle$, $m(v) = -\langle J_\Omega u_{\mathrm{d}}, v \rangle$로 두면 수반 방정식의 오른쪽은 $\langle u - J_\Omega u_{\mathrm{d}}, v \rangle = \langle h, v \rangle$이므로 그 수반 상태가 $q$이다. $a(v, w) = \langle \mathsf{D}v, \mathsf{D}w \rangle$로 쓰면
$$
\begin{aligned}
&j(\varepsilon) - J(\Omega) \\
&\quad = -a(u - P_\varepsilon u,\, q - P_\varepsilon q) \\
&\qquad + \tfrac12\lVert u - P_\varepsilon u \rVert^2
\end{aligned}
$$
이다. $u$와 $q$는 [[part-removed-by-a-dirichlet-hole|디리클레 구멍이 없애는 부분]]의 뜻으로 $z$의 둘레에서 매끈하다. [[logarithmic-profile|로그 윤곽 함수와 로뱅 상수]]의 $L_\varepsilon = \ln\frac1\varepsilon + \kappa_z$를 쓰면, 그 항목의 (2)와 (3)에 의해 $\varepsilon$에 따르지 않는 실수 $A$, $K'$이 있어
$$
\begin{aligned}
&\Bigl|j(\varepsilon) - J(\Omega) + \frac{2\pi U(z)Q(z)}{L_\varepsilon}\Bigr| \\
&\quad \le A\varepsilon^2 + \tfrac12\Bigl(\frac{K'}{L_\varepsilon} + K'\varepsilon\Bigr)^2
\end{aligned}
$$
이다. 양변을 $s(\varepsilon) = 1/\ln(1/\varepsilon)$으로 나누고 $\varepsilon \to 0^+$으로 보내자. $\ln(1/\varepsilon)$은 $\infty$로 발산하므로 $\ln(1/\varepsilon)/L_\varepsilon$은 $1$로, $1/L_\varepsilon$은 $0$으로 수렴하고, $\varepsilon\ln(1/\varepsilon)$은 $0$으로 수렴한다. 따라서 오른쪽은 $0$으로 가고 $(j(\varepsilon) - J(\Omega))/s(\varepsilon)$은 $-2\pi U(z)Q(z)$로 수렴한다.

$C(z, \frac{\rho_0}{2})$에서 $u_{\mathrm{d}}^2 \le M$인 $M$을 잡으면 $0 \le j(\varepsilon) - j^\circ(\varepsilon) \le \frac12\pi M\varepsilon^2$이고, $\varepsilon^2\ln(1/\varepsilon)$은 $0$으로 가므로 $j^\circ$의 첫 계수도 같다.
:::

## 예시와 반례

:::example[목표가 0인 둥근 판]
$\Omega = B((0, 0), 1)$, $f = J_\Omega1$, $u_{\mathrm{d}} = 0$이고 구멍이 가운데에 있다고 합시다. $r = \lVert x \rVert$로 쓰면 $U = \frac{1 - r^2}{4}$이고, $-\operatorname{lap} Q = U$의 해는
$$
Q = \frac{3}{64} - \frac{r^2}{16} + \frac{r^4}{64}
$$
입니다. 가운데에서 $U = \frac14$, $Q = \frac{3}{64}$이고 두 기울기는 $0$입니다. (1)의 값은
$$
D_{\mathrm{N}} = -\frac{3}{64} - \frac{1}{32} = -\frac{5}{64}
$$
이고 (3)의 값은 $-\frac{3\pi}{128}$입니다. 노이만 구멍에서는 [[radial-neumann-hole|동심원 노이만 구멍]]의 $u_\varepsilon$을 제곱해 바로 적분할 수 있습니다. 그렇게 셈한 비용의 변화를 $\pi\varepsilon^2$으로 나누면 $\varepsilon = 0.1$에서 약 $-0.0738$, $\varepsilon = 0.01$에서 약 $-0.0781$이고, $-\frac{5}{64} = -0.078125$에 가까워집니다.
:::

:::example[목표에 이미 닿은 경우]
$u = J_\Omega u_{\mathrm{d}}$이면 비용은 $0$이고 $h = 0$, $q = 0$입니다. 그러면 세 위상미분이 모두 $0$입니다. 비용은 $0$보다 작아질 수 없으므로 음수가 아니라는 것은 당연하지만, 양수도 아닙니다. 구멍을 내어 비용이 생기더라도 $s(\varepsilon)$에 견주어 작다는 뜻입니다.
:::

:::counterexample[수반 상태의 하중을 목표로 두기]
$h$ 대신 $-u_{\mathrm{d}}$만을 하중으로 쓰면 틀립니다. 위의 둥근 판에서 $u_{\mathrm{d}} = 0$이면 그런 수반 상태는 $0$이 되어 디리클레 구멍의 값이 $0$이 나오지만, 실제 값은 $-\frac{3\pi}{128}$입니다. 비용이 해의 이차식이므로 수반 상태의 하중에는 지금의 해 $u$가 들어갑니다.
:::

## 확인 질문

:::check[(1)에서 $f_0(z) = 0$이고 $\operatorname{grad} U(z) = 0$이면 작은 노이만 구멍은 비용을 늘릴 수 있는가?]
첫 계수로는 늘지 않습니다. $D_{\mathrm{N}} = -\frac12(U(z) - u_{\mathrm{d}}(z))^2 \le 0$이기 때문입니다. $U(z) \ne u_{\mathrm{d}}(z)$이면 충분히 작은 구멍은 비용을 줄입니다. $U(z) = u_{\mathrm{d}}(z)$이면 $D_{\mathrm{N}} = 0$이고, 이 정리만으로는 늘어나는지 줄어드는지 알 수 없습니다.
:::

:::check[(3)에서 $j^\circ(\varepsilon)$과 $j(\varepsilon)$ 가운데 어느 쪽이 큰가?]
$j(\varepsilon)$이 $j^\circ(\varepsilon)$ 이상입니다. 차가 $\frac12\int_{C(z, \varepsilon)}u_{\mathrm{d}}^2 \ge 0$이기 때문입니다. 구멍 자리에서 목표가 $0$이면 둘은 같습니다.
:::
