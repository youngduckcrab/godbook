---
title: 직교다항식의 근
title_en: Roots of Orthogonal Polynomials
aliases: [직교다항식의 근의 엇갈림, 직교다항식의 근은 단순하다, roots of orthogonal polynomials, zeros of orthogonal polynomials, interlacing of zeros]
kind: theorem
field: numerical-analysis
msc: ["42C05", "26C10", "65D32"]
level: undergrad
summary: n번째 직교다항식이 열린구간 안에 서로 다른 근을 꼭 n개 갖는다는 것, 이웃한 두 직교다항식은 공통근이 없고 근이 서로 엇갈린다는 것, 근이 대칭 삼중대각행렬의 고윳값 전체라는 것을 증명한다.
requires: [three-term-recurrence, orthogonal-polynomials, weight-function, polynomial-function, product-of-polynomial-functions, coefficients-of-polynomial-function, roots-of-polynomial-function, multiplicity-of-a-root, finite-sums-of-functions, intermediate-value-theorem, interval, power-of-a-real-number, eigenvalue-and-eigenvector, characteristic-polynomial, eigenvalue-iff-root, increasing-listing-of-finite-set, mathematical-induction]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Orthogonal polynomials, notes/mainmatter/interpolation_approximation.typ:945–967; Orthogonal polynomials and numerical integration: an introduction, notes/mainmatter/interpolation_approximation.typ:1055–1090"
    checked: original
    note: "947–967행의 명제와 증명이 (1)의 근의 개수이다. 부호가 바뀌는 점을 근으로 갖는 다항식을 곱해 적분하는 길이 같다. 출처의 958행의 곱에는 앞에서 정하지 않은 인수 (x − x₀) 이 하나 더 있고, 961행의 적분에는 없다. 1055–1090행은 점화식의 행렬과 근을 잇고, 근이 그 행렬의 고윳값이라는 것을 얻는다."
  - ref: dionne-numerical-analysis
    loc: "Bases of Polynomial, approx_funct_A.tex:481–482, 540–555; Exercises, diff_int.tex:4381–4439"
    checked: original
    note: "정리의 셋째 결론과 그 증명이 (1)의 근의 개수이다. 출처도 부호가 바뀌는 점이 k 개보다 적다고 하고 모순을 얻는다. diff_int.tex:4381–4439 의 연습문제는 [0, 1] 에서 가중치가 x 인 이차 직교다항식의 두 근을 구한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$a < b$는 실수이고 $w$는 $(a, b)$ 위의 [[weight-function|가중치 함수]]이며, $(p_n)_{n \ge 0}$은 $w$의 최고차계수가 $1$인 [[orthogonal-polynomials|직교다항식]]의 열이다. 근은 [[roots-of-polynomial-function|다항함수의 근의 개수]], 중복도는 [[multiplicity-of-a-root|근의 중복도]]의 것이다. 행렬 $\mathbf{J}_n$은 [[three-term-recurrence|직교다항식의 세 항 점화식]]의 (3)의 것이고, 고윳값은 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 것이다. 아래에서 $n \ge 1$은 정수이다.

1. (근의 개수와 자리) $a < x_1 < \cdots < x_n < b$이고
   $$
   p_n = (t - x_1)(t - x_2)\cdots(t - x_n)
   $$
   인 실수 $x_1, \dots, x_n$이 정확히 한 벌 있다. 곧 $p_n$은 $(a, b)$ 안에 서로 다른 근을 꼭 $n$개 갖고, 그 중복도는 모두 $1$이며, 다른 실수인 근은 없다.
2. (공통근이 없다) $p_n(x) = p_{n+1}(x) = 0$인 실수 $x$는 없다.
3. (**근의 엇갈림**) $x_1 < \cdots < x_n$이 $p_n$의 근이고 $y_1 < \cdots < y_{n+1}$이 $p_{n+1}$의 근이면
   $$
   \begin{aligned}
   a &< y_1 < x_1 < y_2 < x_2 < \cdots \\
   &< y_n < x_n < y_{n+1} < b
   \end{aligned}
   $$
   이다. 곧 $p_n$의 이웃한 두 근 사이에 $p_{n+1}$의 근이 꼭 하나씩 있고, $x_1$의 왼쪽과 $x_n$의 오른쪽에도 하나씩 있다.
4. (고윳값) 실수 $x$가 $p_n$의 근인 것은 정확히 $x$가 $\mathbf{J}_n$의 고윳값일 때이다. 따라서 $\mathbf{J}_n$의 고윳값은 서로 다른 $n$개의 수 $x_1, \dots, x_n$이고 모두 $(a, b)$에 든다.
:::

