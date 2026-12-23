---
title: 에르미트 보간
title_en: Hermite Interpolation
aliases: [겹친 마디의 보간, 이중 마디 보간, 에르미트 보간다항식, Hermite interpolation, osculatory interpolation, interpolation with multiple nodes]
kind: theorem
field: numerical-analysis
msc: ["41A05", "41A80", "65D05"]
level: undergrad
summary: "서로 다른 점마다 값과 도함수의 값을 몇 계까지 정하면, 조건이 모두 N 개일 때 그것을 만족하는 차수 N - 1 이하의 다항함수가 정확히 하나 있다. 조건을 하나씩 더하는 귀납과 근의 중복도로 증명하고, 근을 중복도만큼 세는 롤의 정리로 오차의 식을 얻는다. 점이 하나이면 테일러 다항식과 라그랑주 꼴의 나머지항이고, 조건이 값뿐이면 앞 항목의 보간이다."
requires: [real-number-arithmetic, order-properties-of-reals, real-valued-function, interval, absolute-value, maximum-of-finite-set, increasing-listing-of-finite-set, finite-sum-of-vectors, finite-preimages-lemma, derivative, derivative-rules, higher-derivative, rolle-theorem, factorial-from-zero, series-indexed-from-zero, taylor-polynomial, taylor-theorem, polynomial-function, product-of-polynomial-functions, coefficients-of-polynomial-function, multiplicity-of-a-root, polynomial-interpolation, interpolation-error-formula]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Hermite interpolation 절, notes/mainmatter/interpolation_approximation.typ:625–675, 연습문제 1334–1336"
    checked: original
    note: "마디마다 값과 1계 도함수를 맞추는 경우만 다룬다. 다항식의 식은 (4)와 같은 꼴이고, 오차의 정리는 진술만 하고 증명을 연습문제로 돌린다. 연습문제에는 풀이가 없다. (4)의 오차는 이 경우의 (3)이다."
  - ref: dionne-numerical-analysis
    loc: "Newton Interpolation 절, 정의와 정리 interpolation_A.tex:62–87, 정리 111–146, 증명 936–1078, 1188–1384, 영점의 위수 868–934, Exercises 절 1511–1550; Cubic Spline Interpolation 절, interpolation_B.tex:70–81; Exercises 절, diff_int.tex:4612–4623"
    checked: original
    note: "겹친 마디를 마디의 열에 되풀이해 적는 방식으로 일반 중복도의 존재와 유일, 오차의 식을 다룬다. 출처는 겹친 마디의 나눈 차를 서로 다른 마디에서 극한으로 얻고 오차를 나눈 차로 적으며, 이 항목은 (2)의 롤의 정리로 직접 증명한다. 삼중 마디가 든 연습문제가 1814 줄, 1897 줄, 1974 줄, 2120 줄부터 있고, 이중 마디 세 개의 연습문제가 2071 줄부터 있다. interpolation_A.tex:1511–1550 의 연습문제는 두 점의 값과 한 점의 도함수를 정한 이차 다항식을 묻고, 도함수를 재는 점이 가운데이면 해가 없거나 무한히 많다. 반례 '값을 빼고 기울기만 정한 조건'처럼 도함수의 조건을 잘못 두면 하나로 정해지지 않는 예이다. interpolation_B.tex:70–81 은 마디마다 값과 도함수를 맞춘 조각 삼차 보간에 'piecewise cubic Hermite interpolant' 라는 이름을 붙이고, diff_int.tex:4612–4623 의 연습문제는 두 끝에서 값과 도함수를 맞춘 삼차식을 적분한다. 예시 '두 끝에서 값과 기울기를 맞춘 삼차식'과 같은 조건이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다항함수, $\mathcal{P}_n$, 영함수 $o$는 [[polynomial-function|다항함수]]의 것이고, 근의 [[multiplicity-of-a-root|중복도]], 고계 도함수 $f^{(j)}$와 $N$번 미분가능([[higher-derivative|고계 도함수]]), 테일러 다항식 $T_n^{x_0} f$([[taylor-polynomial|테일러 다항식]]), $\ell_j$와 $\mathsf{w}_X$([[polynomial-interpolation|다항식 보간과 라그랑주 꼴]])는 그 항목들의 것이다. $I$는 구간이다.

