---
title: 완전적분으로 풀기
title_en: Solving Hamilton's Equations by a Complete Integral
aliases: [여러 변수의 완전적분, 해밀턴–야코비 방정식의 완전적분, 야코비의 방법, 해밀턴–야코비 방법, complete integral of the Hamilton-Jacobi equation, Jacobi's method]
kind: theorem
field: mechanics
msc: ["70H20", "35F21"]
level: undergrad
summary: 매개변수 n개가 비퇴화로 든 해밀턴–야코비 방정식의 해를 완전적분이라 한다. 완전적분을 매개변수로 미분한 것을 상수로 두고 자리에 대해 풀면 해밀턴 방정식의 해를 얻고, 거꾸로 완전적분의 정의역에 머무는 동안의 해는 모두 이렇게 나온다. 해밀토니안이 시각에 의존하지 않으면 시각이 없는 방정식을 풀면 된다.
requires: [generating-function-of-a-canonical-transformation, canonical-transformation, hamiltonian-system-in-phase-space, open-set-in-metric-space, k-times-continuously-differentiable, continuously-differentiable-map, implicit-function-theorem, k-times-differentiable-inverse-function-theorem, inverse-function-theorem, continuous-function, interval, maximal-solution, differentiable-dependence-on-initial-values, derivative-and-monotonicity, invertible-matrix, determinant, vector-fields-and-forms, upper-bound-and-supremum]
proof: full
sources:
  - ref: zubelevich-integral-invariants
    loc: "11.2절, Remark 4, Definition 5, p.22; 완전적분으로 방정식을 푸는 문단과 변수분리, p.23"
    checked: original
    note: "출처는 완전적분을 새 해밀토니안이 0 인 정준변환의 생성함수로 보고, 그러면 해가 닫힌 꼴로 나온다고 적는다. (1)의 증명은 이 생각을 따르되, 정준변환이 전체에서 정의되지 않아도 되는 '점변환과 생성함수'의 (6)을 쓴다. p.23 은 매개변수를 새 자리로 보아도 되고 새 운동량으로 보아도 된다고 적는데, 예시 '자유 입자의 두 완전적분'이 두 경우를 하나씩 보인다. (5)의 식과, 예시 '평면의 중심력'이 쓰는 변수분리의 꼴도 p.23 에 있다."
  - ref: dunajski-integrable-systems
    loc: "1.2절, p.8"
    checked: original
    note: "출처는 새 해밀토니안이 새 운동량만의 함수가 되는 정준변환을 찾으면 새 운동량은 일정하고 새 자리는 시각의 일차식이라고 적는다. (5)의 (ii)와 같은 사실이다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.4절, 식 (8.72)–(8.74), pp.244–245"
    checked: original
    note: "출처는 자유도가 1 인 진동에서 운동량을 자리로 적분해, 새 해밀토니안이 새 운동량만의 함수가 되는 생성함수를 만든다. (5)에서 n = 1 인 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호·수치 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $\mathcal{W}$, $\mathcal{N}$은 $\mathbb{R}^{1+2n}$의 [[open-set-in-metric-space|열린집합]]이다. $H : \mathcal{W} \to \mathbb{R}$, $(t, q, p)$에서의 값이 $H(t, q, p)$인 함수는 두 번 [[k-times-continuously-differentiable|연속미분가능]]하고, 해밀턴 방정식은 [[hamiltonian-system-in-phase-space|자리–운동량 공간의 해밀턴계]]의 것이다. $\mathcal{N}$의 원소를 $q, \alpha \in \mathbb{R}^n$으로 $(t, q, \alpha)$라 쓴다. 편도함수의 표기 $S_q$, $S_\alpha$와 행렬 $S_{q\alpha}$는 [[generating-function-of-a-canonical-transformation|점변환과 생성함수]]의 것이다($P$의 자리에 $\alpha$).

**완전적분.** 두 번 연속미분가능한 함수 $S : \mathcal{N} \to \mathbb{R}$가 모든 $(t, q, \alpha) \in \mathcal{N}$에서 $(t, q, S_q) \in \mathcal{W}$이고
$$
\begin{aligned}
S_t + H(t, q, S_q) &= 0, \\
\det S_{q\alpha} &\ne 0
\end{aligned}
$$
일 때, 정확히 그때 $S$를 $\mathcal{N}$ 위의 $H$의 **완전적분**(complete integral)이라 한다. $S$의 편도함수는 $(t, q, \alpha)$에서의 값이다. 첫 식을 $H$의 **해밀턴–야코비 방정식**이라 한다.

다음이 성립한다. $S$는 $\mathcal{N}$ 위의 $H$의 완전적분이다.

1. (미분만으로 얻는 해) $I$가 [[interval|구간]]이고 $\alpha, \beta \in \mathbb{R}^n$이며, $q : I \to \mathbb{R}^n$이 연속이고 모든 $t \in I$에서 $(t, q(t), \alpha) \in \mathcal{N}$이고
   $$
   S_\alpha(t, q(t), \alpha) = \beta
   $$
   라 하자. 그러면 $q$는 미분가능하고, $p(t) = S_q(t, q(t), \alpha)$로 두면 $(q, p)$는 $H$의 해밀턴 방정식의 해이다.
2. (점마다 하나) $(t_0, q_0, \alpha) \in \mathcal{N}$이고 $\beta = S_\alpha(t_0, q_0, \alpha)$이면 $\varepsilon > 0$이 있어, $|t - t_0| < \varepsilon$인 $t$ 전체의 구간에서 연속이고 (1)의 가정을 만족하며 $q(t_0) = q_0$인 $q$가 정확히 하나 있다.
3. (거꾸로) $(t_0, q_0, \alpha) \in \mathcal{N}$이고, $(q, p)$가 $t_0$을 품는 구간 $I$ 위의 $H$의 해밀턴 방정식의 해이며
   $$
   \begin{aligned}
   q(t_0) &= q_0, \\
   p(t_0) &= S_q(t_0, q_0, \alpha)
   \end{aligned}
   $$
   이고 모든 $t \in I$에서 $(t, q(t), \alpha) \in \mathcal{N}$이라 하자. 그러면 모든 $t \in I$에서
   $$
   \begin{aligned}
   p(t) &= S_q(t, q(t), \alpha), \\
   S_\alpha(t, q(t), \alpha) &= S_\alpha(t_0, q_0, \alpha)
   \end{aligned}
   $$
   이다.
4. (처음 운동량 고르기) $(t_0, q_0, \alpha_0) \in \mathcal{N}$이고 $p_0 = S_q(t_0, q_0, \alpha_0)$이면 $\delta > 0$이 있어, $\lVert \tilde{p} - p_0 \rVert < \delta$인 모든 $\tilde{p} \in \mathbb{R}^n$에 대하여 $(t_0, q_0, \alpha) \in \mathcal{N}$이고 $S_q(t_0, q_0, \alpha) = \tilde{p}$인 $\alpha$가 있다.
5. (시각에 의존하지 않는 해밀토니안) $\mathcal{D}$와 $\mathcal{N}_1$이 $\mathbb{R}^{2n}$의 열린집합이고, $H : \mathcal{D} \to \mathbb{R}$와 $\mathscr{S} : \mathcal{N}_1 \to \mathbb{R}$가 두 번 연속미분가능하며, $h$는 $\mathbb{R}^n$의 열린집합 위의 두 번 연속미분가능한 실숫값 함수라 하자. 모든 $(q, \alpha) \in \mathcal{N}_1$에서 $\alpha$는 $h$의 정의역의 점이고 $(q, \mathscr{S}_q) \in \mathcal{D}$이며
   $$
   \begin{aligned}
   H(q, \mathscr{S}_q) &= h(\alpha), \\
   \det \mathscr{S}_{q\alpha} &\ne 0
   \end{aligned}
   $$
   이라 하자. $\mathscr{S}$의 편도함수는 $(q, \alpha)$에서의 값이다.
   - (i) $(q, \alpha) \in \mathcal{N}_1$인 $(t, q, \alpha)$ 전체의 집합에서 $S(t, q, \alpha) = \mathscr{S}(q, \alpha) - th(\alpha)$는 $H$의 완전적분이다. (1)의 식은
     $$
     \begin{aligned}
     &\mathscr{S}_\alpha(q(t), \alpha) \\
     &\quad = \beta + t\operatorname{grad} h(\alpha)
     \end{aligned}
     $$
     가 된다. 특히 $h(\alpha) = \alpha_1$이면 오른쪽에서 $t$에 의존하는 성분은 첫째 성분 $\beta_1 + t$뿐이다.
   - (ii) $\mathscr{S}$가 [[canonical-transformation|정준변환]] $\Psi$의 생성함수이면($P = \alpha$) $\Psi$의 정의역에서 $H = h \circ P$이다. 곧 새 좌표 $(Q, P)$에서 해밀토니안은 $P$만의 함수이고, 해밀턴 방정식은 $Q' = \operatorname{grad} h(P)$, $P' = 0$이다.
:::

:::english
Let $n$ be a natural number and let $\mathcal{W}$, $\mathcal{N}$ be open subsets of $\mathbb{R}^{1+2n}$. The function $H : \mathcal{W} \to \mathbb{R}$, with value $H(t, q, p)$ at $(t, q, p)$, is twice continuously differentiable, and Hamilton's equations are as defined earlier. Elements of $\mathcal{N}$ are written $(t, q, \alpha)$ with $q, \alpha \in \mathbb{R}^n$. The notation $S_q$, $S_\alpha$ for partial derivatives and the matrix $S_{q\alpha}$ are as for generating functions (with $\alpha$ in place of $P$).

**Complete integral.** A twice continuously differentiable function $S : \mathcal{N} \to \mathbb{R}$ is called a **complete integral** of $H$ on $\mathcal{N}$ if and only if for all $(t, q, \alpha) \in \mathcal{N}$ we have $(t, q, S_q) \in \mathcal{W}$ and
$$
\begin{aligned}
S_t + H(t, q, S_q) &= 0, \\
\det S_{q\alpha} &\ne 0.
\end{aligned}
$$
The partial derivatives of $S$ are evaluated at $(t, q, \alpha)$. The first equation is called the **Hamilton–Jacobi equation** of $H$.

The following hold. Here $S$ is a complete integral of $H$ on $\mathcal{N}$.

1. (Solutions by differentiation alone) Let $I$ be an interval, let $\alpha, \beta \in \mathbb{R}^n$, and let $q : I \to \mathbb{R}^n$ be continuous with $(t, q(t), \alpha) \in \mathcal{N}$ and
   $$
   S_\alpha(t, q(t), \alpha) = \beta
   $$
   for all $t \in I$. Then $q$ is differentiable, and with $p(t) = S_q(t, q(t), \alpha)$ the curve $(q, p)$ solves Hamilton's equations for $H$.
2. (One through each point) If $(t_0, q_0, \alpha) \in \mathcal{N}$ and $\beta = S_\alpha(t_0, q_0, \alpha)$, then there is $\varepsilon > 0$ such that on the interval of all $t$ with $|t - t_0| < \varepsilon$ there is exactly one continuous $q$ satisfying the assumptions of (1) with $q(t_0) = q_0$.
3. (Converse) Let $(t_0, q_0, \alpha) \in \mathcal{N}$, let $(q, p)$ be a solution of Hamilton's equations for $H$ on an interval $I$ containing $t_0$ with
   $$
   \begin{aligned}
   q(t_0) &= q_0, \\
   p(t_0) &= S_q(t_0, q_0, \alpha),
   \end{aligned}
   $$
   and let $(t, q(t), \alpha) \in \mathcal{N}$ for all $t \in I$. Then for all $t \in I$ we have
   $$
   \begin{aligned}
   p(t) &= S_q(t, q(t), \alpha), \\
   S_\alpha(t, q(t), \alpha) &= S_\alpha(t_0, q_0, \alpha).
   \end{aligned}
   $$
4. (Choosing the initial momentum) If $(t_0, q_0, \alpha_0) \in \mathcal{N}$ and $p_0 = S_q(t_0, q_0, \alpha_0)$, then there is $\delta > 0$ such that for every $\tilde{p} \in \mathbb{R}^n$ with $\lVert \tilde{p} - p_0 \rVert < \delta$ there is $\alpha$ with $(t_0, q_0, \alpha) \in \mathcal{N}$ and $S_q(t_0, q_0, \alpha) = \tilde{p}$.
5. (Time-independent Hamiltonians) Let $\mathcal{D}$ and $\mathcal{N}_1$ be open subsets of $\mathbb{R}^{2n}$, let $H : \mathcal{D} \to \mathbb{R}$ and $\mathscr{S} : \mathcal{N}_1 \to \mathbb{R}$ be twice continuously differentiable, and let $h$ be a twice continuously differentiable real-valued function on an open subset of $\mathbb{R}^n$. Suppose that for all $(q, \alpha) \in \mathcal{N}_1$ the point $\alpha$ is in the domain of $h$, $(q, \mathscr{S}_q) \in \mathcal{D}$ and
   $$
   \begin{aligned}
   H(q, \mathscr{S}_q) &= h(\alpha), \\
   \det \mathscr{S}_{q\alpha} &\ne 0.
   \end{aligned}
   $$
   The partial derivatives of $\mathscr{S}$ are evaluated at $(q, \alpha)$.
   - (i) On the set of all $(t, q, \alpha)$ with $(q, \alpha) \in \mathcal{N}_1$, the function $S(t, q, \alpha) = \mathscr{S}(q, \alpha) - th(\alpha)$ is a complete integral of $H$. The equation in (1) becomes
     $$
     \begin{aligned}
     &\mathscr{S}_\alpha(q(t), \alpha) \\
     &\quad = \beta + t\operatorname{grad} h(\alpha).
     \end{aligned}
     $$
     In particular, if $h(\alpha) = \alpha_1$, the only component of the right-hand side depending on $t$ is the first one, $\beta_1 + t$.
   - (ii) If $\mathscr{S}$ is a generating function of a canonical transformation $\Psi$ (with $P = \alpha$), then $H = h \circ P$ on the domain of $\Psi$. That is, in the new coordinates $(Q, P)$ the Hamiltonian is a function of $P$ alone, and Hamilton's equations are $Q' = \operatorname{grad} h(P)$, $P' = 0$.
:::

## 직관

기차 시간표를 생각해 봅시다. 기차가 어떻게 가속하고 멈추는지 계산하지 않아도, 노선 번호와 출발 시각을 알면 표에서 몇 시에 어디에 있는지를 찾을 수 있습니다. 완전적분 $S$는 해밀턴 방정식의 시간표입니다. $\alpha$와 $\beta$라는 번호 $2n$개를 정하면 방정식 $S_\alpha = \beta$에서 시각 $t$의 자리를 읽어 냅니다. 미분방정식을 더 풀지 않고 함수의 방정식만 풉니다.

왜 이렇게 되는지는 생성함수로 보면 분명합니다. $S(t, q, \alpha)$를 $P = \alpha$인 생성함수로 보면 새 해밀토니안은 $K = H + S_t$이고, 해밀턴–야코비 방정식은 $K = 0$이라는 말입니다. 해밀토니안이 $0$인 방정식에서는 아무것도 움직이지 않습니다. 그래서 새 좌표 $P = \alpha$와 $Q = S_\alpha$가 모두 상수입니다. 움직임은 모두 좌표변환에 들어 있습니다.

"완전"이라는 말은 매개변수가 넉넉하다는 뜻이지 해밀턴–야코비 방정식의 해를 다 모았다는 뜻이 아닙니다. 조건 $\det S_{q\alpha} \ne 0$은 $\alpha$를 바꾸면 처음 운동량 $S_q$가 모든 방향으로 바뀐다는 것이고, 동시에 $S_\alpha = \beta$를 $q$에 대해 풀 수 있다는 것입니다.

$n = 1$이면 변분법의 [[jacobi-complete-integral|완전적분과 극값곡선]]에서 본 내용입니다. 거기서는 라그랑지언의 극값곡선으로 적었고 여기서는 해밀턴 방정식의 해로 적었습니다. $H$가 라그랑지언에서 나오지 않아도 됩니다.

## 증명

:::idea
$P(t) = \alpha$를 상수로 두고 $K = 0$으로 두면 완전적분의 첫 식은 점변환과 생성함수의 (6)의 $(\ast)$이다. (1)은 그 (6)의 한 방향이고 (3)은 다른 방향이다.
:::

:::hint
(1)에서 $q$가 미분가능한 것은 음함수 정리에서 나온다.
:::

:::hint
(3)에서는 $p(t) = S_q(t, q(t), \alpha)$인 $t$의 집합에 (2)와 해의 유일성을 써서 그 집합이 $I$ 전체임을 보인다.
:::

:::proof
$K$를 $\mathbb{R}^{1+2n}$ 위에서 값이 $0$인 함수라 하고 $P = \alpha$로 두면, 완전적분의 첫 식은 [[generating-function-of-a-canonical-transformation|점변환과 생성함수]]의 (6)의 $(\ast)$이다. 그 (6)을 $P(t) = \alpha$인 상수 곡선에 쓰면 다음을 얻는다. $q : I \to \mathbb{R}^n$이 미분가능하고 모든 $t \in I$에서 $(t, q(t), \alpha) \in \mathcal{N}$이며 $p(t) = S_q(t, q(t), \alpha)$일 때,

- (가) $(q, p)$가 $H$의 해밀턴 방정식의 해인 것은 정확히 $t$에서의 값이 $S_\alpha(t, q(t), \alpha)$인 곡선이 $I$에서 상수일 때이다.

$K$의 해밀턴 방정식은 $Q' = 0$, $P' = 0$이고 $P$는 이미 상수이며, 구간에서 도함수가 $0$인 것과 상수인 것은 같기 때문이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)).

