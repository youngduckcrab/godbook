---
title: 전도율이 다른 원판의 문제
title_en: The Problem with a Disc of Different Conductivity
aliases: [전도율이 다른 원판, 작은 포함물, 전도율의 섭동, conductivity inclusion, inclusion problem, disc of different conductivity]
kind: theorem
field: partial-differential-equations
msc: ["35J25", "35R05"]
level: undergrad
summary: "평면의 영역에서 작은 원판의 전도율만 1에서 k로 바꾼 디리클레 문제를 정한다. 바꾼 문제와 처음 문제의 해의 차가 만족하는 방정식을 적고, 해로 정해지는 수의 차를 원판 위에서만 셈하는 내적으로 나타낸다. 전도율이 작아지면 컴플라이언스는 작아지지 않는다."
requires: [open-set-in-metric-space, open-ball, weak-solution-of-the-dirichlet-problem, l2-space-of-an-open-set, square-integrable-functions-on-an-open-set, restriction-and-zero-extension-in-l2, multiplication-operators-on-l2-of-an-open-set, weak-derivative, sobolev-space-h1-zero, poincare-friedrichs-inequality, difference-formula-with-the-perturbed-adjoint, weak-problem-on-a-closed-subspace, adjoint-state, area-of-a-disc, transmission-conditions, vanishing-boundary-values-criterion]
proof: full
sources:
  - ref: sturm-topological-sensitivities
    loc: "4.3절, 식 (4.14), Lemma 4.4 와 증명, 식 (4.15)–(4.18) (p.11)"
    checked: original
    note: "출처는 반선형 방정식에서 계수와 오른쪽 변이 모두 바뀌는 경우의 차의 방정식 (4.16)과 어림 (4.15)를 적는다. 이 항목의 (2)는 영차항이 없고 오른쪽 변이 그대로인 경우이다."
  - ref: ammari-kang-voltage-potential-expansions
    loc: "1절, 식 (1.1)–(1.3) (p.2), 4절, Theorem 4.2 (p.16)"
    checked: original
    note: "출처는 바깥 경계에서 노이만 조건을 주고 오른쪽 변이 0 인 문제를 주로 다루며, 물체는 리프시츠 영역 여럿이다. Theorem 4.2 는 물체가 하나이고 바깥 경계에서 값 f 를 준 경우이다. 이 항목은 바깥 경계에서 0 이고 물체가 원판 하나이다."
  - ref: laurain-sturm-distributed-shape-derivative
    loc: "5절, 식 (5.1)–(5.9) (pp.15–16)"
    checked: original
    note: "전도율이 조각마다 상수인 문제의 약한 꼴과 맞닿은 면의 조건이다. 이 항목의 (5)는 그 조건으로 해를 확인하는 방법을 원판 하나의 경우에 적은 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^2$의 유계 [[open-set-in-metric-space|열린집합]]이고 $z \in \Omega$, $\rho_0 > 0$은 $C(z, \rho_0) \subseteq \Omega$인 수이다($C$와 $B$는 [[open-ball|닫힌 공과 열린 공]]). $0 < \varepsilon \le \rho_0$이고 $k$는 양수이다. 약한 해는 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]], $\mathbf{L}^2(\Omega)$와 $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathsf{M}_\gamma$는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]], $\mathsf{D}u$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 것이다.

**문제와 기호.** $B_\varepsilon = B(z, \varepsilon)$으로 쓰고, $\gamma_\varepsilon : \Omega \to \mathbb{R}$는 $C(z, \varepsilon)$에서 $k$, 그 밖에서 $1$인 함수이다. $W \in \mathbf{L}^2(\Omega)^2$의 두 성분에 $\operatorname{res}_{B_\varepsilon}$을 쓴 것을 $\operatorname{res}_\varepsilon W \in \mathbf{L}^2(B_\varepsilon)^2$으로 쓴다. $v, w \in \mathbf{H}^1_0(\Omega)$에 대하여
$$
\begin{aligned}
a(v, w) &= \langle \mathsf{D}v, \mathsf{D}w \rangle, \\
a_\varepsilon(v, w) &= \langle \mathsf{D}v, \mathsf{M}_{\gamma_\varepsilon}\mathsf{D}w \rangle
\end{aligned}
$$
로 둔다. $f, h \in \mathbf{L}^2(\Omega)$이다. $u, q \in \mathbf{H}^1_0(\Omega)$는 각각 $-\operatorname{lap} u = f$, $-\operatorname{lap} q = h$의 약한 해이고, $u_\varepsilon, q_\varepsilon \in \mathbf{H}^1_0(\Omega)$는 각각
$$
\begin{aligned}
-\operatorname{div}(\gamma_\varepsilon\operatorname{grad} u_\varepsilon) &= f, \\
-\operatorname{div}(\gamma_\varepsilon\operatorname{grad} q_\varepsilon) &= h
\end{aligned}
$$
의 약한 해이다. 이 네 벡터는 하나씩 있다. $J(v) = \langle h, v \rangle$로 두고 $k_* = \min(1, k)$로 쓴다.

