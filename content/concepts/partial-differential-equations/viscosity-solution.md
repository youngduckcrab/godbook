---
title: 점성해
title_en: Viscosity Solutions
aliases: [점성 부분해, 점성 초해, 점성해의 시험함수, 일계 방정식의 점성해, viscosity solution, viscosity subsolution, viscosity supersolution, Crandall-Lions solution]
kind: definition
field: partial-differential-equations
msc: ["35D40", "49L25", "35F21"]
level: grad
summary: 미분가능하지 않을 수 있는 연속함수가 일계 방정식을 만족한다는 것을, 위나 아래에서 닿는 매끄러운 함수의 기울기로 정한다. 위에서 닿는 함수에는 한쪽 부등식을, 아래에서 닿는 함수에는 반대쪽 부등식을 요구한다. 미분가능한 점에서는 보통의 방정식과 같고, 방정식의 부호를 바꾸면 해가 달라진다.
requires: [smooth-solutions-of-the-hamilton-jacobi-equation, rn-identifications-and-concatenation, open-set-in-metric-space, open-ball, continuity-in-metric-spaces, euclidean-metric-on-rn, standard-inner-product, norm-in-inner-product-space, continuously-differentiable-map, continuously-differentiable-rules, first-order-optimality-and-normal-cone, local-extremum-and-partial-derivatives, heine-borel-in-rn, extreme-value-theorem-for-compact-spaces, continuous-on-compact-is-uniformly-continuous, fundamental-theorem-of-calculus-second-form, mollification-in-l2]
sources:
  - ref: liu-zhou-hamilton-jacobi-metric-spaces
    loc: "3절 머리와 식 (3.1) (p.9), 3.1절 끝의 글 (p.10), Definition 3.1 과 그 뒤의 글 (p.10), Lemma 3.1 (p.11), 식의 부호에 관한 글 (p.12), Problem 3.2, Problem 3.3 (p.20)과 풀이 (p.49–50)"
    checked: original
    note: "C¹ 시험함수를 쓴 부분해와 초해의 정의(출처는 부분해를 위로 반연속, 초해를 아래로 반연속인 함수에서 정하고 점성해는 연속함수이다), 극대를 엄격한 극대로 바꾸거나 시험함수를 매끄러운 것으로 바꾸어도 된다는 언급, C¹ 함수에서는 보통의 해와 같다는 것, 방정식의 양변의 부호를 바꾸면 해가 달라진다는 언급이 있다. 이 항목의 (1), (2), (4), (7)이 이에 해당하고 증명은 이 사이트에서 썼다. (5)의 부분해의 경우는 Problem 3.3 과 풀이에 있고, 반례 '두 부분해의 최솟값'은 풀이의 예에 상수를 더한 것이다. 예 'u의 값에 기대는 방정식'의 방정식은 Problem 3.2 에서 변수를 바꾸어 얻는 방정식의 오른쪽이 1 인 경우이다."
  - ref: crandall-ishii-lions-users-guide
    loc: "1절 Example 1.3 (p.5), 2절 Definition 2.2 와 그 앞의 글 (p.9–10), Remarks 2.3 (p.11), Remark 2.5 (p.11–12), 4절 Lemma 4.2 (p.23)"
    checked: original
    note: "출처는 이계 방정식과 반연속함수를 다루고, 시험함수의 일계·이계 미분을 모은 집합(초제트)으로 정의한다. Remarks 2.3 은 시험함수로 정한 것과 같다고 적고 증명을 독자에게 맡기며, 점성이라는 이름의 까닭도 적는다. Remark 2.5 는 u′의 제곱에서 1 을 뺀 방정식에서 −|x|는 해이고 |x|는 해가 아니며 부호를 바꾸면 거꾸로라는 것을 보인다. (4)의 (ii), 반례 '미분가능한 점만 확인하면 부족하다', 첫째 확인 질문이 이 예와 겹친다. Lemma 4.2 는 부분해 여럿의 상한에 관한 것으로 (5)의 일반적인 꼴이다. 이 항목은 일계 방정식과 연속함수만 다루고 시험함수로 정의한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$N$은 자연수이고 $O \subseteq \mathbb{R}^N$은 공집합이 아닌 [[open-set-in-metric-space|열린집합]]이다. $\Phi : O \times \mathbb{R} \times \mathbb{R}^N \to \mathbb{R}$는 [[continuity-in-metric-spaces|연속]]이다. 이때 $O \times \mathbb{R} \times \mathbb{R}^N$은 [[rn-identifications-and-concatenation|벡터를 이어 붙여]] $\mathbb{R}^{2N+1}$의 부분집합으로 본다. 그래디언트 $\operatorname{grad}$는 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 것이고, 극대와 극소는 [[local-extremum-and-partial-derivatives|극값과 편도함수]]의 것이다. $u$의 값과 그래디언트에 관한 방정식
