---
title: 전도율에 대한 미분
title_en: Derivative with Respect to the Conductivity
aliases: [전도율에 대한 도함수, 계수에 대한 미분, 일차 어림의 변화, derivative with respect to the conductivity, sensitivity to the coefficient]
kind: theorem
field: partial-differential-equations
msc: ["35R05", "49K40", "35B30"]
level: undergrad
summary: "전도율을 조금 바꿀 때 해로 정해지는 수가 얼마나 바뀌는지를, 처음 전도율에서 푼 해와 수반 상태의 기울기를 곱한 적분으로 적는다. 오차는 바꾼 양의 제곱의 상수배이다. 작은 원판에서만 전도율을 바꾸는 경우의 일차항을 원판의 넓이로 나눈 극한도 구한다."
requires: [weak-solution-of-the-dirichlet-problem, poincare-friedrichs-inequality, weak-derivative, sobolev-space-h1, sobolev-space-h1-zero, l2-space-of-an-open-set, integral-on-an-open-set, multiplication-operators-on-l2-of-an-open-set, restriction-and-zero-extension-in-l2, differentiable-family-of-weak-problems, adjoint-state, difference-formula-with-the-perturbed-adjoint, open-ball, area-of-a-disc, vanishing-boundary-values-criterion]
proof: full
sources:
  - ref: sturm-topological-sensitivities
    loc: "4.4절, Lemma 4.8 과 증명, 식 (4.27)–(4.28) (p.13)"
    checked: original
    note: "출처는 반선형 방정식에서, 섭동되지 않은 상태와 수반 상태를 넣은 라그랑지언의 차를 계수가 바뀐 작은 집합 ω_ε 의 부피로 나눈 극한을 구한다. 식 (4.27)의 첫째 항이 이 항목의 (5)에 해당하고, 나머지 두 항은 영차항과 오른쪽 변도 바뀌기 때문에 생긴다. 출처의 수반 상태는 이 항목과 부호가 반대이다."
  - ref: laurain-sturm-distributed-shape-derivative
    loc: "2절, 식 (2.1)–(2.2) (p.5), Theorem 2.1 (p.6)"
    checked: original
    note: "매개변수를 갖는 방정식의 해로 정해지는 수를 수반 방정식으로 미분하는 일반적인 정리이다. 이 항목은 매개변수가 전도율인 경우이고, 섭동된 상태를 쓰는 차의 등식에서 바로 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 유계 열린집합이다. 약한 해와 계수의 조건은 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]], $\mathsf{D}u$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $\mathbf{L}^2(\Omega)$와 $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], 상자마다 적분가능은 [[integral-on-an-open-set|열린집합 위의 적분]], $\mathsf{M}_\beta$는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 것이다. 고르게 미분가능한 모임은 [[differentiable-family-of-weak-problems|매개변수를 갖는 약한 문제의 미분]], 수반 상태는 [[adjoint-state|수반 상태]]의 것이다.

$\gamma_0, \beta : \Omega \to \mathbb{R}$는 상자마다 적분가능하고, 양수 $c$, $C$, $B$가 있어 $\Omega$의 모든 점에서 $c \le \gamma_0 \le C$, $|\beta| \le B$라 하자. $t_0 = \frac{c}{2B}$라 하고 $|t| \le t_0$인 실수 $t$마다
$$
\begin{aligned}
&\gamma_t = \gamma_0 + t\beta, \\
&a_t(v, w) = \langle \mathsf{D}v, \mathsf{M}_{\gamma_t}\mathsf{D}w \rangle
\end{aligned}
$$
로 둔다($v, w \in \mathbf{H}^1_0(\Omega)$). $\Omega$에서 $\gamma_t \ge \frac{c}{2}$이다. $f, h \in \mathbf{L}^2(\Omega)$이고, $u_t \in \mathbf{H}^1_0(\Omega)$는 $-\operatorname{div}(\gamma_t\operatorname{grad} u_t) = f$의 약한 해, $q \in \mathbf{H}^1_0(\Omega)$는 $-\operatorname{div}(\gamma_0\operatorname{grad} q) = h$의 약한 해이다. $J(v) = \langle h, v \rangle$로 둔다.