$s \ge 1$이고 $x_1, \dots, x_s$는 서로 다른 실수, $m_1, \dots, m_s$는 자연수이며 $N = m_1 + \cdots + m_s$라 하자. $m_i$는 점 $x_i$에서 줄 조건의 개수이다.
$$
Q = (t - x_1)^{m_1} \cdots (t - x_s)^{m_s}
$$
로 둔다. $Q$는 차수가 $N$이고 최고차계수가 $1$인 다항함수이다.

1. (중복도와 도함수) $p$가 다항함수, $c$가 실수, $m$이 $0$ 이상인 정수일 때, $0 \le j < m$인 모든 정수 $j$에서 $p^{(j)}(c) = 0$인 것은 정확히 $p = (t - c)^m q$인 다항함수 $q$가 있을 때이다. $p \ne o$이면 이것은 $p$에서 $c$의 중복도가 $m$ 이상이라는 것과 같다.
2. (중복도로 센 롤의 정리) $M$이 $0$ 이상인 정수이고 $\varphi : I \to \mathbb{R}$가 $M$번 미분가능하다고 하자. $r \ge 1$이고 $z_1, \dots, z_r$이 $I$의 서로 다른 원소, $\mu_1, \dots, \mu_r$이 자연수이며 $\mu_1 + \cdots + \mu_r = M + 1$이고, $1 \le i \le r$, $0 \le j < \mu_i$인 모든 정수 $i$, $j$에서 $\varphi^{(j)}(z_i) = 0$이면 $\varphi^{(M)}(\xi) = 0$인 $\xi \in I$가 있다. $r = 1$이면 $\xi = z_1$로 둘 수 있고, $r \ge 2$이면 $z_1, \dots, z_r$의 가장 작은 수와 가장 큰 수 사이에서 양 끝이 아닌 $\xi$를 잡을 수 있다.
3. (**에르미트 보간**)
   - (i) $1 \le i \le s$, $0 \le j < m_i$인 정수 $i$, $j$마다 실수 $y_{i,j}$가 주어지면, 이 모든 $i$, $j$에서 $p^{(j)}(x_i) = y_{i,j}$인 $p \in \mathcal{P}_{N-1}$이 정확히 하나 있다.
   - (ii) $x_1, \dots, x_s \in I$이고 $f : I \to \mathbb{R}$가 $N$번 미분가능하며 $p$가 $y_{i,j} = f^{(j)}(x_i)$일 때의 (i)의 다항함수라 하자. $x_1, \dots, x_s$가 아닌 모든 $x \in I$에 대하여, $x, x_1, \dots, x_s$의 가장 작은 수보다 크고 가장 큰 수보다 작은 $\xi$가 있어
     $$
     \begin{aligned}
     &f(x) - p(x) \\
     &\quad = \frac{f^{(N)}(\xi)}{N!}\,Q(x)
     \end{aligned}
     $$
     이다. $x$가 어떤 $x_i$이면 양쪽이 $I$의 어느 $\xi$로도 $0$이다. 따라서 $I$의 모든 점에서 $|f^{(N)}| \le K$이면 모든 $x \in I$에서 $|f(x) - p(x)| \le K|Q(x)|/N!$이다.
