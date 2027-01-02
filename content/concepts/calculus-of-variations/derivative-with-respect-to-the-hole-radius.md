---
title: 구멍의 반지름에 대한 미분
title_en: Derivative with Respect to the Hole Radius
aliases: [구멍을 키울 때의 에너지의 미분, 반지름에 대한 에너지의 미분계수, derivative of the energy with respect to the radius of a hole]
kind: theorem
field: calculus-of-variations
msc: ["49Q12", "49Q10", "35J25"]
level: undergrad
summary: "노이만 구멍이 있는 영역의 에너지를 구멍의 반지름으로 미분한다. 미분계수는 구멍 둘레의 고리 위의 적분으로 적히고, 구멍의 둘레의 길이로 나누면 구멍이 작아질 때 구멍이 없는 영역의 해로 정해지는 수로 간다. 여기서 에너지의 위상미분의 공식이 다시 나온다."
requires: [function-space-with-a-hole, inequalities-outside-a-small-disc, poisson-problem-with-a-neumann-hole, corrector-for-a-neumann-hole, estimate-of-the-neumann-corrector, compliance-with-a-neumann-hole, l2-space-of-an-open-set, square-integrable-functions-on-an-open-set, restriction-and-zero-extension-in-l2, multiplication-operators-on-l2-of-an-open-set, smooth-bump-functions, domain-perturbation, derivatives-of-the-perturbation-coefficients, derivative-of-a-domain-integral, change-of-variables-in-l2, product-and-change-of-variables-in-h1, differentiable-family-of-weak-problems, adjoint-state, hadamard-formula, divergence-theorem-on-familiar-regions, mean-value-inequality, limits-of-exponential-logarithm-and-powers, topological-derivative, topological-derivative-as-a-limit-of-shape-derivatives, radial-neumann-hole, vector-fields-and-forms, operator-norm, derivative]
proof: full
sources:
  - ref: sturm-topological-sensitivities
    loc: "1절 Introduction, 식 (1.1) 뒤의 문단 (p.2)"
    checked: original
    note: "출처는 타원형 편미분방정식에 묶인 범함수의 위상미분을 모양 미분의 특이한 극한으로 얻을 수 있는 경우가 있다고 적고 단행본 하나를 가리킨다. 이 항목은 푸아송 방정식의 에너지와 노이만 조건의 원판 구멍에서 그 극한을 직접 셈한다. 증명은 이 강의의 모양 미분의 방법과 보정한 해의 어림을 이어 새로 적었다."
  - ref: baumann-sturm-higher-order-topological-derivatives
    loc: "1절 Introduction의 끝 부분 (p.3)"
    checked: original
    note: "출처는 위상미분을 모양 미분의 극한으로 구하는 방법이 늘 쓸 수 있는 것은 아니지만 빠른 방법이라고 적는다. 이 항목의 (2)와 (3)이 그 방법이 통하는 한 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$, $z$, $\rho_0$, $R$, $\Omega_\varepsilon$, $\mathbf{V}_\varepsilon$은 [[function-space-with-a-hole|구멍 바깥의 함수공간]]의 것이다. $J_O$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathcal{R}^2(O)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $\operatorname{res}_O$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathsf{M}_A$는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]], $\operatorname{grad}$와 $\operatorname{div}$는 [[vector-fields-and-forms|벡터장과 형식]]의 것이다.

**에너지.** $f \in \mathbf{L}^2(\Omega)$이고 $O$는 $C(z, \rho_0) \subseteq O \subseteq \Omega$인 열린집합이며, 연속미분가능한 $f_0 \in \mathcal{R}^2(O)$가 있어 $\operatorname{res}_Of = J_Of_0$이라 하자. $O$ 밖에서 $f$에는 더 가정하지 않는다. $0 < \varepsilon < \frac{\rho_0}{4}$에서 $u_\varepsilon \in \mathbf{V}_\varepsilon$은 $f$의 [[poisson-problem-with-a-neumann-hole|노이만 구멍의 푸아송 문제]]의 해이고
$$
j(\varepsilon) = -\tfrac12\langle \operatorname{res}_{\Omega_\varepsilon}f, u_\varepsilon \rangle
$$
로 둔다. 이 수는 [[compliance-with-a-neumann-hole|컴플라이언스와 에너지]]의 에너지 $E(\Omega_\varepsilon)$이다.

