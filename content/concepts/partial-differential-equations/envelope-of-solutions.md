---
title: 해의 족의 포락면으로 푸는 방법
title_en: Solving by Envelopes of Families of Solutions
aliases: [포락면, 해의 포락면, 특이해, 클레로 방정식, 매개변수 있는 해의 족, envelope, envelope of solutions, singular solution, Clairaut equation]
kind: method
field: partial-differential-equations
msc: ["35F20", "35A30", "35C05"]
level: grad
summary: 1계 방정식의 해를 매개변수와 함께 여럿 알고 있을 때, 매개변수로 편미분한 값이 0 이 되도록 매개변수를 자리의 함수로 골라 새 해를 만드는 절차이다. 접하는 점에서 값과 기울기를 원래 해와 나누어 가지므로 방정식이 이어진다. 자료에 맞추려면 자료의 점마다 접하는 해를 골라 그 족의 포락면을 구한다. 매개변수에 대한 이계 편도함수의 행렬식이 0 이면 막힌다.
requires: [rn-identifications-and-concatenation, standard-inner-product, open-set-in-metric-space, continuously-differentiable-map, second-partial-derivatives, chain-rule-for-total-derivative, determinant-and-invertibility, implicit-function-theorem]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Envelope of a Family of Surfaces 절, characteristics.tex:553–678; Solution Generated as Envelope 절, characteristics.tex:1592–2184"
    checked: original
    note: "출처는 변수 둘, 매개변수 하나인 곡면의 족에서 매개변수의 편도함수가 0 인 식을 음함수 정리로 풀어 포락면을 얻고, 포락면과 족의 곡면이 접한다는 것을 보인다. 이어서 해의 족의 포락면이 다시 해라는 것과, 매개변수가 둘인 해의 족에서 자료 곡선에 접하는 한 매개변수의 족을 골라 그 포락면으로 초깃값 문제를 푸는 길을 적는다. 이 항목은 변수와 매개변수의 개수를 n, m 으로 한다. 출처는 매개변수가 둘이고 계수가 2 인 족을 complete integral 이라 부른다. 이 항목은 그 이름을 쓰지 않고 해의 족이라고만 한다. 출처의 풀이 예는 ∂u/∂x · ∂u/∂y = u 와 단위원에서 0 인 아이코날 방정식이다. 예시 '처음부터 끝까지: $\\partial_1u\\,\\partial_2u = 1$의 초깃값 문제'는 오른쪽 변이 1 인 방정식을 같은 순서로 푼다. 반례 '행렬식이 $0$이어서 포락면이 없는 족'의 방정식은 출처의 예(1993–2037행)의 것이다. 출처는 그 예에서 변수분리로 얻은 족 βe^{α(x−y)} 의 행렬식이 0 이어서 complete integral 이 아니라는 것을 보인다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$, $m$은 자연수이다. $x \in \mathbb{R}^n$과 $\alpha \in \mathbb{R}^m$을 [[rn-identifications-and-concatenation|이어 붙인 벡터]]를 $(x, \alpha) \in \mathbb{R}^{n+m}$으로 쓴다. $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이고, $Dv(x) = (\partial_1v(x), \dots, \partial_nv(x))$이다. $O \subseteq \mathbb{R}^{2n+1}$은 [[open-set-in-metric-space|열린집합]]이고 $\Phi : O \to \mathbb{R}$는 함수이며, 방정식
$$
\Phi(x, v(x), Dv(x)) = 0
$$
의 열린집합에서의 **해**는 그 집합의 모든 점에서 이 식을 만족하는 [[continuously-differentiable-map|연속미분가능]]한 $v$이다.