1. (형식의 미분) $a_t$는 $\mathbf{H}^1_0(\Omega)$ 위의 유계이고 대칭이며 강압적인 쌍선형 형식이다. 모임 $(a_t)$는 $0$에서 고르게 미분가능하고 그 도함수는
   $$
   a'(v, w) = \langle \mathsf{D}v, \mathsf{M}_\beta\mathsf{D}w \rangle
   $$
   이다. $q$는 $a_0$과 $J$의 수반 상태이다.
2. (값의 미분) $t$에서의 값이 $J(u_t)$인 함수는 $0$에서 미분가능하고 미분계수는
   $$
   -\langle \mathsf{D}u_0, \mathsf{M}_\beta\mathsf{D}q \rangle
   $$
   이다.
3. (차와 오차) $|t| \le t_0$이면
   $$
   \begin{aligned}
   &J(u_t) - J(u_0) \\
   &\quad = -t\,\langle \mathsf{D}u_t, \mathsf{M}_\beta\mathsf{D}q \rangle
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   &\bigl| J(u_t) - J(u_0) \\
   &\qquad + t\,\langle \mathsf{D}u_0, \mathsf{M}_\beta\mathsf{D}q \rangle \bigr| \\
   &\quad \le \frac{2B^2t^2}{c}\,\lVert \mathsf{D}u_0 \rVert\,\lVert \mathsf{D}q \rVert
   \end{aligned}
   $$
   이다.
4. (컴플라이언스) $h = f$이면 $q = u_0$이고 (2)의 미분계수는 $-\langle \mathsf{D}u_0, \mathsf{M}_\beta\mathsf{D}u_0 \rangle$이다. $\beta \ge 0$이면 이 값은 $0$ 이하이다.
5. (작은 원판의 전도율) $n = 2$, $\gamma_0 = 1$이고 $k$가 양수이며, $z \in \Omega$이고 $\rho_0 > 0$이 $C(z, \rho_0) \subseteq \Omega$를 만족한다고 하자($C$와 $B$는 [[open-ball|닫힌 공과 열린 공]]). $B(z, \rho_0)$에서 연속미분가능한 함수 $U$, $Q$가 있어 $j = 1, 2$와 $0 < \varepsilon < \rho_0$인 모든 $\varepsilon$에서
   $$
   \begin{aligned}
   \operatorname{res}_{B(z, \varepsilon)}\mathsf{D}_ju_0 &= J_{B(z, \varepsilon)}(\partial_jU), \\
   \operatorname{res}_{B(z, \varepsilon)}\mathsf{D}_jq &= J_{B(z, \varepsilon)}(\partial_jQ)
   \end{aligned}
   $$
   라 하자. $\beta$가 $B(z, \varepsilon)$에서 $k - 1$이고 그 밖에서 $0$인 함수일 때 (2)의 미분계수를 $L_\varepsilon$이라 하면
   $$
   \begin{aligned}
   &L_\varepsilon = (1 - k) \\
   &\quad \cdot \int_{B(z, \varepsilon)} \langle \operatorname{grad} U, \operatorname{grad} Q \rangle
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   &\lim_{\varepsilon \to 0^+} \frac{L_\varepsilon}{\pi\varepsilon^2} \\
   &\ = (1 - k) \\
   &\quad \cdot \langle \operatorname{grad} U(z), \operatorname{grad} Q(z) \rangle
   \end{aligned}
   $$
   이다. $L_\varepsilon$을 전도율을 $1$에서 $k$로 바꿀 때의 **일차 어림**이라 한다.
:::

:::english
Let $\Omega$ be a bounded open subset of $\mathbb{R}^n$. Weak solutions and the condition on the coefficients are as in the entry on weak solutions of the Dirichlet problem, $\mathsf{D}u$ as in the entry on weak derivatives, $\mathbf{H}^1_0(\Omega)$ as in its own entry, $\mathbf{L}^2(\Omega)$ and $J_\Omega$ as in the entry on the $\mathbf{L}^2$ space of an open set, integrability on every box as in the entry on integrals over an open set, $\mathsf{M}_\beta$ as in the entry on multiplication by bounded functions, and $\operatorname{res}_V$ as in the entry on restriction and extension by zero. Uniformly differentiable families are as in the entry on weak problems with a parameter, and the adjoint state is as in its own entry.

