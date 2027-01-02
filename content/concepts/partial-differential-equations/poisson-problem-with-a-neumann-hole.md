---
title: 노이만 구멍의 푸아송 문제
title_en: The Poisson Problem with a Neumann Hole
aliases: [구멍에 노이만 조건을 준 푸아송 문제, 단열된 구멍, 구멍 바깥의 그린 등식, Poisson problem with a Neumann hole, insulated hole]
kind: theorem
field: partial-differential-equations
msc: ["35J25", "35J20"]
level: undergrad
summary: "바깥 경계에서는 0 이고 작은 구멍의 원에서는 노이만 조건을 준 푸아송 문제를 약한 꼴로 정하고, 해가 하나라는 것과 크기의 어림을 증명한다. 구멍이 없는 해와의 차가 만족하는 등식을 구하고, 그 오른쪽에 원 위의 법선 도함수의 적분만 나온다는 것을 보인다. 식으로 적은 함수가 해인지 확인하는 조건도 증명한다."
requires: [function-space-with-a-hole, inequalities-outside-a-small-disc, l2-space-of-an-open-set, square-integrable-functions-on-an-open-set, restriction-and-zero-extension-in-l2, vector-fields-and-forms, weak-solution-of-the-dirichlet-problem, lax-milgram-theorem, smooth-bump-functions, classical-and-weak-solutions, divergence-theorem-on-familiar-regions, weak-solutions-near-smooth-data, weak-derivatives-of-classical-functions, vanishing-boundary-values-criterion, radial-neumann-hole, mean-value-property-of-harmonic-functions]
proof: full
sources:
  - ref: felli-liverani-ognibene-neumann-small-holes
    loc: "3절, 명제 3.4 의 (i) (pp.12–13)"
    checked: original
    note: "출처는 작용소 −Δ + 1 에 대하여, 구멍의 경계에서 법선 도함수가 f 인 문제의 약한 꼴 (3.4)를 랙스–밀그램 정리로 푼다. 이 항목의 (3)의 등식이 바깥 경계에서 0 인 경우의 같은 꼴이다. 구멍이 없는 해와의 차를 (3)으로 나타내는 것과 (4)는 직접 증명한다."
  - ref: amstutz-gangl-magnetostatic-topological-derivative
    loc: "1절, 식 (2) 다음 문단 (p.2)"
    checked: original
    note: "안쪽 재료의 계수가 0 으로 가는 경우가 구멍의 경계에 노이만 조건을 준 위상미분에 해당한다고 적은 곳이다. 출처는 그 문제를 따로 풀지 않는다."
  - ref: sturm-topological-sensitivities
    loc: "5.1절, 식 (5.2) (p.20)"
    checked: original
    note: "바깥 경계에서 0 이고 구멍의 경계에 노이만 조건을 준 반선형 문제의 약한 꼴이다. 영차항이 없고 계수가 1 이면 이 항목의 문제와 같은 꼴이다. 해가 하나 있다는 것은 p.21 에서 앞 절의 보조정리와 비슷한 논법으로 얻는다고 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$, $z$, $\rho_0$, $R$, $\varepsilon$, $B_\varepsilon$, $\Omega_\varepsilon$, $\mathbf{V}_\varepsilon$은 [[function-space-with-a-hole|구멍 바깥의 함수공간]], $y(\theta)$와 $\Gamma_g$는 [[inequalities-outside-a-small-disc|작은 원판 밖의 부등식]]의 것이다. $J_V$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathcal{R}^2(V)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\operatorname{grad}$와 $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다. 원 $\{x : \lVert x - z \rVert = \varepsilon\}$을 포함하는 열린집합에서 연속미분가능한 함수 $w$에 대하여
$$
g_w(\theta) = \langle \operatorname{grad} w(z + \varepsilon\,y(\theta)),\, y(\theta) \rangle
$$
로 쓴다. 원에서 $z$의 반대쪽으로 나가는 방향의 도함수이다.

$f \in \mathbf{L}^2(\Omega)$이다.