1. (형식) 모든 $v, w \in \mathbf{H}^1_0(\Omega)$에서
   $$
   \begin{aligned}
   &a_\varepsilon(v, w) = a(v, w) \\
   &\quad + (k - 1)\langle \operatorname{res}_\varepsilon\mathsf{D}v, \operatorname{res}_\varepsilon\mathsf{D}w \rangle
   \end{aligned}
   $$
   이고 $a_\varepsilon(v, v) \ge k_*\lVert \mathsf{D}v \rVert^2$이다. $k = 1$이면 $u_\varepsilon = u$이다. $C(z, \varepsilon)$의 둘레의 원에서 $\gamma_\varepsilon$의 값을 $1$로 바꾸어도 $a_\varepsilon$은 그대로이다.
2. (해의 차) 모든 $v \in \mathbf{H}^1_0(\Omega)$에서
   $$
   \begin{aligned}
   &a_\varepsilon(v, u_\varepsilon - u) \\
   &\quad = (1 - k)\langle \operatorname{res}_\varepsilon\mathsf{D}v, \operatorname{res}_\varepsilon\mathsf{D}u \rangle
   \end{aligned}
   $$
   이고
   $$
   \lVert \mathsf{D}(u_\varepsilon - u) \rVert \le \frac{|1 - k|}{k_*}\,\lVert \operatorname{res}_\varepsilon\mathsf{D}u \rVert
   $$
   이다. $k$를 고정하면 $\varepsilon \to 0$일 때 오른쪽은 $0$으로 간다.
3. (값의 차)
   $$
   \begin{aligned}
   &J(u_\varepsilon) - J(u) \\
   &\quad = (1 - k)\langle \operatorname{res}_\varepsilon\mathsf{D}u, \operatorname{res}_\varepsilon\mathsf{D}q_\varepsilon \rangle \\
   &\quad = (1 - k)\langle \operatorname{res}_\varepsilon\mathsf{D}u_\varepsilon, \operatorname{res}_\varepsilon\mathsf{D}q \rangle
   \end{aligned}
   $$
   이다.
4. (컴플라이언스의 비교) $k \le 1$이면 $\langle f, u_\varepsilon \rangle \ge \langle f, u \rangle$이고, $k \ge 1$이면 $\langle f, u_\varepsilon \rangle \le \langle f, u \rangle$이다.
5. (식으로 적은 해) $w_{\mathrm{i}}$는 $C(z, \varepsilon)$을 포함하는 열린집합에서, $w_{\mathrm{e}}$는 $\Omega - B_\varepsilon$을 포함하는 열린집합에서 두 번 연속미분가능하고, $\lVert x - z \rVert = \varepsilon$이면 $w_{\mathrm{i}}(x) = w_{\mathrm{e}}(x)$라 하자. $w$는 $C(z, \varepsilon)$에서 $w_{\mathrm{i}}$, 그 밖에서 $w_{\mathrm{e}}$인 함수이고 $J_\Omega w \in \mathbf{H}^1_0(\Omega)$이며, $w_{\mathrm{e}}$와 그 편도함수는 $\Omega - C(z, \varepsilon)$에서 제곱적분가능하다고 하자. 또 $f = J_\Omega f_0$이고 $f_0$은 $\Omega$에서 연속이고 [[square-integrable-functions-on-an-open-set|제곱적분가능]]하다고 하자. 그러면 $u_\varepsilon = J_\Omega w$인 것은 정확히, $B_\varepsilon$에서 $-k\operatorname{lap} w_{\mathrm{i}} = f_0$이고 $\Omega - C(z, \varepsilon)$에서 $-\operatorname{lap} w_{\mathrm{e}} = f_0$이며, $\lVert x - z \rVert = \varepsilon$인 모든 $x$에서
   $$
   \begin{aligned}
   &k\langle \operatorname{grad} w_{\mathrm{i}}(x), x - z \rangle \\
   &\quad = \langle \operatorname{grad} w_{\mathrm{e}}(x), x - z \rangle
   \end{aligned}
   $$
   일 때이다.