$$
\Phi(x, u(x), \operatorname{grad} u(x)) = 0
$$
을 줄여서 $O$ 위의 방정식 $\Phi = 0$이라 한다.

**시험함수.** $z \in O$라 하자. $z$를 원소로 갖는 어떤 열린집합 $V \subseteq O$에서 정의된 [[continuously-differentiable-map|연속미분가능한]] 함수 $\varphi : V \to \mathbb{R}$를 $z$에서의 **시험함수**라 한다.

**점성해.** $u : O \to \mathbb{R}$는 연속함수이다.

- $z \in O$이고 $\varphi$가 $z$에서의 시험함수이며 $u - \varphi$가 $z$에서 극대일 때마다
  $$
  \Phi(z, u(z), \operatorname{grad}\varphi(z)) \le 0
  $$
  이면 $u$를 $\Phi = 0$의 **점성 부분해**라 한다.
- $z \in O$이고 $\varphi$가 $z$에서의 시험함수이며 $u - \varphi$가 $z$에서 극소일 때마다
  $$
  \Phi(z, u(z), \operatorname{grad}\varphi(z)) \ge 0
  $$
  이면 $u$를 $\Phi = 0$의 **점성 초해**라 한다.
- 점성 부분해이면서 점성 초해인 연속함수를 $\Phi = 0$의 **점성해**라 한다.

점 $z$ 하나에서 이 조건이 성립하는 것을 "$z$에서 부분해의 조건", "$z$에서 초해의 조건"이라 한다. 그런 시험함수가 없는 점에서는 조건이 저절로 성립한다.

**초깃값 문제.** $n$은 자연수, $0 < T \le \infty$이고 $E_T$, $G_T$, $\partial_t$, $\operatorname{grad}_x$는 [[smooth-solutions-of-the-hamilton-jacobi-equation|해밀턴–야코비 방정식의 매끄러운 해]]의 것이며, $H : \mathbb{R}^n \times \mathbb{R}^n \to \mathbb{R}$는 연속이다. 방정식
$$
\partial_t u + H(x, \operatorname{grad}_x u) = 0
$$
의 $E_T$ 위의 점성 부분해(초해, 점성해)란, $E_T$에서 연속이고 $O = G_T$에서 $N = n + 1$,
$$
\begin{aligned}
&\Phi\bigl((x, t), r, (p, \tau)\bigr) \\
&\quad = \tau + H(x, p)
\end{aligned}
$$
로 둔 방정식 $\Phi = 0$의 점성 부분해(초해, 점성해)인 함수 $u : E_T \to \mathbb{R}$이다. 모든 $x$에서 $u(x, 0) = g(x)$이면 초깃값이 $g$라고 한다. $H$가 $x$에 기대지 않아도 같은 말을 쓴다.

다음이 성립한다. $u : O \to \mathbb{R}$는 연속함수이다.