**(1)** (가)에 의해 $q$가 미분가능하다는 것만 보이면 된다. $t_1 \in I$이고 $q_1 = q(t_1)$이라 하자. $(t, q)$의 함수 $S_\alpha(t, q, \alpha) - \beta$는 $(t_1, q_1)$의 둘레에서 연속미분가능하고 $(t_1, q_1)$에서 $0$이며, $q$로 미분한 행렬은 $S_{\alpha q} = (S_{q\alpha})^T$으로 가역이다. [[implicit-function-theorem|음함수 정리]]의 (1)에 의해 $t_1$을 품는 열린집합 $W$, $q_1$을 품는 열린집합 $W'$과 연속미분가능한 $u : W \to \mathbb{R}^n$이 있어, $t \in W$, $y \in W'$이고 $S_\alpha(t, y, \alpha) = \beta$이면 $y = u(t)$이다. $q$는 연속이므로 $t_1$에 충분히 가까운 $t \in I$에서 $t \in W$, $q(t) \in W'$이고, 따라서 $q(t) = u(t)$이다. 곧 $q$는 $t_1$에서 미분가능하다.

**(2)** 있다는 것. (1)의 증명에서 $(t_1, q_1) = (t_0, q_0)$으로 두고 얻은 $u$는 연속이고 $u(t_0) = q_0$이며 $S_\alpha(t, u(t), \alpha) = \beta$이다. $\varepsilon > 0$을 $|t - t_0| < \varepsilon$이면 $t \in W$가 되게 잡으면 된다. 하나뿐이라는 것. 이 구간에서 $q$와 $\tilde{q}$가 모두 그런 함수이면 (1)에 의해 $(q, p)$와 $(\tilde{q}, \tilde{p})$는 $H$의 해밀턴 방정식의 해이고, $t_0$에서의 값은 둘 다 $(q_0, S_q(t_0, q_0, \alpha))$이다. $H$가 두 번 연속미분가능하므로 해밀턴 방정식은 [[differentiable-dependence-on-initial-values|초깃값에 대한 미분가능성]]의 가정을 만족하고 그 (1)과 [[maximal-solution|최대 해]]의 (2)에 의해 두 해는 같다.

