---
title: 보간 오차의 식과 꺾은선 보간
title_en: Error of Polynomial Interpolation and Piecewise Linear Interpolation
aliases: [보간 오차, 나눈 차의 평균값 정리, 꺾은선 함수, 조각 일차 보간, interpolation error, mean value theorem for divided differences, piecewise linear interpolation]
kind: theorem
field: numerical-analysis
msc: ["41A05", "41A80", "65D05"]
level: undergrad
summary: "n + 1 번 미분가능한 함수와 그 보간다항식의 차는 어떤 점에서의 n + 1 계 도함수의 값에 마디 다항식을 곱하고 (n + 1)! 로 나눈 것이다. 이것을 롤의 정리를 되풀이해 증명하고, 나눈 차가 도함수의 값으로 적힌다는 것, 이웃한 마디의 간격이 h 이하일 때의 오차의 어림을 얻는다. 꺾은선 함수를 정의하고 꺾은선 보간의 오차가 두 번 미분가능한 함수에서 간격의 제곱에 비례해 눌린다는 것을 보인다."
requires: [real-number-arithmetic, order-properties-of-reals, real-valued-function, interval, power-of-a-real-number, absolute-value, triangle-inequality, upper-bound-and-supremum, maximum-of-finite-set, increasing-listing-of-finite-set, continuous-function, uniform-continuity, continuous-on-closed-interval-is-uniformly-continuous, continuity-of-sum-and-product, derivative, higher-derivative, rolle-theorem, mean-value-theorem, finite-preimages-lemma, factorial-from-zero, partition-of-an-interval, mesh-of-a-partition, polynomial-function, coefficients-of-polynomial-function, polynomial-interpolation, divided-differences]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Interpolation error 절, 정리 notes/mainmatter/interpolation_approximation.typ:361–393, 따름정리 396–422, Piecewise interpolation 절 677–726, Interpolation at Chebyshev nodes 절 494–497"
    checked: original
    note: "오차의 식을 n + 1 번 연속미분가능한 함수에서 롤의 정리로 증명한다. 이 항목은 n + 1 계 도함수의 연속을 가정하지 않는다. 따름정리는 이웃한 마디의 최대 간격 h 로 (5)와 같은 상계를 적는다. 494–497행은 u 가 n + 1 차 다항식이면 오차의 식에 든 도함수의 값이 상수라는 것을 적고, 확인 질문 'f 가 차수 n + 1 인 다항함수이면 오차를 정확히 쓸 수 있는가?'와 같은 까닭이다."
  - ref: dionne-numerical-analysis
    loc: "Newton Interpolation 절, 정리 interpolation_A.tex:270–287과 그 증명 1107–1174, 겹친 마디까지 넓힌 증명 1176–1320, Linear Interpolation 절 322–391"
    checked: original
    note: "나눈 차를 도함수의 값으로 적는 정리를 마디마다 평균값 정리를 되풀이해 증명한다. 이 항목의 (3)은 롤의 정리에서 얻는다. 일차 보간의 절은 코사인의 값 하나를 어림하는 예에서 실제 오차를 재고, 자료를 직선으로 이은 그림을 계산 도구가 그린다고만 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
구간은 [[interval|구간]], $m$번 미분가능과 $f^{(m)}$은 [[higher-derivative|고계 도함수]], 계승은 [[factorial-from-zero|0부터의 계승]]의 것이고, 마디의 열, $\mathsf{w}_X$, 보간다항식 $P_X f$는 [[polynomial-interpolation|다항식 보간과 라그랑주 꼴]], 나눈 차는 [[divided-differences|나눈 차와 뉴턴 꼴]]의 것이다. $I$는 구간이고 $n$은 $0$ 이상인 정수이다.