1. (해) 모든 $v \in \mathbf{V}_\varepsilon$에서
   $$
   \langle \mathsf{D}v, \mathsf{D}u_\varepsilon \rangle = \langle v, \operatorname{res}_{\Omega_\varepsilon}f \rangle
   $$
   인 $u_\varepsilon \in \mathbf{V}_\varepsilon$이 정확히 하나 있다. 이 $u_\varepsilon$을 $f$의 **노이만 구멍의 푸아송 문제의 해**라 한다. $u_\varepsilon$은 $\operatorname{res}_{\Omega_\varepsilon}f$만으로 정해지고
   $$
   \lVert \mathsf{D}u_\varepsilon \rVert \le \frac{R}{2}\,\lVert \operatorname{res}_{\Omega_\varepsilon}f \rVert
   $$
   이다. $u_\varepsilon$은 $v \in \mathbf{V}_\varepsilon$에서
   $$
   \tfrac{1}{2}\lVert \mathsf{D}v \rVert^2 - \langle v, \operatorname{res}_{\Omega_\varepsilon}f \rangle
   $$
   의 값을 가장 작게 하는 하나뿐인 원소이고, 그 최솟값은 $-\frac{1}{2}\langle u_\varepsilon, \operatorname{res}_{\Omega_\varepsilon}f \rangle$이다.
2. (구멍 바깥의 그린 등식) $0 < \varepsilon_1 < \varepsilon$이고 $w : \{x \in \Omega : \lVert x - z \rVert > \varepsilon_1\} \to \mathbb{R}$가 두 번 연속미분가능하면, 모든 $\varphi \in C_c^1(\Omega)$에서
   $$
   \begin{aligned}
   &\int_{\Omega_\varepsilon} \langle \operatorname{grad} \varphi, \operatorname{grad} w \rangle \\
   &\quad = -\int_{\Omega_\varepsilon} \varphi\operatorname{lap} w - \Gamma_{g_w}(J_{\Omega_\varepsilon}\varphi)
   \end{aligned}
   $$
   이다.
3. (구멍이 없는 해와의 차) $V$는 $C(z, \rho_0) \subseteq V \subseteq \Omega$인 열린집합, $f_0 \in \mathcal{R}^2(V)$는 두 번 연속미분가능하고 $\operatorname{res}_Vf = J_Vf_0$이라 하자. $u \in \mathbf{H}^1_0(\Omega)$가 $\Omega$에서 $-\operatorname{lap} u = f$의 [[weak-solution-of-the-dirichlet-problem|약한 해]]이면, $\operatorname{res}_Vu = J_VU$인 두 번 연속미분가능한 $U : V \to \mathbb{R}$가 정확히 하나 있고 $V$에서 $-\operatorname{lap} U = f_0$이다. 모든 $v \in \mathbf{V}_\varepsilon$에서
   $$
   \begin{aligned}
   &\langle \mathsf{D}v,\, \mathsf{D}(u_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}u) \rangle \\
   &\quad = \Gamma_{g_U}(v)
   \end{aligned}
   $$
   이다. 특히 원의 모든 점에서 $g_U = 0$이면 $u_\varepsilon = \operatorname{res}_{\Omega_\varepsilon}u$이다.
4. (식으로 적은 해) $w$가 (2)의 함수이고 $J_{\Omega_\varepsilon}w \in \mathbf{V}_\varepsilon$이며, $w$와 $\partial_1w$, $\partial_2w$를 $\Omega_\varepsilon$으로 제한한 것이 $\mathcal{R}^2(\Omega_\varepsilon)$의 원소라 하자. $f = J_\Omega f_0$이고 $f_0 \in \mathcal{R}^2(\Omega)$는 연속이라 하자. 그러면 $u_\varepsilon = J_{\Omega_\varepsilon}w$인 것은 정확히 $\Omega_\varepsilon$의 모든 점에서 $-\operatorname{lap} w = f_0$이고 모든 $\theta$에서 $g_w(\theta) = 0$일 때이다.
:::

:::english
Let $\Omega$, $z$, $\rho_0$, $R$, $\varepsilon$, $B_\varepsilon$, $\Omega_\varepsilon$ and $\mathbf{V}_\varepsilon$ be as in the entry on the function space outside a hole, and $y(\theta)$ and $\Gamma_g$ as in the entry on inequalities outside a small disc. The notation $J_V$, $\mathcal{R}^2(V)$, $\operatorname{res}_V$, $\operatorname{grad}$ and $\operatorname{lap}$ is that of the entries on the $\mathbf{L}^2$ space of an open set, square-integrable functions on an open set, restriction and zero extension in $\mathbf{L}^2$, and vector fields and forms. For a function $w$ continuously differentiable on an open set containing the circle $\{x : \lVert x - z \rVert = \varepsilon\}$ write
$$
g_w(\theta) = \langle \operatorname{grad} w(z + \varepsilon\,y(\theta)),\, y(\theta) \rangle.
$$
This is the derivative on the circle in the direction pointing away from $z$.