:::

:::english
Let $\Omega$ be a bounded open subset of $\mathbb{R}^2$, $z \in \Omega$, and let $\rho_0 > 0$ be a number with $C(z, \rho_0) \subseteq \Omega$ ($C$ and $B$ denote closed and open balls). Let $0 < \varepsilon \le \rho_0$ and let $k$ be positive. Weak solutions are as in the entry on weak solutions of the Dirichlet problem, $\mathbf{L}^2(\Omega)$ and $J_\Omega$ as in the entry on the $\mathbf{L}^2$ space of an open set, $\operatorname{res}_V$ as in the entry on restriction and extension by zero, $\mathsf{M}_\gamma$ as in the entry on multiplication by bounded functions, $\mathsf{D}u$ as in the entry on weak derivatives, and $\mathbf{H}^1_0(\Omega)$ as in its own entry.

**Problem and notation.** Write $B_\varepsilon = B(z, \varepsilon)$ and let $\gamma_\varepsilon : \Omega \to \mathbb{R}$ be the function equal to $k$ on $C(z, \varepsilon)$ and $1$ elsewhere. For $W \in \mathbf{L}^2(\Omega)^2$ write $\operatorname{res}_\varepsilon W \in \mathbf{L}^2(B_\varepsilon)^2$ for the result of applying $\operatorname{res}_{B_\varepsilon}$ to both components. For $v, w \in \mathbf{H}^1_0(\Omega)$ put
$$
\begin{aligned}
a(v, w) &= \langle \mathsf{D}v, \mathsf{D}w \rangle, \\
a_\varepsilon(v, w) &= \langle \mathsf{D}v, \mathsf{M}_{\gamma_\varepsilon}\mathsf{D}w \rangle.
\end{aligned}
$$
Let $f, h \in \mathbf{L}^2(\Omega)$. Let $u, q \in \mathbf{H}^1_0(\Omega)$ be the weak solutions of $-\operatorname{lap} u = f$ and $-\operatorname{lap} q = h$, and let $u_\varepsilon, q_\varepsilon \in \mathbf{H}^1_0(\Omega)$ be the weak solutions of
$$
\begin{aligned}
-\operatorname{div}(\gamma_\varepsilon\operatorname{grad} u_\varepsilon) &= f, \\
-\operatorname{div}(\gamma_\varepsilon\operatorname{grad} q_\varepsilon) &= h.
\end{aligned}
$$
There is exactly one of each of these four vectors. Put $J(v) = \langle h, v \rangle$ and write $k_* = \min(1, k)$.

1. (The form) For all $v, w \in \mathbf{H}^1_0(\Omega)$
   $$
   \begin{aligned}
   &a_\varepsilon(v, w) = a(v, w) \\
   &\quad + (k - 1)\langle \operatorname{res}_\varepsilon\mathsf{D}v, \operatorname{res}_\varepsilon\mathsf{D}w \rangle
   \end{aligned}
   $$
   and $a_\varepsilon(v, v) \ge k_*\lVert \mathsf{D}v \rVert^2$. If $k = 1$, then $u_\varepsilon = u$. Changing the value of $\gamma_\varepsilon$ to $1$ on the circle bounding $C(z, \varepsilon)$ does not change $a_\varepsilon$.
2. (Difference of the solutions) For all $v \in \mathbf{H}^1_0(\Omega)$
   $$
   \begin{aligned}
   &a_\varepsilon(v, u_\varepsilon - u) \\
   &\quad = (1 - k)\langle \operatorname{res}_\varepsilon\mathsf{D}v, \operatorname{res}_\varepsilon\mathsf{D}u \rangle
   \end{aligned}
   $$
   and
   $$
   \lVert \mathsf{D}(u_\varepsilon - u) \rVert \le \frac{|1 - k|}{k_*}\,\lVert \operatorname{res}_\varepsilon\mathsf{D}u \rVert.
   $$
   For fixed $k$ the right-hand side tends to $0$ as $\varepsilon \to 0$.