**구멍을 미는 변형장.** $\zeta$를 $C((0, 0), \frac32)$와 $B((0, 0), 2)$의 [[smooth-bump-functions|범프 함수]]라 하고
$$
V(x) = \zeta\Bigl(\frac{x - z}{\varepsilon}\Bigr)\frac{x - z}{\varepsilon}
$$
로 둔다. $V$는 [[domain-perturbation|변형장]]이고 $\varepsilon$에 따라 바뀐다. $\lVert x - z \rVert \le \frac{3\varepsilon}{2}$이면 $V(x) = \varepsilon^{-1}(x - z)$이고, $B(z, 2\varepsilon)$ 밖에서는 영벡터이다.
$$
A'(0) = \operatorname{div} V\,I_2 - [DV] - [DV]^T
$$
는 [[derivatives-of-the-perturbation-coefficients|섭동의 행렬식과 계수행렬]]의 것이다. $B(z, 2\varepsilon) \subseteq O$이므로, $O$에서 $\operatorname{div}(f_0V)$이고 $O$ 밖에서 $0$인 함수는 $\Omega$에서 연속이다. 이 함수도 $\operatorname{div}(f_0V)$로 쓴다.

1. (미분계수) $j$는 $(0, \frac{\rho_0}{4})$에서 [[derivative|미분가능]]하고
   $$
   \begin{aligned}
   j'(\varepsilon) = {}&\tfrac12\langle \mathsf{M}_{A'(0)}\mathsf{D}u_\varepsilon, \mathsf{D}u_\varepsilon \rangle \\
   &- \langle J_{\Omega_\varepsilon}\operatorname{div}(f_0V), u_\varepsilon \rangle
   \end{aligned}
   $$
   이다. $A'(0)$과 $\operatorname{div}(f_0V)$는 $B(z, 2\varepsilon)$ 밖에서 $0$이므로 오른쪽은 구멍 둘레의 고리 위의 값으로 정해진다.

(2)와 (3)에서는 $f_0$이 두 번 연속미분가능하다고 하자. $u \in \mathbf{H}^1_0(\Omega)$는 $\Omega$에서 $-\operatorname{lap} u = f$의 약한 해이고, $U : O \to \mathbb{R}$는 $\operatorname{res}_Ou = J_OU$인 두 번 연속미분가능한 함수이며 $b = \operatorname{grad} U(z)$이다. $\Lambda = \ln\frac{R}{\varepsilon}$로 쓴다.

2. (구멍이 작을 때) $\varepsilon$에 따르지 않는 실수 $C$가 있어, $0 < \varepsilon < \frac{\rho_0}{4}$인 모든 $\varepsilon$에서
   $$
   \begin{aligned}
   &\bigl| j'(\varepsilon) - 2\pi\varepsilon\bigl(-\lVert b \rVert^2 \\
   &\qquad\quad + f_0(z)U(z)\bigr) \bigr| \\
   &\quad \le C\,\varepsilon^2\sqrt{\Lambda}
   \end{aligned}
   $$
   이다.
3. (위상미분) $j(0) = -\frac12\langle f, u \rangle$로 두면 $j$는 $0$에서 연속이고, (2)의 $C$로
   $$
   \begin{aligned}
   &\bigl| j(\varepsilon) - j(0) - \pi\varepsilon^2\bigl(-\lVert b \rVert^2 \\
   &\qquad\quad + f_0(z)U(z)\bigr) \bigr| \\
   &\quad \le \frac{C}{2}\,\varepsilon^3\sqrt{\Lambda}
   \end{aligned}
   $$
   이다. 따라서 크기 함수 $s(\varepsilon) = \pi\varepsilon^2$에 대한 에너지의 [[topological-derivative|위상미분]]은 $-\lVert b \rVert^2 + f_0(z)U(z)$이다.
:::

:::english
Let $\Omega$, $z$, $\rho_0$, $R$, $\Omega_\varepsilon$, $\mathbf{V}_\varepsilon$ be as in the entry on the function space with a hole.

**Energy.** Let $f \in \mathbf{L}^2(\Omega)$, let $O$ be open with $C(z, \rho_0) \subseteq O \subseteq \Omega$, and let $\operatorname{res}_Of = J_Of_0$ with a continuously differentiable $f_0 \in \mathcal{R}^2(O)$. Nothing more is assumed about $f$ outside $O$. For $0 < \varepsilon < \frac{\rho_0}{4}$ let $u_\varepsilon \in \mathbf{V}_\varepsilon$ solve the Poisson problem with a Neumann hole for $f$, and put $j(\varepsilon) = -\frac12\langle \operatorname{res}_{\Omega_\varepsilon}f, u_\varepsilon \rangle$, the energy $E(\Omega_\varepsilon)$.

