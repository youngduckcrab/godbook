---
title: 해밀턴–야코비 방정식의 매끄러운 해
title_en: Smooth Solutions of the Hamilton–Jacobi Equation
aliases: [해밀턴–야코비 초깃값 문제, 해밀턴–야코비 방정식의 특성직선, 매끄러운 해의 존재 시각, Hamilton-Jacobi equation, Cauchy problem for the Hamilton-Jacobi equation, method of characteristics for Hamilton-Jacobi equations]
kind: theorem
field: partial-differential-equations
msc: ["35F21", "35F25"]
level: grad
summary: 해밀토니안이 기울기에만 기대는 해밀턴–야코비 방정식의 초깃값 문제는 짧은 시각 동안 두 번 연속미분가능한 해를 정확히 하나 갖는다. 기울기는 곧은 특성직선을 따라 일정하고, 해의 값은 그 직선 위에서 일정한 빠르기로 변한다. 존재 시각은 해밀토니안과 초깃값의 이계 편도함수의 크기로 적는다.
requires: [rn-identifications-and-concatenation, open-set-in-metric-space, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, euclidean-metric-on-rn, operator-norm, operator-norm-properties, hessian-matrix, symmetry-of-mixed-partial-derivatives, first-order-optimality-and-normal-cone, convex-set, continuously-differentiable-map, continuously-differentiable-rules, chain-rule-for-total-derivative, chain-rule-along-a-curve, mean-value-inequality, inverse-function-theorem, contraction-mapping, banach-fixed-point-theorem, gronwall-inequality, transport-equation, extreme-value-theorem-for-compact-spaces, heine-borel-in-rn, mean-value-theorem, leibniz-integral-rule, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, gradient-blow-up]
proof: full
sources:
  - ref: bernard-lax-oleinik-semigroup
    loc: "1절, Theorem 1 과 증명 (p.3–4), Corollary 3 과 증명 (p.4–5), Proposition 4 와 증명 (p.5), Corollary 6 (p.7), Theorem 2 와 증명 (p.8), 1.1 Exercise (p.9)"
    checked: original
    note: "출처는 시각과 위치에도 기대는 해밀토니안을 다룬다. Theorem 1 은 해의 기울기가 정하는 곡선이 해밀턴계를 푼다는 것이고, Theorem 2 는 초깃값의 미분이 립시츠일 때 짧은 시각의 해가 있고 초깃값이 C² 이면 해도 C² 라는 것이다. Corollary 3 과 Proposition 4 는 해의 기울기의 그래프가 해밀턴 흐름으로 옮겨진다는 것에서 유일성을 얻고, (3)도 해의 기울기가 정하는 곡선을 따라가 유일성을 얻는다. Corollary 6 은 흐름이 옮긴 집합에서 립시츠인 기울기를 고를 수 있으면 해가 된다는 것이고 (2)에 해당한다. 이 항목은 해밀토니안이 기울기에만 기대는 경우로 좁혀 특성곡선이 직선이 되게 하고, 존재 시각을 이계 편도함수의 두 상수로 적었다. 항등사상과의 차가 축소 사상이라는 것으로 뒤집는 발상은 Theorem 2 의 증명과 같다. (5)의 (i)은 1.1 Exercise 의 예에서 초깃값의 상수를 바꾼 것이다. 증명의 나머지와 (4), (5)의 계산은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. $x \in \mathbb{R}^n$과 실수 $t$에 대하여 $(x, t)$는 [[rn-identifications-and-concatenation|이어 붙인 벡터]] $x \frown te_1 \in \mathbb{R}^{n+1}$을 뜻한다. $0 < T \le \infty$일 때