1. (엄격한 극대로 충분하다) $z \in O$라 하자. $z$에서의 시험함수 $\varphi$와 양수 $r$가 있어 $0 < \lVert y - z \rVert < r$인 모든 $y$에서 $(u - \varphi)(y) < (u - \varphi)(z)$이면 $u - \varphi$가 $z$에서 **엄격한 극대**라고 한다. 이런 $\varphi$에서만 $\Phi(z, u(z), \operatorname{grad}\varphi(z)) \le 0$을 확인해도 $z$에서 부분해의 조건이 성립한다. 부등호를 뒤집은 엄격한 극소와 초해의 조건에서도 같다.
2. (매끄러운 함수) $u$가 연속미분가능하면, $u$가 $\Phi = 0$의 점성 부분해인 것은 정확히 $O$의 모든 점 $x$에서 $\Phi(x, u(x), \operatorname{grad} u(x)) \le 0$일 때이다. 점성 초해는 $\ge 0$, 점성해는 $= 0$으로 바꾸면 된다.
3. (미분가능한 점) $u$가 $z \in O$에서 미분가능하다고 하자.
   - (i) $\varphi$가 $z$에서의 시험함수이고 $u - \varphi$가 $z$에서 극대이거나 극소이면 $\operatorname{grad}\varphi(z) = \operatorname{grad} u(z)$이다.
   - (ii) $z$에서의 시험함수 $\varphi_1$, $\varphi_2$가 있어 $u - \varphi_1$은 $z$에서 극대이고 $u - \varphi_2$는 $z$에서 극소이다.
   - (iii) $z$에서 부분해의 조건이 성립하는 것은 정확히 $\Phi(z, u(z), \operatorname{grad} u(z)) \le 0$일 때이고, 초해의 조건이 성립하는 것은 정확히 $\Phi(z, u(z), \operatorname{grad} u(z)) \ge 0$일 때이다.
4. (부호를 바꾼 방정식)
   - (i) $\Phi^-(x, r, p) = -\Phi(x, -r, -p)$라 하자. $u$가 $\Phi = 0$의 점성 부분해인 것은 정확히 $-u$가 $\Phi^- = 0$의 점성 초해일 때이고, $u$가 $\Phi = 0$의 점성 초해인 것은 정확히 $-u$가 $\Phi^- = 0$의 점성 부분해일 때이다.
   - (ii) $O = \mathbb{R}$이고 $u(x) = 1 - |x|$라 하자. $u$는 $|u'| - 1 = 0$의 점성해이지만 $1 - |u'| = 0$의 점성 부분해가 아니다.
5. (최댓값과 최솟값) $u$와 $v$가 $\Phi = 0$의 점성 부분해이면 $\max\{u, v\}$도 점성 부분해이다. $u$와 $v$가 점성 초해이면 $\min\{u, v\}$도 점성 초해이다.
6. (국소적인 조건) $V \subseteq O$가 열린집합이고 $u$가 $O$에서 $\Phi = 0$의 점성 부분해이면 $u|_V$도 $V$에서 그렇다. $O$의 모든 점이 $u|_V$가 점성 부분해인 열린집합 $V \subseteq O$에 들면 $u$는 $O$에서 점성 부분해이다. 초해도 같다.
7. (매끄러운 시험함수로 충분하다) $z \in O$와, $z$를 원소로 갖는 열린집합에서 정의된 매끄러운 함수 $\varphi$로 $u - \varphi$가 $z$에서 엄격한 극대인 것마다 $\Phi(z, u(z), \operatorname{grad}\varphi(z)) \le 0$이면, $u$는 $\Phi = 0$의 점성 부분해이다. 엄격한 극소와 $\ge 0$, 점성 초해로 바꾸어도 같다.
:::

:::english
Let $N$ be a natural number, $O \subseteq \mathbb{R}^N$ a nonempty open set, and $\Phi : O \times \mathbb{R} \times \mathbb{R}^N \to \mathbb{R}$ continuous, where $O \times \mathbb{R} \times \mathbb{R}^N$ is regarded as a subset of $\mathbb{R}^{2N+1}$. The equation $\Phi(x, u(x), \operatorname{grad} u(x)) = 0$ is abbreviated as the equation $\Phi = 0$ on $O$. A **test function** at $z \in O$ is a continuously differentiable function $\varphi : V \to \mathbb{R}$ on some open set $V \subseteq O$ containing $z$.

Let $u : O \to \mathbb{R}$ be continuous. It is a **viscosity subsolution** of $\Phi = 0$ if $\Phi(z, u(z), \operatorname{grad}\varphi(z)) \le 0$ whenever $z \in O$ and $\varphi$ is a test function at $z$ such that $u - \varphi$ has a local maximum at $z$. It is a **viscosity supersolution** if $\Phi(z, u(z), \operatorname{grad}\varphi(z)) \ge 0$ whenever $\varphi$ is a test function at $z$ such that $u - \varphi$ has a local minimum at $z$. A continuous function that is both is a **viscosity solution**. When the requirement holds at a single point $z$, we speak of the subsolution (supersolution) condition at $z$; it holds trivially where no such test function exists.

