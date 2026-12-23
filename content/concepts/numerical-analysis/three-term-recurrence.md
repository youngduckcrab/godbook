---
title: 직교다항식의 세 항 점화식
title_en: Three-Term Recurrence for Orthogonal Polynomials
aliases: [세 항 점화식, 삼중대각행렬과 직교다항식, three-term recurrence, three-term recurrence relation, Jacobi matrix of orthogonal polynomials]
kind: theorem
field: numerical-analysis
msc: ["42C05", "15A15", "65D32"]
level: undergrad
summary: 최고차계수가 1인 직교다항식이 바로 앞의 두 다항식만으로 정해지는 점화식을 만족한다는 것을 증명하고, 그 계수의 성질과 노름의 곱 공식, 점화식의 계수로 만든 대칭 삼중대각행렬의 행렬식이 직교다항식이라는 것을 보인다.
requires: [orthogonal-polynomials, weight-function, polynomial-function, product-of-polynomial-functions, coefficients-of-polynomial-function, roots-of-polynomial-function, inner-product-space, norm-in-inner-product-space, square-root-exists, power-of-a-real-number, matrix, self-adjoint-map, minor-matrix, cofactor-expansion, determinant, characteristic-polynomial, mathematical-induction]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Orthogonal polynomials, notes/mainmatter/interpolation_approximation.typ:969–1015; Orthogonal polynomials and numerical integration: an introduction, notes/mainmatter/interpolation_approximation.typ:1017–1058"
    checked: original
    note: "971–1006행의 명제와 증명이 노름이 1 인 직교다항식의 점화식이다. 그 꼴에서는 계수 하나(α_n)가 양옆에 나오고, 최고차계수를 1 로 맞추면 α_n 의 제곱이 이 항목의 b_n 이다. 증명의 길은 같다. 1017–1054행은 점화식을 대칭 삼중대각행렬의 식으로 적는다. 출처는 그 행렬의 고유벡터를 쓰고, 이 항목의 (3)은 행렬식으로 진술한다."
  - ref: dionne-numerical-analysis
    loc: "Bases of Polynomial, approx_funct_A.tex:483–496, 557–622, 624–684; Exercises, approx_funct_A.tex:874–931; Exercises, diff_int.tex:4381–4493"
    checked: original
    note: "정리의 넷째 결론과 그 증명이 최고차계수를 정하지 않은 꼴의 점화식이다. 최고차계수가 모두 1 이면 출처의 A_k 는 1, B_k 는 a_k, C_k 는 b_k 이다. 624–684행의 예는 다른 가중치로 처음 세 다항식을 점화식으로 구한다. 874–931행의 연습문제는 노름이 1 인 열의 계수를 최고차계수와 그다음 계수로 적는다. diff_int.tex:4381–4439 와 4441–4493 의 연습문제는 [0, 1] 에서 가중치가 x 와 x² 일 때의 처음 직교다항식을 차례로 구한다. 예시 '한 끝에서 커지는 가중치의 점화식'은 다른 가중치에서 같은 일을 점화식으로 한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$a < b$는 실수이고 $w$는 $(a, b)$ 위의 [[weight-function|가중치 함수]]이며 $W = \int_a^b w$이다. $(p_n)_{n \ge 0}$은 $w$의 최고차계수가 $1$인 [[orthogonal-polynomials|직교다항식]]의 열이고, $\langle \cdot, \cdot \rangle_w$와 $\lVert \cdot \rVert_w$는 가중 내적과 그 노름이다. $t$와 다항함수의 곱은 [[polynomial-function|다항함수]]와 [[product-of-polynomial-functions|다항함수의 곱]]의 것이다. 행렬과 $I_n$은 [[matrix|행렬]], 대칭행렬은 [[self-adjoint-map|자기수반사상과 대칭행렬]], $\det$는 [[determinant|행렬식]]의 것이다.

$n \ge 0$인 정수 $n$과 $m \ge 1$인 정수 $m$에 대하여
$$
a_n = \frac{\langle t\,p_n, p_n \rangle_w}{\lVert p_n \rVert_w^2}, \qquad b_m = \frac{\lVert p_m \rVert_w^2}{\lVert p_{m-1} \rVert_w^2}
$$
로 두자. $p_n$은 영함수가 아니므로 분모는 $0$이 아니다.

1. (**세 항 점화식**) $p_0 = t^0$이고 $p_1 = t - a_0$이며, $n \ge 1$이면
   $$
   p_{n+1} = (t - a_n)\,p_n - b_n\,p_{n-1}
   $$
   이다.