Let $\gamma_0, \beta : \Omega \to \mathbb{R}$ be integrable on every box, and let there be positive numbers $c$, $C$, $B$ with $c \le \gamma_0 \le C$ and $|\beta| \le B$ at all points of $\Omega$. Put $t_0 = \frac{c}{2B}$ and, for each real $t$ with $|t| \le t_0$,
$$
\begin{aligned}
&\gamma_t = \gamma_0 + t\beta, \\
&a_t(v, w) = \langle \mathsf{D}v, \mathsf{M}_{\gamma_t}\mathsf{D}w \rangle
\end{aligned}
$$
for $v, w \in \mathbf{H}^1_0(\Omega)$. On $\Omega$ we have $\gamma_t \ge \frac{c}{2}$. Let $f, h \in \mathbf{L}^2(\Omega)$, let $u_t \in \mathbf{H}^1_0(\Omega)$ be the weak solution of $-\operatorname{div}(\gamma_t\operatorname{grad} u_t) = f$, and let $q \in \mathbf{H}^1_0(\Omega)$ be the weak solution of $-\operatorname{div}(\gamma_0\operatorname{grad} q) = h$. Put $J(v) = \langle h, v \rangle$.

1. (Derivative of the form) $a_t$ is a bounded, symmetric and coercive bilinear form on $\mathbf{H}^1_0(\Omega)$. The family $(a_t)$ is uniformly differentiable at $0$ and its derivative is
   $$
   a'(v, w) = \langle \mathsf{D}v, \mathsf{M}_\beta\mathsf{D}w \rangle.
   $$
   The vector $q$ is the adjoint state of $a_0$ and $J$.
2. (Derivative of the value) The function whose value at $t$ is $J(u_t)$ is differentiable at $0$, and its derivative is
   $$
   -\langle \mathsf{D}u_0, \mathsf{M}_\beta\mathsf{D}q \rangle.
   $$
3. (Difference and error) If $|t| \le t_0$, then
   $$
   \begin{aligned}
   &J(u_t) - J(u_0) \\
   &\quad = -t\,\langle \mathsf{D}u_t, \mathsf{M}_\beta\mathsf{D}q \rangle
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   &\bigl| J(u_t) - J(u_0) \\
   &\qquad + t\,\langle \mathsf{D}u_0, \mathsf{M}_\beta\mathsf{D}q \rangle \bigr| \\
   &\quad \le \frac{2B^2t^2}{c}\,\lVert \mathsf{D}u_0 \rVert\,\lVert \mathsf{D}q \rVert.
   \end{aligned}
   $$
4. (Compliance) If $h = f$, then $q = u_0$ and the derivative in (2) is $-\langle \mathsf{D}u_0, \mathsf{M}_\beta\mathsf{D}u_0 \rangle$. If $\beta \ge 0$, this value is at most $0$.
5. (The conductivity of a small disc) Let $n = 2$, $\gamma_0 = 1$ and let $k$ be positive, and let $z \in \Omega$ and $\rho_0 > 0$ satisfy $C(z, \rho_0) \subseteq \Omega$. Suppose there are continuously differentiable functions $U$, $Q$ on $B(z, \rho_0)$ such that for $j = 1, 2$ and all $\varepsilon$ with $0 < \varepsilon < \rho_0$
   $$
   \begin{aligned}
   \operatorname{res}_{B(z, \varepsilon)}\mathsf{D}_ju_0 &= J_{B(z, \varepsilon)}(\partial_jU), \\
   \operatorname{res}_{B(z, \varepsilon)}\mathsf{D}_jq &= J_{B(z, \varepsilon)}(\partial_jQ).
   \end{aligned}
   $$
   When $\beta$ is the function equal to $k - 1$ on $B(z, \varepsilon)$ and $0$ elsewhere, call the derivative in (2) $L_\varepsilon$. Then
   $$
   \begin{aligned}
   &L_\varepsilon = (1 - k) \\
   &\quad \cdot \int_{B(z, \varepsilon)} \langle \operatorname{grad} U, \operatorname{grad} Q \rangle
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   &\lim_{\varepsilon \to 0^+} \frac{L_\varepsilon}{\pi\varepsilon^2} \\
   &\ = (1 - k) \\
   &\quad \cdot \langle \operatorname{grad} U(z), \operatorname{grad} Q(z) \rangle.
   \end{aligned}
   $$
   We call $L_\varepsilon$ the **first-order guess** for changing the conductivity from $1$ to $k$.