**해의 족.** $\mathcal{N}$은 $\mathbb{R}^{n+m}$의 열린집합이고 $u : \mathcal{N} \to \mathbb{R}$는 [[second-partial-derivatives|두 번 연속미분가능]]하다. $(x, \alpha)$에서의 값을 $u(x; \alpha)$로 쓰고
$$
\begin{aligned}
D_xu &= (\partial_1u, \dots, \partial_nu), \\
D_\alpha u &= (\partial_{n+1}u, \dots, \partial_{n+m}u)
\end{aligned}
$$
로 둔다. $(i, j)$ 성분이 $\partial_{n+j}\partial_{n+i}u$인 $m \times m$ 행렬을 $D_\alpha^2u$로 쓴다. $\mathcal{N}$의 모든 점에서 $\Phi(x, u(x; \alpha), D_xu(x; \alpha)) = 0$이면 $u$를 **매개변수 있는 해의 족**이라 한다. 곧 $\alpha$를 고정할 때마다 $x$의 함수 $u(x; \alpha)$가 해이다.

**쓸 수 있는 때.** 매개변수 있는 해의 족을 알고 있고, $D_\alpha u(x_0; \alpha_0) = 0_{\mathbb{R}^m}$이며
$$
\det D_\alpha^2u(x_0; \alpha_0) \ne 0
$$
인 점 $(x_0, \alpha_0) \in \mathcal{N}$이 있을 때이다.

**절차.**

1. ($\alpha$를 푼다) $D_\alpha u(x; \alpha) = 0_{\mathbb{R}^m}$을 $\alpha$에 대하여 풀어 $\alpha = \alpha(x)$로 쓴다.
2. (넣는다) $v(x) = u(x; \alpha(x))$로 둔다. 이 $v$의 그래프를 족의 **포락면**(envelope)이라 한다.
3. (자료에 맞춘다) 자료 $v(\gamma(s)) = f(s)$가 있으면 1단계에 앞서 족을 줄인다. 자료의 점 $s$마다
   $$
   \begin{aligned}
   &u(\gamma(s); c(s)) = f(s), \\
   &\langle D_xu(\gamma(s); c(s)), \partial_i\gamma(s) \rangle \\
   &\qquad = \partial_if(s)
   \end{aligned}
   $$
   인 $\alpha = c(s)$를 찾고, $s$를 매개변수로 하는 족 $u(x; c(s))$에 1, 2단계를 쓴다.
4. (확인한다) 얻은 식을 방정식과 자료에 대입한다.

**안 되는 때.** $\det D_\alpha^2u = 0$이어서 $\alpha$를 $x$의 함수로 풀 수 없을 때, 3단계의 $c(s)$가 없을 때이다.

이 절차는 다음 성질을 가진다.

- (가) (포락면은 해이다) $W \subseteq \mathbb{R}^n$이 열린집합이고 $\alpha : W \to \mathbb{R}^m$이 연속미분가능하며 모든 $x \in W$에서 $(x, \alpha(x)) \in \mathcal{N}$, $D_\alpha u(x; \alpha(x)) = 0_{\mathbb{R}^m}$이라 하자. $v(x) = u(x; \alpha(x))$는 $W$에서 두 번 연속미분가능한 해이고, 모든 $x \in W$에서
  $$
  Dv(x) = D_xu(x; \alpha(x))
  $$
  이다.
- (나) ($\alpha$를 풀 수 있다) $(x_0, \alpha_0)$이 "쓸 수 있는 때"의 점이면, $x_0$을 품는 열린집합 $W$, $\alpha_0$을 품는 열린집합 $N$과 연속미분가능한 $\alpha : W \to \mathbb{R}^m$이 있어, $x \in W$와 $\beta \in N$에 대하여 $(x, \beta) \in \mathcal{N}$이고, $D_\alpha u(x; \beta) = 0_{\mathbb{R}^m}$인 것은 정확히 $\beta = \alpha(x)$일 때이다.
- (다) (자료) $n \ge 2$이고, $V \subseteq \mathbb{R}^{n-1}$이 열린집합이며 $\gamma : V \to \mathbb{R}^n$, $f : V \to \mathbb{R}$가 연속미분가능하고 $c : V \to \mathbb{R}^m$이 두 번 연속미분가능하다고 하자. 모든 $s \in V$에서 $(\gamma(s), c(s)) \in \mathcal{N}$이고 3단계의 두 식이 성립한다고 하자. $\tilde{u}(x; s) = u(x; c(s))$로 두면 $\tilde{u}$는 매개변수 있는 해의 족이고, 모든 $s \in V$에서 $D_s\tilde{u}(\gamma(s); s) = 0_{\mathbb{R}^{n-1}}$이다. $s_0 \in V$에서 $\det D_s^2\tilde{u}(\gamma(s_0); s_0) \ne 0$이면, (나)와 (가)가 $\gamma(s_0)$ 가까이에서 주는 해 $v$는 $s_0$에 가까운 모든 $s$에서 $v(\gamma(s)) = f(s)$이다.
:::