2. (계수의 성질)
   - (i) $n \ge 0$이면 $a < a_n < b$이고, $n \ge 1$이면 $b_n > 0$이다.
   - (ii) $n \ge 1$이면 $\lVert p_n \rVert_w^2 = W\,b_1b_2\cdots b_n$이다. $\lVert p_0 \rVert_w^2 = W$이다.
   - (iii) $a = -b$이고 $(-b, b)$의 모든 $x$에서 $w(-x) = w(x)$이면 모든 $n \ge 0$에서 $a_n = 0$이다.
3. (삼중대각행렬) $n \ge 1$이라 하고, 다음 성분을 갖는 $n \times n$ 행렬을 $\mathbf{J}_n$이라 하자. $1 \le i \le n$이면 $(i, i)$ 성분은 $a_{i-1}$이고, $1 \le i \le n - 1$이면 $(i, i + 1)$ 성분과 $(i + 1, i)$ 성분은 $\sqrt{b_i}$이며, 나머지 성분은 $0$이다. $\mathbf{J}_n$은 대칭행렬이고 모든 실수 $x$에서
   $$
   p_n(x) = \det(xI_n - \mathbf{J}_n)
   $$
   이다. 곧 $p_n$은 $\mathbf{J}_n$의 [[characteristic-polynomial|특성다항식]]의 $(-1)^n$배이다.
:::

:::english
$a < b$ are real numbers, $w$ is a weight function on $(a, b)$, and $W = \int_a^b w$. The sequence $(p_n)_{n \ge 0}$ is the sequence of monic orthogonal polynomials of $w$, and $\langle \cdot, \cdot \rangle_w$ and $\lVert \cdot \rVert_w$ are the weighted inner product and its norm. The function $t$ and products of polynomial functions are those of the entries on polynomial functions and on their products. Matrices and $I_n$ are those of the entry on matrices, symmetric matrices those of the entry on self-adjoint maps and symmetric matrices, and $\det$ is that of the entry on the determinant.

For integers $n \ge 0$ and $m \ge 1$ put
$$
a_n = \frac{\langle t\,p_n, p_n \rangle_w}{\lVert p_n \rVert_w^2}, \qquad b_m = \frac{\lVert p_m \rVert_w^2}{\lVert p_{m-1} \rVert_w^2}.
$$
The denominators are not $0$ because $p_n$ is not the zero function.

1. (**Three-term recurrence**) $p_0 = t^0$, $p_1 = t - a_0$, and for $n \ge 1$
   $$
   p_{n+1} = (t - a_n)\,p_n - b_n\,p_{n-1}.
   $$
2. (Properties of the coefficients)
   - (i) $a < a_n < b$ for $n \ge 0$, and $b_n > 0$ for $n \ge 1$.
   - (ii) $\lVert p_n \rVert_w^2 = W\,b_1b_2\cdots b_n$ for $n \ge 1$. $\lVert p_0 \rVert_w^2 = W$.
   - (iii) If $a = -b$ and $w(-x) = w(x)$ for every $x$ in $(-b, b)$, then $a_n = 0$ for every $n \ge 0$.
3. (Tridiagonal matrix) Let $n \ge 1$, and let $\mathbf{J}_n$ be the $n \times n$ matrix with the following entries. The $(i, i)$ entry is $a_{i-1}$ for $1 \le i \le n$, the $(i, i + 1)$ entry and the $(i + 1, i)$ entry are $\sqrt{b_i}$ for $1 \le i \le n - 1$, and all other entries are $0$. The matrix $\mathbf{J}_n$ is symmetric, and for every real $x$
   $$
   p_n(x) = \det(xI_n - \mathbf{J}_n).
   $$
   That is, $p_n$ is $(-1)^n$ times the characteristic polynomial of $\mathbf{J}_n$.
:::

## 직관

$p_{n+1}$을 처음부터 다시 구하려면 $p_0, \dots, p_n$ 모두와의 내적이 필요해 보입니다. 그런데 $t\,p_n$에서 출발하면 고칠 것이 거의 없습니다. $j \le n - 2$이면 $\langle t\,p_n, p_j \rangle_w = \langle p_n, t\,p_j \rangle_w$이고, $t\,p_j$의 차수가 $n$보다 작으므로 이 값은 이미 $0$입니다. 그래서 $p_n$과 $p_{n-1}$ 두 방향만 바로잡으면 됩니다.