:::

## 직관

판의 한 곳에서 전도율을 조금 올리면 온도 분포 전체가 바뀝니다. 그렇지만 우리가 재는 수 $J(u)$ 하나의 변화만 알고 싶다면 온도를 다시 풀 필요가 없습니다. 바꾼 곳에서 처음 온도의 기울기와 수반 상태의 기울기를 곱해 더하면 됩니다. 기울기가 $0$인 곳에는 지나가는 열이 없으므로, 그곳의 전도율을 바꾼 효과는 일차항에 나타나지 않습니다. 두 기울기가 수직인 곳도 마찬가지입니다.

음의 부호는 저항의 반대로 읽을 수 있습니다. $h = f$일 때 $J(u)$는 열을 넣은 곳의 온도를 모은 것입니다. 전도율을 올리면 열이 더 쉽게 빠져나가 이 수의 미분계수는 $0$ 이하입니다.

(5)에서는 전도율을 조금 바꾸는 것이 아니라 $1$에서 $k$로 한꺼번에 바꾸고 싶습니다. 일차 어림은 기울기가 처음 그대로라고 여기고 셈한 값입니다. 실제로는 전도율을 바꾼 원판 안에서 기울기도 함께 바뀌므로, 원판이 아무리 작아도 이 어림이 맞으리라는 보장이 없습니다.

## 증명

:::idea
$a_t - a_0$은 정확히 $t$의 일차식이다. 섭동된 상태를 쓰는 차의 등식에 넣으면 (3)의 등식이고, $u_t$를 $u_0$으로 바꾼 오차는 해의 차의 어림으로 잰다.
:::

:::hint
$(a_t - a_0)(v, w) = t\,\langle \mathsf{D}v, \mathsf{M}_\beta\mathsf{D}w \rangle$이다.
:::

:::hint
(5)에서는 원판 위에서만 $0$이 아닌 함수를 곱하는 것이 제한한 뒤 영 연장하는 것임을 쓴다.
:::

:::proof
$|t| \le t_0$이면 $|t\beta| \le \frac{c}{2}$이므로 $\gamma_t \ge \frac{c}{2}$이다.

**(1).** 유계 함수를 곱하는 작용소의 (1)과 (3)에 의해 $a_t$는 대칭인 쌍선형 형식이고
$$
\begin{aligned}
|a_t(v, w)| &\le \Bigl(C + \frac{c}{2}\Bigr)\lVert \mathsf{D}v \rVert\,\lVert \mathsf{D}w \rVert, \\
a_t(v, v) &\ge \frac{c}{2}\lVert \mathsf{D}v \rVert^2
\end{aligned}
$$
이다. $\lVert \mathsf{D}v \rVert$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]]의 노름 이하이므로 $a_t$는 유계이고, [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)에 의해 $\lVert \mathsf{D}v \rVert$는 그 노름의 양의 상수배 이상이므로 강압적이다. $\mathsf{M}_{\gamma_t} = \mathsf{M}_{\gamma_0} + t\,\mathsf{M}_\beta$이므로 모든 $v, w \in \mathbf{H}^1_0(\Omega)$에서
$$
\begin{aligned}
&a_t(v, w) - a_0(v, w) \\
&\quad = t\,\langle \mathsf{D}v, \mathsf{M}_\beta\mathsf{D}w \rangle
\end{aligned}
$$
이다. 이 식을 (가)라 하자. 오른쪽의 형식은 유계이고, 고르게 미분가능하다는 정의의 왼쪽은 $0$이다. 디리클레 문제의 약한 해의 (1)에 의해 모든 $v \in \mathbf{H}^1_0(\Omega)$에서 $a_0(v, q) = \langle v, h \rangle = J(v)$이므로 $q$는 수반 상태이다. 마찬가지로 $a_t(v, u_t) = \langle v, f \rangle$이고, $a_t$가 대칭이므로 $u_t$는 [[differentiable-family-of-weak-problems|매개변수를 갖는 약한 문제의 미분]]에서처럼 미지의 벡터를 첫째 자리에 둔 상태방정식 $a_t(u_t, v) = \langle f, v \rangle$의 해이기도 하다.