Let $f \in \mathbf{L}^2(\Omega)$.

1. (The solution) There is exactly one $u_\varepsilon \in \mathbf{V}_\varepsilon$ such that for all $v \in \mathbf{V}_\varepsilon$
   $$
   \langle \mathsf{D}v, \mathsf{D}u_\varepsilon \rangle = \langle v, \operatorname{res}_{\Omega_\varepsilon}f \rangle.
   $$
   It is called the **solution of the Poisson problem with a Neumann hole** for $f$. It is determined by $\operatorname{res}_{\Omega_\varepsilon}f$ alone, and
   $$
   \lVert \mathsf{D}u_\varepsilon \rVert \le \frac{R}{2}\,\lVert \operatorname{res}_{\Omega_\varepsilon}f \rVert.
   $$
   It is the only element minimising
   $$
   \tfrac{1}{2}\lVert \mathsf{D}v \rVert^2 - \langle v, \operatorname{res}_{\Omega_\varepsilon}f \rangle
   $$
   over $v \in \mathbf{V}_\varepsilon$, and the minimum is $-\frac{1}{2}\langle u_\varepsilon, \operatorname{res}_{\Omega_\varepsilon}f \rangle$.
2. (Green's identity outside the hole) If $0 < \varepsilon_1 < \varepsilon$ and $w : \{x \in \Omega : \lVert x - z \rVert > \varepsilon_1\} \to \mathbb{R}$ is twice continuously differentiable, then for all $\varphi \in C_c^1(\Omega)$
   $$
   \begin{aligned}
   &\int_{\Omega_\varepsilon} \langle \operatorname{grad} \varphi, \operatorname{grad} w \rangle \\
   &\quad = -\int_{\Omega_\varepsilon} \varphi\operatorname{lap} w - \Gamma_{g_w}(J_{\Omega_\varepsilon}\varphi).
   \end{aligned}
   $$
3. (Difference from the solution without a hole) Let $V$ be an open set with $C(z, \rho_0) \subseteq V \subseteq \Omega$, and let $f_0 \in \mathcal{R}^2(V)$ be twice continuously differentiable with $\operatorname{res}_Vf = J_Vf_0$. If $u \in \mathbf{H}^1_0(\Omega)$ is the weak solution of $-\operatorname{lap} u = f$ in $\Omega$, there is exactly one twice continuously differentiable $U : V \to \mathbb{R}$ with $\operatorname{res}_Vu = J_VU$, and $-\operatorname{lap} U = f_0$ in $V$. For all $v \in \mathbf{V}_\varepsilon$
   $$
   \begin{aligned}
   &\langle \mathsf{D}v,\, \mathsf{D}(u_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}u) \rangle \\
   &\quad = \Gamma_{g_U}(v).
   \end{aligned}
   $$
   In particular, if $g_U = 0$ at all points of the circle, then $u_\varepsilon = \operatorname{res}_{\Omega_\varepsilon}u$.
4. (Solutions given by a formula) Let $w$ be a function as in (2) with $J_{\Omega_\varepsilon}w \in \mathbf{V}_\varepsilon$, and let the restrictions of $w$, $\partial_1w$, $\partial_2w$ to $\Omega_\varepsilon$ be elements of $\mathcal{R}^2(\Omega_\varepsilon)$. Let $f = J_\Omega f_0$ with $f_0 \in \mathcal{R}^2(\Omega)$ continuous. Then $u_\varepsilon = J_{\Omega_\varepsilon}w$ if and only if $-\operatorname{lap} w = f_0$ at all points of $\Omega_\varepsilon$ and $g_w(\theta) = 0$ for all $\theta$.
:::

## 직관

열을 통과시키지 않는 둥근 마개를 얇은 판에 끼웠다고 합시다. 판의 바깥 둘레는 온도 $0$으로 묶여 있고, 마개가 있던 자리에는 열도 들어오지 않습니다. 마개의 둘레를 가로지르는 열이 없다는 것이 $g_w = 0$, 곧 노이만 조건입니다.

(1)의 약한 꼴에는 이 조건이 적혀 있지 않습니다. 원 위에서 아무 값이나 갖는 $v$를 모두 시험해 보게 했더니 (4)에서 조건이 저절로 나옵니다. 거꾸로 디리클레 조건은 공간에 적어 넣어야 합니다.