4. (이중 마디) $X = (x_0, \dots, x_n)$이 $I$의 원소로 된 마디의 열이고 $f : I \to \mathbb{R}$가 미분가능하면, 모든 $j$에서 $p(x_j) = f(x_j)$, $p'(x_j) = f'(x_j)$인 하나뿐인 $p \in \mathcal{P}_{2n+1}$은 실수 $x$에서의 값이
   $$
   \begin{aligned}
   &p(x) = \sum_{j=0}^{n} f(x_j)\,\ell_j(x)^2 \\
   &\qquad \cdot \bigl(1 - 2\ell_j'(x_j)(x - x_j)\bigr) \\
   &\quad + \sum_{j=0}^{n} f'(x_j)\,\ell_j(x)^2 \\
   &\qquad \cdot (x - x_j)
   \end{aligned}
   $$
   인 함수이다. $f$가 $2n + 2$번 미분가능하면 (3)의 (ii)의 오차는 $\dfrac{f^{(2n+2)}(\xi)}{(2n + 2)!}\,\mathsf{w}_X(x)^2$이다.
5. (두 끝의 경우) $s = 1$이면 (3)의 (ii)의 $p$는 테일러 다항식 $T_{N-1}^{x_1} f$이고 오차의 식은 [[taylor-theorem|테일러 정리]]의 (3)이다. 모든 $m_i = 1$이면 $p$는 마디 $x_1, \dots, x_s$에서의 $f$의 보간다항식이고 오차의 식은 [[interpolation-error-formula|보간 오차의 식과 꺾은선 보간]]의 (2)이다.
:::

:::english
Let $x_1, \dots, x_s$ ($s \ge 1$) be distinct reals, $m_1, \dots, m_s$ positive integers, $N = m_1 + \cdots + m_s$ and $Q = (t - x_1)^{m_1}\cdots(t - x_s)^{m_s}$. Let $I$ be an interval.

1. For a polynomial function $p$, a real $c$ and $m \ge 0$, $p^{(j)}(c) = 0$ for all $0 \le j < m$ if and only if $p = (t - c)^m q$ for some polynomial function $q$.
2. (Rolle's theorem with multiplicities) Let $\varphi : I \to \mathbb{R}$ be $M$ times differentiable, let $z_1, \dots, z_r \in I$ be distinct and let $\mu_1 + \cdots + \mu_r = M + 1$ with $\mu_i \ge 1$. If $\varphi^{(j)}(z_i) = 0$ for $0 \le j < \mu_i$, then $\varphi^{(M)}(\xi) = 0$ for some $\xi \in I$; for $r = 1$ take $\xi = z_1$, and for $r \ge 2$ one can take $\xi$ strictly between the least and the greatest $z_i$.
3. (**Hermite interpolation**) (i) Given reals $y_{i,j}$ for $1 \le i \le s$, $0 \le j < m_i$, there is exactly one $p \in \mathcal{P}_{N-1}$ with $p^{(j)}(x_i) = y_{i,j}$ for all these $i, j$. (ii) If $f$ is $N$ times differentiable on $I$, the $x_i$ lie in $I$ and $y_{i,j} = f^{(j)}(x_i)$, then for each $x \in I$ other than the $x_i$ there is $\xi$ strictly between the least and the greatest of $x, x_1, \dots, x_s$ with $f(x) - p(x) = \frac{f^{(N)}(\xi)}{N!}Q(x)$.
4. (Double nodes) For distinct $x_0, \dots, x_n$ and data $f(x_j), f'(x_j)$, the interpolant is $p(x) = \sum_j f(x_j)\bigl(1 - 2\ell_j'(x_j)(x - x_j)\bigr)\ell_j(x)^2 + \sum_j f'(x_j)(x - x_j)\ell_j(x)^2$, with error $\frac{f^{(2n+2)}(\xi)}{(2n+2)!}\mathsf{w}_X(x)^2$ when $f$ is $2n+2$ times differentiable.
5. For $s = 1$ this is the Taylor polynomial with the Lagrange remainder; when all $m_i = 1$ it is ordinary interpolation.
:::

## 직관

미분가능한 함수에서 한 마디를 두고 다른 마디를 그쪽으로 가져가면 두 점을 지나는 직선은 접선에 가까워집니다. 마디가 겹쳤을 때 남는 조건은 값과 기울기입니다. 에르미트 보간은 점마다 값, 기울기, 이계도함수 같은 것을 원하는 만큼 맞춥니다.

조건을 세는 법은 그대로입니다. 조건이 모두 $N$개이면 계수도 $N$개인 $\mathcal{P}_{N-1}$에서 답이 하나 나옵니다. 두 답의 차는 $x_i$를 중복도 $m_i$ 이상인 근으로 갖는데, 중복도의 합이 차수보다 커질 수 없으므로 차는 영함수입니다.

오차의 식에서도 마디 다항식의 인수 $t - x_i$가 $m_i$번 되풀이될 뿐입니다. 모든 $m_i$가 짝수이면 $Q$의 값은 $0$ 이상이고, $f^{(N)}$의 부호가 한결같을 때 오차의 부호를 미리 알 수 있습니다.

조건에는 빈틈이 없어야 합니다. 한 점에서 $j$계 도함수를 정하려면 그보다 낮은 계의 도함수도 모두 정합니다. 값을 빼고 기울기만 정하는 문제는 이 정리의 것이 아닙니다.

## 증명

:::idea
(1)은 다항함수를 $c$에서의 테일러 다항식으로 적어 읽습니다. (2)는 도함수에서 중복도가 하나씩 줄고 이웃한 점 사이에 새 근이 하나씩 생기는 것을 셉니다. (3)은 (1)과 (2)에서 나옵니다.
:::

:::hint
(2)에서 점이 $r$개이면 $\varphi'$의 근을 중복도만큼 센 수는 $(M + 1 - r) + (r - 1) = M$입니다.
:::

:::hint
(3)의 (i)의 존재는 조건 하나를 뺀 문제의 답에 그 조건들에서 모두 $0$인 다항함수의 상수배를 더해 얻습니다.
:::

:::proof
**1의 증명.** 먼저 모든 다항함수 $p$와 $p \in \mathcal{P}_n$인 $n \ge 0$에 대하여, 모든 실수 $x$에서
$$
p(x) = \sum_{j=0}^{n} \frac{p^{(j)}(c)}{j!}\,(x - c)^j
$$
임을 보인다. 고계 도함수의 (8)에 의해 $p$는 무한 번 미분가능하고 $p^{(n+1)}$은 값이 $0$이다. $x \ne c$이면 테일러 정리의 (3)에서 나머지항이 $0$이고, $x = c$이면 양쪽이 $p(c)$이다.

$0 \le j < m$에서 $p^{(j)}(c) = 0$이라 하자. $m > n$이면 위의 식의 계수가 모두 $0$이므로 $p = o = (t - c)^m o$이다. $m \le n$이면 $j \ge m$인 항만 남으므로 $q(x) = \sum_{j=0}^{n-m} \frac{p^{(j+m)}(c)}{(j + m)!}(x - c)^j$로 두면 $p = (t - c)^m q$이다. 거꾸로 $p = (t - c)^m q$이고 $q \in \mathcal{P}_k$이면, $q$를 위의 식으로 $q(x) = \sum_{j=0}^{k} b_j (x - c)^j$로 적어 $p(x) = \sum_{j=0}^{k} b_j (x - c)^{j+m}$이다. 이것은 $(x - c)$의 $m$보다 작은 거듭제곱의 계수가 $0$인 합이므로 고계 도함수의 (8)의 (iii)에 의해 $0 \le j < m$에서 $p^{(j)}(c) = 0$이다.

$p \ne o$일 때, 중복도가 $m$ 이상이면 근의 중복도의 (1)에서 $p = (t - c)^m q$인 $q$가 나오고, 그런 $q$가 있으면 그 (2)의 마지막 문장에 의해 중복도는 $m$ 이상이다.

**2의 증명.** $r = 1$이면 $\mu_1 = M + 1$이므로 $\varphi^{(M)}(z_1) = 0$이다. $r \ge 2$인 경우를 $M$에 대한 귀납으로 보인다. $r \ge 2$이면 $M + 1 \ge 2$이므로 $M \ge 1$이다. 점의 번호를 바꾸어 $z_1 < \cdots < z_r$이라 해도 된다([[increasing-listing-of-finite-set|유한집합을 크기순으로 늘어놓기]]). $M \ge 1$이므로 $\varphi$는 미분가능하고, 모든 $i$에서 $\varphi(z_i) = 0$이다. [[rolle-theorem|롤의 정리]]와 [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (1)에 의해 $1 \le i \le r - 1$인 모든 $i$에서 $z_i < c_i < z_{i+1}$이고 $\varphi'(c_i) = 0$인 열 $c_1, \dots, c_{r-1}$이 있다.

$\varphi'$은 $M - 1$번 미분가능하고 $(\varphi')^{(j)} = \varphi^{(j+1)}$이다(고계 도함수의 (4)). 따라서 $0 \le j < \mu_i - 1$이면 $(\varphi')^{(j)}(z_i) = 0$이다. $\varphi'$에 대하여 $\mu_i \ge 2$인 점 $z_i$에 자연수 $\mu_i - 1$을, 점 $c_i$마다 $1$을 준다. 이 점들은 서로 다르고, $\mu_i = 1$인 점은 $\mu_i - 1 = 0$이어서 빼도 합이 바뀌지 않으므로 준 수의 합은
$$
\begin{aligned}
&(\mu_1 - 1) + \cdots + (\mu_r - 1) \\
&\quad + (r - 1) = M
\end{aligned}
$$
이다. 곧 $\varphi'$은 $M - 1$에 대한 (2)의 가정을 만족한다. 점이 하나뿐이면 그 점은 $c_1$이고, $\varphi^{(M)}(c_1) = (\varphi')^{(M-1)}(c_1) = 0$이며 $z_1 < c_1 < z_r$이다. 점이 둘 이상이면 귀납 가정에 의해 $(\varphi')^{(M-1)}(\xi) = 0$인 $\xi$가 그 점들의 가장 작은 수와 가장 큰 수 사이에 양 끝이 아닌 곳에 있고, 그 점들은 모두 $[z_1, z_r]$에 있으므로 $z_1 < \xi < z_r$이다.

**3의 (i)의 증명.** (유일) $p$, $\tilde{p} \in \mathcal{P}_{N-1}$이 모두 조건을 만족하면 $d = p - \tilde{p} \in \mathcal{P}_{N-1}$은 $0 \le j < m_i$인 모든 $i$, $j$에서 $d^{(j)}(x_i) = 0$이다. $d \ne o$이면 (1)에 의해 $d$에서 $x_i$의 중복도는 $m_i$ 이상이고, 근의 중복도의 (6)에 의해 $N \le \deg d \le N - 1$이 되어 모순이다. 따라서 $d = o$이다.

(존재) $N$에 대한 귀납으로 보인다. $N = 1$이면 $s = 1$, $m_1 = 1$이고 값이 $y_{1,0}$인 상수함수가 답이다. $N \ge 2$라 하고 조건 $p^{(m_s - 1)}(x_s) = y_{s,\,m_s - 1}$ 하나를 뺀 문제를 생각한다. $m_s = 1$이면 점 $x_s$가 빠진 문제이고, $N \ge 2$이므로 $s \ge 2$여서 점이 남는다. 어느 경우든 조건이 $N - 1$개인 같은 꼴의 문제이므로 귀납 가정에 의해 답 $p_0 \in \mathcal{P}_{N-2}$가 있다. 남은 조건에 대응하는 곱
$$
\begin{aligned}
Q_0 &= (t - x_1)^{m_1} \cdots \\
&\quad (t - x_{s-1})^{m_{s-1}} (t - x_s)^{m_s - 1}
\end{aligned}
$$
은 차수가 $N - 1$이고, (1)에 의해 남은 조건의 도함수 값이 모두 $0$이다. $Q_0$에서 $x_s$의 중복도는 정확히 $m_s - 1$이므로(근의 중복도의 (5)) (1)에 의해 $0 \le j < m_s$인 $j$ 가운데 $Q_0^{(j)}(x_s) \ne 0$인 것이 있고, $j < m_s - 1$에서는 $0$이므로 $Q_0^{(m_s - 1)}(x_s) \ne 0$이다.
$$
c = \frac{y_{s,\,m_s - 1} - p_0^{(m_s - 1)}(x_s)}{Q_0^{(m_s - 1)}(x_s)}
$$
로 두면 $p = p_0 + cQ_0 \in \mathcal{P}_{N-1}$이 모든 조건을 만족한다.

**3의 (ii)의 증명.** $m_i \le N$이므로 $j < m_i$에서 $f^{(j)}(x_i)$가 정해진다. $x$가 어느 $x_i$도 아니면 $Q(x) \ne 0$이다. $c = (f(x) - p(x))/Q(x)$로 두고 $\varphi = f - p - cQ$를 $I$ 위의 함수로 본다. $\varphi$는 $N$번 미분가능하다. $0 \le j < m_i$이면 $p$의 조건과 (1)에 의해 $\varphi^{(j)}(x_i) = 0$이고, $\varphi(x) = 0$이다. 점 $x_1, \dots, x_s, x$에 $m_1, \dots, m_s, 1$을 주면 합이 $N + 1$이므로 (2)를 $M = N$, $r = s + 1 \ge 2$로 써서 진술의 범위에 $\varphi^{(N)}(\xi) = 0$인 $\xi$를 얻는다. $p^{(N)} = 0$이고, $Q$는 $t^N$의 계수가 $1$인 $\mathcal{P}_N$의 원소이므로 $Q^{(N)}$은 값이 $N!$인 상수함수이다(고계 도함수의 (8)). 따라서 $f^{(N)}(\xi) = c\,N!$이다. 마지막 문장은 절댓값을 취한 것이다.

**4의 증명.** 진술의 식으로 정한 함수를 $p$라 하자. $\ell_j \in \mathcal{P}_n$이므로 $p \in \mathcal{P}_{2n+1}$이다. $u_j(x) = (1 - 2\ell_j'(x_j)(x - x_j))\,\ell_j(x)^2$, $v_j(x) = (x - x_j)\,\ell_j(x)^2$이라 하자. $i \ne j$이면 $\ell_j(x_i) = 0$이므로 $\ell_j^2$은 $x_i$에서 값과 도함수가 모두 $0$이고, 곱의 미분법에 의해 $u_j$와 $v_j$도 그렇다. $\ell_j(x_j) = 1$이므로 $u_j(x_j) = 1$, $v_j(x_j) = 0$이고
$$
\begin{aligned}
u_j'(x_j) &= -2\ell_j'(x_j) + 2\ell_j'(x_j) = 0, \\
v_j'(x_j) &= \ell_j(x_j)^2 = 1
\end{aligned}
$$
이다. 따라서 $p(x_i) = f(x_i)$, $p'(x_i) = f'(x_i)$이다. 모든 중복도가 $2$인 (3)의 (i)에서 $N = 2n + 2$이므로 이런 $p \in \mathcal{P}_{2n+1}$은 하나뿐이다. 이때 $Q = \mathsf{w}_X^2$이므로 오차의 식은 (3)의 (ii)이다.

**5의 증명.** $s = 1$이면 $m_1 = N$이고, 테일러 다항식의 (3)에 의해 $T_{N-1}^{x_1} f \in \mathcal{P}_{N-1}$은 $0 \le j \le N - 1$에서 $x_1$에서의 $j$계 도함수가 $f$와 같다. (3)의 (i)의 유일에 의해 $p = T_{N-1}^{x_1} f$이고, $Q = (t - x_1)^N$이므로 두 오차의 식이 같다. 모든 $m_i = 1$이면 $N = s$이고 조건은 $p(x_i) = f(x_i)$뿐이므로 $p$는 보간다항식의 정의를 만족하며 $Q$는 마디 다항식이다.
:::

## 예시와 반례

:::example[두 끝에서 값과 기울기를 맞춘 삼차식]
$x_0 < x_1$이고 $h = x_1 - x_0$이면 (4)에서 $n = 1$이고, $\mathsf{w}_X(x)^2 = (x - x_0)^2(x - x_1)^2$은 $[x_0, x_1]$에서 $h^4/16$ 이하입니다. $f$가 4번 미분가능하고 $|f^{(4)}| \le K$이면 두 끝의 값과 기울기를 맞춘 삼차 이하의 다항함수의 오차는 이 구간에서 $\dfrac{K h^4}{384}$ 이하입니다.
:::

:::example[가운데 점만 두 번 센 네 조건]
점 $-1$, $0$, $1$에 중복도 $1$, $2$, $1$을 주면 $N = 4$이고 $Q(x) = x^2(x^2 - 1)$입니다. $f(x) = x^4$이면 조건은 $p(-1) = p(1) = 1$, $p(0) = p'(0) = 0$이고 답은 $p(x) = x^2$입니다. $f(x) - p(x) = x^4 - x^2 = Q(x)$이고 $f^{(4)} = 24 = 4!$이므로 (3)의 (ii)와 맞습니다.
:::

:::counterexample[값을 빼고 기울기만 정한 조건]
점 $-1$, $1$에서 값을, 점 $0$에서 기울기만 정해 봅니다. 조건이 세 개이지만 $\mathcal{P}_2$에서 답이 하나로 정해지지 않습니다. $p(x) = x^2 - 1$은 $p(-1) = p(1) = 0$이고 $p'(0) = 0$이므로, 어떤 답에 이 함수의 상수배를 더해도 다시 답입니다. $p(-1) = 0$, $p(1) = 1$, $p'(0) = 0$인 $p \in \mathcal{P}_2$는 없습니다. $p'(0) = 0$이면 일차항이 없어 $p(-1) = p(1)$이기 때문입니다.
:::

## 확인 질문

:::check[이중 마디 보간의 조건은 몇 개이고 차수는 얼마까지인가?]
마디가 $n + 1$개이고 마디마다 조건이 둘이므로 $2n + 2$개이고, 차수는 $2n + 1$ 이하입니다. 마디가 하나($n = 0$)이면 $\ell_0 = 1$, $\ell_0' = 0$이어서 식은 $f(x_0) + f'(x_0)(x - x_0)$, 곧 접선의 식입니다.
:::

:::check[(2)에서 근을 중복도까지 세는 까닭은 무엇인가?]
점의 개수만 세면 도함수를 $M$번 취하기 전에 롤의 정리에 쓸 점이 모자랍니다. $\varphi(x) = x^2(x - 1)$은 점이 $0$과 $1$ 둘뿐이지만 $0$을 두 번 세면 합이 $3$이므로 $\varphi''$의 근이 $0$과 $1$ 사이에 있다고 말할 수 있습니다. 실제로 $\varphi''(x) = 6x - 2$의 근은 $1/3$입니다.
:::