$$
\begin{aligned}
E_T &= \{(x, t) : x \in \mathbb{R}^n,\ 0 \le t < T\}, \\
G_T &= \{(x, t) : x \in \mathbb{R}^n,\ 0 < t < T\}
\end{aligned}
$$
로 둔다. $(x, t)$의 함수 $w$에 대하여 마지막 변수의 편도함수를 $\partial_t w = \partial_{n+1}w$로, 공간변수의 그래디언트를
$$
\operatorname{grad}_x w = (\partial_1 w, \dots, \partial_n w) \in \mathbb{R}^n
$$
으로 쓴다. 그래디언트 $\operatorname{grad}$는 [[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 것이고, 두 번 연속미분가능과 $\operatorname{Hess}$는 [[hessian-matrix|헤세 행렬]]의 것이다. $n \times n$ 행렬 $M$이 정하는 선형사상의 [[operator-norm|연산자 노름]]을 $\lVert M \rVert_{\mathrm{op}}$로 쓴다.

**방정식과 매끄러운 해.** $H, g : \mathbb{R}^n \to \mathbb{R}$는 두 번 연속미분가능한 함수이다. 방정식
$$
\partial_t w + H(\operatorname{grad}_x w) = 0
$$
을 $H$의 **해밀턴–야코비 방정식**이라 하고 $H$를 **해밀토니안**이라 한다. 함수 $w : E_T \to \mathbb{R}$가 다음을 모두 만족하면 $w$를 **초깃값이 $g$인 $E_T$ 위의 매끄러운 해**라 한다.

- (가) $w$는 $E_T$에서 연속이고 모든 $x$에서 $w(x, 0) = g(x)$이다.
- (나) 모든 $0 \le t < T$에서 $x$의 함수 $w(x, t)$는 모든 점에서 미분가능하고, 그 그래디언트 $\operatorname{grad}_x w : E_T \to \mathbb{R}^n$은 연속이다.
- (다) $w$는 $G_T$에서 두 번 연속미분가능하고 $G_T$의 모든 점에서 방정식을 만족한다.

**상수.** $0$ 이상인 실수 $A$, $B$가 있어 모든 $y \in \mathbb{R}^n$에서
$$
\begin{aligned}
\lVert \operatorname{Hess} H(\operatorname{grad} g(y)) \rVert_{\mathrm{op}} &\le A, \\
\lVert \operatorname{Hess} g(y) \rVert_{\mathrm{op}} &\le B
\end{aligned}
$$
라 하자. $AB > 0$이면 $T = 1/(AB)$, $AB = 0$이면 $T = \infty$로 둔다. $y \in \mathbb{R}^n$과 실수 $t$에 대하여
$$
X_t(y) = y + t\operatorname{grad} H(\operatorname{grad} g(y))
$$
로 두고, $\{(X_t(y), t) : t \in \mathbb{R}\}$를 $(y, 0)$에서 나온 **특성직선**이라 한다. 그 위에서 값이 변하는 빠르기를 적으려고 $p \in \mathbb{R}^n$에서
$$
\ell(p) = \langle p, \operatorname{grad} H(p) \rangle - H(p)
$$
로 둔다.

다음이 성립한다.

1. (특성직선이 한 겹으로 덮는다) $U_T = \{(x, t) : x \in \mathbb{R}^n,\ |t| < T\}$라 하자. $|t| < T$인 모든 $t$에서 $X_t : \mathbb{R}^n \to \mathbb{R}^n$은 전단사이다. $(x, t) \in U_T$마다 $X_t(y) = x$인 하나뿐인 $y$를 $Y(x, t)$로 쓰면 $Y : U_T \to \mathbb{R}^n$은 연속미분가능하다.
2. (존재) 함수 $w : U_T \to \mathbb{R}$가 정확히 하나 있어, $|t| < T$인 모든 $t$와 모든 $y$에서 $p = \operatorname{grad} g(y)$라 할 때
   $$
   w(X_t(y), t) = g(y) + t\,\ell(p)
   $$
   이다. $w$는 $U_T$에서 두 번 연속미분가능하고 $U_T$의 모든 점에서 방정식을 만족하며
   $$
   \operatorname{grad}_x w(X_t(y), t) = \operatorname{grad} g(y)
   $$
   이다. 따라서 $w$를 $E_T$로 제한한 것은 초깃값이 $g$인 $E_T$ 위의 매끄러운 해이다.
3. (유일성) $0 < T' \le \infty$이고 $v$가 초깃값이 $g$인 $E_{T'}$ 위의 매끄러운 해라 하자.
   - (i) $E_{T'}$의 점 $(x, t)$마다 $X_t(y) = x$인 $y \in \mathbb{R}^n$이 있어, $p = \operatorname{grad} g(y)$라 할 때 $\operatorname{grad}_x v(x, t) = p$이고
     $$
     v(x, t) = g(y) + t\,\ell(p)
     $$
     이다. 여기서 $T'$은 $T$보다 커도 되고, $A$, $B$가 없어도 된다.
   - (ii) $T' \le T$이면 $E_{T'}$에서 $v$는 (2)의 $w$와 같다.
4. ($n = 1$과 보존법칙) $n = 1$이고 $0 < S \le \infty$라 하자. 여기서 $S$는 위의 $T$와 상관이 없다.
   - (i) $w$가 초깃값이 $g$인 $E_S$ 위의 매끄러운 해이면 $u = \partial_1 w$는 $E_S$에서 연속이고 $G_S$에서 연속미분가능하며
     $$
     \partial_2 u + H'(u)\,\partial_1 u = 0
     $$
     을 만족하고, 모든 $x$에서 $u(x, 0) = g'(x)$이다. 곧 $u$는 유량함수가 $H$이고 초깃값이 $g'$인 보존법칙의 [[gradient-blow-up|매끄러운 해]]이다.
   - (ii) 거꾸로 $u$가 (i)의 네 조건을 만족하면
     $$
     \begin{aligned}
     &w(x, t) = g(0) \\
     &\ + \int_0^x u(y, t)\,dy \\
     &\ - \int_0^t H(u(0, s))\,ds
     \end{aligned}
     $$
     는 초깃값이 $g$인 $E_S$ 위의 매끄러운 해이고 $\partial_1 w = u$이다.
5. (이차 해밀토니안의 두 예) $H(p) = \tfrac12\lVert p \rVert^2$이라 하자.
   - (i) $g(x) = -\tfrac12\lVert x \rVert^2$이면 $A = B = T = 1$로 잡을 수 있고 해는
     $$
     w(x, t) = -\frac{\lVert x \rVert^2}{2(1 - t)}
     $$
     이다. $T' > 1$이면 초깃값이 $g$인 $E_{T'}$ 위의 매끄러운 해는 없다.
   - (ii) $g(x) = \tfrac12\lVert x \rVert^2$이면 (1)–(3)의 $T$는 역시 $1$이지만
     $$
     w(x, t) = \frac{\lVert x \rVert^2}{2(1 + t)}
     $$
     은 $E_\infty$ 위의 매끄러운 해이다. 곧 $T$는 해가 있는 시각의 하계일 뿐이다.