**(3)** $I_0 = \{t \in I : p(t) = S_q(t, q(t), \alpha)\}$라 하자. $t_0 \in I_0$이다. $p$와 $S_q(t, q(t), \alpha)$는 $t$의 연속함수이므로, $I_0$의 점으로 된 수열이 $I$의 점으로 수렴하면 그 극한도 $I_0$에 든다.

$t_1 \in I_0$이라 하자. (2)를 $(t_1, q(t_1), \alpha)$에 쓰면 $\varepsilon > 0$과 $|t - t_1| < \varepsilon$에서 정의된 $\tilde{q}$가 있고, (1)에 의해 $(\tilde{q}, \tilde{p})$, $\tilde{p}(t) = S_q(t, \tilde{q}(t), \alpha)$는 해이다. $t_1$에서의 값은 $(q(t_1), S_q(t_1, q(t_1), \alpha)) = (q(t_1), p(t_1))$이므로 해의 유일성에 의해 $|t - t_1| < \varepsilon$인 $t \in I$에서 $(q, p) = (\tilde{q}, \tilde{p})$이다. 곧 이런 $t$는 모두 $I_0$에 든다.

$t_0 < t_2$이고 $t_2 \in I$이며 $t_2 \notin I_0$이라 하자. $t_0 \le t \le t_2$이고 $t_0$부터 $t$까지의 모든 수가 $I_0$에 드는 $t$ 전체의 [[upper-bound-and-supremum|상한]]을 $s$라 하자. $s$는 $I_0$의 점의 극한이므로 $s \in I_0$이고 $s < t_2$이다. 앞 문단에 의해 $s$보다 조금 큰 수까지 모두 $I_0$에 들므로 $s$가 상한이라는 것에 어긋난다. $t_2 < t_0$인 경우도 같다. 따라서 $I_0 = I$이고 첫 등식을 얻는다. $q$는 미분가능하므로 (가)에 의해 둘째 등식도 성립한다.

