---
title: 등면적 법칙
title_en: The Equal-Area Rule
aliases: [맥스웰 규칙, 같은 넓이 법칙, 충격파 맞추기, equal-area rule, Maxwell rule, shock fitting]
kind: method
field: partial-differential-equations
msc: ["35L67", "35L65"]
level: grad
summary: 특성직선으로 만든 그래프가 접혀 한 자리에 값이 셋 생길 때, 접힌 부분의 두 쪽 넓이가 같아지는 자리에 충격파를 놓는 계산법이다. 유량함수가 볼록하고 초깃값이 연속일 때 쓴다. 접힌 데가 하나이면 넓이가 같은 자리가 정확히 하나이고 그것이 엔트로피 해의 충격파이다.
requires: [lax-oleinik-formula, gradient-blow-up, continuously-differentiable, integration-by-parts, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, intermediate-value-theorem, derivative-and-monotonicity, cosine-and-sine]
sources:
  - ref: bec-khanin-burgers-turbulence
    loc: "3.1.2절과 Fig. 4 (p.8–9)"
    checked: original
    note: "출처는 버거스 방정식에서 특성으로 만든 곡선의 고리에 맥스웰 규칙을 써서 충격파를 정하는 것을 그림과 말로 설명하고, 충격파가 많아지거나 여러 번 합쳐진 뒤에는 이 작도가 복잡해진다고 적는다. 이 항목은 고르게 볼록한 유량함수에서 랙스–올레이닉 공식의 최소점으로 적고, 성질 (가), (나), (다)의 증명은 이 사이트에서 썼다."
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Burgers.ipynb 칸 10–12, Nonconvex_scalar.ipynb 칸 9, 17, 20"
    checked: original
    note: "출처는 값이 셋인 부분을 충격파로 바꿀 때 없어지는 넓이와 더해지는 넓이가 같아야 한다는 것을 그림으로 설명하고, 볼록이 아닌 유량함수에서는 충격파가 희박파에 붙는 예를 보인다. 안 되는 때의 첫 문장을 이 예와 견주었다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$F$, $\theta$, $f$, $\Theta$, $\mathsf{L}$, $h$, 최소점 $y^-(x, t)$, $y^+(x, t)$와 랙스–올레이닉 함수 $u$는 [[lax-oleinik-formula|랙스–올레이닉 공식]]의 것이다. 곧 $F$는 두 번 연속미분가능하고 $F'' \ge \theta > 0$이며 $h(y) = \int_0^y f$이다. $t > 0$을 정하고
$$
X(y) = y + tF'(f(y))
$$
로 둔다. $X(y)$는 $(y, 0)$에서 나온 [[gradient-blow-up|특성직선]]이 시각 $t$에 있는 자리이고, 평면의 곡선 $\{(X(y), f(y)) : y \in \mathbb{R}\}$은 초깃값의 그래프를 특성직선을 따라 옮긴 것이다.

**쓸 수 있는 때.** $F$가 위와 같고 $f$가 유계인 연속함수일 때이다.

**절차.**

1. (접힌 구간) $X$가 감소하는 구간을 찾는다. 그런 구간이 없으면 $X(y) = x$를 풀어 $u(x, t) = f(y)$로 끝난다(해가 여럿이면 가장 큰 $y$를 쓴다).
2. (세 미지수) 충격파의 자리 $\xi$와 그 양쪽에서 나온 두 점 $y_1 < y_3$을 미지수로 두고 세 식
   $$
   \begin{gathered}
   X(y_1) = \xi, \quad X(y_3) = \xi, \\
   \int_{y_1}^{y_3} \Bigl(f(y) - \Theta\Bigl(\frac{\xi - y}{t}\Bigr)\Bigr)dy = 0
   \end{gathered}
   $$
   을 적는다. $f$가 연속미분가능하면 셋째 식 대신 아래 (나)의 식을 써도 된다.
