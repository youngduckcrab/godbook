---
title: 전도율이 다른 원판에서 보정한 해의 어림
title_en: Estimate for the Corrected Solution with an Inclusion
aliases: [보정한 해의 어림, 포함물의 해의 전개, 원판 안의 기울기, estimate for an inclusion, expansion of the solution near an inclusion]
kind: theorem
field: partial-differential-equations
msc: ["35B25", "35B40", "35J25"]
level: undergrad
summary: "작은 원판의 전도율을 k로 바꾼 해는, 처음 해에 잘라 낸 보정 함수를 더한 것과 거의 같다. 남는 오차의 기울기는 반지름의 제곱의 상수배 이하이다. 그래서 원판 안의 기울기는 처음 기울기의 2/(1+k) 배에 가까워진다."
requires: [conductivity-inclusion-problem, disc-in-a-uniform-field, weak-solutions-near-smooth-data, second-partial-derivatives, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, mean-value-inequality, heine-borel-in-rn, poincare-friedrichs-inequality, area-of-a-disc]
proof: full
sources:
  - ref: sturm-topological-sensitivities
    loc: "4.3절, Lemma 4.4, 식 (4.15) (p.11), Lemma 4.5 의 (ii) (p.12), 1절, 식 (1.2) (p.2)"
    checked: original
    note: "출처의 (4.15)는 보정하지 않은 차의 노름이 반지름의 d/2 제곱의 상수배 이하라는 것이고, d = 2 이면 이 항목의 (4)의 첫 식에 해당한다. 식 (1.2)는 보정항을 쓰는 해의 전개의 일반적인 꼴이다. 출처는 그 전개를 증명하지 않고 배율을 바꾼 수반 상태의 약한 수렴을 쓴다."
  - ref: ammari-kang-voltage-potential-expansions
    loc: "1절, Theorem 1.1 (pp.2–3)"
    checked: original
    note: "바깥 경계 위에서 해를 점마다 전개하는 정리이고 모든 차수의 항을 준다. 이 항목은 영역 전체에서 기울기의 𝐋² 노름으로 첫 항까지만 어림한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
기호는 [[conductivity-inclusion-problem|전도율이 다른 원판의 문제]]와 [[disc-in-a-uniform-field|고른 장 속의 원판]]의 것이다. 곧 $k > 0$, $m = \frac{1 - k}{1 + k}$, $k_* = \min(1, k)$이고 $u$, $u_\varepsilon$은 처음 문제와 바꾼 문제의 약한 해, $Y_b$는 잘라 낸 보정 함수가 주는 원소이다. $0 < \varepsilon \le \frac{\rho_0}{2}$라 하자. $\mathcal{R}^2$은 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $J_V$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]]의 것이다.

**중심 가까이에서 매끄러운 하중.** $V = B(z, \rho_0)$이라 하자. 두 번 연속미분가능한 $f_0 \in \mathcal{R}^2(V)$가 있어 $\operatorname{res}_Vf = J_Vf_0$일 때 $f$가 **$z$ 가까이에서 매끄럽다**고 하자. 더 작은 원판에서만 그런 함수가 있으면 처음부터 $\rho_0$을 줄여 쓴다. 이때 [[weak-solutions-near-smooth-data|오른쪽 변이 매끄러운 곳의 약한 해]]의 (2)에 의해, $V$에서 $-\operatorname{lap} U = f_0$이고 $\operatorname{res}_Vu = J_VU$이며 $j = 1, 2$에서 $\operatorname{res}_V(\mathsf{D}_ju) = J_V(\partial_jU)$인 두 번 연속미분가능한 함수 $U \in \mathcal{R}^2(V)$가 하나 정해진다. $U$를 **$z$ 가까이에서 $u$를 주는 함수**라 한다. $V$의 점 $x$에서 $\operatorname{grad} u(x)$는 $\operatorname{grad} U(x)$를 뜻한다.

$f$가 $z$ 가까이에서 매끄럽다고 하고 $b = \operatorname{grad} u(z)$로 쓰자. $e_\varepsilon \in \mathbf{H}^1_0(\Omega)$를
$$
u_\varepsilon = u + m\,Y_b + e_\varepsilon
$$
으로 정한다. $C$, $C'$, $C''$, $C'''$은 $\varepsilon$에 관계없는 실수이고 $k$, $\Omega$, $z$, $\rho_0$, $\eta$, $f$에는 의존해도 된다.