**(4)** $(t_0, q_0, \alpha) \in \mathcal{N}$인 $\alpha$ 전체의 집합은 $\mathbb{R}^n$의 열린집합이고, 거기에서 $\alpha$를 $S_q(t_0, q_0, \alpha)$로 보내는 사상은 연속미분가능하며 $\alpha_0$에서의 야코비 행렬 $S_{q\alpha}(t_0, q_0, \alpha_0)$은 가역이다. [[inverse-function-theorem|다변수 역함수 정리]]의 (1)에 의해 이 사상의 상은 $p_0$을 품는 열린집합을 포함한다.

**(5)** (i) $S$는 두 번 연속미분가능하고 $S_t = -h(\alpha)$, $S_q = \mathscr{S}_q$, $S_{q\alpha} = \mathscr{S}_{q\alpha}$이므로 완전적분이다. $S_\alpha = \mathscr{S}_\alpha - t\operatorname{grad} h(\alpha)$이므로 (1)의 식은 위의 꼴이다. (ii) $(q, p)$가 $\Psi$의 정의역의 점이고 $(Q, P) = \Psi(q, p)$이면 $p = \mathscr{S}_q(q, P)$이므로 $H(q, p) = H(q, \mathscr{S}_q(q, P)) = h(P)$이다. $h$를 $(Q, P)$의 함수로 보면 해밀턴 방정식은 $Q' = \operatorname{grad} h(P)$, $P' = 0$이다. $\mathscr{S}$가 두 번 연속미분가능하고 시각에 의존하지 않으므로 점변환과 생성함수의 (6)에서 $S_t = 0$, $K(t, Q, P) = h(P)$로 두면, 이 방정식의 해와 $H$의 해밀턴 방정식의 해는 $\Psi$로 서로 옮겨진다.
:::