1. (롤의 정리 되풀이) $m \ge 1$이고 $\varphi : I \to \mathbb{R}$가 $m$번 미분가능하며, $I$의 원소 $z_0 < z_1 < \cdots < z_m$에서 모두 $\varphi(z_i) = 0$이면 $\varphi^{(m)}(\xi) = 0$이고 $z_0 < \xi < z_m$인 $\xi$가 있다.
2. (**보간 오차의 식**) $f : I \to \mathbb{R}$가 $n + 1$번 미분가능하고 $X = (x_0, \dots, x_n)$이 $I$의 원소로 된 마디의 열이라 하자. 마디가 아닌 모든 $x \in I$에 대하여, $x, x_0, \dots, x_n$ 가운데 가장 작은 수보다 크고 가장 큰 수보다 작은 $\xi$가 있어
   $$
   \begin{aligned}
   &f(x) - P_X f(x) \\
   &\quad = \frac{f^{(n+1)}(\xi)}{(n + 1)!}\,\mathsf{w}_X(x)
   \end{aligned}
   $$
   이다. $x$가 마디이면 왼쪽과 $\mathsf{w}_X(x)$가 모두 $0$이므로 $I$의 어느 $\xi$로도 등식이 성립한다.
3. (나눈 차와 도함수) $k \ge 1$이고 $f : I \to \mathbb{R}$가 $k$번 미분가능하며 $x_0, \dots, x_k$가 $I$의 서로 다른 원소이면, 이 가운데 가장 작은 수와 가장 큰 수 사이에 양 끝이 아닌 $\xi$가 있어
   $$
   f[x_0, \dots, x_k] = \frac{f^{(k)}(\xi)}{k!}
   $$
   이다.
4. (오차의 상계) (2)에서 $K$가 실수이고, $x$와 모든 마디를 품는 구간 $J \subseteq I$의 모든 $\xi$에서 $|f^{(n+1)}(\xi)| \le K$이면
   $$
   \begin{aligned}
   &|f(x) - P_X f(x)| \\
   &\quad \le \frac{K}{(n + 1)!}\,|\mathsf{w}_X(x)|
   \end{aligned}
   $$
   이다. $x$가 마디여도 된다.
5. (이웃한 마디의 간격) $n \ge 1$이고 $x_0 < x_1 < \cdots < x_n$이며 $1 \le i \le n$인 모든 $i$에서 $x_i - x_{i-1} \le h$라 하자. $x_0 \le x \le x_n$이면
   $$
   |\mathsf{w}_X(x)| \le \frac{n!\,h^{n+1}}{4}
   $$
   이다. 따라서 (4)의 가정 아래 $|f(x) - P_X f(x)| \le \dfrac{K h^{n+1}}{4(n + 1)}$이다.

**꺾은선 함수.** (6)–(8)에서 $a < b$이고 $P$는 점이 $x_0, \dots, x_n$인 $[a, b]$의 [[partition-of-an-interval|분할]]이며($n \ge 1$) $\operatorname{mesh} P$는 [[mesh-of-a-partition|분할의 메시]]이다.

6. $0$부터 번호가 붙은 실수 $y_0, \dots, y_n$마다, $1 \le i \le n$인 모든 $i$와 모든 $x \in [x_{i-1}, x_i]$에서
   $$
   \begin{aligned}
   &g(x) = \\
   &\quad \frac{y_{i-1}(x_i - x) + y_i(x - x_{i-1})}{x_i - x_{i-1}}
   \end{aligned}
   $$
   인 함수 $g : [a, b] \to \mathbb{R}$가 정확히 하나 있다. $g$는 연속함수이고 모든 $i$에서 $g(x_i) = y_i$이다. 이 $g$를 $P$의 점에서 값이 $y_0, \dots, y_n$인 **꺾은선 함수**(piecewise linear function)라 한다. $f : [a, b] \to \mathbb{R}$이고 $y_i = f(x_i)$일 때 $g$를 $P$에 관한 $f$의 **꺾은선 보간**이라 한다.
7. (두 번 미분가능한 함수의 꺾은선 보간) $f : [a, b] \to \mathbb{R}$가 $2$번 미분가능하고 $[a, b]$의 모든 점에서 $|f''| \le K$이면, $P$에 관한 $f$의 꺾은선 보간 $g$와 모든 $x \in [a, b]$에서
   $$
   |f(x) - g(x)| \le \frac{K\,(\operatorname{mesh} P)^2}{8}
   $$
   이다.