3. (풀기) 세 식을 푼다. 셋째 식은 $h(y_3) - h(y_1)$만 알면 되므로 적분이 쉬울 때가 많다. 대칭이나 전체 넓이의 보존으로 $\xi$를 먼저 알 수 있으면 그것을 쓴다.
4. (조립) $x < \xi$이면 $y \le y_1$인 가지에서, $x > \xi$이면 $y \ge y_3$인 가지에서 $X(y) = x$를 풀어 $u(x, t) = f(y)$로 둔다.
5. (확인) 접힌 데가 하나뿐이면 (다)에 의해 끝이다. 둘 이상이면 후보 $y$마다 $t\,\mathsf{L}((x - y)/t) + h(y)$를 계산해 가장 작은지 본다.

**안 되는 때.** $F$가 볼록하지도 오목하지도 않으면 아래의 (가)–(다)를 쓸 수 없고, 충격파의 한쪽에 희박파가 붙어 2단계의 세 식이 맞지 않을 수 있다. 오목하면 랙스–올레이닉 공식의 (8)로 볼록한 경우로 옮긴 뒤에 쓴다. 접힌 데가 여럿이고 충격파가 이미 합쳐졌으면 넓이가 같은 쌍이 여럿일 수 있고, 넓이 조건만으로는 진짜 충격파를 가리지 못한다.

이 방법은 다음 성질을 가진다.

- (가) (넓이 조건은 필요하다) $y_1 < y_3$이 모두 $(x, t)$의 최소점이면
  $$
  \int_{y_1}^{y_3} \Bigl(f(y) - \Theta\Bigl(\frac{x - y}{t}\Bigr)\Bigr)dy = 0
  $$
  이다. 이 식에는 $f$의 연속이 필요 없다.
- (나) (그림의 넓이) $f$가 [[continuously-differentiable|연속미분가능]]하고 $X(y_1) = X(y_3) = x$, $y_1 < y_3$이라 하자. (가)의 식은 다음 식과 같은 말이다.
  $$
  \int_{y_1}^{y_3} \bigl(X(y) - x\bigr)f'(y)\,dy = 0
  $$
- (다) (접힌 데가 하나이면 충분하다) $f$가 연속이고, $a < b$가 있어 $X$가 $(-\infty, a]$에서 순증가, $[a, b]$에서 순감소, $[b, \infty)$에서 순증가한다고 하자. $X(b) < \xi < X(a)$인 $\xi$가 정확히 하나 있어, $y_1 < a$, $b < y_3$, $X(y_1) = X(y_3) = \xi$인 두 수에 대해 (가)의 식이 $x = \xi$에서 성립한다. 이때 $y^-(\xi, t) = y_1$, $y^+(\xi, t) = y_3$이고, $x \ne \xi$이면 $(x, t)$의 최소점은 하나이다. 그 최소점 $y$는 $X(y) = x$를 만족하고, $x < \xi$이면 $y < y_1$, $x > \xi$이면 $y > y_3$이며, $u(x, t) = f(y)$이다.
:::

:::english
$F$, $\theta$, $f$, $\Theta$, $\mathsf{L}$, $h$, the minimizers $y^-(x, t)$, $y^+(x, t)$ and the Lax–Oleinik function $u$ are those of the item on the Lax–Oleinik formula; thus $F$ is twice continuously differentiable with $F'' \ge \theta > 0$ and $h(y) = \int_0^y f$. Fix $t > 0$ and put $X(y) = y + tF'(f(y))$. This is the position at time $t$ of the characteristic line from $(y, 0)$, and the plane curve $\{(X(y), f(y)) : y \in \mathbb{R}\}$ is the graph of the initial value carried along the characteristics.

**When it applies.** $F$ is as above and $f$ is bounded and continuous.

**Procedure.**