**The field that moves the hole.** Let $\zeta$ be the bump function of $C((0, 0), \frac32)$ and $B((0, 0), 2)$ and
$$
V(x) = \zeta\Bigl(\frac{x - z}{\varepsilon}\Bigr)\frac{x - z}{\varepsilon}.
$$
This deformation field depends on $\varepsilon$; $V(x) = \varepsilon^{-1}(x - z)$ for $\lVert x - z \rVert \le \frac{3\varepsilon}{2}$, and $V$ vanishes outside $B(z, 2\varepsilon)$. Put $A'(0) = \operatorname{div} V\,I_2 - [DV] - [DV]^T$, and extend $\operatorname{div}(f_0V)$ by $0$ outside $O$.

1. (Derivative) $j$ is differentiable on $(0, \frac{\rho_0}{4})$ and
   $$
   \begin{aligned}
   j'(\varepsilon) = {}&\tfrac12\langle \mathsf{M}_{A'(0)}\mathsf{D}u_\varepsilon, \mathsf{D}u_\varepsilon \rangle \\
   &- \langle J_{\Omega_\varepsilon}\operatorname{div}(f_0V), u_\varepsilon \rangle.
   \end{aligned}
   $$
   Since $A'(0)$ and $\operatorname{div}(f_0V)$ vanish outside $B(z, 2\varepsilon)$, the right-hand side is determined by the values on the ring around the hole.

In (2) and (3) let $f_0$ be twice continuously differentiable, let $u \in \mathbf{H}^1_0(\Omega)$ be the weak solution of $-\operatorname{lap} u = f$ in $\Omega$, let $U : O \to \mathbb{R}$ be the twice continuously differentiable function with $\operatorname{res}_Ou = J_OU$, and put $b = \operatorname{grad} U(z)$ and $\Lambda = \ln\frac{R}{\varepsilon}$.

2. (Small holes) There is a real number $C$ independent of $\varepsilon$ such that for all $0 < \varepsilon < \frac{\rho_0}{4}$
   $$
   \begin{aligned}
   &\bigl| j'(\varepsilon) - 2\pi\varepsilon\bigl(-\lVert b \rVert^2 \\
   &\qquad + f_0(z)U(z)\bigr) \bigr| \\
   &\quad \le C\,\varepsilon^2\sqrt{\Lambda}.
   \end{aligned}
   $$
3. (Topological derivative) With $j(0) = -\frac12\langle f, u \rangle$ the function $j$ is continuous at $0$, and with the $C$ of (2)
   $$
   \begin{aligned}
   &\bigl| j(\varepsilon) - j(0) - \pi\varepsilon^2\bigl(-\lVert b \rVert^2 \\
   &\qquad + f_0(z)U(z)\bigr) \bigr| \\
   &\quad \le \frac{C}{2}\,\varepsilon^3\sqrt{\Lambda}.
   \end{aligned}
   $$
   Hence the topological derivative of the energy with respect to $s(\varepsilon) = \pi\varepsilon^2$ is $-\lVert b \rVert^2 + f_0(z)U(z)$.
:::

## 직관

영역을 밀기만 해서는 없던 구멍이 생기지 않습니다. 그러나 이미 있는 구멍은 밀어서 키울 수 있습니다. 반지름이 $\varepsilon$인 구멍을 $\varepsilon + t$로 키우는 것은 모양 미분의 일이고, 그 미분계수가 $j'(\varepsilon)$입니다. 아주 작은 구멍부터 차례로 키워 가며 변화를 모으면 구멍을 처음 낼 때의 변화가 됩니다.

구멍이 $\mathrm{d}\varepsilon$만큼 커지면 넓이는 둘레의 길이 $2\pi\varepsilon$에 $\mathrm{d}\varepsilon$을 곱한 만큼 늘어납니다. 그래서 $j'(\varepsilon)$을 $2\pi\varepsilon$으로 나눈 것은 없어진 넓이 하나마다의 에너지의 변화입니다. 구멍이 작으면 둘레의 해는 거의 상수에 $\langle b, x - z \rangle + K_b$를 더한 것이고, 구멍의 원 위에서 이 함수의 기울기의 제곱을 평균하면 $2\lVert b \rVert^2$입니다. 에너지에는 그 절반이 들어가므로 $-\lVert b \rVert^2$이 나옵니다. 구멍이 없는 판에서 그 자리의 기울기의 제곱의 절반은 $\frac12\lVert b \rVert^2$인데, 구멍을 비켜 가는 흐름이 이 값을 두 배로 만든 것입니다. 구멍이 커지며 없어지는 자리에는 하중의 몫도 있었고, 그것이 $f_0(z)U(z)$입니다.

(2)의 $C$는 $\Omega$, $z$, $f$에는 따라도 되지만 $\varepsilon$에는 따르지 않습니다. 반면 미분할 때 쓰는 $t$의 범위는 $\varepsilon$이 작을수록 좁아집니다. 반지름이 $\varepsilon$인 구멍을 $\varepsilon$보다 많이 줄일 수는 없기 때문입니다.