**Initial value problem.** Let $n$ be a natural number, $0 < T \le \infty$, and let $H : \mathbb{R}^n \times \mathbb{R}^n \to \mathbb{R}$ be continuous. A viscosity subsolution (supersolution, solution) of $\partial_t u + H(x, \operatorname{grad}_x u) = 0$ on $E_T$ is a function $u : E_T \to \mathbb{R}$ that is continuous on $E_T$ and is a viscosity subsolution (supersolution, solution) of $\Phi = 0$ on $O = G_T$, where $N = n + 1$ and $\Phi((x, t), r, (p, \tau)) = \tau + H(x, p)$. It has initial value $g$ if $u(x, 0) = g(x)$ for all $x$. The same words are used when $H$ does not depend on $x$.

The following hold for a continuous $u : O \to \mathbb{R}$.

1. (Strict maxima suffice) Say that $u - \varphi$ has a **strict local maximum** at $z$ if for some $r > 0$, $(u - \varphi)(y) < (u - \varphi)(z)$ whenever $0 < \lVert y - z \rVert < r$. If $\Phi(z, u(z), \operatorname{grad}\varphi(z)) \le 0$ for all test functions $\varphi$ at $z$ of this kind, then the subsolution condition holds at $z$. The same is true for strict local minima and the supersolution condition.
2. (Smooth functions) If $u$ is continuously differentiable, then $u$ is a viscosity subsolution if and only if $\Phi(x, u(x), \operatorname{grad} u(x)) \le 0$ for all $x \in O$; for supersolutions replace this by $\ge 0$, and for solutions by $= 0$.
3. (Points of differentiability) Let $u$ be differentiable at $z \in O$. (i) If $\varphi$ is a test function at $z$ and $u - \varphi$ has a local maximum or a local minimum at $z$, then $\operatorname{grad}\varphi(z) = \operatorname{grad} u(z)$. (ii) There are test functions $\varphi_1$, $\varphi_2$ at $z$ such that $u - \varphi_1$ has a local maximum and $u - \varphi_2$ a local minimum at $z$. (iii) The subsolution condition holds at $z$ if and only if $\Phi(z, u(z), \operatorname{grad} u(z)) \le 0$, and the supersolution condition if and only if $\Phi(z, u(z), \operatorname{grad} u(z)) \ge 0$.
4. (Changing the sign) (i) Let $\Phi^-(x, r, p) = -\Phi(x, -r, -p)$. Then $u$ is a viscosity subsolution of $\Phi = 0$ if and only if $-u$ is a viscosity supersolution of $\Phi^- = 0$, and $u$ is a viscosity supersolution of $\Phi = 0$ if and only if $-u$ is a viscosity subsolution of $\Phi^- = 0$. (ii) Let $O = \mathbb{R}$ and $u(x) = 1 - |x|$. Then $u$ is a viscosity solution of $|u'| - 1 = 0$ but not a viscosity subsolution of $1 - |u'| = 0$.
5. (Maxima and minima) If $u$ and $v$ are viscosity subsolutions of $\Phi = 0$, so is $\max\{u, v\}$. If they are viscosity supersolutions, so is $\min\{u, v\}$.
6. (Locality) If $V \subseteq O$ is open and $u$ is a viscosity subsolution on $O$, then $u|_V$ is one on $V$. If every point of $O$ lies in an open set $V \subseteq O$ on which $u|_V$ is a viscosity subsolution, then $u$ is a viscosity subsolution on $O$. The same holds for supersolutions.
7. (Smooth test functions suffice) If $\Phi(z, u(z), \operatorname{grad}\varphi(z)) \le 0$ for every $z \in O$ and every infinitely differentiable function $\varphi$ on an open set containing $z$ such that $u - \varphi$ has a strict local maximum at $z$, then $u$ is a viscosity subsolution of $\Phi = 0$. The same holds with strict local minima, $\ge 0$ and supersolutions.
:::