:::

:::english
Let $n$ be a natural number. For $x \in \mathbb{R}^n$ and real $t$, $(x, t)$ denotes the concatenated vector in $\mathbb{R}^{n+1}$. For $0 < T \le \infty$ put $E_T = \{(x, t) : 0 \le t < T\}$ and $G_T = \{(x, t) : 0 < t < T\}$. Write $\partial_t w = \partial_{n+1} w$ and $\operatorname{grad}_x w = (\partial_1 w, \dots, \partial_n w)$, and let $\lVert M \rVert_{\mathrm{op}}$ be the operator norm of the linear map given by an $n \times n$ matrix $M$.

Let $H, g : \mathbb{R}^n \to \mathbb{R}$ be twice continuously differentiable. The equation $\partial_t w + H(\operatorname{grad}_x w) = 0$ is the **Hamilton–Jacobi equation** of the **Hamiltonian** $H$. A function $w : E_T \to \mathbb{R}$ is a **smooth solution on $E_T$ with initial value $g$** if (a) $w$ is continuous on $E_T$ and $w(x, 0) = g(x)$ for all $x$; (b) for every $0 \le t < T$ the function $x \to w(x, t)$ is differentiable everywhere and $\operatorname{grad}_x w : E_T \to \mathbb{R}^n$ is continuous; (c) $w$ is twice continuously differentiable on $G_T$ and satisfies the equation there.

Let $A, B \ge 0$ satisfy $\lVert \operatorname{Hess} H(\operatorname{grad} g(y)) \rVert_{\mathrm{op}} \le A$ and $\lVert \operatorname{Hess} g(y) \rVert_{\mathrm{op}} \le B$ for all $y \in \mathbb{R}^n$. Put $T = 1/(AB)$ if $AB > 0$ and $T = \infty$ if $AB = 0$. Put $X_t(y) = y + t\operatorname{grad} H(\operatorname{grad} g(y))$; the set $\{(X_t(y), t) : t \in \mathbb{R}\}$ is the **characteristic line** issuing from $(y, 0)$. Put $\ell(p) = \langle p, \operatorname{grad} H(p) \rangle - H(p)$. The following hold.