:::english
$a < b$ are real numbers, $w$ is a weight function on $(a, b)$, and $(p_n)_{n \ge 0}$ is the sequence of monic orthogonal polynomials of $w$. Roots are those of the entry on the number of roots of a polynomial function, and multiplicity is that of the entry on the multiplicity of a root. The matrix $\mathbf{J}_n$ is that of part (3) of the entry on the three-term recurrence, and eigenvalues are those of the entry on eigenvalues and eigenvectors. Below, $n \ge 1$ is an integer.

1. (Number and location of the roots) There is exactly one choice of real numbers $x_1, \dots, x_n$ with $a < x_1 < \cdots < x_n < b$ and
   $$
   p_n = (t - x_1)(t - x_2)\cdots(t - x_n).
   $$
   That is, $p_n$ has exactly $n$ distinct roots in $(a, b)$, all of multiplicity $1$, and no other real roots.
2. (No common roots) There is no real $x$ with $p_n(x) = p_{n+1}(x) = 0$.
3. (**Interlacing of the roots**) If $x_1 < \cdots < x_n$ are the roots of $p_n$ and $y_1 < \cdots < y_{n+1}$ are the roots of $p_{n+1}$, then
   $$
   \begin{aligned}
   a &< y_1 < x_1 < y_2 < x_2 < \cdots \\
   &< y_n < x_n < y_{n+1} < b.
   \end{aligned}
   $$
   That is, there is exactly one root of $p_{n+1}$ between any two neighbouring roots of $p_n$, and also one to the left of $x_1$ and one to the right of $x_n$.
4. (Eigenvalues) A real number $x$ is a root of $p_n$ if and only if $x$ is an eigenvalue of $\mathbf{J}_n$. Hence the eigenvalues of $\mathbf{J}_n$ are the $n$ distinct numbers $x_1, \dots, x_n$, all of which lie in $(a, b)$.
:::

## 직관

$p_n$은 차수가 $n$보다 작은 모든 다항함수와 직교합니다. 그러려면 $(a, b)$에서 부호를 충분히 자주 바꾸어야 합니다. 부호가 바뀌는 곳이 $n$곳보다 적다면, 바로 그곳들에서 함께 부호를 바꾸는 차수가 낮은 다항함수 $q$를 만들 수 있습니다. 그러면 $p_nq$는 부호가 바뀌지 않아 $\int p_nqw$가 $0$이 될 수 없습니다. 차수가 $n$이므로 부호를 $n$번 바꾸면 근을 다 쓴 것입니다.

엇갈림은 점화식에서 나옵니다. $p_n$의 근 $x$에서는 가운데 항이 사라지고 $p_{n+1}(x) = -b_np_{n-1}(x)$만 남습니다. $b_n > 0$이므로 그 점에서 $p_{n+1}$과 $p_{n-1}$은 부호가 반대입니다. $p_{n-1}$의 부호가 $p_n$의 근을 따라 번갈면 $p_{n+1}$의 부호도 번갈고, 그 사이마다 근이 생깁니다.

이 근들은 적분을 유한 개의 값으로 어림할 때 쓰는 점이 됩니다. 모두 서로 다르고 구간 안에 있다는 (1)이 그때 필요합니다.

## 증명

:::idea
(1)은 중복도가 홀수인 근만 모아 만든 다항함수를 $p_n$에 곱해 적분한다. (3)은 $n$에 대한 귀납으로, $p_n$의 근과 $a$, $b$에서 $p_{n+1}$의 부호를 차례로 정하고 사잇값 정리를 쓴다.
:::

:::hint
$(a, b)$에 있는 $p_n$의 근 가운데 중복도가 홀수인 것이 $k$개이고 $k < n$이라 하자. 그 근들만으로 만든 $k$차 다항함수를 $p_n$에 곱하면 부호는 어떻게 되는가?
:::

:::hint
$x$가 $p_n$의 근일 때 세 항 점화식에 $x$를 넣어 보라.
:::

:::proof
다항함수는 연속함수이다([[finite-sums-of-functions|함수의 유한 합]]의 (7)(i)).