1. (The fold) Find the intervals on which $X$ decreases. If there are none, solve $X(y) = x$ and stop with $u(x, t) = f(y)$ (if there are several solutions, take the greatest $y$).
2. (Three unknowns) Take as unknowns the shock position $\xi$ and the two points $y_1 < y_3$ whose characteristics meet it from the two sides, and write $X(y_1) = \xi$, $X(y_3) = \xi$ and $\int_{y_1}^{y_3} (f(y) - \Theta((\xi - y)/t))\,dy = 0$. If $f$ is continuously differentiable, the equation of (b) may replace the third one.
3. (Solve) Solve the three equations. The third needs only $h(y_3) - h(y_1)$, so the integral is often easy. If symmetry or conservation of total area gives $\xi$ first, use it.
4. (Assemble) For $x < \xi$ solve $X(y) = x$ on the branch $y \le y_1$, for $x > \xi$ on the branch $y \ge y_3$, and put $u(x, t) = f(y)$.
5. (Check) If there is only one fold, (c) finishes the argument. If there are several, compute $t\,\mathsf{L}((x - y)/t) + h(y)$ for each candidate $y$ and check that it is least.

**When it fails.** If $F$ is neither convex nor concave, (a)–(c) below are not available, and a rarefaction may be attached to one side of the shock, so that the three equations of step 2 need not hold. If $F$ is concave, first pass to the convex case by (8) of the Lax–Oleinik formula. If there are several folds and shocks have already merged, several pairs may satisfy the area condition, and the area condition alone does not single out the true shock.

The method has the following properties.

- (a) (The area condition is necessary) If $y_1 < y_3$ are both minimizers for $(x, t)$, then $\int_{y_1}^{y_3} (f(y) - \Theta((x - y)/t))\,dy = 0$. Continuity of $f$ is not needed here.
- (b) (Areas in the picture) Let $f$ be continuously differentiable, $X(y_1) = X(y_3) = x$ and $y_1 < y_3$. The equation in (a) is equivalent to $\int_{y_1}^{y_3} (X(y) - x)f'(y)\,dy = 0$.
- (c) (With one fold it is sufficient) Let $f$ be continuous and let $a < b$ be such that $X$ is strictly increasing on $(-\infty, a]$, strictly decreasing on $[a, b]$ and strictly increasing on $[b, \infty)$. There is exactly one $\xi$ with $X(b) < \xi < X(a)$ such that the equation in (a) holds at $x = \xi$ for the two numbers $y_1 < a$, $b < y_3$ with $X(y_1) = X(y_3) = \xi$. Then $y^-(\xi, t) = y_1$ and $y^+(\xi, t) = y_3$, and for $x \ne \xi$ there is exactly one minimizer $y$ for $(x, t)$. It satisfies $X(y) = x$, with $y < y_1$ if $x < \xi$ and $y > y_3$ if $x > \xi$, and $u(x, t) = f(y)$.
:::

## 직관

초깃값의 그래프 위의 점은 저마다 자기 높이가 정하는 빠르기로 옆으로 움직입니다. 높은 점이 낮은 점을 앞지르면 그래프가 물결처럼 접히고, 한 자리에 값이 셋 생깁니다. 함수는 값이 하나여야 하므로 접힌 부분을 수직인 선으로 잘라 내야 합니다. 어디서 잘라야 할까요?

보존법칙은 그래프 아래의 넓이를 지킵니다. 점을 높이가 정하는 만큼 옆으로 옮기는 것도 넓이를 바꾸지 않습니다. 그러니 수직선의 오른쪽에서 잘려 나간 넓이와 왼쪽에서 채워 넣은 넓이가 같아야 합니다. (나)의 적분이 이 두 넓이의 차입니다. 높이를 $f(y)$로 재고 수직선에서 곡선까지의 가로 거리 $X(y) - x$를 높이를 따라 더한 것이기 때문입니다.

