---
title: 보정한 해의 어림
title_en: Estimates for the Corrected Solution
aliases: [노이만 구멍의 해의 근사, 구멍 난 영역의 해의 전개, 보정 함수의 오차, estimate for the corrected solution, error of the Neumann corrector]
kind: theorem
field: partial-differential-equations
msc: ["35B25", "35J25", "35B45"]
level: undergrad
summary: "작은 노이만 구멍을 낸 푸아송 문제의 해는 구멍이 없는 해에 잘라 낸 보정 함수를 더한 것과 거의 같다. 나머지의 기울기의 노름이 ε²√ln(R/ε) 의 상수배 이하라는 것을 상수까지 적어 증명하고, 구멍이 없는 해와의 차의 노름과 에너지의 크기를 구한다."
requires: [function-space-with-a-hole, inequalities-outside-a-small-disc, corrector-for-a-neumann-hole, l2-space-of-an-open-set, square-integrable-functions-on-an-open-set, restriction-and-zero-extension-in-l2, weak-solution-of-the-dirichlet-problem, poisson-problem-with-a-neumann-hole, mean-value-inequality]
proof: full
sources:
  - ref: felli-liverani-ognibene-neumann-small-holes
    loc: "6절, 보조정리 6.8 의 증명, 식 (6.24), (6.26) (pp.32–33)"
    checked: original
    note: "출처는 −Δ + 1 과 고유함수에 대하여, 원 위의 자료를 동차 다항식의 처음 두 항으로 바꾼 오차를 원 위의 자취의 어림으로 구하고((6.24)), 첫 항만 썼을 때의 차의 크기를 (6.26)에 적는다. 이 항목은 바깥 경계에서 0 인 푸아송 문제에서 첫 항만 보정하고, 잘라 낸 보정 함수의 오차까지 넣어 상수를 적는다."
  - ref: sturm-topological-sensitivities
    loc: "5.3절, 보조정리 5.1, 식 (5.11) (pp.22–23)"
    checked: original
    note: "바깥 경계에서 0 인 반선형 문제에서 보정하지 않은 차의 𝐇¹ 노름이 반지름의 d/2 제곱의 상수배 이하라는 어림이다. 구멍 안으로 늘인 해에 대한 것이다. d = 2 이면 이 항목의 (3)의 마지막 부등식과 같은 차수이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$, $z$, $\rho_0$, $R$, $\varepsilon$, $\Omega_\varepsilon$, $\mathbf{V}_\varepsilon$은 [[function-space-with-a-hole|구멍 바깥의 함수공간]], $y(\theta)$와 $\Lambda = \ln\frac{R}{\varepsilon}$은 [[inequalities-outside-a-small-disc|작은 원판 밖의 부등식]], $Z_b$와 $C_\eta$는 [[corrector-for-a-neumann-hole|일차함수의 노이만 보정 함수]]의 것이다. $J_V$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathcal{R}^2(V)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 것이다.

$V$는 $C(z, \rho_0) \subseteq V \subseteq \Omega$인 열린집합이고, $f \in \mathbf{L}^2(\Omega)$는 두 번 연속미분가능한 $f_0 \in \mathcal{R}^2(V)$에 대하여 $\operatorname{res}_Vf = J_Vf_0$이라 하자. $V$ 밖에서 $f$에는 더 가정하지 않는다. $u \in \mathbf{H}^1_0(\Omega)$는 $\Omega$에서 $-\operatorname{lap} u = f$의 [[weak-solution-of-the-dirichlet-problem|약한 해]], $U : V \to \mathbb{R}$는 $\operatorname{res}_Vu = J_VU$인 두 번 연속미분가능한 함수, $u_\varepsilon \in \mathbf{V}_\varepsilon$은 [[poisson-problem-with-a-neumann-hole|노이만 구멍의 푸아송 문제]]의 해이다.
$$
b = \operatorname{grad} U(z)
$$
로 쓴다. 실수 $M_u \ge 0$은 모든 $x \in C(z, \frac{\rho_0}{2})$에서
$$
\begin{aligned}
&\lVert \operatorname{grad} U(x) - b \rVert \\
&\quad \le M_u\lVert x - z \rVert
\end{aligned}
$$
인 수이다. 이런 수는 있다.
$$
A_u = \sqrt{2\pi}\,M_u + R\,C_\eta\lVert b \rVert
$$
로 두고, 나머지 $e_\varepsilon \in \mathbf{V}_\varepsilon$을
$$
u_\varepsilon = \operatorname{res}_{\Omega_\varepsilon}u + Z_b + e_\varepsilon
$$
으로 정한다. $M_u$와 $A_u$는 $\varepsilon$에 따르지 않는다.