1. (남은 항의 방정식) 모든 $v \in \mathbf{H}^1_0(\Omega)$에서
   $$
   \begin{aligned}
   &a_\varepsilon(v, e_\varepsilon) \\
   &\ = (1 - k) \\
   &\quad \cdot \langle \operatorname{res}_\varepsilon\mathsf{D}v, \operatorname{res}_\varepsilon\mathsf{D}u - J_{B_\varepsilon}b \rangle \\
   &\qquad - m\langle v, G_b \rangle
   \end{aligned}
   $$
   이다.
2. (남은 항의 크기) $\lVert \mathsf{D}e_\varepsilon \rVert \le C\varepsilon^2$인 $C$가 있다. $C(z, \frac{\rho_0}{2})$의 모든 점 $x$에서 $\lVert \operatorname{grad} u(x) - b \rVert \le M\lVert x - z \rVert$인 실수 $M$이 있고, $\Omega$가 어떤 $j$에서 $\alpha < x_j < \alpha + d$인 점들로 이루어지면
   $$
   \begin{aligned}
   C = \frac{1}{k_*}\Bigl(&|1 - k|\sqrt{\pi}\,M \\
   &+ \frac{d}{\pi}\,|m|\,C_1\lVert b \rVert\Bigr)
   \end{aligned}
   $$
   로 둘 수 있다. $C_1$은 고른 장 속의 원판의 (4)의 것이다.
3. (원판 안의 기울기)
   $$
   \Bigl\lVert \operatorname{res}_\varepsilon\mathsf{D}u_\varepsilon - J_{B_\varepsilon}\frac{2}{1 + k}b \Bigr\rVert \le C'\varepsilon^2
   $$
   인 $C'$이 있다. 따라서 $j = 1, 2$에서 $\mathsf{D}_ju_\varepsilon$의 $B_\varepsilon$ 위의 평균 $\frac{1}{\pi\varepsilon^2}\langle \operatorname{res}_{B_\varepsilon}\mathsf{D}_ju_\varepsilon, J_{B_\varepsilon}1 \rangle$은 $\varepsilon \to 0$일 때 $\frac{2}{1 + k}b_j$로 수렴한다.
4. (보정하지 않은 차의 크기) $\lVert \mathsf{D}(u_\varepsilon - u) \rVert \le C''\varepsilon$이고 $\lVert u_\varepsilon - u \rVert^2 \le C'''\varepsilon^3$인 $C''$, $C'''$이 있다. 또
   $$
   \begin{aligned}
   &\lim_{\varepsilon \to 0^+} \frac{1}{\varepsilon}\lVert \mathsf{D}(u_\varepsilon - u) \rVert \\
   &\quad = \sqrt{2\pi}\,|m|\,\lVert b \rVert
   \end{aligned}
   $$
   이다.
:::

:::english
The notation is that of the entries on the problem with a disc of different conductivity and on a disc in a uniform field. That is, $k > 0$, $m = \frac{1 - k}{1 + k}$, $k_* = \min(1, k)$, the elements $u$ and $u_\varepsilon$ are the weak solutions of the original and of the changed problem, and $Y_b$ is the element given by the corrector cut off. Let $0 < \varepsilon \le \frac{\rho_0}{2}$. The set $\mathcal{R}^2$ is as in the entry on square-integrable functions on an open set, $J_V$ as in the entry on the $\mathbf{L}^2$ space of an open set, $\operatorname{res}_V$ as in the entry on restriction and extension by zero, and twice continuously differentiable is as in the entry on second partial derivatives.

**Loads that are smooth near the centre.** Let $V = B(z, \rho_0)$. We say that $f$ is **smooth near $z$** if there is a twice continuously differentiable $f_0 \in \mathcal{R}^2(V)$ with $\operatorname{res}_Vf = J_Vf_0$. If there is such a function only on a smaller disc, we take a smaller $\rho_0$ from the start. In this case, by (2) of the entry on weak solutions where the right-hand side is smooth, there is exactly one twice continuously differentiable function $U \in \mathcal{R}^2(V)$ with $-\operatorname{lap} U = f_0$ on $V$, $\operatorname{res}_Vu = J_VU$ and $\operatorname{res}_V(\mathsf{D}_ju) = J_V(\partial_jU)$ for $j = 1, 2$. We call $U$ the **function that gives $u$ near $z$**. At points $x$ of $V$, $\operatorname{grad} u(x)$ means $\operatorname{grad} U(x)$.