## 증명

:::idea
구멍을 키운 문제를 $\Omega_\varepsilon$으로 당기면 공간은 그대로이고 계수와 하중만 $t$에 따라 바뀝니다. 그러면 수반 상태의 (5)가 에너지의 미분계수를 줍니다. 이 식에서 고리 위의 $u_\varepsilon$을 보정한 일차함수로 바꾸고 발산 정리를 쓰면 구멍의 원 위의 적분만 남습니다.
:::

:::hint
보정한 일차함수 $w$는 조화함수이므로 아다마르 공식의 (3)을 하중이 $0$인 경우로 쓸 수 있습니다. 구멍의 원 위에서 $\langle \operatorname{grad} w, y \rangle = 0$이라는 것이 식을 짧게 합니다.
:::

:::hint
(3)은 모양 미분의 극한으로 본 위상미분의 (3)을 구간 $(0, \varepsilon)$에 씁니다. $\rho\sqrt{\ln(R/\rho)}$는 $\rho$가 작을 때 $\rho$와 함께 커집니다.
:::

:::proof
$y(\theta) = (\cos\theta, \sin\theta)$로 쓰고, $\eta$를 $C(z, \frac{\rho_0}{2})$와 $B(z, \rho_0)$의 범프 함수라 하자. $O$에서 $\eta f_0$이고 밖에서 $0$인 함수 $F : \mathbb{R}^2 \to \mathbb{R}$는 연속미분가능하고 $C(z, \frac{\rho_0}{2})$에서 $f_0$과 같다. $2\varepsilon < \frac{\rho_0}{2}$이므로 $\operatorname{div}(FV) = \operatorname{div}(f_0V)$이다.

**1의 증명.** $\varepsilon$을 고정한다. $T_t(x) = x + tV(x)$라 하고 $M_V$를 영역의 섭동의 수라 하자. $z$에서 $[DV] = \varepsilon^{-1}I_2$이므로 $M_V \ge \varepsilon^{-1}$이고, $|t|M_V < 1$이면 $|t| < \varepsilon$이다. 이런 $t$만 쓴다. 그러면 $0 < \varepsilon + t < \frac{\rho_0}{2}$이므로 $u_{\varepsilon + t}$가 정해진다. ($\varepsilon + t$가 $\frac{\rho_0}{4}$ 이상이어도 $j(\varepsilon + t)$를 같은 식으로 둔다.)

*영역의 이동.* 영역의 섭동의 (1)의 (ii)에 의해 $T_t$는 $\mathbb{R}^2$의 미분동형이다. $C(z, \frac{3\varepsilon}{2})$에서 $T_t(x) = z + (1 + \frac{t}{\varepsilon})(x - z)$이므로 $T_t(C(z, \varepsilon)) = C(z, \varepsilon + t)$이다. $B(z, 2\varepsilon)$ 밖에서 $T_t$는 항등함수이므로 $B(z, 2\varepsilon)$과 $\Omega$를 각각 자신 위로 옮긴다. 따라서 $T_t(\Omega_\varepsilon) = \Omega_{\varepsilon + t}$이다.