**(3).** 하중은 $t$에 따라 바뀌지 않으므로 [[difference-formula-with-the-perturbed-adjoint|섭동된 수반 상태로 적은 차]]의 (2)와 (가)에서 첫 등식이 나온다. 여기서 $u_t$를 $u_0 + (u_t - u_0)$으로 쓰면 남은 부등식의 왼쪽은
$$
|t|\,\bigl|\langle \mathsf{D}(u_t - u_0), \mathsf{M}_\beta\mathsf{D}q \rangle\bigr|
$$
이고, 이것은 $B|t|\,\lVert \mathsf{D}(u_t - u_0) \rVert\,\lVert \mathsf{D}q \rVert$ 이하이다. 디리클레 문제의 약한 해의 (3)의 (ii)를 $\gamma_t$와 $\gamma_0$에 쓰면, $\gamma_t \ge \frac{c}{2}$이고 $|\gamma_t - \gamma_0| \le B|t|$이므로
$$
\lVert \mathsf{D}(u_t - u_0) \rVert \le \frac{2}{c}\,B|t|\,\lVert \mathsf{D}u_0 \rVert
$$
이다. 둘을 합치면 된다.

**(2).** $t \ne 0$일 때 (3)의 부등식을 $|t|$로 나누면 오른쪽은 $t \to 0$일 때 $0$으로 간다.

**(4).** $h = f$이면 $q$와 $u_0$은 같은 문제의 약한 해이므로 같다. $\beta \ge 0$이면 유계 함수를 곱하는 작용소의 (3)에 의해 $\langle \mathsf{D}u_0, \mathsf{M}_\beta\mathsf{D}u_0 \rangle \ge 0$이다.

**(5).** $V = B(z, \varepsilon)$이라 하자. $V$의 경계는 원이고 [[area-of-a-disc|원판의 넓이]]의 (2)에 의해 부피가 $0$이므로, 유계 함수를 곱하는 작용소의 (4)의 (ii)에 의해 $V$의 지시함수를 곱하는 작용소는 $w$를 $\operatorname{ext}_\Omega(\operatorname{res}_Vw)$로 보낸다. 𝐋² 에서의 제한과 영 연장의 (2)의 (ii)와 가정에 의해
$$
\begin{aligned}
&\langle \mathsf{D}_ju_0, \mathsf{M}_\beta\mathsf{D}_jq \rangle \\
&\quad = (k - 1)\langle \operatorname{res}_V\mathsf{D}_ju_0, \operatorname{res}_V\mathsf{D}_jq \rangle \\
&\quad = (k - 1)\int_V \partial_jU\,\partial_jQ
\end{aligned}
$$
이다. $j = 1, 2$에 대하여 더하고 부호를 바꾸면 $L_\varepsilon$의 식이다. 적분하는 함수 $G = \langle \operatorname{grad} U, \operatorname{grad} Q \rangle$는 $z$에서 연속이다. 양수 $\eta$에 대하여 $\varepsilon$이 충분히 작으면 $V$에서 $|G - G(z)| \le \eta$이고, $V$의 넓이는 $\pi\varepsilon^2$이므로(원판의 넓이의 (3))
$$
\Bigl|\int_V G - \pi\varepsilon^2G(z)\Bigr| \le \eta\,\pi\varepsilon^2
$$
이다. $(1 - k)$를 곱하고 $\pi\varepsilon^2$으로 나누면 극한을 얻는다.
:::

## 예시와 반례