## 예시와 반례

:::example[자유 입자의 두 완전적분]
$H = \tfrac{1}{2}\lVert p \rVert^2$이라 합시다. $S = \langle q, \alpha \rangle - \tfrac{1}{2}t\lVert \alpha \rVert^2$은 완전적분이고 $S_\alpha = \beta$는 $q = \beta + t\alpha$입니다. $\alpha$는 운동량입니다. 한편 $t > 0$에서
$$
S = \frac{\lVert q - \alpha \rVert^2}{2t}
$$
도 완전적분입니다. $S_q = (q - \alpha)/t$, $S_t = -\lVert q - \alpha \rVert^2/(2t^2)$이고 $S_{q\alpha} = -\tfrac{1}{t}I_n$이기 때문입니다. $S_\alpha = \beta$를 풀면 $q = \alpha - t\beta$이므로 이번에는 $\alpha$가 시각 $0$으로 이어 그은 자리이고 $-\beta$가 운동량입니다. 완전적분은 하나로 정해지지 않습니다.
:::

:::example[평면에서 던진 질점]
$n = 2$, $g > 0$이고 $H = \tfrac{1}{2}\lVert p \rVert^2 + gq_2$라 합시다. $h(\alpha) = \alpha_1$로 두고 $2\alpha_1 - \alpha_2^2 - 2gq_2 > 0$인 $(q, \alpha)$에서
$$
\begin{aligned}
&\mathscr{S} = \alpha_2q_1 \\
&\; - \frac{1}{3g}\bigl(2\alpha_1 - \alpha_2^2 - 2gq_2\bigr)^{3/2}
\end{aligned}
$$
이라 하면 $\mathscr{S}_{q_1} = \alpha_2$이고 $\mathscr{S}_{q_2}$는 괄호 안의 제곱근이므로 $H(q, \mathscr{S}_q) = \alpha_1$입니다. $\alpha_1$은 에너지, $\alpha_2$는 수평 방향의 운동량입니다. (5)의 식을 풀면
$$
\begin{aligned}
q_1 &= \beta_2 + \alpha_2(t + \beta_1), \\
q_2 &= \frac{2\alpha_1 - \alpha_2^2}{2g} - \frac{g}{2}(t + \beta_1)^2
\end{aligned}
$$
이고 $t + \beta_1 < 0$입니다. 포물선의 올라가는 절반만 나옵니다. 꼭대기에서 괄호 안이 $0$이 되어 $\mathcal{N}_1$을 벗어나기 때문이고, 내려오는 절반은 둘째 항의 부호를 바꾼 완전적분이 줍니다.
:::