**(1).** $p_n$의 근 가운데 $(a, b)$에 드는 것을 $\mu_1, \dots, \mu_s$라 하고($s \ge 0$, 서로 다르다. [[roots-of-polynomial-function|다항함수의 근의 개수]]의 (1)에 의해 유한 개이다) 그 중복도를 $m_1, \dots, m_s$라 하자. [[multiplicity-of-a-root|근의 중복도]]의 (6)에 의해
$$
p_n = (t - \mu_1)^{m_1}\cdots(t - \mu_s)^{m_s}\,g
$$
이고 모든 $i$에서 $g(\mu_i) \ne 0$인 다항함수 $g$가 있다. $g$의 근은 $p_n$의 근이므로 $g$는 $(a, b)$에 근을 갖지 않고, [[intermediate-value-theorem|사잇값 정리]]에 의해 $(a, b)$에서 부호가 일정하다.

$m_i$가 홀수인 $i$에 대한 $t - \mu_i$를 모두 곱한 것을 $q$라 하고, 그런 $i$의 개수를 $k$라 하자($k = 0$이면 $q = t^0$). $p_nq$는 $t - \mu_i$의 짝수 제곱들과 $g$의 곱이므로, $\mu_1, \dots, \mu_s$를 뺀 $(a, b)$의 점에서는 $0$이 아니고 부호가 $g$와 같다. 연속이므로 $[a, b]$에서 $p_nq \ge 0$이거나 $-p_nq \ge 0$이고, [[weight-function|가중치 함수]]의 (2)(iii)에 의해 $\langle p_n, q \rangle_w = \int_a^b p_nq\,w \ne 0$이다. $k < n$이면 $\deg q = k < n$이므로 [[orthogonal-polynomials|직교다항식]]의 (2)(i)에 의해 $\langle p_n, q \rangle_w = 0$이 되어 어긋난다. 따라서 $k \ge n$이다.

그러므로 $s \ge k \ge n$이고, 중복도의 합은 $\deg p_n = n$ 이하이므로 $s = n$이고 모든 $m_i = 1$이다. 이때 근의 중복도의 (6)에 의해 $g$는 상수함수이고, 최고차계수를 견주면 값이 $1$이다. $\mu_1, \dots, \mu_n$을 크기순으로 늘어놓은 것이 $x_1, \dots, x_n$이다([[increasing-listing-of-finite-set|유한집합을 크기순으로 늘어놓기]]의 (1)). 곱의 식에서 $p_n$의 근은 $x_1, \dots, x_n$뿐이므로 이런 수는 한 벌뿐이다.

**(2).** $p_n(x) = p_{n+1}(x) = 0$이라 하자. $1 \le m \le n$이고 $p_m(x) = p_{m+1}(x) = 0$이면, [[three-term-recurrence|직교다항식의 세 항 점화식]]의 (1)에서 $b_mp_{m-1}(x) = 0$이고 (2)(i)에서 $b_m > 0$이므로 $p_{m-1}(x) = 0$이다. $m = n$부터 $m = 1$까지 차례로 쓰면 $p_0(x) = 0$이 되어 $p_0 = t^0$과 어긋난다.

**(3).** 모든 $n \ge 1$에서 (1)의 곱에 의해 $p_n(b) > 0$이고 $(-1)^np_n(a) > 0$이다.

$1 \le j \le n$인 모든 $j$에서 $(-1)^{n-j}p_{n-1}(x_j) > 0$이라는 명제를 $R_n$이라 하자. $R_n$이 참이면 $n$에 대한 (3)의 부등식이 성립하고 $R_{n+1}$도 참임을 보인다. $x_j$에서 세 항 점화식은 $p_{n+1}(x_j) = -b_np_{n-1}(x_j)$이므로 $R_n$에 의해
$$
\begin{gathered}
(-1)^{n+1-j}p_{n+1}(x_j) > 0 \\
(1 \le j \le n)
\end{gathered}
$$
이다. 앞에서 본 것을 $p_{n+1}$에 쓰면 $p_{n+1}(b) > 0$이고 $(-1)^{n+1}p_{n+1}(a) > 0$이다. $x_0 = a$, $x_{n+1} = b$로 두면 이 세 가지는 $0 \le j \le n + 1$인 모든 $j$에서 $(-1)^{n+1-j}p_{n+1}(x_j) > 0$이라는 하나의 식이다. 이웃한 $x_j$와 $x_{j+1}$에서 $p_{n+1}$의 부호가 다르므로 사잇값 정리에 의해 $n + 1$개의 열린구간 $(x_j, x_{j+1})$($0 \le j \le n$)마다 $p_{n+1}$의 근이 있다. 근은 모두 $n + 1$개이므로 구간마다 꼭 하나이고, 크기순으로 $y_{j+1} \in (x_j, x_{j+1})$이다. 이것이 (3)의 부등식이다.