1. (나머지)
   $$
   \lVert \mathsf{D}e_\varepsilon \rVert \le A_u\,\varepsilon^2\sqrt{\Lambda}
   $$
   이다.
2. (차의 노름)
   $$
   \begin{aligned}
   &\lVert u_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}u \rVert \\
   &\quad \le \Bigl(\sqrt{\pi}\,\lVert b \rVert + \frac{R}{2}A_u\Bigr)\varepsilon^2\sqrt{\Lambda}
   \end{aligned}
   $$
   이다.
3. (차의 에너지)
   $$
   \lim_{\varepsilon \to 0^+} \frac{\lVert \mathsf{D}(u_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}u) \rVert^2}{\pi\varepsilon^2} = \lVert b \rVert^2
   $$
   이다. 또 $\varepsilon$에 따르지 않는 실수 $A'$이 있어 $0 < \varepsilon \le \frac{\rho_0}{2}$인 모든 $\varepsilon$에서 $\lVert \mathsf{D}(u_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}u) \rVert \le A'\varepsilon$이다.
4. (기울기가 $0$인 자리) $b = 0$이면 $Z_b = 0$이고
   $$
   \begin{aligned}
   &\lVert \mathsf{D}(u_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}u) \rVert \\
   &\quad \le \sqrt{2\pi}\,M_u\,\varepsilon^2\sqrt{\Lambda}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $\Omega$, $z$, $\rho_0$, $R$, $\varepsilon$, $\Omega_\varepsilon$ and $\mathbf{V}_\varepsilon$ be as in the entry on the function space outside a hole, $y(\theta)$ and $\Lambda = \ln\frac{R}{\varepsilon}$ as in the entry on inequalities outside a small disc, and $Z_b$ and $C_\eta$ as in the entry on the Neumann corrector of a linear function. The notation $J_V$, $\mathcal{R}^2(V)$ and $\operatorname{res}_V$ is that of the entries on the $\mathbf{L}^2$ space of an open set, square-integrable functions on an open set, and restriction and zero extension in $\mathbf{L}^2$.

Let $V$ be an open set with $C(z, \rho_0) \subseteq V \subseteq \Omega$, and let $f \in \mathbf{L}^2(\Omega)$ satisfy $\operatorname{res}_Vf = J_Vf_0$ with a twice continuously differentiable $f_0 \in \mathcal{R}^2(V)$. Nothing more is assumed of $f$ outside $V$. Let $u \in \mathbf{H}^1_0(\Omega)$ be the weak solution of $-\operatorname{lap} u = f$ in $\Omega$, let $U : V \to \mathbb{R}$ be the twice continuously differentiable function with $\operatorname{res}_Vu = J_VU$, and let $u_\varepsilon \in \mathbf{V}_\varepsilon$ be the solution of the Poisson problem with a Neumann hole. Write
$$
b = \operatorname{grad} U(z).
$$
Let $M_u \ge 0$ be a real number such that for all $x \in C(z, \frac{\rho_0}{2})$
$$
\begin{aligned}
&\lVert \operatorname{grad} U(x) - b \rVert \\
&\quad \le M_u\lVert x - z \rVert.
\end{aligned}
$$
Such a number exists. Put
$$
A_u = \sqrt{2\pi}\,M_u + R\,C_\eta\lVert b \rVert
$$
and define the remainder $e_\varepsilon \in \mathbf{V}_\varepsilon$ by
$$
u_\varepsilon = \operatorname{res}_{\Omega_\varepsilon}u + Z_b + e_\varepsilon.
$$
The numbers $M_u$ and $A_u$ do not depend on $\varepsilon$.