3. (Difference of the values)
   $$
   \begin{aligned}
   &J(u_\varepsilon) - J(u) \\
   &\quad = (1 - k)\langle \operatorname{res}_\varepsilon\mathsf{D}u, \operatorname{res}_\varepsilon\mathsf{D}q_\varepsilon \rangle \\
   &\quad = (1 - k)\langle \operatorname{res}_\varepsilon\mathsf{D}u_\varepsilon, \operatorname{res}_\varepsilon\mathsf{D}q \rangle.
   \end{aligned}
   $$
4. (Comparison of the compliance) If $k \le 1$, then $\langle f, u_\varepsilon \rangle \ge \langle f, u \rangle$, and if $k \ge 1$, then $\langle f, u_\varepsilon \rangle \le \langle f, u \rangle$.
5. (Solutions given by formulas) Let $w_{\mathrm{i}}$ be twice continuously differentiable on an open set containing $C(z, \varepsilon)$ and $w_{\mathrm{e}}$ on an open set containing $\Omega - B_\varepsilon$, with $w_{\mathrm{i}}(x) = w_{\mathrm{e}}(x)$ whenever $\lVert x - z \rVert = \varepsilon$. Let $w$ be the function equal to $w_{\mathrm{i}}$ on $C(z, \varepsilon)$ and to $w_{\mathrm{e}}$ elsewhere, suppose $J_\Omega w \in \mathbf{H}^1_0(\Omega)$, and suppose $w_{\mathrm{e}}$ and its partial derivatives are square-integrable on $\Omega - C(z, \varepsilon)$. Suppose also that $f = J_\Omega f_0$ with $f_0$ continuous and square-integrable on $\Omega$. Then $u_\varepsilon = J_\Omega w$ precisely when $-k\operatorname{lap} w_{\mathrm{i}} = f_0$ on $B_\varepsilon$, $-\operatorname{lap} w_{\mathrm{e}} = f_0$ on $\Omega - C(z, \varepsilon)$, and for all $x$ with $\lVert x - z \rVert = \varepsilon$
   $$
   \begin{aligned}
   &k\langle \operatorname{grad} w_{\mathrm{i}}(x), x - z \rangle \\
   &\quad = \langle \operatorname{grad} w_{\mathrm{e}}(x), x - z \rangle.
   \end{aligned}
   $$
:::

## 직관

나무판에 작은 구리 단추를 박거나 스티로폼 단추를 박는다고 합시다. 판의 모양은 그대로이고 단추가 있는 자리의 전도율만 바뀝니다. 구리이면 $k > 1$, 스티로폼이면 $k < 1$입니다. 열을 넣는 방식 $f$는 단추 위에서도 바꾸지 않습니다.

바뀐 온도에서 처음 온도를 빼면 그 차는 단추에서 비롯됩니다. (2)의 오른쪽에는 단추 위의 기울기만 들어 있습니다. 처음에 단추 자리에 기울기가 없었다면, 곧 열이 지나가지 않았다면 단추를 박아도 아무 일도 일어나지 않습니다.

(3)의 두 식은 어림이 아니라 등식입니다. 다만 바뀐 문제의 해 $q_\varepsilon$이나 $u_\varepsilon$이 들어 있습니다. 단추 안에서 그 기울기가 어떤 모양인지를 알아야 원판이 작을 때의 값을 셈할 수 있습니다.

## 증명

:::idea
$\gamma_\varepsilon - 1$은 원판의 지시함수의 $k - 1$배이므로 $a_\varepsilon - a$는 원판 위의 내적의 $k - 1$배이다. 두 방정식을 빼면 (2)이고, 섭동된 수반 상태를 쓰는 등식에 넣으면 (3)이다.
:::

:::hint
$a_\varepsilon(v, u_\varepsilon) = \langle v, f \rangle = a(v, u)$이다.
:::

:::hint
(4)에서는 $\frac{1}{2}a_\varepsilon(v, v) - \langle f, v \rangle$의 최솟값을 $k$가 다를 때 견주어라.
:::