:::example[모든 곳에서 같은 비율로 바꾸기]
$\gamma_0 = 1$, $\beta = 1$이라 합시다. $u_t = \frac{1}{1 + t}u_0$이므로 $J(u_t) = \frac{1}{1 + t}J(u_0)$이고 $0$에서의 미분계수는 $-J(u_0)$입니다. (2)의 값은 $-\langle \mathsf{D}u_0, \mathsf{D}q \rangle$인데, $q$의 방정식에 $v = u_0$을 넣으면 이것도 $-J(u_0)$입니다.
:::

:::counterexample[구간에서 전도율을 한꺼번에 바꾸기]
$\Omega = (-1, 1)$, $\gamma_0 = 1$, $f = h = J_\Omega1$이고 $0 < r < 1$이며 $k$는 $1$이 아닌 양수라 합시다. $\gamma$는 $(-r, r)$에서 $k$, 그 밖에서 $1$입니다. $w(x) = \int_x^1 \frac{s}{\gamma(s)}\,ds$는 $[-1, 1]$에서 연속이고 두 끝에서 $0$이며, $\pm r$이 아닌 점에서 $\gamma w' = -x$입니다. 그래서 $J_\Omega w$는 $\mathbf{H}^1_0(\Omega)$의 원소이고([[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (ii)), 부분적분하면 전도율이 $\gamma$인 문제의 약한 해입니다.
$$
\begin{aligned}
\int_{-1}^1 w &= \int_{-1}^1 \frac{x^2}{\gamma(x)}\,dx \\
&= \frac{2}{3}(1 - r^3) + \frac{2r^3}{3k}
\end{aligned}
$$
이므로 $J$의 실제 변화는 $\frac{2r^3}{3}\cdot\frac{1 - k}{k}$입니다. 일차항으로 어림하면 $u_0' = -x$이므로 $(1 - k)\int_{-r}^r x^2\,dx = \frac{2r^3}{3}(1 - k)$입니다. 두 수의 비는 $\frac{1}{k}$이고 $r$가 아무리 작아도 $1$에 가까워지지 않습니다. 바꾸는 구간을 줄이는 것은 바꾸는 양 $k - 1$을 줄이는 것과 다릅니다.
:::

:::remark[(3)의 부등식을 작은 원판에 쓰면]
(5)의 상황에서 $t = 1$에 이르려면 $1 \le \frac{1}{2B}$이어야 하므로 $B = |k - 1| \le \frac{1}{2}$인 $k$에만 (3)을 쓸 수 있습니다. 그때에도 오차의 한계 $2(k - 1)^2\lVert \mathsf{D}u_0 \rVert\,\lVert \mathsf{D}q \rVert$에는 $\varepsilon$이 들어 있지 않습니다. 한편 $L_\varepsilon$은 $\varepsilon^2$의 상수배를 넘지 않습니다. 그러므로 (3)만으로는 일차 어림이 작은 원판의 실제 변화에 가깝다고 말할 수 없습니다.
:::

## 확인 질문

:::check[$\beta$가 $0$이 아닌 곳에서 $\operatorname{grad} u_0$과 $\operatorname{grad} q$가 늘 수직이면 전도율을 바꾸어도 $J(u_t)$는 그대로인가?]
미분계수는 $0$이지만 $J(u_t)$가 그대로라고는 할 수 없습니다. (3)의 등식에는 $u_0$이 아니라 $u_t$가 들어 있습니다. $\beta$가 $0$이 아닌 곳에서 $\operatorname{grad} q = 0$이면 (3)의 등식에 의해 $J(u_t)$가 바뀌지 않습니다.
:::

:::check[$k = 1$이면 (5)의 $L_\varepsilon$은 얼마인가? $z$의 둘레에서 $f = 0$이면 $L_\varepsilon$도 $0$인가?]
$k = 1$이면 $L_\varepsilon = 0$입니다. 둘레에서 $f = 0$이라고 해서 $0$이 되지는 않습니다. 식에 나오는 것은 $f$가 아니라 기울기이고, 열을 넣지 않는 곳에도 열은 지나갑니다.
:::