(3)은 구멍이 해를 어떻게 흔드는지 알려 줍니다. 구멍이 없는 해 $U$는 원을 가로질러 열을 $g_U$만큼 흘려보내고 있었습니다. 구멍을 내면 이 흐름이 막히고, 막힌 만큼이 $u_\varepsilon - u$를 만드는 힘이 됩니다. 구멍이 삼킨 하중 $f$는 이 식에 보이지 않습니다. 원 위의 흐름 $g_U$ 안에 이미 들어 있기 때문입니다.

## 증명

:::idea
푸앵카레 부등식 덕분에 $\langle \mathsf{D}v, \mathsf{D}w \rangle$는 $\mathbf{V}_\varepsilon$에서 강압적이다. 나머지는 발산 정리를 구멍 안의 원판이나 구멍 둘레의 고리에서 쓰고 시험함수에서 얻은 등식을 폐포로 넘기는 일이다.
:::

:::hint
(3)에서는 $u$의 약한 꼴을 $\Omega_\varepsilon$의 몫과 $B_\varepsilon$의 몫으로 나누고, $B_\varepsilon$에서 $\varphi\operatorname{grad} U$에 발산 정리를 써라.
:::

:::hint
(4)에서 $g_w = 0$을 얻으려면 원 위에서 $\varphi = g_w$인 시험함수를 넣어라.
:::

:::proof
**(1).** $v, w \in \mathbf{V}_\varepsilon$에 대하여 $a(v, w) = \langle \mathsf{D}v, \mathsf{D}w \rangle$라 하자. $|a(v, w)| \le \lVert v \rVert_{\mathbf{H}^1}\lVert w \rVert_{\mathbf{H}^1}$이고, 작은 원판 밖의 부등식의 (2)에 의해
$$
\lVert v \rVert_{\mathbf{H}^1}^2 \le \Bigl(1 + \frac{R^2}{4}\Bigr)a(v, v)
$$
이므로 $a$는 유계이고 강압적이며 대칭이다. $v$를 $\langle v, \operatorname{res}_{\Omega_\varepsilon}f \rangle$로 보내는 것은 $\mathbf{V}_\varepsilon$의 연속인 선형사상이다. [[lax-milgram-theorem|랙스–밀그램 정리]]의 (3)에 의해 $u_\varepsilon$이 정확히 하나 있고, (4)에 의해 최솟값을 주는 하나뿐인 원소이다. $v = u_\varepsilon$을 넣으면 $\lVert \mathsf{D}u_\varepsilon \rVert^2 = \langle u_\varepsilon, \operatorname{res}_{\Omega_\varepsilon}f \rangle$이므로 최솟값은 적은 것과 같고, 코시–슈바르츠 부등식과 푸앵카레 부등식에서
$$
\lVert \mathsf{D}u_\varepsilon \rVert^2 \le \frac{R}{2}\,\lVert \mathsf{D}u_\varepsilon \rVert\,\lVert \operatorname{res}_{\Omega_\varepsilon}f \rVert
$$
이다.