*공간의 이동.* $T_t$와 그 역함수의 야코비 행렬의 성분은 연속이고 어떤 콤팩트 집합 밖에서 상수이므로 유계이다. [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (2)에 의해 [[change-of-variables-in-l2|당김]] $T_t^*$는 $\mathbf{H}^1(\Omega_{\varepsilon + t})$에서 $\mathbf{H}^1(\Omega_\varepsilon)$으로의 선형 전단사이고 양쪽으로 연속이다. $\varphi \in C_c^1(\Omega)$이면 $\varphi \circ T_t \in C_c^1(\Omega)$이고 거꾸로도 그러하므로, $T_t^*$는 $J_{\Omega_{\varepsilon + t}}\varphi$ 꼴의 원소 전체를 $J_{\Omega_\varepsilon}\varphi$ 꼴의 원소 전체로 옮긴다. 폐포를 취하면 $T_t^*(\mathbf{V}_{\varepsilon + t}) = \mathbf{V}_\varepsilon$이다.

*당긴 문제.* $\delta(t)$와 $A(t)$를 섭동의 행렬식과 계수행렬이라 하고 $v, w \in \mathbf{V}_\varepsilon$에서
$$
\begin{aligned}
a_t(v, w) &= \langle \mathsf{M}_{A(t)}\mathsf{D}v, \mathsf{D}w \rangle, \\
k_t &= (F \circ T_t)\,\delta(t) - F, \\
\ell_t(w) &= \langle \operatorname{res}_{\Omega_\varepsilon}f + J_{\Omega_\varepsilon}k_t, w \rangle
\end{aligned}
$$
로 둔다. 같은 정리의 (3)에 의해 모든 $v, w \in \mathbf{V}_{\varepsilon + t}$에서 $\langle \mathsf{D}v, \mathsf{D}w \rangle = a_t(T_t^*v, T_t^*w)$이다. 또
$$
\langle \operatorname{res}_{\Omega_{\varepsilon + t}}f, w \rangle = \ell_t(T_t^*w)
$$
임을 보이자. 𝐋² 에서의 변수변환의 (2)의 (i)에 의해 왼쪽은 $\langle g_t, T_t^*w \rangle$이다. 여기서
$$
g_t = \mathsf{M}_{\delta(t)}T_t^*(\operatorname{res}_{\Omega_{\varepsilon + t}}f)
$$
이다. 그러므로 $g_t = \operatorname{res}_{\Omega_\varepsilon}f + J_{\Omega_\varepsilon}k_t$이면 된다. $\Omega_\varepsilon$은 두 열린집합 $A = \{x : \varepsilon < \lVert x - z \rVert < \frac{\rho_0}{2}\}$와 $G = \Omega - C(z, 2\varepsilon)$의 합집합이다. $T_t$는 $A$를 $\{x : \varepsilon + t < \lVert x - z \rVert < \frac{\rho_0}{2}\}$로 옮기고 거기서 $f$는 $F$가 주므로, 같은 정리의 (2)의 (iv)에 의해 $\operatorname{res}_Ag_t = J_A((F \circ T_t)\delta(t)) = \operatorname{res}_A(\operatorname{res}_{\Omega_\varepsilon}f + J_{\Omega_\varepsilon}k_t)$이다. $G$에서는 $T_t$가 항등함수이고 $\delta(t) = 1$, $k_t = 0$이므로 $\operatorname{res}_Gg_t = \operatorname{res}_Gf$이다. 𝐋² 에서의 제한과 영 연장의 (4)에 의해 두 원소는 같다.

따라서 $\hat{u}_t = T_t^*u_{\varepsilon + t}$는 모든 $w \in \mathbf{V}_\varepsilon$에서 $a_t(\hat{u}_t, w) = \ell_t(w)$를 만족하고
$$
-\tfrac12\ell_t(\hat{u}_t) = j(\varepsilon + t)
$$
이다.

*미분.* $\mathbf{V}_\varepsilon$에 $\mathbf{H}^1$의 내적을 준다. [[inequalities-outside-a-small-disc|작은 원판 밖의 부등식]]의 (2)에 의해 $a_0(v, v) = \lVert \mathsf{D}v \rVert^2$은 강압적이고 대칭이다. 섭동의 행렬식과 계수행렬의 (3)에 의해 $t$가 $0$에 가까우면 모든 점에서 $\lVert A(t) - I_2 - tA'(0) \rVert_{\mathrm{op}} \le C_Vt^2$인 실수 $C_V$가 있으므로, 유계 함수를 곱하는 작용소의 (5)의 (ii)에 의해 $(a_t)$는 $0$에서 [[differentiable-family-of-weak-problems|고르게 미분가능]]하고 도함수는 $a'(v, w) = \langle \mathsf{M}_{A'(0)}\mathsf{D}v, \mathsf{D}w \rangle$이다. [[derivative-of-a-domain-integral|영역 적분의 미분]]의 (1)을 $F$와 $\Omega_\varepsilon$의 폐포에 쓰면, 모든 양수 $\tau$에 대하여 $t$가 $0$에 가까울 때 $\Omega_\varepsilon$의 모든 점에서 $|k_t - t\operatorname{div}(FV)| \le \tau|t|$이다. $\Omega_\varepsilon \subseteq B(z, R)$이므로 $\mathbf{L}^2$의 노름으로는 차가 $\sqrt{\pi}\,R\,\tau|t|$ 이하이고, $(\ell_t)$도 고르게 미분가능하며 도함수는 $\ell'(w) = \langle J_{\Omega_\varepsilon}\operatorname{div}(f_0V), w \rangle$이다. [[adjoint-state|수반 상태]]의 (5)에 의해 $-\frac12\ell_t(\hat{u}_t) = j(\varepsilon + t)$는 $t = 0$에서 미분가능하고 미분계수는 $\frac12a'(u_\varepsilon, u_\varepsilon) - \ell'(u_\varepsilon)$이다. 이것이 (1)이다.

**2의 증명.** 아래에서 $C_1, C_2, \dots$는 $\varepsilon$에 따르지 않는 실수이다.
$$
\begin{aligned}
A_\varepsilon &= \{x : \varepsilon < \lVert x - z \rVert < 2\varepsilon\}, \\
w(x) &= \langle b, x - z \rangle + K_b(x)
\end{aligned}
$$
라 하자. $K_b$는 [[corrector-for-a-neumann-hole|일차함수의 노이만 보정 함수]]의 것이고 $A_\varepsilon$의 넓이는 $3\pi\varepsilon^2$이다.

*변형장의 크기.* $\Theta(\xi) = \zeta(\xi)\xi$로 두면 $V(x) = \Theta(\varepsilon^{-1}(x - z))$이다. 그래서 모든 점에서 $\lVert V \rVert \le 2$이고 $[DV(x)] = \varepsilon^{-1}[D\Theta(\varepsilon^{-1}(x - z))]$이다. $\Theta$는 $\varepsilon$에 따르지 않으므로
$$
\begin{aligned}
\lVert A'(0) \rVert_{\mathrm{op}} &\le \frac{C_1}{\varepsilon}, \\
|\operatorname{div}(f_0V)| &\le \frac{C_1}{\varepsilon}
\end{aligned}
$$
인 $C_1$이 있다([[operator-norm|선형사상의 연산자 노름]]). 뒤의 것에는 $C(z, \frac{\rho_0}{2})$에서 $f_0$과 $\operatorname{grad} f_0$이 유계라는 것을 썼다.

*고리 위의 해.* [[estimate-of-the-neumann-corrector|보정한 해의 어림]]의 $M_u$, $A_u$, $e_\varepsilon$을 쓴다. $C(z, \frac{\rho_0}{2})$에서는 잘라 낸 보정 함수가 $K_b$이므로, $x \in A_\varepsilon$에서
$$
p(x) = U(x) - U(z) - \langle b, x - z \rangle
$$
로 두면
$$
\begin{aligned}
\operatorname{res}_{A_\varepsilon}u_\varepsilon &= J_{A_\varepsilon}(U(z) + w + p) \\
&\quad + \operatorname{res}_{A_\varepsilon}e_\varepsilon
\end{aligned}
$$
이다. $A_\varepsilon$에서 $\lVert \operatorname{grad} p \rVert \le 2M_u\varepsilon$이고, [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (4)를 $C(z, 2\varepsilon)$에 쓰면 $|p| \le 4M_u\varepsilon^2$이다. 보정한 해의 어림의 (1)에 의해 $\lVert \mathsf{D}e_\varepsilon \rVert \le A_u\varepsilon^2\sqrt\Lambda$이고, 작은 원판 밖의 부등식의 (5)에 의해
$$
\lVert \operatorname{res}_{A_\varepsilon}e_\varepsilon \rVert \le \sqrt{\tfrac32}\,A_u\,\varepsilon^3\Lambda
$$
이다. $\Lambda > \frac12$이고, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (4)에서 $q = 1$로 두면 $\Lambda < \frac{R}{\varepsilon}$이므로 $\varepsilon\sqrt\Lambda \le \sqrt{R\varepsilon} \le R$이다.

*기울기의 항.* $\operatorname{res}_{A_\varepsilon}\mathsf{D}u_\varepsilon = J_{A_\varepsilon}\operatorname{grad} w + d_\varepsilon$으로 쓰면 $\lVert d_\varepsilon \rVert \le 2M_u\varepsilon\sqrt{3\pi}\,\varepsilon + A_u\varepsilon^2\sqrt\Lambda \le C_2\varepsilon^2\sqrt\Lambda$이다. 일차함수의 노이만 보정 함수의 (1)에 의해 $A_\varepsilon$에서 $\lVert \operatorname{grad} w \rVert \le 2\lVert b \rVert$이므로 $\lVert J_{A_\varepsilon}\operatorname{grad} w \rVert \le 2\sqrt{3\pi}\,\lVert b \rVert\varepsilon$이다. $A'(0)$은 대칭행렬이므로
$$
\begin{aligned}
&\Bigl| \tfrac12\langle \mathsf{M}_{A'(0)}\mathsf{D}u_\varepsilon, \mathsf{D}u_\varepsilon \rangle \\
&\qquad - \tfrac12\int_{A_\varepsilon} \langle A'(0)\operatorname{grad} w, \operatorname{grad} w \rangle \Bigr| \\
&\quad \le \frac{C_1}{2\varepsilon}\bigl(4\sqrt{3\pi}\,\lVert b \rVert\varepsilon\lVert d_\varepsilon \rVert + \lVert d_\varepsilon \rVert^2\bigr) \\
&\quad \le C_3\varepsilon^2\sqrt\Lambda
\end{aligned}
$$
이다. 마지막에 $\varepsilon\sqrt\Lambda \le R$을 썼다.

$w$는 $\mathbb{R}^2 - \{z\}$에서 조화함수이므로 [[hadamard-formula|아다마르 공식]]의 (3)을 하중이 $0$인 경우로 쓰면, $\frac12\langle A'(0)\operatorname{grad} w, \operatorname{grad} w \rangle$는 벡터장
$$
\begin{aligned}
W = {}&\tfrac12\lVert \operatorname{grad} w \rVert^2\,V \\
&- \langle V, \operatorname{grad} w \rangle\operatorname{grad} w
\end{aligned}
$$
의 발산이다. $\lVert x - z \rVert = 2\varepsilon$이면 $V(x)$는 영벡터이므로 $W(x)$도 그렇다. $x = z + \varepsilon\,y(\theta)$이면 $V(x) = y(\theta)$이고, 일차함수의 노이만 보정 함수의 (2)에 의해 $\langle \operatorname{grad} w(x), y(\theta) \rangle = 0$이므로 $\langle W(x), y(\theta) \rangle = \frac12\lVert \operatorname{grad} w(x) \rVert^2$이다. 이 점에서
$$
\begin{aligned}
\operatorname{grad} w(x) &= 2b - 2\langle b, y(\theta) \rangle y(\theta), \\
\lVert \operatorname{grad} w(x) \rVert^2 &= 4\lVert b \rVert^2 \\
&\quad - 4\langle b, y(\theta) \rangle^2
\end{aligned}
$$
이고, $\int_0^{2\pi} \langle b, y(\theta) \rangle^2\,d\theta = \pi\lVert b \rVert^2$이다. [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (2)에 의해
$$
\begin{aligned}
&\tfrac12\int_{A_\varepsilon} \langle A'(0)\operatorname{grad} w, \operatorname{grad} w \rangle \\
&\quad = -\varepsilon\int_0^{2\pi} 2\bigl(\lVert b \rVert^2 \\
&\qquad\qquad - \langle b, y(\theta) \rangle^2\bigr)\,d\theta \\
&\quad = -2\pi\varepsilon\lVert b \rVert^2
\end{aligned}
$$
이다.

*하중의 항.* $J_{A_\varepsilon}\operatorname{div}(f_0V)$의 노름은 $C_1\sqrt{3\pi}$ 이하이므로, 이것과 $\operatorname{res}_{A_\varepsilon}e_\varepsilon$의 내적의 절댓값은 $C_4\varepsilon^3\Lambda \le C_4R\,\varepsilon^2\sqrt\Lambda$ 이하이다. $A_\varepsilon$에서 $|w + p| \le 3\lVert b \rVert\varepsilon + 4M_u\varepsilon^2$이므로 $\int_{A_\varepsilon} \operatorname{div}(f_0V)(w + p)$의 절댓값은 $C_5\varepsilon^2$ 이하이다. 남은 항은 같은 발산 정리에 의해
$$
\begin{aligned}
&U(z)\int_{A_\varepsilon} \operatorname{div}(f_0V) \\
&\quad = -\varepsilon\,U(z)\int_0^{2\pi} f_0(z + \varepsilon\,y(\theta))\,d\theta
\end{aligned}
$$
이고, $f_0$이 연속미분가능하므로 이것은 $-2\pi\varepsilon f_0(z)U(z)$와 $C_6\varepsilon^2$ 이하만큼 다르다. 따라서 $\langle J_{\Omega_\varepsilon}\operatorname{div}(f_0V), u_\varepsilon \rangle$는 $-2\pi\varepsilon f_0(z)U(z)$와 $\varepsilon^2\sqrt\Lambda$의 상수배 이하만큼 다르다. 두 항을 (1)에 넣으면 (2)이다.

**3의 증명.** $B(z, \varepsilon)$의 몫을 나누면
$$
\begin{aligned}
&-2\bigl(j(\varepsilon) - j(0)\bigr) \\
&\quad = \langle \operatorname{res}_{\Omega_\varepsilon}f, u_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}u \rangle \\
&\qquad - \int_{C(z, \varepsilon)} f_0U
\end{aligned}
$$
이다. 보정한 해의 어림의 (2)에 의해 첫 항은 $\varepsilon^2\sqrt\Lambda$의 상수배 이하이고 둘째 항은 $\varepsilon^2$의 상수배 이하이므로 $j$는 $0$에서 연속이다.

$0 < \varepsilon < \frac{\rho_0}{4}$라 하고 $D = -\lVert b \rVert^2 + f_0(z)U(z)$로 쓰자. $\rho\sqrt{\ln(R/\rho)}$의 제곱 $\rho^2\ln(R/\rho)$의 도함수는 $\rho(2\ln(R/\rho) - 1)$이고 $0 < \rho \le \varepsilon$에서 $\ln(R/\rho) > \frac12$이므로, $\rho\sqrt{\ln(R/\rho)}$는 이 범위에서 단조증가이다. 그래서 (2)에 의해 $0 < \rho < \varepsilon$인 모든 $\rho$에서
$$
\begin{aligned}
\Bigl| \frac{j'(\rho)}{2\pi\rho} - D \Bigr| &\le \frac{C}{2\pi}\rho\sqrt{\ln\frac{R}{\rho}} \\
&\le \frac{C}{2\pi}\varepsilon\sqrt\Lambda
\end{aligned}
$$
이다. [[topological-derivative-as-a-limit-of-shape-derivatives|모양 미분의 극한으로 본 위상미분]]의 (3)을 구간 $[0, \varepsilon]$과 $s(\rho) = \pi\rho^2$에 쓰면 $|j(\varepsilon) - j(0) - \pi\varepsilon^2D| \le \frac{C}{2\pi}\varepsilon\sqrt\Lambda \cdot \pi\varepsilon^2$이다. 이것을 $\pi\varepsilon^2$으로 나눈 것은 $0^+$에서 $0$으로 가므로 $D$가 첫 계수이다.
:::

## 예시와 반례

:::example[동심원 구멍에서의 확인]
$\Omega = B((0, 0), R)$, $f = J_\Omega1$이고 구멍이 가운데에 있으면 $j(\varepsilon) = -\frac12C_\varepsilon$이고 $C_\varepsilon$은 [[radial-neumann-hole|동심원 노이만 구멍]]의 (3)에 있습니다. 미분하면
$$
\begin{aligned}
j'(\varepsilon) = {}&\frac{\pi R^2}{2}\varepsilon - \pi\varepsilon^3\ln\frac{R}{\varepsilon} \\
&- \frac{\pi}{2}\varepsilon^3
\end{aligned}
$$
입니다. 가운데에서 $b = (0, 0)$이고 $f_0U = \frac{R^2}{4}$이므로 (2)의 어림값 $2\pi\varepsilon \cdot \frac{R^2}{4}$은 첫 항과 같습니다. $R = 1$, $\varepsilon = 0.1$에서 (1)의 오른쪽을 수치로 적분하면 약 $0.148275$이고, 위의 식의 값과 맞습니다.
:::

:::example[하중이 구멍 가까이에 없을 때]
$O$에서 $f_0 = 0$이면 (1)의 둘째 항이 없어지고, (2)의 어림값은 $-2\pi\varepsilon\lVert b \rVert^2$입니다. $b \ne (0, 0)$이면 충분히 작은 구멍을 키울 때 에너지는 줄어듭니다. $b = (0, 0)$이면 어림값이 $0$이므로 (2)는 $|j'(\varepsilon)| \le C\varepsilon^2\sqrt\Lambda$라고만 말합니다.
:::

:::counterexample[하나의 변형장으로 모든 반지름을 다루기]
변형장 $V$를 $\varepsilon$과 관계없이 하나로 고정하고 $\varepsilon \to 0$으로 보낼 수는 없습니다. $V$가 연속이고 구멍의 원의 모든 점 $z + \varepsilon\,y(\theta)$에서 $V = y(\theta)$라는 것이 모든 작은 $\varepsilon$에서 성립하면, $V(z)$는 모든 $y(\theta)$와 같아야 하기 때문입니다. 그래서 $V$는 $\varepsilon$에 따라 바뀌고, $DV$의 크기는 $\frac1\varepsilon$ 이상입니다.
:::

## 확인 질문

:::check[(1)의 두 항은 왜 고리 $\varepsilon < \lVert x - z \rVert < 2\varepsilon$ 위의 값으로만 정해지는가? 그 가운데 안쪽 절반에서는 어떻게 되는가?]
$V$가 $B(z, 2\varepsilon)$ 밖에서 영벡터이므로 $A'(0)$과 $\operatorname{div}(f_0V)$도 거기서 $0$입니다. $\lVert x - z \rVert < \frac{3\varepsilon}{2}$에서는 $[DV] = \varepsilon^{-1}I_2$이므로 $A'(0) = (2 - 1 - 1)\varepsilon^{-1}I_2$가 영행렬입니다. 거기서는 하중의 항만 남습니다.
:::

:::check[(2)에서 $f_0(z)U(z) > \lVert b \rVert^2$이면 충분히 작은 구멍을 키울 때 에너지는 어떻게 되는가?]
늘어납니다. $j'(\varepsilon)$을 $2\pi\varepsilon$으로 나눈 것이 양수 $f_0(z)U(z) - \lVert b \rVert^2$으로 가므로 충분히 작은 $\varepsilon$에서 $j'(\varepsilon) > 0$입니다. 에너지의 $-2$배인 컴플라이언스는 줄어듭니다.
:::