1. (The remainder)
   $$
   \lVert \mathsf{D}e_\varepsilon \rVert \le A_u\,\varepsilon^2\sqrt{\Lambda}.
   $$
2. (Norm of the difference)
   $$
   \begin{aligned}
   &\lVert u_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}u \rVert \\
   &\quad \le \Bigl(\sqrt{\pi}\,\lVert b \rVert + \frac{R}{2}A_u\Bigr)\varepsilon^2\sqrt{\Lambda}.
   \end{aligned}
   $$
3. (Energy of the difference)
   $$
   \lim_{\varepsilon \to 0^+} \frac{\lVert \mathsf{D}(u_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}u) \rVert^2}{\pi\varepsilon^2} = \lVert b \rVert^2.
   $$
   There is also a real number $A'$ independent of $\varepsilon$ with $\lVert \mathsf{D}(u_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}u) \rVert \le A'\varepsilon$ for all $0 < \varepsilon \le \frac{\rho_0}{2}$.
4. (Where the gradient is zero) If $b = 0$, then $Z_b = 0$ and
   $$
   \begin{aligned}
   &\lVert \mathsf{D}(u_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}u) \rVert \\
   &\quad \le \sqrt{2\pi}\,M_u\,\varepsilon^2\sqrt{\Lambda}.
   \end{aligned}
   $$
:::

## 직관

구멍이 아주 작으면 구멍에서 본 $u$는 거의 일차함수입니다. 그래서 구멍을 낸 해는 그 일차함수를 보정한 것과 거의 같으리라고 짐작할 수 있습니다. 이 정리는 짐작이 맞다는 것과, 얼마나 맞는지를 말합니다.

크기를 견주어 봅시다. $b \ne 0$이면 보정 함수의 기울기의 노름은 거의 $\sqrt{\pi}\,\lVert b \rVert\varepsilon$이고, 나머지의 것은 $\varepsilon^2\sqrt{\Lambda}$의 상수배 이하입니다. $\varepsilon$이 작으면 나머지는 보정 함수보다 훨씬 작습니다. 보정 함수를 넣지 않으면 오차가 $\varepsilon$쯤에서 멈추고, 그 오차는 구멍의 넓이 $\pi\varepsilon^2$을 셀 때 무시할 수 없는 크기입니다.

(1)의 오차에는 두 몫이 있습니다. $\sqrt{2\pi}\,M_u$는 $u$가 정말로 일차함수는 아니라는 데서, $R\,C_\eta\lVert b \rVert$는 보정 함수를 멀리서 잘라 냈다는 데서 옵니다. 상수를 작게 만들려고 애쓰지는 않았습니다.

## 증명

:::idea
나머지가 만족하는 약한 꼴의 등식을 적으면 원 위의 자료가 $g_U(\theta) - \langle b, y(\theta) \rangle$로 바뀐다. 이것은 $M_u\varepsilon$ 이하로 작다. 나머지 자신을 시험하는 원소로 넣는다.
:::

:::hint
$\Lambda > \frac{1}{2}$이므로 $\varepsilon^2 \le \sqrt{2}\,\varepsilon^2\sqrt{\Lambda}$이다.
:::

:::hint
(3)에서는 모든 $t > 0$에서 $\ln t \le \frac{t^2}{4}$인 것을 쓸 수 있다.
:::