:::proof
$\gamma_\varepsilon$은 유계이고 원 $\{x : \lVert x - z \rVert = \varepsilon\}$ 밖에서 연속이다. 원의 부피는 $0$이므로([[area-of-a-disc|원판의 넓이]]의 (2)) $\gamma_\varepsilon$은 상자마다 적분가능하고(열린집합에서 제곱적분가능한 함수의 (4)의 (ii)), $k_* \le \gamma_\varepsilon \le \max(1, k)$이다. 따라서 디리클레 문제의 약한 해의 (2)에 의해 네 벡터가 하나씩 있다. 같은 항목의 (1)에 의해 모든 $v \in \mathbf{H}^1_0(\Omega)$에서 $a(v, u) = a_\varepsilon(v, u_\varepsilon) = \langle v, f \rangle$이고 $a(v, q) = a_\varepsilon(v, q_\varepsilon) = \langle v, h \rangle$이다.

**(1).** 유계 함수를 곱하는 작용소의 (2)의 (i)에 의해 부피가 $0$인 원에서 $\gamma_\varepsilon$의 값을 바꾸어도 $\mathsf{M}_{\gamma_\varepsilon}$은 같다. 그러므로 $\mathsf{M}_{\gamma_\varepsilon}$은 항등사상에 $B_\varepsilon$의 지시함수를 곱하는 작용소의 $k - 1$배를 더한 것이다. 같은 항목의 (4)의 (ii)와 𝐋² 에서의 제한과 영 연장의 (2)의 (ii)에 의해 그 작용소로 만든 내적은 $B_\varepsilon$으로 제한한 것들의 내적이다. 곧 첫 식이 성립한다. 부등식은 유계 함수를 곱하는 작용소의 (3)이다. $k = 1$이면 $a_\varepsilon = a$이므로 두 문제가 같다.

**(2).** $a_\varepsilon(v, u_\varepsilon) = a(v, u)$이므로 $a_\varepsilon(v, u_\varepsilon - u) = a(v, u) - a_\varepsilon(v, u)$이고, (1)을 쓰면 첫 식이다. $v = u_\varepsilon - u$를 넣고 (1)의 부등식과 코시–슈바르츠 부등식을 쓰면
$$
\begin{aligned}
&k_*\lVert \mathsf{D}v \rVert^2 \\
&\quad \le |1 - k|\,\lVert \operatorname{res}_\varepsilon\mathsf{D}v \rVert\,\lVert \operatorname{res}_\varepsilon\mathsf{D}u \rVert
\end{aligned}
$$
이다. $\lVert \operatorname{res}_\varepsilon\mathsf{D}v \rVert \le \lVert \mathsf{D}v \rVert$이므로 둘째 식을 얻는다. 마지막 말을 보이자. $G \in \mathbf{L}^2(\Omega)$이고 $\eta > 0$이라 하자. 열린집합의 𝐋² 공간에서 $J_\Omega$의 상은 조밀하므로 $\lVert G - J_\Omega\varphi \rVert < \eta$인 $\varphi \in C_c(\Omega)$가 있다. $|\varphi| \le M$이면
$$
\begin{aligned}
&\lVert \operatorname{res}_{B_\varepsilon}G \rVert \\
&\quad \le \eta + \lVert \operatorname{res}_{B_\varepsilon}J_\Omega\varphi \rVert \\
&\quad \le \eta + M\sqrt{\pi}\,\varepsilon
\end{aligned}
$$
이다. $\varepsilon$이 충분히 작으면 이 값은 $2\eta$보다 작다. $G = \mathsf{D}_1u$와 $G = \mathsf{D}_2u$에 쓴다.

**(3).** $a$와 $a_\varepsilon$은 대칭이고, [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)에 의해 $\mathbf{H}^1_0(\Omega)$ 위의 유계이고 강압적인 쌍선형 형식이다. $q$는 $a$와 $J$의, $q_\varepsilon$은 $a_\varepsilon$과 $J$의 [[adjoint-state|수반 상태]]이다. 하중은 두 문제에서 같으므로 [[difference-formula-with-the-perturbed-adjoint|섭동된 수반 상태로 적은 차]]의 (1)에 의해 왼쪽은 $-(a_\varepsilon - a)(u, q_\varepsilon)$이고 (2)에 의해 $-(a_\varepsilon - a)(u_\varepsilon, q)$이다. (1)을 넣는다.