:::example[평면의 중심력]
$W$가 양의 실수에서 두 번 연속미분가능하고, 극좌표에서
$$
H = \frac{1}{2}\Bigl(p_r^2 + \frac{p_\theta^2}{r^2}\Bigr) + W(r)
$$
라 합시다. $\alpha = (E, \ell)$이고 $u(r, E, \ell) = 2(E - W(r)) - \ell^2/r^2$이라 하고, $r_1 > 0$을 고정해 $r_1$부터 $r$까지의 모든 $\rho$에서 $u(\rho, E, \ell) > 0$인 곳에서
$$
\mathscr{S} = \ell\theta + \int_{r_1}^{r} \sqrt{u(\rho, E, \ell)}\,d\rho
$$
로 두면 $H(r, \theta, \mathscr{S}_r, \mathscr{S}_\theta) = E$입니다. $\mathscr{S}_{q\alpha}$의 행렬식은 $u^{-1/2} \ne 0$입니다. (5)의 두 식은
$$
\begin{aligned}
\int_{r_1}^{r} \frac{d\rho}{\sqrt{u(\rho, E, \ell)}} &= \beta_1 + t, \\
\theta - \int_{r_1}^{r} \frac{\ell\,d\rho}{\rho^2\sqrt{u(\rho, E, \ell)}} &= \beta_2
\end{aligned}
$$
입니다. 첫 식은 시각과 거리의 관계이고 둘째 식은 궤도의 모양입니다. $\theta$로 미분하는 일과 $r$로 미분하는 일이 따로 놀도록 $\mathscr{S}$를 두 함수의 합으로 찾았는데, 이런 방법을 변수분리라 합니다.
:::