:::proof
**$M_u$가 있다는 것.** $U$의 이차 편도함수는 콤팩트 집합 $C(z, \frac{\rho_0}{2})$에서 연속이므로 유계이다. $\operatorname{grad} U$의 전미분의 연산자 노름이 거기서 $M$ 이하이면 [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (4)에 의해 $M_u = M$으로 둘 수 있다.

**(1).** $g_U(\theta) = \langle \operatorname{grad} U(z + \varepsilon\,y(\theta)), y(\theta) \rangle$이고 $g(\theta) = \langle b, y(\theta) \rangle$라 하자. 노이만 구멍의 푸아송 문제의 (3)에서 일차함수의 노이만 보정 함수의 (4)를 빼면, 모든 $v \in \mathbf{V}_\varepsilon$에서
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{D}e_\varepsilon \rangle \\
&\quad = \Gamma_{g_U - g}(v) - \langle v, J_{\Omega_\varepsilon}k_b \rangle
\end{aligned}
$$
이다. 여기서 $\Gamma$는 작은 원판 밖의 부등식의 (3)의 범함수이고 $k_b$는 보정 함수의 항목의 것이다. $\varepsilon \le \frac{\rho_0}{2}$이므로 $|g_U(\theta) - g(\theta)| \le M_u\varepsilon$이다. $v = e_\varepsilon$을 넣고 작은 원판 밖의 부등식의 (3)과 (2), 보정 함수의 항목의 (4)를 쓰면
$$
\begin{aligned}
&\lVert \mathsf{D}e_\varepsilon \rVert^2 \\
&\quad \le M_u\varepsilon\cdot\varepsilon\sqrt{2\pi\Lambda}\,\lVert \mathsf{D}e_\varepsilon \rVert \\
&\qquad + \frac{R}{2}\,\lVert \mathsf{D}e_\varepsilon \rVert\,C_\eta\lVert b \rVert\varepsilon^2
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&\lVert \mathsf{D}e_\varepsilon \rVert \\
&\quad \le \Bigl(\sqrt{2\pi\Lambda}\,M_u + \frac{R}{2}\,C_\eta\lVert b \rVert\Bigr)\varepsilon^2
\end{aligned}
$$
이다. $\Lambda > \frac{1}{2}$이므로 $\frac{1}{2} \le \frac{\sqrt{2}}{2}\sqrt{\Lambda} \le \sqrt{\Lambda}$이고, 결론을 얻는다.

**(2).** $u_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}u = Z_b + e_\varepsilon$이다. 보정 함수의 항목의 (5)에 의해 $\lVert Z_b \rVert \le \sqrt{\pi}\,\lVert b \rVert\varepsilon^2\sqrt{\Lambda}$이고, 작은 원판 밖의 부등식의 (2)와 (1)에 의해 $\lVert e_\varepsilon \rVert \le \frac{R}{2}A_u\varepsilon^2\sqrt{\Lambda}$이다.

**(3).** 먼저 $s > 0$이면 $\ln\frac{s}{2} \le \frac{s}{2} - 1$이므로 $\ln s \le \frac{s}{2} - 1 + \ln2 \le \frac{s}{2}$이다. $s = t^2$을 넣으면 $\ln t \le \frac{t^2}{4}$이다. $t = \frac{R}{\varepsilon}$이면 $\varepsilon^2\Lambda \le \frac{R^2}{4}$이므로
$$
\begin{aligned}
\lVert \mathsf{D}e_\varepsilon \rVert &\le A_u\,\varepsilon\cdot\varepsilon\sqrt{\Lambda} \\
&\le \frac{R}{2}A_u\,\varepsilon
\end{aligned}
$$
이다. 보정 함수의 항목의 (5)에 의해 $\lVert \mathsf{D}Z_b \rVert^2 \le \bigl(\pi + 2\sqrt{\pi}\,C_\eta\rho_0^2\bigr)\lVert b \rVert^2\varepsilon^2$이므로 마지막 말이 성립한다. 극한을 보이자. 같은 곳에 의해 $\varepsilon^{-1}\lVert \mathsf{D}Z_b \rVert$는 $\sqrt{\pi}\,\lVert b \rVert$로 수렴한다. (1)에 의해
$$
\begin{aligned}
&\varepsilon^{-1}\bigl|\lVert \mathsf{D}(Z_b + e_\varepsilon) \rVert - \lVert \mathsf{D}Z_b \rVert\bigr| \\
&\quad \le \varepsilon^{-1}\lVert \mathsf{D}e_\varepsilon \rVert \le A_u\,\varepsilon\sqrt{\Lambda}
\end{aligned}
$$
이다. $\ln t \le 2\sqrt{t}$이므로($\ln\sqrt{t} \le \sqrt{t}$) $\varepsilon^2\Lambda \le 2\sqrt{R}\,\varepsilon^{3/2}$이고, 오른쪽은 $0$으로 간다.