:::english
Let $n$, $m$ be natural numbers. For $x \in \mathbb{R}^n$ and $\alpha \in \mathbb{R}^m$ the concatenated vector is written $(x, \alpha) \in \mathbb{R}^{n+m}$. $\langle \cdot, \cdot \rangle$ is the standard inner product and $Dv(x) = (\partial_1v(x), \dots, \partial_nv(x))$. Let $O \subseteq \mathbb{R}^{2n+1}$ be open and let $\Phi : O \to \mathbb{R}$ be a function. A **solution** of
$$
\Phi(x, v(x), Dv(x)) = 0
$$
in an open set is a continuously differentiable $v$ satisfying this equation at every point of the set.

**Families of solutions.** Let $\mathcal{N} \subseteq \mathbb{R}^{n+m}$ be open and let $u : \mathcal{N} \to \mathbb{R}$ be twice continuously differentiable. Its value at $(x, \alpha)$ is written $u(x; \alpha)$, and
$$
\begin{aligned}
D_xu &= (\partial_1u, \dots, \partial_nu), \\
D_\alpha u &= (\partial_{n+1}u, \dots, \partial_{n+m}u).
\end{aligned}
$$
The $m \times m$ matrix with $(i, j)$ entry $\partial_{n+j}\partial_{n+i}u$ is written $D_\alpha^2u$. If $\Phi(x, u(x; \alpha), D_xu(x; \alpha)) = 0$ at every point of $\mathcal{N}$, we call $u$ a **family of solutions with parameters**. That is, for each fixed $\alpha$ the function $u(x; \alpha)$ of $x$ is a solution.

**When it applies.** When a family of solutions with parameters is known and there is a point $(x_0, \alpha_0) \in \mathcal{N}$ with $D_\alpha u(x_0; \alpha_0) = 0_{\mathbb{R}^m}$ and
$$
\det D_\alpha^2u(x_0; \alpha_0) \ne 0.
$$

**Procedure.**

1. (Solve for $\alpha$) Solve $D_\alpha u(x; \alpha) = 0_{\mathbb{R}^m}$ for $\alpha$ and write $\alpha = \alpha(x)$.
2. (Substitute) Put $v(x) = u(x; \alpha(x))$. The graph of this $v$ is called the **envelope** of the family.
3. (Fit the data) If data $v(\gamma(s)) = f(s)$ are given, first cut the family down. For each $s$ find $\alpha = c(s)$ with
   $$
   \begin{aligned}
   &u(\gamma(s); c(s)) = f(s), \\
   &\langle D_xu(\gamma(s); c(s)), \partial_i\gamma(s) \rangle \\
   &\qquad = \partial_if(s),
   \end{aligned}
   $$
   and apply steps 1 and 2 to the family $u(x; c(s))$ with parameter $s$.
4. (Check) Substitute the result into the equation and the data.

**When it fails.** When $\det D_\alpha^2u = 0$, so that $\alpha$ cannot be solved for as a function of $x$; when there is no $c(s)$ in step 3.

The procedure has the following properties.

- (a) (Envelopes are solutions) Let $W \subseteq \mathbb{R}^n$ be open and let $\alpha : W \to \mathbb{R}^m$ be continuously differentiable with $(x, \alpha(x)) \in \mathcal{N}$ and $D_\alpha u(x; \alpha(x)) = 0_{\mathbb{R}^m}$ for every $x \in W$. Then $v(x) = u(x; \alpha(x))$ is a twice continuously differentiable solution in $W$, and for every $x \in W$
  $$
  Dv(x) = D_xu(x; \alpha(x)).
  $$