(가)는 같은 조건을 최솟값의 말로 읽습니다. 최소점이 둘이면 두 비용이 같습니다. 비용의 차를 $y$로 미분한 것의 적분으로 적으면 넓이의 식이 됩니다. 이렇게 보면 법칙의 약점도 보입니다. 두 비용이 같다는 것과 그 둘이 모든 비용 가운데 가장 작다는 것은 다른 말입니다. 접힌 데가 하나이면 다른 후보가 없어 걱정할 필요가 없고, 그것이 (다)입니다.

:::figure{name="equal-area-rule" alt="처음의 삼각형 봉우리가 오른쪽으로 쓰러져 접힌 시각 7의 곡선을 x = 3에서 수직선으로 잘랐다. 수직선 왼쪽의 채운 조각과 오른쪽의 잘라 낸 조각은 넓이가 같다."}
아래의 예시 “삼각형 봉우리”입니다. 가는 점선은 초깃값, 굵은 선은 수직선으로 자른 그래프입니다. 시각 $t > 1$을 정하고 자르는 자리 $x$를 옮겨 보면 왼쪽에서 채운 넓이와 오른쪽에서 잘라 낸 넓이가 같아지는 곳이 ▲로 표시한 $\xi = \sqrt{2(t + 1)} - 1$ 한 곳뿐입니다. 거기서만 자른 그래프 아래의 넓이가 처음의 $1$로 지켜집니다.
:::

## 증명

:::idea
$y$의 함수 $\Psi(y) = t\,\mathsf{L}((x - y)/t) + h(y)$의 도함수는 $f(y) - \Theta((x - y)/t)$이고, 그 부호는 $X(y) - x$의 부호와 같다. 그래서 $X$의 오르내림이 $\Psi$의 최소점의 자리를 정한다.
:::

:::hint
(다)에서 $y \le a$에서의 최솟값과 $y \ge b$에서의 최솟값을 따로 구하고, 그 차가 $x$에 대하여 순감소하는 것을 보이세요.
:::

:::proof
$\Psi(x, y) = t\,\mathsf{L}((x - y)/t) + h(y)$로 쓴다. $\mathsf{L}$은 연속미분가능하고 $\mathsf{L}' = \Theta$이다. 이것은 $\mathsf{L}(q) = \max_p(pq - F(p))$의 최댓값이 $F'(p) = q$인 $p = \Theta(q)$에서 나와
$$
\mathsf{L}(q) = q\,\Theta(q) - F(\Theta(q))
$$
이므로, 미분하면 $\Theta(q) + q\,\Theta'(q) - F'(\Theta(q))\Theta'(q) = \Theta(q)$이기 때문이다.

**(가)의 증명.** $y_1$과 $y_3$이 최소점이면 $\Psi(x, y_3) - \Psi(x, y_1) = 0$이다. $y$의 함수 $-t\,\mathsf{L}((x - y)/t)$의 도함수는 $\Theta((x - y)/t)$이므로 [[fundamental-theorem-of-calculus-first-form|미적분학의 기본정리의 첫째 꼴]]의 (2)에 의해
$$
\begin{aligned}
&\Psi(x, y_3) - \Psi(x, y_1) \\
&\ = \int_{y_1}^{y_3} \Bigl(f(y) - \Theta\Bigl(\frac{x - y}{t}\Bigr)\Bigr)dy
\end{aligned}
$$
이다. 이 식을 (라)라 하자. (라)는 모든 $y_1$, $y_3$에서 성립하고, 여기서는 왼쪽이 $0$이다.

**(나)의 증명.** $p_i = f(y_i)$라 하면 $x - y_i = tF'(p_i)$이므로 $t\,\mathsf{L}((x - y_i)/t) = t(p_iF'(p_i) - F(p_i))$이다. $X(y) - x = (y - x) + tF'(f(y))$이므로 [[integration-by-parts|부분적분]]에 의해
$$
\begin{aligned}
&\int_{y_1}^{y_3} (X(y) - x)f'(y)\,dy \\
&= (y_3 - x)p_3 - (y_1 - x)p_1 \\
&\quad - \int_{y_1}^{y_3} f + tF(p_3) - tF(p_1) \\
&= -\bigl(\Psi(x, y_3) - \Psi(x, y_1)\bigr)
\end{aligned}
$$
이다. (라)에 의해 마지막 줄이 $0$인 것은 (가)의 식과 같은 말이다.