## 직관

꺾인 점에서는 기울기가 없으므로 방정식에 넣을 것이 없습니다. 그래서 꺾인 점을 무시하면 [[semiconcavity-of-the-hopf-lax-formula|호프–랙스 공식의 반오목성]]의 (5)처럼 엉뚱한 함수가 해로 끼어듭니다. 점성해는 꺾인 점에서 기울기 대신 그 점에서 닿는 매끄러운 함수의 기울기를 씁니다.

$u - \varphi$가 $z$에서 극대라는 것은, $\varphi$에 상수를 더해 $z$에서 높이를 맞추면 $\varphi$의 그래프가 $u$의 그래프 위에 얹혀 $z$에서 닿는다는 말입니다. 산봉우리처럼 꺾인 곳에는 위에서 여러 기울기의 함수가 얹힐 수 있지만 아래에서는 하나도 닿지 못합니다. 골짜기에서는 거꾸로입니다. 부분해는 위에서 닿는 것만, 초해는 아래에서 닿는 것만 검사합니다. 미분가능한 점에서는 위에서 닿든 아래에서 닿든 기울기가 $\operatorname{grad} u(z)$ 하나뿐이므로 보통의 방정식이 됩니다.

어느 쪽에 $\le$를 두는지가 자의적으로 보일 수 있습니다. 방정식에 작은 점성을 넣어 $\Phi(x, u, \nabla u) = \nu\Delta u$로 바꾸어 봅시다. 해가 매끄럽고 $u - \varphi$가 $z$에서 극대이면 $\nabla u = \nabla\varphi$이고 $\Delta u \le \Delta\varphi$이므로 $\Phi(z, u, \nabla\varphi) \le \nu\Delta\varphi$입니다. $\nu$를 $0$으로 보내면 오른쪽이 사라지고 $\le 0$이 남습니다. "점성"이라는 이름은 여기서 왔습니다. 정의 자체에는 점성이 들어 있지 않습니다. 이 생각은 [[stability-of-viscosity-solutions|점성해의 안정성]]에서 증명이 됩니다.

같은 까닭으로 방정식의 양변에 $-1$을 곱하면 뜻이 달라집니다. $|u'| = 1$을 $|u'| - 1 = 0$으로 읽으면 봉우리는 되고 골짜기는 안 됩니다. $1 - |u'| = 0$으로 읽으면 골짜기는 되고 봉우리는 안 됩니다. 점성해를 말할 때는 식의 어느 쪽을 $\Phi$로 두었는지를 함께 말해야 합니다.

## 증명

:::idea
시험함수를 조금 고쳐도 $z$에서의 값과 기울기는 그대로이게 한다. (3)에서는 $u$의 일차근사의 오차를 연속미분가능한 함수로 덮고, (7)에서는 시험함수를 매끄러운 함수로 바꾸었을 때 극대점이 조금 움직이는 것을 허락한다.
:::

:::hint
(3)의 (ii)에서는 $M(r)$을 $\lVert y - z \rVert \le r$에서의 일차근사의 상대오차의 최댓값이라 하고, $\int_r^{2r} M$을 생각하세요. $rM(r)$ 이상이고 연속미분가능합니다.
:::

:::hint
(7)에서는 결론이 거짓이라고 하세요. 그러면 $z$에서 가까운 점과 가까운 기울기에서도 $\Phi > 0$입니다.
:::

:::proof
초해에 관한 말은 (4)의 (i)에 의해 부분해에 관한 말에서 나온다. (4)의 (i)은 정의에서 바로 나오므로 먼저 보인다.

**4의 (i)의 증명.** $\varphi$가 $z$에서의 시험함수인 것은 $-\varphi$가 그런 것과 같고, $u - \varphi$가 $z$에서 극대인 것은 $(-u) - (-\varphi)$가 $z$에서 극소인 것과 같다. 또
$$
\begin{aligned}
&\Phi^-\bigl(z, -u(z), -\operatorname{grad}\varphi(z)\bigr) \\
&\quad = -\Phi\bigl(z, u(z), \operatorname{grad}\varphi(z)\bigr)
\end{aligned}
$$
이다. 따라서 첫째 말이 성립하고, $(\Phi^-)^- = \Phi$이므로 $-u$에 첫째 말을 쓰면 둘째 말이다.