- (b) (Solving for $\alpha$) If $(x_0, \alpha_0)$ is a point as in "When it applies", there are an open set $W$ containing $x_0$, an open set $N$ containing $\alpha_0$ and a continuously differentiable $\alpha : W \to \mathbb{R}^m$ such that for $x \in W$ and $\beta \in N$ we have $(x, \beta) \in \mathcal{N}$, and $D_\alpha u(x; \beta) = 0_{\mathbb{R}^m}$ exactly when $\beta = \alpha(x)$.
- (c) (Data) Let $n \ge 2$, let $V \subseteq \mathbb{R}^{n-1}$ be open, let $\gamma : V \to \mathbb{R}^n$ and $f : V \to \mathbb{R}$ be continuously differentiable and let $c : V \to \mathbb{R}^m$ be twice continuously differentiable. Suppose that $(\gamma(s), c(s)) \in \mathcal{N}$ and the two equations of step 3 hold for every $s \in V$. With $\tilde{u}(x; s) = u(x; c(s))$, $\tilde{u}$ is a family of solutions with parameters and $D_s\tilde{u}(\gamma(s); s) = 0_{\mathbb{R}^{n-1}}$ for every $s \in V$. If $\det D_s^2\tilde{u}(\gamma(s_0); s_0) \ne 0$ at $s_0 \in V$, the solution $v$ that (b) and (a) give near $\gamma(s_0)$ satisfies $v(\gamma(s)) = f(s)$ for every $s$ near $s_0$.
:::

## 직관

직선을 조금씩 기울여 가며 많이 그으면 그 직선들이 감싸는 곡선이 눈에 보입니다. 감싸는 곡선은 점마다 직선 하나에 접합니다. 1계 방정식은 한 점에서 위치와 값과 기울기만 보므로, 접하는 두 그래프를 그 점에서는 구별하지 못합니다. 그래서 해의 족을 감싸는 곡면도 해입니다.

감싸는 점을 어떻게 찾을까요? $x$를 고정하고 $\alpha$를 움직일 때 $u(x; \alpha)$가 잠시 멈추는 $\alpha$가 접하는 해의 번호입니다. 그것이 $D_\alpha u = 0$입니다. $u$가 $\alpha$에 대하여 볼록하면 멈추는 곳에서 값이 가장 작으므로, 포락은 해들 가운데 가장 작은 값을 고르는 일이 됩니다.

[[complete-integral-in-several-variables|완전적분으로 풀기]]에서는 같은 재료로 상미분방정식인 해밀턴 방정식을 풀었습니다. 여기서는 편미분방정식의 다른 해를 만듭니다. 간단한 해로 된 족에서 출발해 복잡한 자료의 해로 건너가는 것이 쓸모입니다. 아래 예시의 클레로 방정식은 측지선의 [[clairaut-relation|클레로 관계]]와 이름만 같습니다.

## 왜 올바른가