**(다)의 증명.** $f$가 연속이므로 $h$는 미분가능하고([[fundamental-theorem-of-calculus-second-form|미적분학의 기본정리의 둘째 꼴]]의 (4)), $\partial_2\Psi(x, y) = f(y) - \Theta((x - y)/t)$이다. $F'$은 순증가하므로 이 값이 양수, $0$, 음수인 것은 차례로 $X(y) - x$가 양수, $0$, 음수인 것과 같은 말이다. $f$가 유계이므로 $X(y) - y$도 유계이고, $X$는 $(-\infty, a]$를 $(-\infty, X(a)]$로, $[b, \infty)$를 $[X(b), \infty)$로 옮기는 전단사이다.

$x < X(b)$이면 $X(y) = x$인 $y$는 하나이고 $a$보다 작으며, $X(y') - x$의 부호는 그 왼쪽에서 음, 오른쪽에서 양이다. [[derivative-and-monotonicity|도함수와 증가·감소]]에 의해 $\Psi(x, \cdot)$는 그 점에서만 최소이다. $x > X(a)$이면 같은 까닭으로 최소점이 하나이고 $b$보다 크다.

$X(b) \le x \le X(a)$라 하자. $y_1(x) \le a$, $y_3(x) \ge b$를 $X(y) = x$인 점이라 한다. $\Psi(x, \cdot)$의 도함수의 부호를 보면 $(-\infty, a]$에서는 $y_1(x)$에서, $[b, \infty)$에서는 $y_3(x)$에서만 최소이다. $[a, b]$에서는 $X(y) - x$가 감소하므로 양수이다가 음수가 되고, 따라서 $\Psi(x, \cdot)$의 $[a, b]$에서의 최솟값은 $a$나 $b$에서 나온다. 그러므로 전체의 최솟값은 $m_1(x) = \Psi(x, y_1(x))$와 $m_3(x) = \Psi(x, y_3(x))$ 가운데 작은 것이고, 최소점은 $y_1(x)$나 $y_3(x)$이다. $D(x) = m_3(x) - m_1(x)$라 하자.

- $x < x'$이 이 구간의 점이면 $D(x) > D(x')$이다. $y = y_1(x')$, $z = y_3(x)$라 하면 $y < z$이다. $(x - z)/t$가 넷 가운데 가장 작고 $(x' - y)/t$가 가장 크므로 $\mathsf{L}$의 순볼록성에 의해
  $$
  \begin{aligned}
  &\Psi(x', y) + \Psi(x, z) \\
  &\quad > \Psi(x, y) + \Psi(x', z)
  \end{aligned}
  $$
  이고, 왼쪽은 $m_1(x') + m_3(x)$, 오른쪽은 $m_1(x) + m_3(x')$ 이상이다.
- $D$는 연속이다. $|x - y_i(x)|$는 이 구간에서 유계이므로, $x$, $x'$이 이 구간의 점이고 $y$가 $y_1(x)$나 $y_3(x)$이면 $|\Psi(x', y) - \Psi(x, y)| \le q_0|x' - x|$인 실수 $q_0$이 있다. 그러면 $m_i(x') \le m_i(x) + q_0|x' - x|$이고, $x$와 $x'$을 바꾸면 $m_1$과 $m_3$은 $q_0$-립시츠이다.
- $D(X(b)) > 0$이다. $x = X(b)$이면 $y_3(x) = b$이고, $y_1(x)$와 $b$ 사이의 모든 점에서 $X(y) > x$이므로 $\Psi(x, \cdot)$는 $[y_1(x), b]$에서 순증가한다. 같은 까닭으로 $D(X(a)) < 0$이다.