이제 $1 \le j \le n + 1$이라 하자. $x_1, \dots, x_n$ 가운데 $y_j$보다 큰 것은 $x_j, \dots, x_n$의 $n + 1 - j$개이고 나머지는 $y_j$보다 작다. (1)의 곱에 의해 $(-1)^{n+1-j}p_n(y_j) > 0$이고, 이것이 $R_{n+1}$이다.

$R_1$은 $p_0(x_1) = 1 > 0$이므로 참이다. 귀납에 의해 모든 $n \ge 1$에서 $R_n$이 참이고 (3)이 성립한다.

**(4).** 세 항 점화식의 (3)에 의해 $p_n(x) = 0$인 것은 정확히 $x$가 $\mathbf{J}_n$의 [[characteristic-polynomial|특성다항식]]의 근일 때이고, [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (1)에 의해 정확히 $x$가 $\mathbf{J}_n$의 고윳값일 때이다. 나머지는 (1)이다.
:::

## 예시와 반례

:::example[구간 [0, 1]과 가중치 1의 근]
$p_1(x) = x - \tfrac{1}{2}$, $p_2(x) = x^2 - x + \tfrac{1}{6}$, $p_3(x) = \bigl(x - \tfrac{1}{2}\bigr)\bigl(x^2 - x + \tfrac{1}{10}\bigr)$의 근은 다음과 같습니다.

- $p_1$: $0.5$
- $p_2$: $\tfrac{1}{2} \pm \tfrac{\sqrt{3}}{6}$, 약 $0.2113$과 $0.7887$
- $p_3$: $\tfrac{1}{2} \pm \tfrac{\sqrt{15}}{10}$과 $\tfrac{1}{2}$, 약 $0.1127$, $0.5$, $0.8873$

$0.1127 < 0.2113 < 0.5 < 0.7887 < 0.8873$이므로 $p_2$와 $p_3$의 근이 엇갈립니다.
:::

:::example[한 끝에서 커지는 가중치의 근]
$(0, 1)$에서 $w(x) = 1/\sqrt{x}$이면 $p_2(x) = x^2 - \tfrac{6}{7}x + \tfrac{3}{35}$이고, 두 근은 약 $0.1156$과 $0.7416$입니다. $p_1$의 근 $1/3$이 그 사이에 있습니다. 이 가중치는 $0$ 가까이에서 크고, 두 근은 모두 가중치 $1$일 때의 $0.2113$, $0.7887$보다 왼쪽에 있습니다.
:::

:::counterexample[상수함수하고만 직교하는 삼차함수]
$(-1, 1)$과 $w = 1$에서 $t^3$은 상수함수와 직교하지만 근은 $0$ 하나이고 중복도는 $3$입니다. $\langle t^3, t \rangle_w = 2/5 \ne 0$이므로 $t^3$은 이 가중치의 직교다항식이 아닙니다. (1)의 증명에는 차수가 $n$보다 작은 모든 다항함수와 직교한다는 것이 필요합니다.
:::

## 확인 질문

:::check[번호가 둘 떨어진 직교다항식의 공통근]
(2)에서 $p_{n+1}$을 $p_{n+2}$로 바꾸어도 될까요?

안 됩니다. $a = -b$이고 $w(-x) = w(x)$이면 직교다항식의 (7)에 의해 $n$이 홀수일 때 $p_n(0) = -p_n(0)$이므로 $p_n(0) = 0$입니다. 이때 $p_1$과 $p_3$은 모두 $0$을 근으로 갖습니다.
:::

:::check[끝점에서의 값]
$p_n(a) \ne 0$이고 $p_n(b) \ne 0$인 까닭은 무엇인가요? 부호는 어떻게 되나요?

(1)에 의해 모든 근이 열린구간 $(a, b)$에 있기 때문입니다. $p_n(b)$는 양수 $b - x_j$들의 곱이라 양수이고, $p_n(a)$는 음수 $a - x_j$를 $n$개 곱한 것이라 부호가 $(-1)^n$입니다.
:::

:::check[근의 합]
$p_n$의 근의 합을 세 항 점화식의 계수로 적을 수 있나요?

$x_1 + \cdots + x_n = a_0 + \cdots + a_{n-1}$입니다. (1)의 곱을 펼치면 $t^{n-1}$의 계수는 $-(x_1 + \cdots + x_n)$이고, 점화식 $p_{n+1} = (t - a_n)p_n - b_np_{n-1}$에서 그 계수는 $-(a_0 + \cdots + a_{n-1})$입니다. $\mathbf{J}_n$의 고윳값의 합이 대각성분의 합과 같다는 말이기도 합니다.
:::