**1의 증명.** $u - \varphi$가 $z$에서 극대라 하자. $\psi(y) = \varphi(y) + \lVert y - z \rVert^2$도 시험함수이고, $y \ne z$가 $z$에 가까우면 $(u - \psi)(y) < (u - \varphi)(y) \le (u - \varphi)(z) = (u - \psi)(z)$이다. $\operatorname{grad}\psi(z) = \operatorname{grad}\varphi(z)$이므로 $\psi$에서의 부등식이 $\varphi$에서의 부등식이다.

**3의 증명.** (i) $u - \varphi$는 $z$에서 미분가능하고 극값을 가지므로 모든 편도함수가 $z$에서 $0$이다([[local-extremum-and-partial-derivatives|극값과 편도함수]]의 (3)).

(ii) $p = \operatorname{grad} u(z)$라 하고, 닫힌 공 $\{y : \lVert y - z \rVert \le 2r_0\}$이 $O$에 포함되는 양수 $r_0$을 잡는다. 이 공에서 $m(z) = 0$, $y \ne z$이면
$$
m(y) = \frac{|u(y) - u(z) - \langle p, y - z \rangle|}{\lVert y - z \rVert}
$$
로 두면 $u$가 $z$에서 미분가능하므로 $m$은 연속이다. $0 \le r \le 2r_0$에서
$$
\begin{aligned}
&M(r) = \\
&\ \max\,\{m(z + re) : \lVert e \rVert \le 1\}
\end{aligned}
$$
로 둔다. 닫힌 단위 공은 [[heine-borel-in-rn|콤팩트]]이므로 최댓값이 있다. $M$은 단조증가이고 $M(0) = 0$이며 $m(y) \le M(\lVert y - z \rVert)$이다. $m$은 콤팩트 집합에서 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이므로 $M$은 연속이다. $0 \le r \le r_0$에서
$$
\Psi(r) = \int_r^{2r} M
$$
로 두면 $rM(r) \le \Psi(r) \le rM(2r)$이고, [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $\Psi$는 연속미분가능하며 $\Psi'(r) = 2M(2r) - M(r)$이다. 특히 $\Psi(0) = \Psi'(0) = 0$이다.

열린 공 $B(z, r_0)$에서 $\varphi_1(y) = u(z) + \langle p, y - z \rangle + \Psi(\lVert y - z \rVert)$로 둔다. $y \ne z$에서 그래디언트는 $p + \Psi'(\lVert y - z \rVert)\lVert y - z \rVert^{-1}(y - z)$이고, $0 \le \Psi(\lVert y - z \rVert) \le \lVert y - z \rVert M(2\lVert y - z \rVert)$이므로 $z$에서 $\varphi_1$은 미분가능하고 그래디언트는 $p$이다. $\Psi'(0) = 0$이고 $\Psi'$이 연속이므로 그래디언트는 $z$에서도 연속이다. 따라서 $\varphi_1$은 시험함수이다. 그리고
$$
\begin{aligned}
&u(y) - \varphi_1(y) \\
&\ \le \lVert y - z \rVert M(\lVert y - z \rVert) \\
&\qquad - \Psi(\lVert y - z \rVert) \\
&\ \le 0 = u(z) - \varphi_1(z)
\end{aligned}
$$
이므로 $u - \varphi_1$은 $z$에서 극대이다. $\varphi_2(y) = u(z) + \langle p, y - z \rangle - \Psi(\lVert y - z \rVert)$로 두면 같은 계산으로 $u - \varphi_2$는 $z$에서 극소이다.

(iii) (i)에 의해 조건에 나오는 그래디언트는 모두 $\operatorname{grad} u(z)$이고, (ii)에 의해 그런 시험함수가 있다.

**2의 증명.** 모든 점에서 (3)의 (iii)을 쓴다.

**4의 (ii)의 증명.** $x \ne 0$에서 $u$는 미분가능하고 $|u'(x)| = 1$이므로 (3)의 (iii)에 의해 두 조건이 모두 성립한다. $z = 0$이라 하자. $u - \varphi$가 $0$에서 극대이면 $0$에 가까운 $y$에서 $\varphi(y) - \varphi(0) \ge -|y|$이다. $y > 0$으로 나누어 극한을 보면 $\varphi'(0) \ge -1$, $y < 0$으로 나누면 $\varphi'(0) \le 1$이다. 따라서 $|\varphi'(0)| - 1 \le 0$이다. $u - \varphi$가 $0$에서 극소이면 $\varphi(y) - \varphi(0) \le -|y|$이므로 같은 방법으로 $\varphi'(0) \le -1$이고 $\varphi'(0) \ge 1$이 되어 모순이다. 곧 그런 시험함수는 없다. 그러므로 $u$는 $|u'| - 1 = 0$의 점성해이다.

상수함수 $\varphi = 1$에서 $u - \varphi = -|x|$는 $0$에서 극대이고 $1 - |\varphi'(0)| = 1 > 0$이므로, $u$는 $1 - |u'| = 0$의 점성 부분해가 아니다.

**5의 증명.** $w = \max\{u, v\}$는 연속이다. $w - \varphi$가 $z$에서 극대라 하자. $w(z) = u(z)$인 경우만 보면 된다. $z$에 가까운 $y$에서 $(u - \varphi)(y) \le (w - \varphi)(y) \le (w - \varphi)(z) = (u - \varphi)(z)$이므로 $u - \varphi$도 $z$에서 극대이고, $\Phi(z, w(z), \operatorname{grad}\varphi(z)) = \Phi(z, u(z), \operatorname{grad}\varphi(z)) \le 0$이다.

**6의 증명.** 시험함수를 더 작은 열린집합으로 제한해도 시험함수이고, 극대인지는 $z$에 가까운 점에서만 정해진다.

**7의 증명.** 점성 부분해가 아니라고 하자. (1)에 의해 $z \in O$와 시험함수 $\varphi : V \to \mathbb{R}$가 있어 $u - \varphi$는 $z$에서 엄격한 극대이고 $\Phi(z, u(z), \operatorname{grad}\varphi(z)) > 0$이다. $\Phi$, $u$, $\operatorname{grad}\varphi$가 연속이므로 양수 $\delta$가 있어 닫힌 공 $K = \{y : \lVert y - z \rVert \le \delta\}$는 $V$에 포함되고, $y \in K - \{z\}$이면 $(u - \varphi)(y) < (u - \varphi)(z)$이며,
$$
\begin{aligned}
&y \in K,\ \lVert p - \operatorname{grad}\varphi(y) \rVert \le \delta \\
&\quad \text{이면 } \Phi(y, u(y), p) > 0
\end{aligned}
$$
이다. 구면 $\{y : \lVert y - z \rVert = \delta\}$는 콤팩트이므로 그 위에서 $u - \varphi$의 최댓값이 있고
$$
\begin{aligned}
&\kappa = (u - \varphi)(z) \\
&\quad - \max_{\lVert y - z \rVert = \delta} (u - \varphi)(y)
\end{aligned}
$$
은 양수이다. [[mollification-in-l2|𝐋² 에서 매끄럽게 하기]]의 (1)과 (4)의 (i), (ii)에 의해, $K$를 포함하는 열린집합에서 정의된 매끄러운 함수 $\tilde\varphi$가 있어 $K$의 모든 점에서 $|\tilde\varphi - \varphi| < \kappa/2$이고 $\lVert \operatorname{grad}\tilde\varphi - \operatorname{grad}\varphi \rVert \le \delta$이다.

$K$에서 $u - \tilde\varphi$의 최대점 $y_1$을 하나 잡는다. $\lVert y - z \rVert = \delta$이면
$$
\begin{aligned}
&(u - \tilde\varphi)(y) < (u - \varphi)(y) + \tfrac{\kappa}{2} \\
&\ \le (u - \varphi)(z) - \tfrac{\kappa}{2} < (u - \tilde\varphi)(z)
\end{aligned}
$$
이므로 $\lVert y_1 - z \rVert < \delta$이고, $u - \tilde\varphi$는 $y_1$에서 극대이다. $\psi(y) = \tilde\varphi(y) + \lVert y - y_1 \rVert^2$은 매끄럽고 $u - \psi$는 $y_1$에서 엄격한 극대이며 $\operatorname{grad}\psi(y_1) = \operatorname{grad}\tilde\varphi(y_1)$이다. 가정에 의해 $\Phi(y_1, u(y_1), \operatorname{grad}\tilde\varphi(y_1)) \le 0$이다. 그러나 $\delta$를 잡은 방법에 의해 이 값은 양수이다. 모순이다.
:::

## 예시와 반례

:::example[초깃값 문제의 꺾인 해]
$n = 1$, $H(p) = \tfrac12p^2$이고 $w(x, t) = -|x| - \tfrac{t}{2}$라 합시다. $x \ne 0$이면 $w$는 미분가능하고 $-\tfrac12 + \tfrac12 = 0$입니다. $(0, t)$에서 $w - \varphi$가 극대이면 $x$ 방향에서 $|\partial_1\varphi| \le 1$, $t$ 방향에서 $\partial_t\varphi = -\tfrac12$이므로 $\partial_t\varphi + \tfrac12(\partial_1\varphi)^2 \le 0$입니다. $w - \varphi$가 극소인 시험함수는 없습니다. 따라서 $w$는 초깃값이 $-|x|$인 점성해입니다.
:::

:::example[u의 값에 기대는 방정식]
$O = \mathbb{R}$이고 $\Phi(x, r, p) = r + |p|$라 합시다. $u(x) = -\exp(-|x|)$는 $x \ne 0$에서 $|u'(x)| = \exp(-|x|)$이므로 $u + |u'| = 0$입니다. $0$은 골짜기입니다. $u - \varphi$가 $0$에서 극소이면 $|\varphi'(0)| \le 1$이고, 예를 들어 $\varphi = -1$은 그런 함수인데 $\Phi(0, -1, 0) = -1 < 0$입니다. 따라서 $u$는 초해가 아닙니다. 위에서 닿는 함수는 없으므로 부분해이기는 합니다.
:::

:::counterexample[두 부분해의 최솟값]
(5)에서 최댓값을 최솟값으로 바꾸면 성립하지 않을 수 있습니다. 방정식 $1 - |u'| = 0$에서 $u(x) = 1 - x$와 $v(x) = 1 + x$는 연속미분가능하고 $|u'| = |v'| = 1$이므로 점성해입니다. 그런데 $\min\{u, v\} = 1 - |x|$는 (4)의 (ii)에 의해 점성 부분해가 아닙니다.
:::

:::counterexample[미분가능한 점만 확인하면 부족하다]
$|u'| - 1 = 0$에서 $u(x) = |x| - 1$은 $x \ne 0$인 모든 점에서 방정식을 만족합니다. 그러나 상수함수 $\varphi = -1$에서 $u - \varphi = |x|$는 $0$에서 극소이고 $|\varphi'(0)| - 1 = -1 < 0$이므로 $u$는 점성 초해가 아닙니다.
:::

## 확인 질문

:::check[u(x) = 1 − |x|는 |u'|² − 1 = 0의 점성해인가? 2(|u'| − 1) = 0은?]
둘 다 그렇습니다. 실수 $s \ge 0$에서 $s^2 - 1$과 $2(s - 1)$의 부호는 $s - 1$의 부호와 같습니다. 부분해와 초해의 조건은 $\Phi$의 부호만 보므로, $\Phi$를 부호가 늘 같은 다른 연속함수로 바꾸어도 점성해는 같습니다. 부호를 뒤집는 것만 뜻을 바꿉니다.
:::

:::check[연속함수 u의 모든 점에서 위에서 닿는 시험함수가 하나도 없을 수 있는가?]
없습니다. $O$에 포함된 닫힌 공 $\{y : \lVert y - a \rVert \le r\}$를 잡고 $\varphi(y) = c\lVert y - a \rVert^2$으로 둡니다. $c$가 충분히 크면 가장자리에서의 $u - \varphi$의 값이 $a$에서의 값 $u(a)$보다 작으므로, 공에서의 최대점 $z$는 안쪽에 있습니다. $z$에서 $u - \varphi$가 극대입니다. $r$은 얼마든지 작게 잡을 수 있으므로 그런 점은 $O$에 조밀합니다.
:::