8. (연속함수의 꺾은선 보간) $f : [a, b] \to \mathbb{R}$이고, 실수 $E$가 $|s - s'| \le \operatorname{mesh} P$인 $[a, b]$의 모든 $s$, $s'$에서 $|f(s) - f(s')| \le E$를 만족하면, $f$의 꺾은선 보간 $g$와 모든 $x \in [a, b]$에서 $|f(x) - g(x)| \le E$이다. 특히 $f$가 연속함수이면, 모든 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어 $\operatorname{mesh} P < \delta$인 모든 분할 $P$에서 $f$와 그 꺾은선 보간의 차의 절댓값은 $\varepsilon$ 이하이다.
:::

:::english
Let $I$ be an interval and $n \ge 0$.

1. If $m \ge 1$, $\varphi : I \to \mathbb{R}$ is $m$ times differentiable and vanishes at $z_0 < \cdots < z_m$ in $I$, then $\varphi^{(m)}(\xi) = 0$ for some $\xi$ with $z_0 < \xi < z_m$.
2. (**Interpolation error**) If $f$ is $n + 1$ times differentiable on $I$ and $X = (x_0, \dots, x_n)$ are distinct nodes in $I$, then for each $x \in I$ that is not a node there is $\xi$ strictly between the least and the greatest of $x, x_0, \dots, x_n$ with $f(x) - P_X f(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}\mathsf{w}_X(x)$. At a node both sides vanish.
3. If $k \ge 1$ and $f$ is $k$ times differentiable on $I$, then $f[x_0, \dots, x_k] = f^{(k)}(\xi)/k!$ for some $\xi$ strictly between the least and the greatest node.
4. If $|f^{(n+1)}| \le K$ on an interval containing $x$ and the nodes, then $|f(x) - P_X f(x)| \le K|\mathsf{w}_X(x)|/(n+1)!$.
5. If $n \ge 1$, $x_0 < \cdots < x_n$, neighbouring nodes are at distance at most $h$ and $x_0 \le x \le x_n$, then $|\mathsf{w}_X(x)| \le n!\,h^{n+1}/4$, so the error is at most $K h^{n+1}/(4(n+1))$.
6. For a partition $P$ of $[a, b]$ with points $x_0, \dots, x_n$ and reals $y_0, \dots, y_n$ there is exactly one function $g$ on $[a, b]$ that is given on each $[x_{i-1}, x_i]$ by the line through $(x_{i-1}, y_{i-1})$ and $(x_i, y_i)$. It is continuous; it is the **piecewise linear function** with these values.
7. If $f$ is twice differentiable on $[a, b]$ with $|f''| \le K$, its piecewise linear interpolant $g$ satisfies $|f - g| \le K(\operatorname{mesh} P)^2/8$.
8. If $|f(s) - f(s')| \le E$ whenever $|s - s'| \le \operatorname{mesh} P$, then $|f - g| \le E$. Hence for continuous $f$ the interpolants are uniformly within $\varepsilon$ of $f$ once the mesh is small enough.
:::

## 직관

오차 $f - P_X f$는 마디 $n + 1$개에서 $0$입니다. 그러니 마디 다항식 $\mathsf{w}_X$의 몇 배처럼 보일 것이고, (2)는 그 배수가 $f^{(n+1)}(\xi)/(n + 1)!$이라고 말합니다. $f$가 $\mathcal{P}_n$의 원소이면 $n + 1$계 도함수가 $0$이므로 오차도 $0$입니다. $n = 0$이면 $P_X f$는 상수 $f(x_0)$이고, (2)는 평균값 정리 $f(x) - f(x_0) = f'(\xi)(x - x_0)$입니다.

오차의 식에는 두 가지가 곱해져 있습니다. 하나는 함수가 얼마나 휘는지를 재는 $n + 1$계 도함수이고, 다른 하나는 마디의 자리만으로 정해지는 $|\mathsf{w}_X(x)|$입니다. 함수는 바꿀 수 없어도 마디는 고를 수 있습니다.

도함수의 크기를 알 수 없거나 마디를 늘릴수록 도함수가 커지는 함수에서는, 차수를 올리는 대신 구간을 잘게 나누고 조각마다 직선으로 이을 수 있습니다. (7)에 의해 간격을 반으로 줄이면 오차의 상계가 $1/4$로 줄어듭니다.

## 증명

:::idea
$x$ 하나를 붙들고, $f - P_X f - c\,\mathsf{w}_X$가 $x$에서도 $0$이 되도록 상수 $c$를 정합니다. 근이 $n + 2$개이므로 롤의 정리를 $n + 1$번 쓰면 $n + 1$계 도함수의 근이 나옵니다.
:::

:::hint
$\mathsf{w}_X$의 $n + 1$계 도함수는 상수 $(n + 1)!$이고 $P_X f$의 $n + 1$계 도함수는 $0$입니다.
:::

:::hint
(5)에서는 $x$가 든 칸의 양 끝 마디 둘을 따로 묶고, 나머지 마디까지의 거리를 $h$의 몇 배 이하인지 세세요.
:::

:::proof
**1의 증명.** $m$에 대한 귀납으로 보인다. $1 \le i \le m$인 $i$마다 $\varphi$의 $[z_{i-1}, z_i]$로의 제한은 연속이고 미분가능하며 두 끝에서 $0$이므로, [[rolle-theorem|롤의 정리]]에 의해 $\varphi'(c) = 0$이고 $z_{i-1} < c < z_i$인 $c$가 있다. [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (1)에 의해 모든 $i$에서 그런 $c_i$로 된 열 $c_1, \dots, c_m$이 있고, $z_0 < c_1 < \cdots < c_m < z_m$이다. $m = 1$이면 $\xi = c_1$이다. $m \ge 2$이면 고계 도함수의 (4)에 의해 $\varphi'$은 $m - 1$번 미분가능하고 $(\varphi')^{(m-1)} = \varphi^{(m)}$이며, $m$개의 점 $c_1 < \cdots < c_m$에서 $0$이다. 귀납 가정에 의해 $c_1 < \xi < c_m$이고 $\varphi^{(m)}(\xi) = 0$인 $\xi$가 있다.

**2의 증명.** $x$가 마디가 아니면 $\mathsf{w}_X(x) \ne 0$이다. $c = (f(x) - P_X f(x))/\mathsf{w}_X(x)$로 두고
$$
\varphi = f - P_X f - c\,\mathsf{w}_X
$$
를 $I$ 위의 함수로 본다. 다항함수는 고계 도함수의 (8)에 의해 무한 번 미분가능하므로 $\varphi$는 $n + 1$번 미분가능하다. $\varphi$는 마디마다 $0$이고, $c$를 정한 방식에 의해 $x$에서도 $0$이다. 이 $n + 2$개의 수를 [[increasing-listing-of-finite-set|크기순으로 늘어놓아]] (1)을 $m = n + 1$로 쓰면, 가장 작은 수와 가장 큰 수 사이에 양 끝이 아닌 $\xi$가 있어 $\varphi^{(n+1)}(\xi) = 0$이다. $P_X f \in \mathcal{P}_n$이므로 고계 도함수의 (8)의 (ii)에 의해 $(P_X f)^{(n+1)} = 0$이고, $\mathsf{w}_X$는 $t^{n+1}$의 계수가 $1$인 $\mathcal{P}_{n+1}$의 원소이므로 그 (8)의 (i)에 의해 $\mathsf{w}_X^{(n+1)}$은 값이 $(n + 1)!$인 상수함수이다. 따라서 $f^{(n+1)}(\xi) = c\,(n + 1)!$이고, $c$의 정의에서 결론이 나온다. $x$가 마디인 경우는 진술에 적은 대로이다.

**3의 증명.** $X = (x_0, \dots, x_{k-1})$, $x = x_k$로 두고 (2)를 $n = k - 1$로 쓴다. $x_k$는 $X$의 마디가 아니므로 $f(x_k) - P_X f(x_k) = \frac{f^{(k)}(\xi)}{k!}\,\mathsf{w}_X(x_k)$인 $\xi$가 진술의 범위에 있다. 나눈 차와 뉴턴 꼴의 (5)에 의해 왼쪽은 $f[x_0, \dots, x_k]\,\mathsf{w}_X(x_k)$이고 $\mathsf{w}_X(x_k) \ne 0$이다.

**4의 증명.** $x$가 마디이면 왼쪽이 $0$이다. 마디가 아니면 (2)의 $\xi$는 $J$의 두 원소 사이에 있으므로 $J$의 원소이고, 절댓값을 취한다.

**5의 증명.** $x_{j-1} \le x \le x_j$인 $j$($1 \le j \le n$)가 있다. $u = x - x_{j-1} \ge 0$, $v = x_j - x \ge 0$이면
$$
\begin{aligned}
4uv &= (u + v)^2 - (u - v)^2 \\
&\le (u + v)^2 \le h^2
\end{aligned}
$$
이므로 $|x - x_{j-1}|\,|x - x_j| \le h^2/4$이다. $0 \le i \le j - 2$이면 $0 \le x - x_i \le x_j - x_i \le (j - i)h$이고, 이 $j - 1$개의 수의 곱은 $j!\,h^{j-1}$ 이하이다($j - i$는 $2, \dots, j$를 지난다). $j + 1 \le i \le n$이면 $0 \le x_i - x \le x_i - x_{j-1} \le (i - j + 1)h$이고, 이 $n - j$개의 수의 곱은 $(n - j + 1)!\,h^{n-j}$ 이하이다. 모두 곱하면
$$
|\mathsf{w}_X(x)| \le \frac{h^{n+1}}{4}\,j!\,(n - j + 1)!
$$
이다. $(n - j + 1)!$은 $2$부터 $n - j + 1$까지의 $n - j$개의 수의 곱이고 $r$번째 수 $r + 1$은 $j \ge 1$이므로 $j + r$ 이하이다. 따라서 $j!\,(n - j + 1)! \le j!\,(j + 1) \cdots n = n!$이다. 뒤의 문장은 (4)와 $n!/(n + 1)! = 1/(n + 1)$에서 나온다.

**6의 증명.** 구간의 분할의 (3)에 의해 $[a, b]$의 원소는 작은 구간 가운데 하나에 들고, 둘에 드는 원소는 이웃한 두 구간의 공통 끝점 $x_i$($1 \le i \le n - 1$)뿐이다. $x_i$에서 $i$번째 식의 값과 $i + 1$번째 식의 값은 모두 $y_i$이므로 $g$의 값은 하나로 정해진다. 끝점에서의 값도 식에서 나온다. $g$가 연속함수임을 보인다. 작은 구간 위에서 $g$는 일차함수나 상수함수이므로, $B \ge 0$을 기울기 $(y_i - y_{i-1})/(x_i - x_{i-1})$의 절댓값의 최댓값이라 하면 같은 작은 구간에 든 $s$, $s'$에서 $|g(s) - g(s')| \le B|s - s'|$이다. $s < s'$이 서로 다른 작은 구간에 들면 그 사이의 분할의 점 $x_i < \cdots < x_k$를 끼워 이웃한 점마다 이 부등식을 쓰고 더하면, 거리의 합이 $s' - s$이므로 같은 부등식이 나온다. 따라서 $g$는 [[uniform-continuity|고르게 연속]]이고 연속함수이다.

**7의 증명.** $x \in [x_{i-1}, x_i]$라 하자. $f$와 $g$를 $[x_{i-1}, x_i]$로 제한하면 $g$는 마디의 열 $(x_{i-1}, x_i)$에서의 $f$의 보간다항식의 제한이다. (5)를 $n = 1$, $h = \operatorname{mesh} P$로 쓰면 $|f(x) - g(x)| \le K(\operatorname{mesh} P)^2/8$이다.

**8의 증명.** $x \in [x_{i-1}, x_i]$이고 $\lambda = (x - x_{i-1})/(x_i - x_{i-1})$이라 하면 $0 \le \lambda \le 1$이고 $g(x) = (1 - \lambda)f(x_{i-1}) + \lambda f(x_i)$이다. $x$와 두 끝점 사이의 거리는 $\operatorname{mesh} P$ 이하이므로
$$
\begin{aligned}
&|f(x) - g(x)| \\
&\quad \le (1 - \lambda)\,|f(x) - f(x_{i-1})| \\
&\qquad + \lambda\,|f(x) - f(x_i)| \le E
\end{aligned}
$$
이다. $f$가 연속함수이면 [[continuous-on-closed-interval-is-uniformly-continuous|닫힌구간 위의 연속함수의 고른 연속]]에 의해 $|s - s'| < \delta$이면 $|f(s) - f(s')| < \varepsilon$인 양수 $\delta$가 있다. $\operatorname{mesh} P < \delta$이면 $E = \varepsilon$으로 앞의 결론을 쓸 수 있다.
:::

## 예시와 반례

:::example[이차 보간의 오차의 상계]
같은 간격 $h$로 놓인 세 마디 $-h$, $0$, $h$에서 $\mathsf{w}_X(x) = x^3 - h^2x$입니다. $[-h, h]$에서 $|\mathsf{w}_X|$의 최댓값은 $x = \pm h/\sqrt{3}$에서의 $\frac{2}{3\sqrt{3}}h^3$이고 약 $0.385h^3$입니다. (5)의 상계는 $\frac{2!}{4}h^3 = 0.5h^3$입니다. $|f'''| \le K$이면 (4)에 의해 오차는 $\frac{K}{6} \cdot \frac{2}{3\sqrt{3}}h^3 = \frac{K h^3}{9\sqrt{3}}$ 이하입니다.
:::

:::example[이차함수의 꺾은선 보간]
$f(x) = x^2$이고 분할의 간격이 모두 $h$이면 $K = 2$이고 (7)의 상계는 $h^2/4$입니다. 칸 $[c, c + h]$의 가운데 점에서 꺾은선의 값은 $\frac{1}{2}\bigl(c^2 + (c + h)^2\bigr)$이고 $f$의 값은 $(c + h/2)^2$이므로 차는 정확히 $h^2/4$입니다. (7)의 상수 $1/8$은 줄일 수 없습니다.
:::

:::counterexample[절댓값 함수의 꺾은선 보간]
$[-1, 1]$ 위의 $f(x) = |x|$를 간격이 모두 $h = 2/N$인 분할로 보간하고, $N$은 홀수라 합니다. $0$은 칸 $[-h/2, h/2]$의 가운데 점이고, 여기서 꺾은선의 값은 $h/2$이고 $f(0) = 0$입니다. 오차가 $h/2$이므로, 상수 $C$를 어떻게 잡아도 $N$이 크면 $Ch^2$보다 큽니다. $f$가 $0$에서 미분가능하지 않아 (7)의 가정이 깨졌습니다. (8)은 이 함수에도 쓸 수 있고 상계 $h$를 줍니다.
:::

:::counterexample[마디의 바깥]
(5)는 $x$가 마디 사이에 있을 때의 상계입니다. 마디 $0$, $1$에서 $f(x) = x^2$의 보간다항식은 $x$이고, $x = 3$에서 오차는 $6$입니다. $h = 1$, $K = 2$로 셈한 (5)의 값은 $\frac{1}{4}$입니다. (4)는 $x = 3$에서도 성립하고, $|\mathsf{w}_X(3)| = 6$이므로 상계가 $6$입니다.
:::

## 확인 질문

:::check[(2)의 ξ 는 x 에 따라 달라지는가?]
달라질 수 있습니다. 마디 $0$, $1$에서 $f(x) = x^3$을 보간하면 $P_X f(x) = x$이고 $x^3 - x = (x + 1)\,x(x - 1)$입니다. (2)의 식은 $\frac{6\xi}{2}\,x(x - 1)$이므로 $\xi = (x + 1)/3$입니다.
:::

:::check[f 가 차수 n + 1 인 다항함수이면 오차를 정확히 쓸 수 있는가?]
쓸 수 있습니다. 최고차계수가 $a$이면 $f^{(n+1)}$은 값이 $a\,(n + 1)!$인 상수함수이므로, (2)에서 $\xi$가 어디에 있든 $f(x) - P_X f(x) = a\,\mathsf{w}_X(x)$입니다. $f = t^{n+1}$이면 오차가 마디 다항식 자신입니다.
:::