[[intermediate-value-theorem|사잇값 정리]]에 의해 $D(\xi) = 0$인 $\xi$가 $X(b)$와 $X(a)$ 사이에 정확히 하나 있고, $D(\xi) = 0$은 (라)에 의해 (가)의 식과 같은 말이다. $x = \xi$이면 최소점은 $y_1 = y_1(\xi)$와 $y_3 = y_3(\xi)$이다. $x < \xi$이면 $D(x) > 0$이거나 $x < X(b)$이므로 최소점은 $(-\infty, a]$의 점 하나이고, $X$가 거기서 순증가하므로 $y_1$보다 작다. $x > \xi$인 경우도 같다. 최소점 $y$에서 $\Theta((x - y)/t) = f(y)$이므로(랙스–올레이닉 공식의 (2)의 (iii)) $u(x, t) = f(y)$이다.
:::

## 예시와 반례

:::example[비탈 하나]
$F(s) = \tfrac12s^2$이고 $f$가 $y \le 0$에서 $1$, $0 \le y \le 1$에서 $1 - y$, $y \ge 1$에서 $0$이라 합시다. $X(y)$는 차례로 $y + t$, $t + (1 - t)y$, $y$입니다. $t \le 1$이면 $X$는 감소하지 않습니다. $t > 1$이면 $[0, 1]$에서만 감소하므로 접힌 데가 하나입니다.

$y_1 \le 0$, $y_3 \ge 1$이라 하면 $y_1 = \xi - t$, $y_3 = \xi$입니다. $h(y_1) = y_1$이고 $h(y_3) = \tfrac12$이므로 두 비용이 같다는 식은 $\tfrac{t}{2} + (\xi - t) = \tfrac12$입니다. 따라서 $\xi = \tfrac{t + 1}{2}$입니다. $t = 1$에 $x = 1$에서 생긴 충격파가 빠르기 $\tfrac12$로 움직입니다.
:::

:::example[삼각형 봉우리]
$F(s) = \tfrac12s^2$이고 $f(y) = \max\{1 - |y|, 0\}$이라 합시다. $t > 1$이면 $X$는 $[0, 1]$에서만 감소합니다. $y_3 \ge 1$에서 $f = 0$이므로 $y_3 = \xi$이고, $-1 \le y_1 \le 0$이면 $y_1 + t(1 + y_1) = \xi$에서 높이는 $f(y_1) = 1 + y_1 = \tfrac{\xi + 1}{t + 1}$입니다. 왼쪽 가지에서 $u(x, t) = \tfrac{x + 1}{t + 1}$($-1 \le x < \xi$)이고 오른쪽은 $0$입니다.

넓이 조건 대신 전체 넓이가 $1$로 지켜진다는 것을 쓰면 밑변 $\xi + 1$, 높이 $\tfrac{\xi + 1}{t + 1}$인 직각삼각형의 넓이가 $1$이므로 $\xi = \sqrt{2(t + 1)} - 1$입니다. $t > 1$이면 $\xi < t$이므로 $y_1 < 0$이 맞습니다. $t = 7$이면 $\xi = 3$이고 높이는 $\tfrac12$입니다. 두 비용은 $y_1 = -\tfrac12$에서 $\tfrac{7}{2}\cdot\tfrac14 + h(-\tfrac12) = \tfrac78 - \tfrac38 = \tfrac12$이고 $y_3 = 3$에서 $h(3) = \tfrac12$로 같습니다.
:::