Let $f$ be smooth near $z$ and write $b = \operatorname{grad} u(z)$. Define $e_\varepsilon \in \mathbf{H}^1_0(\Omega)$ by
$$
u_\varepsilon = u + m\,Y_b + e_\varepsilon.
$$
The numbers $C$, $C'$, $C''$, $C'''$ are real and do not depend on $\varepsilon$; they may depend on $k$, $\Omega$, $z$, $\rho_0$, $\eta$ and $f$.

1. (Equation for the remaining term) For all $v \in \mathbf{H}^1_0(\Omega)$
   $$
   \begin{aligned}
   &a_\varepsilon(v, e_\varepsilon) \\
   &\ = (1 - k) \\
   &\quad \cdot \langle \operatorname{res}_\varepsilon\mathsf{D}v, \operatorname{res}_\varepsilon\mathsf{D}u - J_{B_\varepsilon}b \rangle \\
   &\qquad - m\langle v, G_b \rangle.
   \end{aligned}
   $$
2. (Size of the remaining term) There is $C$ with $\lVert \mathsf{D}e_\varepsilon \rVert \le C\varepsilon^2$. There is a real number $M$ with $\lVert \operatorname{grad} u(x) - b \rVert \le M\lVert x - z \rVert$ at all points $x$ of $C(z, \frac{\rho_0}{2})$, and if for some $j$ all points of $\Omega$ satisfy $\alpha < x_j < \alpha + d$, then one can take
   $$
   \begin{aligned}
   C = \frac{1}{k_*}\Bigl(&|1 - k|\sqrt{\pi}\,M \\
   &+ \frac{d}{\pi}\,|m|\,C_1\lVert b \rVert\Bigr).
   \end{aligned}
   $$
   Here $C_1$ is the number in (4) of the entry on a disc in a uniform field.
3. (The gradient inside the disc) There is $C'$ with
   $$
   \Bigl\lVert \operatorname{res}_\varepsilon\mathsf{D}u_\varepsilon - J_{B_\varepsilon}\frac{2}{1 + k}b \Bigr\rVert \le C'\varepsilon^2.
   $$
   Hence for $j = 1, 2$ the mean $\frac{1}{\pi\varepsilon^2}\langle \operatorname{res}_{B_\varepsilon}\mathsf{D}_ju_\varepsilon, J_{B_\varepsilon}1 \rangle$ of $\mathsf{D}_ju_\varepsilon$ over $B_\varepsilon$ converges to $\frac{2}{1 + k}b_j$ as $\varepsilon \to 0$.
4. (Size of the uncorrected difference) There are $C''$ and $C'''$ with $\lVert \mathsf{D}(u_\varepsilon - u) \rVert \le C''\varepsilon$ and $\lVert u_\varepsilon - u \rVert^2 \le C'''\varepsilon^3$. Moreover
   $$
   \begin{aligned}
   &\lim_{\varepsilon \to 0^+} \frac{1}{\varepsilon}\lVert \mathsf{D}(u_\varepsilon - u) \rVert \\
   &\quad = \sqrt{2\pi}\,|m|\,\lVert b \rVert.
   \end{aligned}
   $$
:::

## 직관

원판이 아주 작으면 그 둘레에서 처음 해의 그래프는 거의 평면입니다. 그러므로 원판은 거의 고른 장 속에 놓인 것과 같고, 바뀐 해는 처음 해에 고른 장의 보정 함수를 더한 것과 비슷하리라고 짐작할 수 있습니다. 이 항목은 그 짐작이 얼마나 정확한지를 잽니다.

틀리는 까닭은 둘입니다. 그래프가 정확히 평면은 아니라는 것과, 보정 함수를 먼 곳에서 잘라 냈다는 것입니다. 첫째는 원판 안에서 반지름의 상수배만큼 어긋나고 원판의 넓이도 작으므로 기울기의 노름으로 $\varepsilon^2$의 상수배 이하가 됩니다. 둘째도 보정 함수가 먼 곳에서 $\varepsilon^2$의 크기이므로 마찬가지입니다.

보정항의 기울기의 크기는 $\varepsilon$의 상수배입니다. $k \ne 1$이고 $\operatorname{grad} u(z) \ne 0$이면 (4)의 극한이 양수이므로, 보정항을 빼고는 $\varepsilon^2$의 어림을 얻을 수 없습니다.

## 증명