**(2).** $\Omega' = \{x \in \Omega : \lVert x - z \rVert > \varepsilon_1\}$로 쓰자. $\varepsilon_1 < \varepsilon_2 < \varepsilon$인 $\varepsilon_2$와 $C(z, \varepsilon_2)$, $B(z, \varepsilon)$의 [[smooth-bump-functions|범프 함수]] $\psi$를 잡고 $\varphi' = (1 - \psi)\varphi$로 둔다. $\varphi'$은 $C(z, \varepsilon_2)$에서 $0$이고 $\lVert x - z \rVert \ge \varepsilon$에서 $\varphi$와 같으며, $\Omega'$으로 제한하면 $C_c^1(\Omega')$의 원소이다. $\Omega'$에서 벡터장 $\operatorname{grad} w$에 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (4)를 쓰면 $\operatorname{div}(\varphi'\operatorname{grad} w) = \langle \operatorname{grad} \varphi', \operatorname{grad} w \rangle + \varphi'\operatorname{lap} w$의 $\Omega'$ 위의 적분은 $0$이다. 이 함수는 $\lVert x - z \rVert \le \varepsilon_2$에서 $0$이므로, $\Omega_\varepsilon$ 위의 적분은 고리 $\{x : \varepsilon_2 \le \lVert x - z \rVert \le \varepsilon\}$ 위의 적분의 $-1$배이다. 이 고리에서 [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (2)의 (i)과 (iii)을 쓰면, 안쪽 원에서는 $\varphi' = 0$이고 바깥 원에서는 $\varphi' = \varphi$이므로 고리 위의 적분은
$$
\varepsilon\int_0^{2\pi} \varphi(z + \varepsilon\,y(\theta))\,g_w(\theta)\,d\theta
$$
이다. 작은 원판 밖의 부등식의 (3)에 의해 이 수가 $\Gamma_{g_w}(J_{\Omega_\varepsilon}\varphi)$이다.

**(3).** $U$는 [[weak-solutions-near-smooth-data|자료가 매끄러운 곳의 약한 해]]의 (2)에서 얻는다. 같은 곳에 의해 $\operatorname{res}_V(\mathsf{D}_ju) = J_V(\partial_jU)$이다. $\varphi \in C_c^1(\Omega)$이고 $v = J_{\Omega_\varepsilon}\varphi$라 하자. 원은 뺄 수 있는 집합이므로([[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)의 (ii)) $\Omega$ 위의 내적은 $\Omega_\varepsilon$과 $B_\varepsilon$ 위의 내적의 합이다(𝐋² 에서의 제한과 영 연장의 (3)). $J_\Omega\varphi \in \mathbf{H}^1_0(\Omega)$를 $u$의 약한 꼴에 넣으면
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{D}(\operatorname{res}_{\Omega_\varepsilon}u) \rangle \\
&\qquad + \int_{B_\varepsilon} \langle \operatorname{grad} \varphi, \operatorname{grad} U \rangle \\
&\quad = \langle v, \operatorname{res}_{\Omega_\varepsilon}f \rangle + \int_{B_\varepsilon} \varphi f_0
\end{aligned}
$$
이다. $\varphi\operatorname{grad} U$는 $V$에서 연속미분가능하고 그 발산은 $\langle \operatorname{grad} \varphi, \operatorname{grad} U \rangle - \varphi f_0$이다. 원판 $C(z, \varepsilon)$에서 발산 정리((2)의 (i)과 (ii))를 쓰면 이 발산의 적분은 $\Gamma_{g_U}(v)$이다. 그러므로
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{D}(\operatorname{res}_{\Omega_\varepsilon}u) \rangle \\
&\quad = \langle v, \operatorname{res}_{\Omega_\varepsilon}f \rangle - \Gamma_{g_U}(v)
\end{aligned}
$$
이다. (1)의 식에서 이 식을 빼면 $v = J_{\Omega_\varepsilon}\varphi$에서 등식을 얻고, 양변이 $v$에 대하여 연속이므로 $\mathbf{V}_\varepsilon$의 모든 $v$에서 성립한다. $g_U = 0$이면 $v = u_\varepsilon - \operatorname{res}_{\Omega_\varepsilon}u$를 넣어 $\mathsf{D}v = 0$을 얻고, 푸앵카레 부등식에 의해 $v = 0$이다.

**(4).** 이미 아는 함수의 약한 도함수의 (1)의 (i)에 의해 $\mathsf{D}_j(J_{\Omega_\varepsilon}w) = J_{\Omega_\varepsilon}(\partial_jw)$이다. (2)에 의해 모든 $\varphi \in C_c^1(\Omega)$에서
$$
\begin{aligned}
&\langle \mathsf{D}J_{\Omega_\varepsilon}\varphi, \mathsf{D}J_{\Omega_\varepsilon}w \rangle \\
&\qquad - \langle J_{\Omega_\varepsilon}\varphi, \operatorname{res}_{\Omega_\varepsilon}f \rangle \\
&\quad = \int_{\Omega_\varepsilon} \varphi(-\operatorname{lap} w - f_0) \\
&\qquad - \Gamma_{g_w}(J_{\Omega_\varepsilon}\varphi)
\end{aligned}
$$
이다. 두 조건이 성립하면 오른쪽이 $0$이고, 왼쪽은 $J_{\Omega_\varepsilon}\varphi$에 대하여 연속이므로 $J_{\Omega_\varepsilon}w$는 (1)의 등식을 만족한다. 거꾸로 $u_\varepsilon = J_{\Omega_\varepsilon}w$라 하자. 그러면 오른쪽은 모든 $\varphi$에서 $0$이다. $C_c^1(\Omega_\varepsilon)$의 함수를 구멍에서 $0$으로 늘인 $\varphi$에서는 $\Gamma_{g_w}$의 항이 없으므로, 고전적 해와 약한 해의 (2)에 의해 $\Omega_\varepsilon$에서 $-\operatorname{lap} w = f_0$이다. 이제 모든 $\varphi \in C_c^1(\Omega)$에서 $\Gamma_{g_w}(J_{\Omega_\varepsilon}\varphi) = 0$이다. $\chi$를 $C(z, \varepsilon)$과 $B(z, \rho_0)$의 범프 함수라 하고, 구멍 바깥의 함수공간의 (3)을 $\varepsilon^{-1}\chi(x)\langle \operatorname{grad} w(x), x - z \rangle$에 쓰면 원 위에서 $\varphi(z + \varepsilon\,y(\theta)) = g_w(\theta)$인 $\varphi \in C_c^1(\Omega)$가 있다. 그래서
$$
\varepsilon\int_0^{2\pi} g_w(\theta)^2\,d\theta = 0
$$
이고, $g_w$는 연속이므로 늘 $0$이다.
:::

## 예시와 반례

:::example[동심원 구멍에서 확인하기]
$\Omega = B(0, R)$, $z = 0$, $f = J_\Omega1$이라 합시다. $r = \lVert x \rVert > 0$에서
$$
w(x) = \frac{R^2 - r^2}{4} + \frac{\varepsilon^2}{2}\ln\frac{r}{R}
$$
로 두면 $-\operatorname{lap} w = 1$이고, 반지름 방향의 도함수 $-\frac{r}{2} + \frac{\varepsilon^2}{2r}$은 $r = \varepsilon$에서 $0$입니다. $w$는 바깥 원에서 $0$이므로 $J_{\Omega_\varepsilon}w \in \mathbf{V}_\varepsilon$입니다. 구멍 안을 매끄럽게 고쳐 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)을 쓰면 됩니다. (4)에 의해 $u_\varepsilon = J_{\Omega_\varepsilon}w$이고, [[radial-neumann-hole|동심원 노이만 구멍]]에서 고전적인 해로 구한 것과 같습니다.
:::

:::example[하중이 없는 가운데에 낸 구멍]
$\Omega = B(0, 1)$이고 $0 < a < 1$이라 합시다. $f$가 원점을 중심으로 회전해도 그대로인 하중이고 $r < a$에서 $0$이면, 약한 해가 하나뿐이므로 $u$도 회전해도 그대로입니다. 그래서 $B(0, a)$에서 $U$는 회전해도 그대로인 조화함수이고, 원 위의 평균이 가운데의 값과 같으므로([[mean-value-property-of-harmonic-functions|조화함수의 평균값 성질]]) 상수입니다. $\varepsilon < a$인 구멍을 가운데에 내면 $g_U = 0$이므로 (3)에 의해 해는 구멍 밖에서 조금도 바뀌지 않습니다.
:::

:::counterexample[구멍 안의 하중을 바꾸기]
$f$와 $f'$이 $\Omega_\varepsilon$에서 같고 $B_\varepsilon$에서만 다르면 (1)에 의해 $u_\varepsilon$은 같습니다. 그러나 구멍이 없는 해 $u$는 다를 수 있습니다. $f = J_\Omega1$이고 $f'$이 $B_\varepsilon$에서만 $0$이면, 동심원의 경우 $f'$의 구멍 없는 해는 $B_\varepsilon$에서 상수이고 $\Omega_\varepsilon$에서 $u_\varepsilon$과 같지만 $f$의 해는 그렇지 않습니다. 그래서 구멍을 낸 효과를 말할 때에는 구멍 자리의 하중이 처음부터 없었는지, 구멍과 함께 없어졌는지를 구별해야 합니다.
:::

## 확인 질문

:::check[$U$가 $V$에서 상수가 아닌 일차함수이면 $g_U$는 늘 $0$인가?]
아닙니다. $\operatorname{grad} U = b \ne 0$이면 $g_U(\theta) = \langle b, y(\theta) \rangle$이고, 이것은 $y(\theta)$가 $b$에 수직인 두 방향에서만 $0$입니다.
:::

:::check[$g_U$를 $\theta$로 적분하고 $\varepsilon$을 곱하면 무엇이 되는가?]
발산 정리에 의해 $\int_{B_\varepsilon}\operatorname{lap} U = -\int_{B_\varepsilon} f_0$입니다. 구멍 자리에 들어오던 열이 원을 지나 나가던 양에 $-1$을 곱한 것입니다.
:::