**(4).** $K_b$는 $b$에 대하여 선형이므로 $b = 0$이면 $Z_b = 0$이고 $A_u = \sqrt{2\pi}\,M_u$이다. (1)을 쓴다.
:::

## 예시와 반례

:::example[기울기가 $0$이 아닌 가운데의 구멍]
$\Omega = B(0, 1)$, $z = 0$이고 $f$가 함수 $8x_1$이 주는 원소라 합시다. $U(x) = x_1(1 - \lVert x \rVert^2)$이고 $b = (1, 0)$입니다. $r = \lVert x \rVert$로 쓰면 구멍 난 영역의 해와의 차는 함수
$$
\frac{\varepsilon^2(1 - 3\varepsilon^2)}{1 + \varepsilon^2}\cdot\frac{x_1(1 - r^2)}{r^2}
$$
가 줍니다. [[poisson-problem-with-a-neumann-hole|노이만 구멍의 푸아송 문제]]의 (4)로 확인할 수 있습니다. $\varepsilon$이 작으면 앞의 인수는 거의 $\varepsilon^2$이고, 구멍 가까이에서 이 함수는 보정 함수 $\frac{\varepsilon^2x_1}{r^2}$과 거의 같습니다. 차의 에너지는
$$
\pi\varepsilon^2\,\frac{(1 - \varepsilon^2)(1 - 3\varepsilon^2)^2}{1 + \varepsilon^2}
$$
이고, $\pi\varepsilon^2$으로 나눈 것은 $1 = \lVert b \rVert^2$로 수렴합니다.
:::

:::counterexample[모든 점에서 $\varepsilon^2\sqrt{\Lambda}$쯤 작다고 여기기]
(2)는 제곱의 적분에 관한 말입니다. 위의 예에서 구멍의 원의 점 $(\varepsilon, 0)$에서 차는
$$
\varepsilon\cdot\frac{(1 - 3\varepsilon^2)(1 - \varepsilon^2)}{1 + \varepsilon^2}
$$
이고, 이것을 $\varepsilon^2\sqrt{\Lambda}$로 나눈 것은 $\varepsilon$이 $0$으로 가면 한없이 커집니다. 차가 $\varepsilon$쯤으로 큰 곳은 구멍 가까이의 좁은 자리뿐이어서 제곱의 적분은 작습니다.
:::

:::counterexample[보정 함수를 빼고 어림하기]
$b \ne 0$이면 $\varepsilon^{-1}\lVert \mathsf{D}(u_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}u) \rVert$는 (3)에 의해 $\sqrt{\pi}\,\lVert b \rVert > 0$으로 수렴합니다. 그러므로 (1)의 부등식은 $e_\varepsilon$의 자리에 $u_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}u$를 놓으면 상수를 아무리 크게 잡아도 작은 $\varepsilon$에서 거짓입니다.
:::

## 확인 질문

:::check[$f$가 $z$ 가까이에서 $0$이면 나머지 $e_\varepsilon$도 $0$인가?]
그렇다고 할 수 없습니다. $f$가 $z$ 가까이에서 $0$이면 $U$가 거기서 조화함수일 뿐 일차함수라고 할 수는 없고, 보정 함수를 잘라 낸 오차도 남습니다. $b = 0$이고 $U$가 구멍 가까이에서 상수이면 $u_\varepsilon = \operatorname{res}_{\Omega_\varepsilon}u$이므로 그때는 $e_\varepsilon = 0$입니다.
:::

:::check[$\Omega$가 연결집합이 아니어도 되는가?]
됩니다. 증명에서 쓴 것은 $\Omega$가 $B(z, R)$에 포함되는 열린집합이라는 것과 $C(z, \rho_0) \subseteq \Omega$뿐입니다. $z$가 들어 있지 않은 성분에서는 해가 구멍 때문에 바뀌지 않습니다.
:::