1. (The lines cover once) Let $U_T = \{(x, t) : |t| < T\}$. For $|t| < T$ the map $X_t : \mathbb{R}^n \to \mathbb{R}^n$ is a bijection. If $Y(x, t)$ denotes the unique $y$ with $X_t(y) = x$, then $Y : U_T \to \mathbb{R}^n$ is continuously differentiable.
2. (Existence) There is one function $w : U_T \to \mathbb{R}$ such that, for all $|t| < T$ and all $y$, with $p = \operatorname{grad} g(y)$, $w(X_t(y), t) = g(y) + t\,\ell(p)$. It is twice continuously differentiable and satisfies the equation on $U_T$, and $\operatorname{grad}_x w(X_t(y), t) = \operatorname{grad} g(y)$. Hence its restriction to $E_T$ is a smooth solution with initial value $g$.
3. (Uniqueness) Let $0 < T' \le \infty$ and let $v$ be a smooth solution on $E_{T'}$ with initial value $g$. (i) For every $(x, t) \in E_{T'}$ there is $y \in \mathbb{R}^n$ with $X_t(y) = x$ such that, with $p = \operatorname{grad} g(y)$, $\operatorname{grad}_x v(x, t) = p$ and $v(x, t) = g(y) + t\,\ell(p)$. Here $T'$ may exceed $T$, and $A$, $B$ need not exist. (ii) If $T' \le T$, then $v$ equals the function $w$ of (2) on $E_{T'}$.
4. ($n = 1$ and conservation laws) Let $n = 1$ and $0 < S \le \infty$, where $S$ is unrelated to $T$. (i) If $w$ is a smooth solution on $E_S$ with initial value $g$, then $u = \partial_1 w$ is continuous on $E_S$, continuously differentiable on $G_S$, satisfies $\partial_2 u + H'(u)\,\partial_1 u = 0$, and $u(x, 0) = g'(x)$; that is, $u$ is a smooth solution of the conservation law with flux $H$ and initial value $g'$. (ii) Conversely, if $u$ satisfies these four conditions, then $w(x, t) = g(0) + \int_0^x u(y, t)\,dy - \int_0^t H(u(0, s))\,ds$ is a smooth solution on $E_S$ with initial value $g$, and $\partial_1 w = u$.
5. (Two examples with a quadratic Hamiltonian) Let $H(p) = \tfrac12\lVert p \rVert^2$. (i) If $g(x) = -\tfrac12\lVert x \rVert^2$, one can take $A = B = T = 1$, and the solution is $w(x, t) = -\lVert x \rVert^2/(2(1 - t))$; for $T' > 1$ there is no smooth solution on $E_{T'}$ with initial value $g$. (ii) If $g(x) = \tfrac12\lVert x \rVert^2$, then $T$ in (1)–(3) is again $1$, but $w(x, t) = \lVert x \rVert^2/(2(1 + t))$ is a smooth solution on $E_\infty$. So $T$ is only a lower bound for the time of existence.
:::

## 직관

변분법에서 [[hamilton-jacobi-equation|해밀턴–야코비 방정식]]은 작용이 끝점의 함수로서 만족하는 식이었습니다. 거기서는 시각의 노릇을 하는 변수가 앞에 있었고 해밀토니안이 시각과 위치에도 기댔습니다. 여기서는 시각을 마지막에 쓰고, 해밀토니안이 기울기에만 기대는 경우의 초깃값 문제를 다룹니다.

방정식을 $x_i$로 미분해 보면 기울기 $p = \operatorname{grad}_x w$가 속도 $\operatorname{grad} H(p)$로 실려 간다는 것이 보입니다. 처음 위치 $y$에서의 기울기 $\operatorname{grad} g(y)$는 변하지 않은 채 일정한 속도로 움직이므로 길이 곧습니다. 해의 값은 기울기와 달리 변하지만, 그 변화율도 $\langle p, \operatorname{grad} H(p) \rangle - H(p)$로 일정합니다. 우편물에 비유하면, 주소표($p$)는 가는 동안 바뀌지 않고 요금($w$)은 일정한 비율로 늘거나 줄어듭니다.

문제는 서로 다른 곳에서 떠난 직선이 만나는 때입니다. 두 출발점이 가까우면 속도의 차도 작은데, 그 비율이 $AB$ 이하입니다. 그래서 시각 $1/(AB)$ 전에는 만날 수 없습니다. (5)의 (i)에서는 모든 직선이 시각 $1$에 원점으로 모이고, (ii)에서는 직선들이 벌어져서 끝내 만나지 않습니다. 두 경우의 $A$, $B$가 같은데도 이렇게 갈리는 까닭은 $A$, $B$가 이계 편도함수의 크기만 보고 부호를 보지 않기 때문입니다.

공간이 1차원이면 (4)에 의해 해밀턴–야코비 방정식과 보존법칙은 같은 문제의 두 얼굴입니다. 한쪽의 해를 미분하면 다른 쪽의 해가 됩니다. 보존법칙의 해의 기울기가 폭발하는 순간은 해밀턴–야코비 방정식의 해의 이계 편도함수가 폭발하는 순간입니다.

## 증명