**(4).** $F_\varepsilon(v) = \frac{1}{2}a_\varepsilon(v, v) - \langle f, v \rangle$, $F(v) = \frac{1}{2}a(v, v) - \langle f, v \rangle$라 하자. [[weak-problem-on-a-closed-subspace|닫힌 부분공간으로 좁힌 약한 문제]]의 (3)을 부분공간이 전체인 경우에 쓰면, $F_\varepsilon$의 최솟값은 $-\frac{1}{2}\langle f, u_\varepsilon \rangle$이고 $F$의 최솟값은 $-\frac{1}{2}\langle f, u \rangle$이다. $k \le 1$이면 (1)에 의해 모든 $v$에서 $F_\varepsilon(v) \le F(v)$이므로 최솟값도 그렇고, $-2$를 곱하면 첫 부등식이다. $k \ge 1$이면 부등호가 모두 반대이다.

**(5).** [[transmission-conditions|두 물질이 맞닿은 면의 조건]]의 (1)에서 $p = z$, $r = \varepsilon$으로 두면, 적힌 세 조건은 $J_\Omega w$가 $-\operatorname{div}(\gamma_\varepsilon\operatorname{grad} w) = f$를 약한 꼴로 만족하는 것과 같다. $J_\Omega w \in \mathbf{H}^1_0(\Omega)$이므로 이것은 $J_\Omega w$가 약한 해라는 것과 같고, 약한 해는 하나뿐이다.
:::

## 예시와 반례

:::example[가운데에 단추를 박은 원판]
$\Omega = B(0, 1)$, $z = 0$, $0 < \varepsilon < 1$이고 $f = h = J_\Omega1$이라 합시다. $r = \lVert x \rVert$로 쓰고
$$
\begin{aligned}
&(r \le \varepsilon) \quad w(x) = \frac{1 - \varepsilon^2}{4} + \frac{\varepsilon^2 - r^2}{4k}, \\
&(r \ge \varepsilon) \quad w(x) = \frac{1 - r^2}{4}
\end{aligned}
$$
로 둡니다. 두 식은 $r = \varepsilon$에서 같고, $-k\operatorname{lap} w = 1$과 $-\operatorname{lap} w = 1$이 각각 성립하며, $k$를 곱한 안쪽의 법선 도함수와 바깥쪽의 법선 도함수는 모두 $-\frac{\varepsilon}{2}$입니다. 경계에서 $0$이므로 $J_\Omega w \in \mathbf{H}^1_0(\Omega)$이고([[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (ii)) (5)에 의해 $u_\varepsilon = J_\Omega w$입니다. 바깥쪽의 온도는 단추가 없을 때와 똑같습니다. (3)을 쓰면
$$
\begin{aligned}
J(u_\varepsilon) - J(u) &= (1 - k)\int_{B_\varepsilon} \frac{r}{2}\cdot\frac{r}{2k} \\
&= \frac{\pi(1 - k)}{8k}\,\varepsilon^4
\end{aligned}
$$
입니다. $u$의 기울기가 가운데에서 $0$이므로 변화가 넓이 $\pi\varepsilon^2$보다 훨씬 작습니다.
:::

:::counterexample[$k = 0$을 그대로 넣기]
$k = 0$이면 $a_\varepsilon(v, v)$에 원판 위의 기울기가 들어가지 않습니다. $B_\varepsilon$에 포함되는 콤팩트 집합 밖에서 $0$인 시험함수 $\varphi$가 주는 $v$를 넣으면 $a_\varepsilon(v, w)$는 모든 $w$에서 $0$입니다. 그래서 $\langle v, f \rangle \ne 0$인 그런 $v$가 있으면 약한 해가 없습니다. 예를 들어 $f = J_\Omega1$일 때 그렇습니다. 열이 들어오는데 나갈 길이 없는 원판에는 정상 상태의 온도가 없습니다. 모든 $k > 0$에서는 해가 있습니다.
:::

## 확인 질문

:::check[$B_\varepsilon$에서 $\operatorname{res}_\varepsilon\mathsf{D}u = 0$이면 $k$가 무엇이든 $u_\varepsilon = u$인가?]
그렇습니다. (2)의 부등식의 오른쪽이 $0$이므로 $\mathsf{D}(u_\varepsilon - u) = 0$이고, 푸앵카레–프리드릭스 부등식에 의해 $u_\varepsilon = u$입니다.
:::

:::check[$k < 1$이면 모든 $h$에서 $J(u_\varepsilon) \ge J(u)$인가?]
아닙니다. (4)는 $h = f$일 때의 부등식입니다. $h = -f$이면 $J(u_\varepsilon) - J(u) = -(\langle f, u_\varepsilon \rangle - \langle f, u \rangle)$이므로 $0$ 이하입니다.
:::