:::example[사인 물결 하나]
$F(s) = \tfrac12s^2$이고 $|y| \le \pi$에서 $f(y) = -\sin y$, 나머지에서 $0$이라 합시다. $t > 1$이면 $X(y) = y - t\sin y$의 도함수는 $1 - t\cos y$이므로, $\cos a = \tfrac1t$인 $0 < a < \tfrac{\pi}{2}$를 잡으면 $X$는 $|y| \le a$에서만 감소합니다([[cosine-and-sine|코사인과 사인]]). $h$가 우함수이므로 $x = 0$에서의 비용도 $y$의 우함수이고, 넓이가 같은 자리는 $\xi = 0$입니다. $y_3$은 $y = t\sin y$의 $0$과 $\pi$ 사이의 해이고 $y_1 = -y_3$입니다. 해는 $0$에서 $\tfrac{y_3}{t}$부터 $-\tfrac{y_3}{t}$까지 뜁니다. 도약의 크기 $\tfrac{2y_3}{t}$는 다음과 같습니다.

| $t$ | $1.5$ | $2$ | $4$ | $10$ |
|---|---|---|---|---|
| $y_3$ | $1.4958$ | $1.8955$ | $2.4746$ | $2.8523$ |
| 도약 | $1.9944$ | $1.8955$ | $1.2373$ | $0.5705$ |

충격파의 자리는 움직이지 않는데 도약은 작아집니다. $t$가 크면 $y_3$이 $\pi$에 가까워 도약은 $2\pi/t$쯤입니다.
:::

:::counterexample[넓이는 같지만 충격파가 아닌 자리]
(가)의 식에는 연속이 필요 없으므로 계단인 초깃값으로 봅시다. $F(s) = \tfrac12s^2$이고 $f$가 $y < 0$에서 $2$, $0 \le y < 1$에서 $1$, $y \ge 1$에서 $0$이라 합시다. $t = 2$, $x = 3$이라 하고 $y_1 = -1$, $y_3 = 1$을 보면 $\tfrac{x - y_1}{t} = 2$, $\tfrac{x - y_3}{t} = 1$이고
$$
\int_{-1}^{1} \Bigl(f(y) - \frac{3 - y}{2}\Bigr)dy = 3 - 3 = 0
$$
입니다. 넓이 조건은 맞지만 두 점은 최소점이 아닙니다. 두 점의 비용은 $\tfrac{4^2}{4} - 2 = 2$와 $\tfrac{2^2}{4} + 1 = 2$인데 $y = 3$의 비용은 $h(3) = 1$입니다. 실제로 두 충격파는 시각 $1$에 $x = \tfrac32$에서 합쳐졌고, 시각 $2$의 충격파는 $x = \tfrac52$에 하나 있습니다. 거기서는 $y = -\tfrac32$와 $y = \tfrac52$의 비용이 모두 $1$입니다.
:::

## 확인 질문

:::check[비탈 하나의 예에서는 충격파가 접힌 구간의 한가운데에 놓인다. 언제나 그런가?]
아닙니다. 그 예에서는 위의 가지와 아래의 가지가 모두 수평이고 가운데 가지가 직선이라, 잘려 나가는 두 조각이 서로 합동인 삼각형이기 때문에 가운데가 됩니다. 접힌 구간은 $1 < x < t$이고 가운데는 $\tfrac{t + 1}{2}$입니다. 삼각형 봉우리의 예에서는 접힌 구간이 $1 < x < t$로 같지만 왼쪽 가지의 기울기가 달라 $\xi = \sqrt{2(t + 1)} - 1$이고, $t = 7$이면 가운데 $4$가 아니라 $3$입니다.
:::

:::check[(다)에서 X가 a와 b 사이에서 순감소한다는 조건 없이 한 번이라도 증가하는 데가 있으면 증명의 어디가 무너지는가?]
$[a, b]$에서 $X(y) - x$의 부호가 한 번만 바뀐다고 한 곳입니다. 중간에 증가하는 데가 있으면 $[a, b]$ 안에 $\Psi$의 극소점이 생길 수 있고, 그것이 $y_1(x)$, $y_3(x)$보다 비용이 작을 수 있습니다. 그러면 충격파가 둘일 수 있습니다.
:::