:::idea
$y + t\,c(y)$에서 $t\,c$가 축소 사상이면 이 사상은 뒤집힌다. 뒤집은 사상으로 값을 정의하고 연쇄법칙으로 기울기를 읽는다. 유일성에서는 거꾸로 어떤 매끄러운 해에서나 기울기가 직선 위에서 일정하다는 것을 그론월 부등식으로 보인다.
:::

:::hint
$c(y) = \operatorname{grad} H(\operatorname{grad} g(y))$의 립시츠 상수를 $A$와 $B$로 누르세요. 주어진 $x$에 대하여 $X_t(y) = x$를 $y = x - tc(y)$로 고쳐 쓰면 고정점 문제입니다.
:::

:::hint
(2)에서 $w(X_t(y), t)$를 $y_i$로 미분하면 $\operatorname{grad}_x w - \operatorname{grad} g(y)$와 $X_t$의 전미분의 열의 내적이 $0$이라는 식이 나옵니다. 전미분은 가역입니다.
:::

:::proof
$q(y) = \operatorname{grad} g(y)$, $c(y) = \operatorname{grad} H(q(y))$로 쓴다. $H$와 $g$가 두 번 연속미분가능하므로 $\operatorname{grad} H$와 $q$는 연속미분가능하고([[hessian-matrix|헤세 행렬]]의 (1)) $c$도 그렇다([[continuously-differentiable-rules|연속미분가능의 계산 규칙]]의 (6)). 헤세 행렬은 대칭이므로(같은 항목의 (2)) $q$의 $y$에서의 전미분의 행렬은 $\operatorname{Hess} g(y)$이고, $c$의 전미분의 행렬은
$$
M(y) = \operatorname{Hess} H(q(y))\operatorname{Hess} g(y)
$$
이다. 따라서 $\lVert M(y) \rVert_{\mathrm{op}} \le AB$이다([[operator-norm-properties|연산자 노름의 성질]]의 (3)의 (i)). $\mathbb{R}^n$은 [[convex-set|볼록]]이므로 [[mean-value-inequality|평균값 부등식]]의 (1)에 의해 모든 $y$, $y'$에서
$$
\lVert c(y) - c(y') \rVert \le AB\,\lVert y - y' \rVert
$$
이다.

**1의 증명.** $|t| < T$이면 $\theta = |t|AB < 1$이다. $x \in \mathbb{R}^n$을 잡으면 $y$를 $x - tc(y)$로 보내는 사상은 축소 상수 $\theta$의 [[contraction-mapping|축소 사상]]이다. $\mathbb{R}^n$은 완비이므로([[euclidean-metric-on-rn|유클리드 거리]]) [[banach-fixed-point-theorem|바나흐 고정점 정리]]의 (2)에 의해 고정점이 정확히 하나 있다. 고정점이라는 것은 $X_t(y) = x$와 같은 말이므로 $X_t$는 전단사이다.

$\Psi(y, t) = (X_t(y), t)$로 정한 $\Psi : U_T \to U_T$는 따라서 전단사이고, 연속미분가능하다. $(y, t) \in U_T$에서 $\Psi$의 전미분은 $(h, k)$를
$$
(h + tM(y)h + kc(y),\ k)
$$
로 보낸다. 이것이 영벡터이면 $k = 0$이고 $h = -tM(y)h$이므로 $\lVert h \rVert \le \theta\lVert h \rVert$, 곧 $h = 0$이다. 따라서 전미분은 단사인 선형사상이고 가역이다. [[inverse-function-theorem|역함수 정리]]의 (1)에 의해 $U_T$의 점마다 그 상의 둘레에서 정의된 연속미분가능한 국소 역함수가 있고, $\Psi$가 전단사이므로 그것은 $\Psi^{-1}$과 같다. 따라서 $\Psi^{-1}$은 $U_T$에서 연속미분가능하고, 그 앞의 $n$개의 성분이 $Y$이다. 같은 계산에서 $|t| < T$이면 $h$를 $h + tM(y)h$로 보내는 선형사상, 곧 $X_t$의 $y$에서의 전미분도 가역이다.

**2의 증명.** $\ell$은 연속미분가능하고, 곱의 미분으로 $\partial_j\ell(p)$를 계산하면 $\partial_j H(p)$가 지워져
$$
\operatorname{grad}\ell(p) = \operatorname{Hess} H(p)\,p
$$
이다. 진술의 식은 $(x, t) \in U_T$에서 $w(x, t) = g(Y(x, t)) + t\,\ell(q(Y(x, t)))$라는 것과 같으므로 그런 $w$는 하나뿐이고, (1)에 의해 연속미분가능하다.

$w(X_t(y), t) = g(y) + t\,\ell(q(y))$의 양변을 $y_i$로 편미분한다. $b = \operatorname{grad}_x w(X_t(y), t)$, $p = q(y)$, $m_i = M(y)e_i$라 하면 왼쪽은 [[chain-rule-for-total-derivative|연쇄법칙]]에 의해 $\langle b, e_i + tm_i \rangle$이다. 오른쪽은
$$
\begin{aligned}
&\langle p, e_i \rangle + t\langle \operatorname{Hess} H(p)\,p,\ \operatorname{Hess} g(y)e_i \rangle \\
&\quad = \langle p, e_i \rangle + t\langle p, m_i \rangle
\end{aligned}
$$
이다. $\operatorname{Hess} H(p)$가 대칭이라는 것을 썼다. 따라서 모든 $i$에서 $\langle b - p, e_i + tm_i \rangle = 0$이다. $X_t$의 전미분이 가역이므로 $e_i + tm_i$($1 \le i \le n$)는 $\mathbb{R}^n$을 생성하고, $b - p$는 모든 벡터와 직교하므로 $b = p$이다. 이것이 $\operatorname{grad}_x w(X_t(y), t) = \operatorname{grad} g(y)$이다.

같은 식을 $t$로 미분하면 $\langle b, c(y) \rangle + \partial_t w(X_t(y), t) = \ell(p)$이다. $b = p$이고 $c(y) = \operatorname{grad} H(p)$이므로
$$
\begin{aligned}
&\partial_t w(X_t(y), t) \\
&\ = \ell(p) - \langle p, \operatorname{grad} H(p) \rangle \\
&\ = -H(p)
\end{aligned}
$$
이다. $X_t$가 전사이므로 $w$는 $U_T$의 모든 점에서 방정식을 만족한다. 또 $\operatorname{grad}_x w = q \circ Y$와 $\partial_t w = -H \circ q \circ Y$는 연속미분가능하므로 $w$는 두 번 연속미분가능하다(헤세 행렬의 (1)). $X_0(y) = y$이므로 $w(y, 0) = g(y)$이다. 따라서 $E_T$로 제한한 $w$는 (가)–(다)를 만족한다.

**3의 증명.** (i) $t = 0$이면 $y = x$가 그런 점이다. $(x_0, t_0) \in G_{T'}$을 잡고 $p = \operatorname{grad}_x v(x_0, t_0)$으로 둔다. $0 \le s \le t_0$에서
$$
\begin{aligned}
\gamma(s) &= x_0 - (t_0 - s)\operatorname{grad} H(p), \\
r(s) &= \operatorname{grad}_x v(\gamma(s), s) - p
\end{aligned}
$$
라 하자. (나)에 의해 $r$은 $[0, t_0]$에서 연속이고 $r(t_0) = 0$이다. $0 < s \le t_0$에서 $v$의 방정식을 $x_i$로 편미분하고 [[symmetry-of-mixed-partial-derivatives|이계 편도함수의 대칭]]의 (2)를 쓰면 $(\gamma(s), s)$에서
$$
\begin{aligned}
&\partial_t\partial_i v = \\
&\ -\langle \operatorname{grad} H(p + r(s)),\ \operatorname{grad}_x \partial_i v \rangle
\end{aligned}
$$
이고, 따라서 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해
$$
\begin{aligned}
&r_i'(s) = \bigl\langle \operatorname{grad}_x\partial_i v(\gamma(s), s), \\
&\quad \operatorname{grad} H(p) - \operatorname{grad} H(p + r(s)) \bigr\rangle
\end{aligned}
$$
이다.

$0 < \varepsilon < t_0$이라 하자. $[\varepsilon, t_0]$에서 $\operatorname{grad}_x\partial_i v(\gamma(s), s)$는 연속이므로 유계이고([[extreme-value-theorem-for-compact-spaces|콤팩트 공간의 최대·최소 정리]]), $r$도 유계이므로 어떤 닫힌 공 $\{z : \lVert z - p \rVert \le \rho\}$에 모든 $p + r(s)$가 든다. 이 공은 [[heine-borel-in-rn|콤팩트]]이므로 그 위에서 $\operatorname{Hess} H$의 연산자 노름은 유계이고, 평균값 부등식의 (4)에 의해 $\lVert \operatorname{grad} H(p) - \operatorname{grad} H(p + r(s)) \rVert$은 $\lVert r(s) \rVert$의 상수배 이하이다. 따라서 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $0$ 이상인 실수 $C$가 있어 $[\varepsilon, t_0]$의 모든 $s$와 모든 $i$에서 $|r_i'(s)| \le C\lVert r(s) \rVert$이다. $\psi(s) = |r_1(s)| + \cdots + |r_n(s)|$로 두면 $\lVert r(s) \rVert \le \psi(s)$이고, $r(t_0) = 0$이므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해
$$
\psi(s) \le \int_s^{t_0} nC\,\psi
$$
이다. [[gronwall-inequality|그론월 부등식]]의 (2)를 $\alpha = 0$에 쓰면 $[\varepsilon, t_0]$에서 $\psi = 0$이다. $\varepsilon$은 얼마든지 작게 잡을 수 있고 $r$은 $0$에서 연속이므로 $[0, t_0]$에서 $r = 0$이다.

$y = \gamma(0)$이라 하자. $v(\cdot, 0) = g$이므로 $r(0) = 0$은 $\operatorname{grad} g(y) = p$라는 뜻이고, $\gamma(t_0) = x_0$은 $X_{t_0}(y) = x_0$이라는 뜻이다. $0 < s < t_0$에서 $v(\gamma(s), s)$의 미분계수는
$$
\langle p, \operatorname{grad} H(p) \rangle + \partial_t v(\gamma(s), s) = \ell(p)
$$
이고, 이 함수는 $[0, t_0]$에서 연속이므로 [[mean-value-theorem|평균값 정리]]에 의해 $v(x_0, t_0) = g(y) + t_0\ell(p)$이다. $r(t_0) = 0$이므로 $\operatorname{grad}_x v(x_0, t_0) = p$이다.

(ii) $T' \le T$이면 (i)의 $y$에 대하여 (2)의 식은 $w(x, t)$가 $v(x, t)$와 같은 값이라는 것이다.

**4의 증명.** (i) 연속과 초깃값은 (가)와 (나)에서 나온다. $G_S$에서 $\partial_2\partial_1 w = \partial_1\partial_2 w = -\partial_1(H(\partial_1 w)) = -H'(u)\,\partial_1 u$이다.

(ii) $u$는 $E_S$에서 연속이므로 $w$가 정해진다. $E_S$의 한 점을 품는 콤팩트 집합 $\{(x, t) : |x| \le R,\ 0 \le t \le t_1\}$에서 $u$는 고르게 연속이고 유계이므로 $w$는 연속이다. $\partial_1 w = u$는 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에서 나오고, $u(\cdot, 0) = g'$이므로 $w(x, 0) = g(x)$이다. $0 < t < S$에서는 [[leibniz-integral-rule|적분 기호 아래의 미분]]의 (1)에 의해
$$
\begin{aligned}
&\partial_2 w(x, t) \\
&\ = \int_0^x \partial_2 u(y, t)\,dy - H(u(0, t)) \\
&\ = -\int_0^x H'(u)\,\partial_1 u\,(y, t)\,dy \\
&\qquad - H(u(0, t)) \\
&\ = -H(u(x, t))
\end{aligned}
$$
이다. $\partial_1 w = u$와 $\partial_2 w = -H(u)$가 $G_S$에서 연속미분가능하므로 $w$는 두 번 연속미분가능하고 방정식을 만족한다.

**5의 증명.** $\operatorname{grad} H(p) = p$이고 $\operatorname{Hess} H$는 단위행렬이므로 $A = 1$로 잡는다. 두 경우 모두 $\operatorname{Hess} g$의 연산자 노름은 $1$이므로 $B = 1$, $T = 1$이다. 또 $\ell(p) = \tfrac12\lVert p \rVert^2$이다.

(i) $q(y) = -y$이므로 $X_t(y) = (1 - t)y$이고 $w(X_t(y), t) = -\tfrac12\lVert y \rVert^2 + \tfrac{t}{2}\lVert y \rVert^2$이다. $y = x/(1 - t)$를 넣으면 진술의 식이다. $T' > 1$이고 $v$가 $E_{T'}$ 위의 매끄러운 해라 하자. $v$를 $E_1$로 제한한 것도 매끄러운 해이므로 (3)의 (ii)에 의해 $0 \le t < 1$에서 $v(e_1, t) = -1/(2(1 - t))$이다. 이것은 $t$가 $1$로 갈 때 유계가 아니므로 $v$가 $(e_1, 1)$에서 연속이라는 것에 어긋난다.

(ii) $w$는 $E_\infty$에서 연속이고 $w(x, 0) = g(x)$이며, $\operatorname{grad}_x w = x/(1 + t)$는 연속이고 $\partial_t w = -\lVert x \rVert^2/(2(1 + t)^2)$이다. 따라서 $\partial_t w + \tfrac12\lVert \operatorname{grad}_x w \rVert^2 = 0$이다.
:::

## 예시와 반례

:::example[기울기가 유계인 초깃값]
$n = 1$, $H(p) = \tfrac12p^2$, $g(x) = -\cos x$라 합시다. $g'(x) = \sin x$이므로 $A = 1$, $B = 1$이고 $T = 1$입니다. 특성직선은 $x = y + t\sin y$이고, 그 위에서
$$
w = -\cos y + \tfrac{t}{2}\sin^2 y
$$
입니다. $y = \pi$ 둘레에서는 $1 + t\cos y$가 $t = 1$에서 처음으로 $0$이 됩니다. $y = \pi/2$에서 나온 직선은 시각 $t$에 $x = \tfrac{\pi}{2} + t$에 있고 그때의 값은 $t/2$입니다.
:::

:::example[일차식인 초깃값]
$a \in \mathbb{R}^n$이고 $b$가 실수이며 $g(x) = \langle a, x \rangle + b$이면 $B = 0$이므로 $T = \infty$입니다. (2)의 식에서 $w(x, t) = \langle a, x \rangle + b - tH(a)$입니다. $H$가 어떤 함수이든 그렇습니다. 특성직선은 모두 나란합니다.
:::

:::counterexample[존재 시각이 0인 초깃값]
$\operatorname{Hess} g$가 유계라는 가정을 빼면 어떤 양의 $T$에서도 매끄러운 해가 없을 수 있습니다. $n = 1$, $H(p) = \tfrac12p^2$, $g(x) = -\tfrac14x^4$을 봅니다. 매끄러운 해 $v$가 $E_{T'}$ 위에 있다고 하고 $0 < t_0 < T'$을 하나 잡습니다. (3)의 (i)에 의해 실수 $x$마다 $y - t_0y^3 = x$이고 $\partial_1v(x, t_0) = -y^3$인 $y$가 있습니다.

$f(y) = y - t_0y^3$으로 씁니다. $x$의 함수 $z(x) = x - t_0\,\partial_1v(x, t_0)$는 연속입니다. 위의 $y$에서 $\partial_1v(x, t_0) = -y^3$이므로 $z(x) = x + t_0y^3 = y$이고, 따라서 $f(z(x)) = x$입니다. $z$의 상 $J$는 구간이고, $f$는 $J$에서 모든 실수를 값으로 가지며 $J$에서 단사입니다. 연속인 단사함수는 구간에서 순단조이므로 $f$는 $J$에서 순단조입니다. 닫힌 유계 구간에서는 $f$가 유계이므로 $J$는 유계가 아닙니다. $J$가 위로 유계가 아니면 $f$는 거기서 $-\infty$로 가므로 $J$에서 순감소이고, 큰 값을 가지려면 $J$가 아래로도 유계가 아니어야 합니다. 아래로 유계가 아닌 경우도 마찬가지입니다. 따라서 $J = \mathbb{R}$인데, $f(0) = f(t_0^{-1/2}) = 0$이므로 $f$는 $\mathbb{R}$에서 단사가 아닙니다. 모순입니다.
:::

## 확인 질문

:::check[H(p) = ⟨a, p⟩이고 a ∈ ℝⁿ이면 매끄러운 해는 무엇이고 언제까지 있는가?]
$\operatorname{Hess} H = 0$이므로 $A = 0$이고 $T = \infty$입니다. 모든 특성직선의 속도가 $a$이므로 $X_t(y) = y + ta$이고, $\langle p, a \rangle - H(p) = 0$이므로 값은 특성직선을 따라 일정합니다. 따라서 $w(x, t) = g(x - ta)$입니다. 이것은 [[transport-equation|수송방정식]]의 해입니다.
:::

:::check[n = 1, H(p) = −p²/2, g(x) = x²/2이면 (2)의 해는 무엇인가?]
$\operatorname{grad} H(p) = -p$이고 $g'(y) = y$이므로 $X_t(y) = (1 - t)y$입니다. $pH'(p) - H(p) = -\tfrac12p^2$이므로 값은 $\tfrac12y^2 - \tfrac{t}{2}y^2 = \tfrac{1 - t}{2}y^2$이고, $y = x/(1 - t)$를 넣으면 $w(x, t) = \dfrac{x^2}{2(1 - t)}$입니다. 시각 $1$에서 직선이 모두 모입니다. (5)의 (i)의 해에 $-1$을 곱한 것입니다.
:::