:::idea
(1)은 해의 차의 방정식에서 보정 함수의 등식을 빼면 나온다. $m(1 + k) = 1 - k$라서 고른 장의 부분이 지워진다. 여기에 $v = e_\varepsilon$을 넣는다.
:::

:::hint
$\lVert \operatorname{res}_\varepsilon\mathsf{D}u - J_{B_\varepsilon}b \rVert$는 $B_\varepsilon$에서 $M\varepsilon$ 이하인 함수의 노름이다.
:::

:::hint
(3)에서는 $b + mb = \frac{2}{1 + k}b$이다.
:::

:::proof
**(1).** 전도율이 다른 원판의 문제의 (2)에 의해 $a_\varepsilon(v, u_\varepsilon - u) = (1 - k)\langle \operatorname{res}_\varepsilon\mathsf{D}v, \operatorname{res}_\varepsilon\mathsf{D}u \rangle$이다. 고른 장 속의 원판의 (4)에 $m$을 곱하면 $m(1 + k) = 1 - k$이므로
$$
\begin{aligned}
&a_\varepsilon(v, m\,Y_b) \\
&\quad = (1 - k)\langle \operatorname{res}_\varepsilon\mathsf{D}v, J_{B_\varepsilon}b \rangle \\
&\qquad + m\langle v, G_b \rangle
\end{aligned}
$$
이다. 앞의 식에서 뺀다.