**(가).** $D_xu$는 연속미분가능하고 $\alpha$도 그러므로 $v$와 $D_xu(x; \alpha(x))$는 연속미분가능합니다. [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (5)에 의해 $i \le n$에서
$$
\begin{aligned}
\partial_iv(x) &= \partial_iu(x; \alpha(x)) \\
&\quad + \langle D_\alpha u(x; \alpha(x)), \partial_i\alpha(x) \rangle
\end{aligned}
$$
이고 둘째 항은 $0$입니다. 그래서 $Dv(x) = D_xu(x; \alpha(x))$이고, 이것이 연속미분가능하므로 $v$는 두 번 연속미분가능합니다. 점 $x$에서
$$
\begin{aligned}
&\Phi(x, v(x), Dv(x)) \\
&\quad = \Phi\bigl(x, u(x; \alpha), D_xu(x; \alpha)\bigr) = 0
\end{aligned}
$$
입니다. 여기서 $\alpha$는 벡터 $\alpha(x)$로 고정한 것이고, 마지막 등식은 족의 해 하나가 점 $x$에서 만족하는 식입니다.

**(나).** $D_\alpha u$는 연속미분가능하고 $\alpha$에 대한 야코비 행렬이 $D_\alpha^2u$입니다. $(x_0, \alpha_0)$에서 행렬식이 $0$이 아니므로 [[determinant-and-invertibility|행렬식과 가역성]]의 (1)과 [[implicit-function-theorem|음함수 정리]]의 (1)을 씁니다.

**(다).** $s$를 고정하면 $\tilde{u}(\cdot\,; s)$는 족의 해 하나이고, $\tilde{u}$는 두 번 연속미분가능한 함수의 합성이므로 매개변수 있는 해의 족입니다. 3단계의 첫 식 $\tilde{u}(\gamma(s); s) = f(s)$를 $s_i$로 편미분하면
$$
\begin{aligned}
&\langle D_xu(\gamma(s); c(s)), \partial_i\gamma(s) \rangle \\
&\quad + \partial_{n+i}\tilde{u}(\gamma(s); s) = \partial_if(s)
\end{aligned}
$$
이고, 둘째 식에 의해 $\partial_{n+i}\tilde{u}(\gamma(s); s) = 0$입니다. $(x_0, \alpha_0)$의 자리에 $(\gamma(s_0), s_0)$을 두고 (나)를 쓰면 함수 $\alpha(x)$를 얻습니다. $s$가 $s_0$에 가까우면 $\gamma(s) \in W$, $s \in N$이고 $D_s\tilde{u}(\gamma(s); s) = 0_{\mathbb{R}^{n-1}}$이므로 $\alpha(\gamma(s)) = s$이고, $v(\gamma(s)) = \tilde{u}(\gamma(s); s) = f(s)$입니다.

## 예시와 반례

:::example[처음부터 끝까지: $\partial_1u\,\partial_2u = 1$의 초깃값 문제]
자료를 $u(s, 0) = 2\sqrt{s}$, $s > 0$으로 줍니다. 일차함수 가운데 해를 찾으면 $\alpha > 0$과 실수 $\beta$마다 $\alpha x_1 + x_2/\alpha + \beta$가 해입니다.

1. (자료에 맞추기) $\gamma(s) = (s, 0)$이므로 $\alpha s + \beta = 2\sqrt{s}$이고 $\alpha = (2\sqrt{s})' = 1/\sqrt{s}$입니다. 따라서 $\beta = \sqrt{s}$이고 줄인 족은
   $$
   \tilde{u}(x; s) = \frac{x_1}{\sqrt{s}} + \sqrt{s}\,(x_2 + 1)
   $$
   입니다.
2. ($s$를 풀기) $s$로 미분한 값은 $\tfrac12s^{-3/2}\bigl(s(x_2 + 1) - x_1\bigr)$입니다. $x_1 > 0$, $x_2 > -1$이면 $s = x_1/(x_2 + 1)$에서 $0$이고, 이 점에서 $s$에 대한 이계 편도함수는 $\tfrac12s^{-3/2}(x_2 + 1) > 0$입니다.
3. (넣기) $v(x) = 2\sqrt{x_1(x_2 + 1)}$입니다.
4. (확인) $\partial_1v = \sqrt{(x_2 + 1)/x_1}$, $\partial_2v = \sqrt{x_1/(x_2 + 1)}$의 곱은 $1$이고 $v(s, 0) = 2\sqrt{s}$입니다.
:::

:::example[처음부터 끝까지: 포락을 두 번 하여 초깃값 문제 풀기]
$\mathbb{R}^n$의 점 $x$와 시각 $t$의 함수 $w$에 대하여 $\partial_tw + \lVert D_xw \rVert^2/2 = 0$을 $t > 0$에서 봅시다. $\partial_t$는 마지막 변수에 대한 편도함수이고 $D_x$는 앞의 $n$개의 것입니다. $y \in \mathbb{R}^n$과 실수 $a$를 고정하면
$$
\begin{aligned}
&\langle \alpha, x \rangle - \tfrac{t}{2}\lVert \alpha \rVert^2 \\
&\quad - \langle \alpha, y \rangle + a
\end{aligned}
$$
는 $\alpha \in \mathbb{R}^n$마다 해입니다.

1. (첫 포락) $\alpha$로 편미분한 벡터는 $x - t\alpha - y$이고 이계 편도함수의 행렬은 단위행렬의 $-t$배라 행렬식이 $0$이 아닙니다. $\alpha = (x - y)/t$를 넣으면
   $$
   a + \frac{\lVert x - y \rVert^2}{2t}
   $$
   입니다. 점 $y$에서 값 $a$로 출발한 해입니다.
2. (둘째 포락) 이제 $a = f(y)$로 두고 $y$를 매개변수로 봅니다. $f$가 두 번 연속미분가능하면 족 $f(y) + \lVert x - y \rVert^2/(2t)$의 $y$에 대한 편도함수가 $0$인 조건은 $Df(y) = (x - y)/t$, 곧 $x = y + tDf(y)$입니다.
3. (보기) $f(y) = \lVert y \rVert^2/2$이면 $x = (1 + t)y$이고
   $$
   w(x, t) = \frac{\lVert x \rVert^2}{2(1 + t)}
   $$
   입니다. $\partial_tw = -\lVert x \rVert^2/(2(1 + t)^2)$이고 $\lVert D_xw \rVert^2/2 = \lVert x \rVert^2/(2(1 + t)^2)$이므로 방정식이 맞고, $t \to 0$이면 $w \to f(x)$입니다.

이 $f$에서는 $y$에 대한 이계 편도함수의 행렬이 단위행렬의 $1 + 1/t$배이므로 둘째 포락이 족의 가장 작은 값을 고릅니다.
:::

:::example[클레로 방정식의 특이해]
$H : \mathbb{R}^n \to \mathbb{R}$가 두 번 연속미분가능할 때 $\langle x, Du(x) \rangle + H(Du(x)) = u(x)$를 클레로 방정식이라 합니다. $\alpha \in \mathbb{R}^n$마다 일차함수 $\langle \alpha, x \rangle + H(\alpha)$가 해입니다. 포락의 조건은 $x + DH(\alpha) = 0_{\mathbb{R}^n}$입니다. $H(\alpha) = \lVert \alpha \rVert^2/2$이면 $\alpha = -x$이고 $v(x) = -\lVert x \rVert^2/2$입니다. 실제로 $\langle x, -x \rangle + \lVert x \rVert^2/2 = -\lVert x \rVert^2/2$입니다. 이 해는 일차함수로 된 족에 들지 않습니다. 족의 해들이 모두 접하는 이런 해를 특이해라고 부릅니다.
:::

:::counterexample[행렬식이 $0$이어서 포락면이 없는 족]
$\partial_1u + \partial_2u = 0$의 해의 족 $u(x; \alpha) = \alpha(x_1 - x_2)$에서 $\partial_3u = x_1 - x_2$이고 $D_\alpha^2u = 0$입니다. $x_1 \ne x_2$이면 조건을 만족하는 $\alpha$가 없고, $x_1 = x_2$이면 모든 $\alpha$가 만족합니다. $\alpha$는 $x$의 함수로 정해지지 않고, 그래프들은 직선 하나를 함께 지날 뿐 감싸는 곡면을 만들지 않습니다.
:::

## 확인 질문

:::check[$Dv(x) = D_xu(x; \alpha(x))$이면 $v$는 족의 해 $u(\cdot\,; \alpha(x_0))$과 $x_0$ 가까이에서 같습니까?]
같지 않을 수 있습니다. $x_0$ 한 점에서 값과 기울기가 같을 뿐입니다. 클레로 방정식의 보기에서 $v(x) = -\lVert x \rVert^2/2$는 일차함수들과 접하지만 어느 일차함수와도 열린집합에서 같지 않습니다.
:::

:::check[족이 $\alpha$에 기대지 않으면 절차는 무엇을 줍니까?]
새로운 것을 주지 않습니다. $D_\alpha u = 0_{\mathbb{R}^m}$이 모든 $\alpha$에서 성립하고 $D_\alpha^2u$는 영행렬이므로 "쓸 수 있는 때"의 조건이 깨집니다. 그래도 아무 연속미분가능한 $\alpha(x)$를 넣으면 (가)에 의해 해가 나오는데, 그것은 처음의 해입니다.
:::