여기서 결정적인 것은 $t$를 곱하는 일을 내적의 한쪽에서 다른 쪽으로 옮길 수 있다는 점입니다. 내적이 $\int fgw$의 꼴이라 그렇습니다. 아무 내적에서나 되는 일은 아닙니다.

$a_n$은 $p_n^2w$를 중요도로 삼은 $x$의 평균이므로 $a$와 $b$ 사이에 있습니다. (3)의 행렬은 "$t$를 곱하기"를 노름이 $1$인 직교다항식으로 적은 것입니다. 한 번 곱할 때 이웃한 칸으로만 번지므로 대각선과 그 옆 줄에만 $0$이 아닌 성분이 있습니다.

## 증명

:::idea
$p_{n+1} - (t - a_n)p_n + b_np_{n-1}$은 차수가 $n$ 이하이고, 계수를 알맞게 잡았기 때문에 $p_0, \dots, p_n$ 모두와 직교한다. (3)은 행렬식을 마지막 행으로 전개하면 같은 점화식이 나온다는 것이다.
:::

:::hint
$\langle t\,p_n, p_{n-1} \rangle_w$를 $\langle p_n, t\,p_{n-1} \rangle_w$로 바꾸어 보라. $t\,p_{n-1}$의 최고차계수는 얼마인가?
:::

:::hint
$xI_{n+1} - \mathbf{J}_{n+1}$의 마지막 행에서 $0$이 아닐 수 있는 성분은 몇 개인가?
:::

:::proof
**(1).** $p_1 - (t - a_0)$은 상수함수이고 $\langle p_1, p_0 \rangle_w = 0$이다. $p_0 = t^0$이므로
$$
\begin{aligned}
\langle t - a_0, p_0 \rangle_w &= \langle t\,p_0, p_0 \rangle_w - a_0\lVert p_0 \rVert_w^2 \\
&= 0
\end{aligned}
$$
이다. 따라서 이 상수함수는 $p_0 = t^0$과 직교하고 영함수이다.

$n \ge 1$이라 하고 $r = p_{n+1} - (t - a_n)p_n + b_np_{n-1}$로 두자. $p_{n+1}$과 $t\,p_n$은 모두 차수가 $n + 1$이고 최고차계수가 $1$이므로 $r \in \mathcal{P}_n$이다. $0 \le j \le n$인 $j$마다 $\langle r, p_j \rangle_w = 0$임을 보인다. $\langle p_{n+1}, p_j \rangle_w = 0$이고, [[weight-function|가중치 함수]]의 (3)(iii)에 의해 $\langle t\,p_n, p_j \rangle_w = \langle p_n, t\,p_j \rangle_w$이다.

- $j \le n - 2$이면 $t\,p_j$의 차수는 $j + 1 < n$이므로 [[orthogonal-polynomials|직교다항식]]의 (2)(i)에 의해 $\langle p_n, t\,p_j \rangle_w = 0$이다. $\langle p_n, p_j \rangle_w$와 $\langle p_{n-1}, p_j \rangle_w$도 $0$이다.
- $j = n - 1$이면 $t\,p_{n-1}$은 $\mathcal{P}_n$에 들고 $t^n$의 계수가 $1$이므로 직교다항식의 (2)(iii)에 의해 $\langle p_n, t\,p_{n-1} \rangle_w = \lVert p_n \rVert_w^2$이다. 따라서
  $$
  \begin{aligned}
  &\langle r, p_{n-1} \rangle_w \\
  &\quad = -\lVert p_n \rVert_w^2 + b_n\lVert p_{n-1} \rVert_w^2 \\
  &\quad = 0
  \end{aligned}
  $$
  이다.
- $j = n$이면 $\langle r, p_n \rangle_w = -\langle t\,p_n, p_n \rangle_w + a_n\lVert p_n \rVert_w^2 = 0$이다.

직교다항식의 (3)에 의해 $r$은 $p_0, \dots, p_n$의 일차결합이고 그 계수가 모두 $0$이므로 $r$은 영함수이다.