**(2).** $U$가 두 번 연속미분가능하므로 $\operatorname{grad} U : V \to \mathbb{R}^2$은 연속미분가능하고, 그 전미분의 연산자 노름은 콤팩트 집합 $C(z, \frac{\rho_0}{2})$([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]])에서 유계이다. 그 한계를 $M$이라 하면 [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (4)에 의해 $\lVert \operatorname{grad} u(x) - b \rVert \le M\lVert x - z \rVert$이다. $B_\varepsilon$에서 이 값은 $M\varepsilon$ 이하이고 $B_\varepsilon$의 넓이는 $\pi\varepsilon^2$이므로([[area-of-a-disc|원판의 넓이]]의 (3))
$$
\lVert \operatorname{res}_\varepsilon\mathsf{D}u - J_{B_\varepsilon}b \rVert \le \sqrt{\pi}\,M\varepsilon^2
$$
이다. 이 식을 (가)라 하자. (1)에 $v = e_\varepsilon$을 넣고, 전도율이 다른 원판의 문제의 (1)과 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (1)에서 얻는 $\lVert e_\varepsilon \rVert \le \frac{d}{\pi}\lVert \mathsf{D}e_\varepsilon \rVert$를 쓰면
$$
\begin{aligned}
&k_*\lVert \mathsf{D}e_\varepsilon \rVert^2 \\
&\quad \le |1 - k|\sqrt{\pi}\,M\varepsilon^2\lVert \mathsf{D}e_\varepsilon \rVert \\
&\qquad + |m|\,\frac{d}{\pi}\,C_1\lVert b \rVert\varepsilon^2\lVert \mathsf{D}e_\varepsilon \rVert
\end{aligned}
$$
이다. $\mathsf{D}e_\varepsilon = 0$이면 더 보일 것이 없고, 아니면 나눈다.

**(3).** 고른 장 속의 원판의 (3)에 의해 $\operatorname{res}_\varepsilon\mathsf{D}Y_b = J_{B_\varepsilon}b$이고 $1 + m = \frac{2}{1 + k}$이므로
$$
\begin{aligned}
&\operatorname{res}_\varepsilon\mathsf{D}u_\varepsilon - J_{B_\varepsilon}\tfrac{2}{1 + k}b \\
&\quad = (\operatorname{res}_\varepsilon\mathsf{D}u - J_{B_\varepsilon}b) + \operatorname{res}_\varepsilon\mathsf{D}e_\varepsilon
\end{aligned}
$$
이다. (가)와 (2)에 의해 $C' = \sqrt{\pi}\,M + C$로 둘 수 있다. $\lVert J_{B_\varepsilon}1 \rVert = \sqrt{\pi}\,\varepsilon$이므로 평균과 $\frac{2}{1 + k}b_j$의 차의 절댓값은 $\frac{1}{\pi\varepsilon^2}C'\varepsilon^2\sqrt{\pi}\,\varepsilon$ 이하이고 $0$으로 간다.

**(4).** $u_\varepsilon - u = m\,Y_b + e_\varepsilon$이다. 고른 장 속의 원판의 (5)에 의해 $\lVert \mathsf{D}Y_b \rVert^2 = a(Y_b, Y_b)$와 $2\pi\varepsilon^2\lVert b \rVert^2$의 차는 $\varepsilon^3$의 상수배 이하이므로, $\varepsilon \to 0$일 때 $\frac{1}{\varepsilon}\lVert \mathsf{D}Y_b \rVert$는 $\sqrt{2\pi}\,\lVert b \rVert$로 수렴한다. $\frac{1}{\varepsilon}\lVert \mathsf{D}e_\varepsilon \rVert \le C\varepsilon$은 $0$으로 가므로 극한의 식이 성립한다. $\varepsilon \le \frac{\rho_0}{2}$에서 같은 두 어림을 쓰면 $C''$을 얻는다. 또
$$
\begin{aligned}
&\lVert u_\varepsilon - u \rVert^2 \\
&\quad \le 2m^2\lVert Y_b \rVert^2 + 2\lVert e_\varepsilon \rVert^2
\end{aligned}
$$
이고, 첫째 항은 고른 장 속의 원판의 (3)에 의해, 둘째 항은 $\lVert e_\varepsilon \rVert \le \frac{d}{\pi}C\varepsilon^2$과 $\varepsilon^4 \le \frac{\rho_0}{2}\varepsilon^3$에 의해 $\varepsilon^3$의 상수배 이하이다.
:::

## 예시와 반례

:::example[가운데에서 기울기가 $0$이 아닌 원판]
$\Omega = B(0, 1)$, $z = 0$이고 $r = \lVert x \rVert$로 씁시다. $f$가 함수 $8x_1$로 주어지면 $u$를 주는 함수는 $(1 - r^2)x_1$이고 $b = (1, 0)$입니다. 바뀐 해는 다음 함수가 줍니다.
$$
\begin{aligned}
&(r \le \varepsilon) \quad \Bigl(D - \frac{r^2}{k}\Bigr)x_1, \\
&(r > \varepsilon) \\
&\quad \Bigl(1 - E - r^2 + \frac{E}{r^2}\Bigr)x_1, \\
&D = \frac{2 + \frac{1 - k}{k}\varepsilon^2(1 + \varepsilon^2)}{(1 + k) + (1 - k)\varepsilon^2}, \\
&E = \frac{\varepsilon^2(1 - kD)}{1 + \varepsilon^2}
\end{aligned}
$$
두 식은 $r = \varepsilon$에서 같고, 각 쪽의 방정식과 맞닿은 면의 조건을 만족합니다. 가운데에서의 기울기는 $(D, 0)$이고, $\varepsilon \to 0$일 때 $D$는 $\frac{2}{1 + k}$로 갑니다. $E$를 $\varepsilon^2$으로 나눈 것은 $1 - \frac{2k}{1 + k} = m$으로 갑니다. 정리의 보정항 $m\,T_b$의 바깥쪽 식과 맞습니다.
:::

:::counterexample[보정항 없이 $\varepsilon^2$의 어림을 기대하기]
앞의 예에서 $k = 3$이라 합시다. $m = -\frac{1}{2}$이므로 (4)에 의해 $\frac{1}{\varepsilon}\lVert \mathsf{D}(u_\varepsilon - u) \rVert$는 $\frac{1}{2}\sqrt{2\pi}$로 수렴합니다. 그러므로 $\lVert \mathsf{D}(u_\varepsilon - u) \rVert \le C\varepsilon^2$이 모든 작은 $\varepsilon$에서 성립하는 $C$는 없습니다.
:::

## 확인 질문

:::check[$\operatorname{grad} u(z) = 0$이면 정리는 무엇을 말하는가?]
$b = 0$이므로 $Y_b = 0$이고 $u_\varepsilon - u = e_\varepsilon$입니다. 보정하지 않은 차가 이미 $\lVert \mathsf{D}(u_\varepsilon - u) \rVert \le C\varepsilon^2$을 만족합니다. 이때 $C = \frac{|1 - k|}{k_*}\sqrt{\pi}\,M$으로 둘 수 있습니다.
:::

:::check[$k$를 $0$으로 보내면서 (2)의 상수 하나를 모든 $k$에 쓸 수 있는가?]
(2)의 식으로는 그럴 수 없습니다. $k_* = \min(1, k)$가 분모에 있어서 $M > 0$이거나 $b \ne 0$이면 적힌 $C$는 끝없이 커집니다. 이 정리는 $k$를 먼저 정하고 $\varepsilon$을 줄이는 정리입니다.
:::