:::counterexample[매개변수가 겹치면]
$n = 2$, $H = \tfrac{1}{2}\lVert p \rVert^2$에서
$$
\begin{aligned}
S = {} &(\alpha_1 + \alpha_2)q_1 \\
&- \tfrac{1}{2}t(\alpha_1 + \alpha_2)^2
\end{aligned}
$$
은 $\alpha$마다 해밀턴–야코비 방정식을 만족합니다. 그러나 매개변수는 실제로 하나뿐이고 $\det S_{q\alpha} = 0$입니다. $\beta_1 = \beta_2$일 때 $S_\alpha = \beta$는 $q_1 = \beta_1 + t(\alpha_1 + \alpha_2)$만 정하고 $q_2$에 대해서는 아무 말도 하지 않습니다. $q_2(t) = |t|$로 두어도 식은 성립하지만 해밀턴 방정식의 해는 아닙니다.
:::

## 확인 질문

:::check[완전적분 S 에 α 만의 함수 c(α) 를 더하면 여전히 완전적분인가? 얻는 해는 달라지는가?]
$c$가 두 번 연속미분가능하면 $S_t$, $S_q$, $S_{q\alpha}$가 바뀌지 않으므로 완전적분입니다. $S_\alpha = \beta$는 $S_\alpha + \operatorname{grad} c(\alpha) = \beta$로 바뀌므로 $\beta$의 번호만 다시 매겨질 뿐이고, 해 전체의 모임은 같습니다.
:::

:::check[퍼텐셜이 상수 c 인 질점 H = ½‖p‖² + c 의 완전적분을 하나 찾으면?]
$\mathscr{S} = \langle q, \alpha \rangle$로 두면 $H(q, \mathscr{S}_q) = \tfrac{1}{2}\lVert \alpha \rVert^2 + c$이므로 $h(\alpha) = \tfrac{1}{2}\lVert \alpha \rVert^2 + c$입니다. $\operatorname{grad} h(\alpha) = \alpha$이므로 해는 $q = \beta + t\alpha$이고 $c$는 해에 나타나지 않습니다.
:::