**(2).** (i) $b_n > 0$은 정의에서 나온다. $[a, b]$에서 $(x - a)p_n(x)^2 \ge 0$이고, $p_n$의 근은 유한 개이므로([[roots-of-polynomial-function|다항함수의 근의 개수]]의 (1)) 어떤 점에서 이 값은 양수이다. 가중치 함수의 (2)(iii)에 의해
$$
\begin{aligned}
0 &< \int_a^b (x - a)p_n(x)^2w(x)\,dx \\
&= (a_n - a)\lVert p_n \rVert_w^2
\end{aligned}
$$
이므로 $a < a_n$이다. $(b - x)p_n(x)^2$에 같은 논증을 쓰면 $a_n < b$이다. (ii) $\lVert p_0 \rVert_w^2 = \int_a^b w = W$이고 $\lVert p_n \rVert_w^2 = b_n\lVert p_{n-1} \rVert_w^2$이므로 귀납으로 나온다.

(iii) 직교다항식의 (7)에 의해 $n \ge 0$마다 $p_n(-x) = (-1)^np_n(x)$이다. (1)의 식(또는 $p_1 = t - a_0$)의 $x$에 $-x$를 넣고 $(-1)^{n+1}$을 곱하면
$$
\begin{aligned}
p_{n+1}(x) &= (x + a_n)p_n(x) \\
&\quad - b_np_{n-1}(x)
\end{aligned}
$$
이고($n = 0$이면 마지막 항이 없다), 원래의 식과 견주면 모든 $x$에서 $2a_np_n(x) = 0$이다. $p_n$은 영함수가 아니므로 $a_n = 0$이다.

**(3).** 성분의 정의에서 $\mathbf{J}_n$은 대칭이다. $D_0(x) = 1$, $n \ge 1$이면 $D_n(x) = \det(xI_n - \mathbf{J}_n)$으로 두자. $D_1(x) = x - a_0 = p_1(x)$이다. $n \ge 1$이라 하고
$$
\begin{aligned}
D_{n+1}(x) &= (x - a_n)D_n(x) \\
&\quad - b_nD_{n-1}(x)
\end{aligned}
$$
를 보인다. 그러면 $D_n(x)$와 $p_n(x)$는 처음 두 항이 같고 같은 점화식을 만족하므로 모든 $n$에서 같다.

$B = xI_{n+1} - \mathbf{J}_{n+1}$의 $(n + 1)$번째 행에서 $0$이 아닐 수 있는 성분은 $(n + 1, n)$ 성분 $-\sqrt{b_n}$과 $(n + 1, n + 1)$ 성분 $x - a_n$뿐이다. [[cofactor-expansion|여인수 전개]]의 (2)를 이 행에 쓰면
$$
\begin{aligned}
D_{n+1}(x) &= (x - a_n)\det B^{(n+1,\,n+1)} \\
&\quad + \sqrt{b_n}\,\det B^{(n+1,\,n)}
\end{aligned}
$$
이다. 부호는 $(-1)^{2n+2} = 1$과 $(-1)^{2n+1} = -1$이고, $B^{(j,\,k)}$는 [[minor-matrix|소행렬]]이다. $B^{(n+1,\,n+1)} = xI_n - \mathbf{J}_n$이므로 첫째 행렬식은 $D_n(x)$이다. 둘째 행렬 $M = B^{(n+1,\,n)}$의 마지막 열은 $B$의 $(n + 1)$번째 열에서 마지막 성분을 뺀 것이고, 그 성분은 $n$번째 것만 $-\sqrt{b_n}$이고 나머지는 $0$이다. $n = 1$이면 $M$은 성분이 $-\sqrt{b_1}$ 하나인 행렬이므로 $\det M = -\sqrt{b_1}\,D_0(x)$이다. $n \ge 2$이면 여인수 전개의 (1)을 마지막 열에 써서
$$
\det M = -\sqrt{b_n}\,\det M^{(n,\,n)}
$$
이고, $M^{(n,\,n)}$은 $B$에서 마지막 두 행과 마지막 두 열을 지운 행렬 $xI_{n-1} - \mathbf{J}_{n-1}$이다. 어느 경우나 $\det M = -\sqrt{b_n}\,D_{n-1}(x)$이고, 이것을 넣으면 보이려던 점화식이다.

$xI_n - \mathbf{J}_n = -(\mathbf{J}_n - xI_n)$이고 행 $n$개에 $-1$을 곱하면 행렬식은 $(-1)^n$배가 되므로 마지막 문장을 얻는다.
:::

## 예시와 반례

:::example[구간 [0, 1]과 가중치 1]
모든 $n$에서 $a_n$은 구간의 가운데인 $1/2$입니다. 구간을 $x = \tfrac{1}{2} + y$로 옮기면 가중치가 $0$에 대해 대칭이 되기 때문입니다. 노름의 제곱은 $1$, $1/12$, $1/180$, $1/2800$이므로 $b_1 = 1/12$, $b_2 = 1/15$, $b_3 = 9/140$입니다. (1)로 $p_2$와 $p_3$을 구하면
$$
\begin{aligned}
p_2(x) &= \bigl(x - \tfrac{1}{2}\bigr)^2 - \tfrac{1}{12} \\
&= x^2 - x + \tfrac{1}{6}, \\
p_3(x) &= \bigl(x - \tfrac{1}{2}\bigr)p_2(x) - \tfrac{1}{15}\bigl(x - \tfrac{1}{2}\bigr) \\
&= x^3 - \tfrac{3}{2}x^2 + \tfrac{3}{5}x - \tfrac{1}{20}
\end{aligned}
$$
입니다.
:::

:::example[한 끝에서 커지는 가중치의 점화식]
$(0, 1)$에서 $w(x) = 1/\sqrt{x}$이면 $W = 2$이고 $a_0 = \tfrac{1}{2}\int_0^1 \sqrt{x}\,dx = 1/3$입니다. $p_1(x) = x - \tfrac{1}{3}$이고 $\lVert p_1 \rVert_w^2 = 8/45$이므로 $b_1 = 4/45$입니다. 다시 계산하면 $a_1 = 11/21$이고
$$
\begin{aligned}
p_2(x) &= \bigl(x - \tfrac{11}{21}\bigr)\bigl(x - \tfrac{1}{3}\bigr) - \tfrac{4}{45} \\
&= x^2 - \tfrac{6}{7}x + \tfrac{3}{35}
\end{aligned}
$$
입니다. (3)의 행렬은
$$
\mathbf{J}_2 = \begin{pmatrix} \tfrac{1}{3} & \sqrt{\tfrac{4}{45}} \\ \sqrt{\tfrac{4}{45}} & \tfrac{11}{21} \end{pmatrix}
$$
이고, 대각성분의 합은 $\tfrac{6}{7}$, 행렬식은 $\tfrac{11}{63} - \tfrac{4}{45} = \tfrac{3}{35}$입니다.
:::

:::counterexample[거듭제곱 함수의 열]
$p_n = t^n$이면 $p_{n+1} = t\,p_n$이므로 $a_n = 0$, $b_n = 0$인 점화식을 만족합니다. 그러나 (2)(i)의 $b_n > 0$이 깨지므로 $(t^n)$은 어떤 가중치 함수의 직교다항식의 열도 아닙니다. 가중치 함수 $w$가 무엇이든 $\langle t^0, t^2 \rangle_w = \int_a^b x^2w(x)\,dx > 0$입니다.
:::

## 확인 질문

:::check[두 번째로 높은 차수의 계수]
$n \ge 1$일 때 $p_n$의 $t^{n-1}$의 계수를 $a_0, \dots, a_{n-1}$로 적을 수 있나요?

$-(a_0 + \cdots + a_{n-1})$입니다. $p_1 = t - a_0$에서 맞고, (1)에서 $p_{n+1}$의 $t^n$의 계수는 $t\,p_n$에서 온 $p_n$의 $t^{n-1}$의 계수에 $-a_n$을 더한 것입니다. $b_np_{n-1}$은 차수가 $n - 1$이라 $t^n$의 계수에 영향을 주지 않습니다. $[0, 1]$과 $w = 1$에서 $p_3$의 $x^2$의 계수가 $-3/2$인 것이 그 예입니다.
:::

:::check[가중치에 양수를 곱할 때의 점화식]
$\lambda > 0$일 때 가중치를 $\lambda w$로 바꾸면 $a_n$, $b_n$과 $p_n$은 어떻게 되나요?

달라지지 않습니다. 모든 가중 내적이 $\lambda$배가 되므로 직교하는 쌍이 그대로이고 $p_n$도 그대로이며, $a_n$과 $b_n$은 분자와 분모가 모두 $\lambda$배가 됩니다. $W$만 $\lambda W$로 바뀌고, (2)(ii)는 그대로 맞습니다.
:::

:::check[1 × 1 행렬]
$n = 1$일 때 (3)은 무엇을 말하나요?

$\mathbf{J}_1$은 성분이 $a_0$ 하나인 행렬이고, (3)은 $p_1(x) = x - a_0$이라는 말입니다. 이때 $\sqrt{b_i}$ 꼴의 성분은 없습니다. $a_0 = \tfrac{1}{W}\int_a^b x\,w(x)\,dx$는 $w$를 중요도로 삼은 $x$의 평균입니다.
:::
