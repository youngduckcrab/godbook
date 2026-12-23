---
title: 켤레기울기 방법의 오차
title_en: Error Bounds for the Conjugate Gradient Method
aliases: [켤레기울기 방법의 오차, 켤레기울기 방법의 오차 어림, conjugate gradient error bound, convergence of the conjugate gradient method]
kind: theorem
field: numerical-analysis
msc: ["65F10", "41A50"]
level: undergrad
summary: 켤레기울기 방법의 k 번째 오차는, 0에서 값이 1이고 차수가 k 이하인 다항함수가 고윳값들에서 갖는 가장 큰 크기로 어림된다. 체비쇼프 다항식을 넣으면 오차가 걸음마다 조건수의 제곱근으로 정해지는 비로 줄어든다는 부등식이 나온다. 같은 걸음 수의 리처드슨 방법보다 해에서 멀지 않다는 것과, 오차를 정해진 비율 아래로 줄이는 데 충분한 걸음 수도 구한다.
requires: [order-properties-of-reals, absolute-value, square-root-exists, power-of-a-real-number, maximum-of-finite-set, exponential-function, laws-of-exponential-function, natural-logarithm, laws-of-logarithm, matrix, power-of-linear-map, eigenvalue-and-eigenvector, polynomial-function, coefficients-of-polynomial-function, product-of-polynomial-functions, self-adjoint-map, inner-product-space, norm-in-inner-product-space, positive-definite-matrix, spectral-theorem, principal-axes-theorem, condition-number, chebyshev-polynomials, minimality-of-chebyshev-polynomials, splitting-iteration, successive-over-relaxation, conjugate-gradient-method]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "The conjugate gradient method, notes/mainmatter/linear_equations/linear_iterative.typ:1103–1149, 1161–1209; Chebyshev polynomials, notes/mainmatter/chebyshev.typ:227–251"
    checked: original
    note: "(1)의 (iii)은 1103–1149 줄의 정리와 증명, (2)는 1164–1209 줄의 정리와 증명이다. 출처는 오차의 제곱 E_k 로 적으므로 부등식의 두 쪽이 제곱되어 있고, 다항식을 1 + λq(λ) 꼴로 두어 q 의 차수가 하나 낮다. 증명은 두 고윳값의 차로 나누는 단계가 있어 가장 큰 고윳값과 가장 작은 고윳값이 다를 때의 것이고, 이 항목은 같은 경우를 따로 말한다. chebyshev.typ 의 연습문제는 (2)에 쓰는 다항함수의 극값 성질이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $A$는 [[self-adjoint-map|대칭]]이고 [[positive-definite-matrix|양의 정부호]]인 $n \times n$ 실행렬이며 $b, x_0 \in \mathbb{R}^n$이고 $x_* = A^{-1}b$이다. $\lambda_{\min}$, $\lambda_{\max}$는 $A$의 가장 작은 고윳값과 가장 큰 고윳값이고, 둘 다 양수이다. $x_k$는 $x_0$에서 출발하는 [[conjugate-gradient-method|켤레기울기 방법]]의 $k$번째 어림이고 $\operatorname{Kry}_k$와 $\lVert \cdot \rVert_A$는 그 항목의 것이다. $c = \operatorname{cond}(A) = \lambda_{\max}/\lambda_{\min} \ge 1$은 유클리드 노름에 대한 [[condition-number|조건수]]이다. $\mathcal{P}_k$는 [[polynomial-function|다항함수]]의 것이고, $\operatorname{Cheb}_k$는 [[chebyshev-polynomials|체비쇼프 다항식]]이다. $k$는 $0$ 이상인 정수이고 $0^0 = 1$이다.

**행렬에 넣은 다항함수.** $q = c_0t^0 + c_1t + \cdots + c_kt^k \in \mathcal{P}_k$이면 $q(A) = c_0I_n + c_1A + \cdots + c_kA^k$로 쓴다.

다음이 성립한다.

1. (다항함수로 쓴 오차)
   - (i) $y - x_0 \in \operatorname{Kry}_k(A, b - Ax_0)$인 $y \in \mathbb{R}^n$ 전체에 대한 $x_* - y$의 집합은, $q \in \mathcal{P}_k$이고 $q(0) = 1$인 $q$ 전체에 대한 $q(A)(x_* - x_0)$의 집합과 같다. 따라서 $\lVert x_* - x_k \rVert_A$는 그런 $q$에 대한 $\lVert q(A)(x_* - x_0) \rVert_A$의 최솟값이다.
   - (ii) $q \in \mathcal{P}_k$이고 $M$이 $A$의 고윳값 $\lambda$에서의 $|q(\lambda)|$ 가운데 가장 큰 수이면, 모든 $v \in \mathbb{R}^n$에서 $\lVert q(A)v \rVert_A \le M\,\lVert v \rVert_A$이다.
   - (iii) $q \in \mathcal{P}_k$이고 $q(0) = 1$이며 $M$이 (ii)의 수이면 $\lVert x_* - x_k \rVert_A \le M\,\lVert x_* - x_0 \rVert_A$이다.
2. (조건수로 쓴 어림) $\lambda_{\min} < \lambda_{\max}$이고 $\xi = (\lambda_{\max} + \lambda_{\min})/(\lambda_{\max} - \lambda_{\min})$이면
   $$
   \begin{aligned}
   &\lVert x_* - x_k \rVert_A \\
   &\quad \le \frac{1}{\operatorname{Cheb}_k(\xi)}\,\lVert x_* - x_0 \rVert_A
   \end{aligned}
   $$
   이다. 또 $\lambda_{\min} = \lambda_{\max}$일 때도 포함하여
   $$
   \begin{aligned}
   &\lVert x_* - x_k \rVert_A \\
   &\quad \le 2\Bigl(\frac{\sqrt{c} - 1}{\sqrt{c} + 1}\Bigr)^k \lVert x_* - x_0 \rVert_A
   \end{aligned}
   $$
   이다.
3. (리처드슨 방법과의 비교) $\alpha \ne 0$이 실수이고 $y_k$가 같은 $x_0$에서 출발하는 [[splitting-iteration|리처드슨 방법]] $y_{k+1} = y_k + \alpha(b - Ay_k)$, $y_0 = x_0$의 $k$번째 어림이라 하자.
   - (i) $\lVert x_* - x_k \rVert_A \le \lVert x_* - y_k \rVert_A$이다.
   - (ii) $\alpha = 2/(\lambda_{\max} + \lambda_{\min})$이면
     $$
     \begin{aligned}
     &\lVert x_* - y_k \rVert_A \\
     &\quad \le \Bigl(\frac{c - 1}{c + 1}\Bigr)^k \lVert x_* - x_0 \rVert_A
     \end{aligned}
     $$
     이다.
4. (충분한 걸음 수) $\varepsilon > 0$이라 하자.
   - (i) $k \ge \frac{1}{2}(\sqrt{c} + 1)\ln(2/\varepsilon)$이면 $\lVert x_* - x_k \rVert_A \le \varepsilon\,\lVert x_* - x_0 \rVert_A$이다.
   - (ii) $k \ge \frac{1}{2}(c + 1)\ln(1/\varepsilon)$이면 (3)의 (ii)의 리처드슨 방법에서 $\lVert x_* - y_k \rVert_A \le \varepsilon\,\lVert x_* - x_0 \rVert_A$이다.
:::

:::english
Let $n$ be a natural number, let $A$ be a symmetric and positive definite real $n \times n$ matrix, let $b, x_0 \in \mathbb{R}^n$, and put $x_* = A^{-1}b$. The numbers $\lambda_{\min}$ and $\lambda_{\max}$ are the smallest and the largest eigenvalue of $A$; both are positive. The vector $x_k$ is the $k$th approximation of the conjugate gradient method starting from $x_0$, and $\operatorname{Kry}_k$ and $\lVert \cdot \rVert_A$ are as in that entry. The number $c = \operatorname{cond}(A) = \lambda_{\max}/\lambda_{\min} \ge 1$ is the condition number with respect to the Euclidean norm. The space $\mathcal{P}_k$ is as in the entry on polynomial functions, and $\operatorname{Cheb}_k$ is the Chebyshev polynomial. The letter $k$ denotes an integer $\ge 0$, and $0^0 = 1$.

**Polynomial functions of a matrix.** If $q = c_0t^0 + c_1t + \cdots + c_kt^k \in \mathcal{P}_k$, we write $q(A) = c_0I_n + c_1A + \cdots + c_kA^k$.

The following hold.

1. (The error in terms of polynomial functions)
   - (i) The set of all $x_* - y$ with $y \in \mathbb{R}^n$ and $y - x_0 \in \operatorname{Kry}_k(A, b - Ax_0)$ equals the set of all $q(A)(x_* - x_0)$ with $q \in \mathcal{P}_k$ and $q(0) = 1$. Hence $\lVert x_* - x_k \rVert_A$ is the minimum of $\lVert q(A)(x_* - x_0) \rVert_A$ over such $q$.
   - (ii) If $q \in \mathcal{P}_k$ and $M$ is the largest of the numbers $|q(\lambda)|$ for eigenvalues $\lambda$ of $A$, then $\lVert q(A)v \rVert_A \le M\,\lVert v \rVert_A$ for every $v \in \mathbb{R}^n$.
   - (iii) If $q \in \mathcal{P}_k$, $q(0) = 1$, and $M$ is the number in (ii), then $\lVert x_* - x_k \rVert_A \le M\,\lVert x_* - x_0 \rVert_A$.
2. (The estimate in terms of the condition number) If $\lambda_{\min} < \lambda_{\max}$ and $\xi = (\lambda_{\max} + \lambda_{\min})/(\lambda_{\max} - \lambda_{\min})$, then
   $$
   \begin{aligned}
   &\lVert x_* - x_k \rVert_A \\
   &\quad \le \frac{1}{\operatorname{Cheb}_k(\xi)}\,\lVert x_* - x_0 \rVert_A.
   \end{aligned}
   $$
   Moreover, also when $\lambda_{\min} = \lambda_{\max}$,
   $$
   \begin{aligned}
   &\lVert x_* - x_k \rVert_A \\
   &\quad \le 2\Bigl(\frac{\sqrt{c} - 1}{\sqrt{c} + 1}\Bigr)^k \lVert x_* - x_0 \rVert_A.
   \end{aligned}
   $$
3. (Comparison with Richardson's method) Let $\alpha \ne 0$ be a real number, and let $y_k$ be the $k$th approximation of Richardson's method $y_{k+1} = y_k + \alpha(b - Ay_k)$, $y_0 = x_0$, starting from the same $x_0$.
   - (i) $\lVert x_* - x_k \rVert_A \le \lVert x_* - y_k \rVert_A$.
   - (ii) If $\alpha = 2/(\lambda_{\max} + \lambda_{\min})$, then
     $$
     \begin{aligned}
     &\lVert x_* - y_k \rVert_A \\
     &\quad \le \Bigl(\frac{c - 1}{c + 1}\Bigr)^k \lVert x_* - x_0 \rVert_A.
     \end{aligned}
     $$
4. (A sufficient number of steps) Let $\varepsilon > 0$.
   - (i) If $k \ge \frac{1}{2}(\sqrt{c} + 1)\ln(2/\varepsilon)$, then $\lVert x_* - x_k \rVert_A \le \varepsilon\,\lVert x_* - x_0 \rVert_A$.
   - (ii) If $k \ge \frac{1}{2}(c + 1)\ln(1/\varepsilon)$, then Richardson's method of (3)(ii) satisfies $\lVert x_* - y_k \rVert_A \le \varepsilon\,\lVert x_* - x_0 \rVert_A$.
:::

## 직관

켤레기울기 방법은 크릴로프 공간만큼 옮긴 자리 가운데 해에 가장 가까운 점을 줍니다. 그 자리들의 오차는 모두 $q(A)(x_* - x_0)$ 꼴이고 $q$는 $0$에서 값이 $1$인 다항함수입니다. 그러니 방법이 알아서 가장 좋은 $q$를 고르는 셈입니다. 우리가 아무 $q$나 하나 골라 오차를 셈하면 그것이 곧 켤레기울기 방법의 오차에 대한 위쪽 어림이 됩니다.

어떤 $q$가 좋을까요? 고윳값에서 작아야 합니다. 고윳값이 $[\lambda_{\min}, \lambda_{\max}]$에 있다는 것만 알면, 이 구간 전체에서 작으면서 $0$에서 $1$인 다항함수를 찾게 되고, 그 답이 체비쇼프 다항식을 옮긴 것입니다. 조건수의 제곱근은 여기서 나옵니다.

고윳값의 자리를 더 알면 어림도 좋아집니다. 고윳값이 몇 군데에 모여 있으면 그 자리마다 거의 $0$이 되는 차수가 낮은 $q$가 있어서, 실제 오차는 (2)의 어림보다 훨씬 작을 수 있습니다. (2)는 고윳값의 양 끝만 보고 하는 말입니다.

## 증명

:::idea
(1)은 크릴로프 공간의 원소를 다항함수의 계수로 적은 것과, 고유벡터로 된 정규직교 기저에서의 셈이다. (2)는 [[minimality-of-chebyshev-polynomials|체비쇼프 다항식의 극값 성질]]의 (5)의 다항함수를 넣는다. (3)에서 리처드슨 방법의 오차는 $q(x) = (1 - \alpha x)^k$에 해당한다.
:::

:::hint
$e_0 = x_* - x_0$으로 두면 $r_0 = b - Ax_0 = Ae_0$입니다. $x_* - y$를 $e_0$으로 써 보세요.
:::

:::proof
$e_0 = x_* - x_0$, $r_0 = b - Ax_0$이라 하자. $r_0 = Ax_* - Ax_0 = Ae_0$이다. $q, \tilde{q} \in \mathcal{P}_k$의 $q(A)$는 계수로 정해지고, 다항함수의 계수는 하나로 정해지므로([[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (2)) 뜻이 분명하다. $Av = \lambda v$이면 $A^jv = \lambda^jv$이므로 $q(A)v = q(\lambda)v$이다.

**(1).** (i) $y - x_0 \in \operatorname{Kry}_k(A, r_0)$이라는 것은 실수 $c_1, \dots, c_k$가 있어 $y = x_0 - (c_1r_0 + c_2Ar_0 + \cdots + c_kA^{k-1}r_0)$이라는 것이다. 이때
$$
\begin{aligned}
x_* - y &= e_0 + c_1Ae_0 + \cdots \\
&\quad + c_kA^ke_0 = q(A)e_0
\end{aligned}
$$
이고 $q = t^0 + c_1t + \cdots + c_kt^k$이다. $q(0) = 1$인 $q \in \mathcal{P}_k$는 모두 이 꼴이므로 두 집합이 같다. 켤레기울기 방법의 (2)에 의해 $\lVert x_* - x_k \rVert_A$는 앞의 집합의 원소의 노름 $\lVert \cdot \rVert_A$ 가운데 가장 작다.

(ii) [[spectral-theorem|실스펙트럼 정리]]의 (3)에 의해 $A$의 고유벡터로 된 $\mathbb{R}^n$의 정규직교 기저 $u_1, \dots, u_n$이 있다. $Au_i = \lambda_iu_i$라 하고 $v = a_1u_1 + \cdots + a_nu_n$이라 하자. $q(A)v = q(\lambda_1)a_1u_1 + \cdots + q(\lambda_n)a_nu_n$이고, [[principal-axes-theorem|이차형식의 직교 대각화]]의 (1)의 (ii)에 의해
$$
\begin{aligned}
\lVert q(A)v \rVert_A^2 &= \sum_{i=1}^{n} \lambda_i q(\lambda_i)^2 a_i^2 \\
&\le M^2 \sum_{i=1}^{n} \lambda_i a_i^2 \\
&= M^2\lVert v \rVert_A^2
\end{aligned}
$$
이다. $\lambda_i > 0$을 썼다.

(iii) (i)과 (ii)에서 $\lVert x_* - x_k \rVert_A \le \lVert q(A)e_0 \rVert_A \le M\,\lVert e_0 \rVert_A$이다.

**(2).** $\lambda_{\min} < \lambda_{\max}$라 하자. 체비쇼프 다항식의 극값 성질의 (5)를 구간 $[\lambda_{\min}, \lambda_{\max}]$에 쓰면($\lambda_{\min} > 0$), 거기서 정한 $q_* \in \mathcal{P}_k$는 $q_*(0) = 1$이고 $[\lambda_{\min}, \lambda_{\max}]$에서 $|q_*|$의 최댓값이 $1/\operatorname{Cheb}_k(\xi)$이다. $A$의 고윳값은 모두 이 구간에 있으므로 (1)의 (iii)에서 첫 부등식이 나온다. 같은 항목의 (5)의 (iii)에 의해 그 최댓값은
$$
\begin{aligned}
&2\Bigl(\frac{\sqrt{\lambda_{\max}} - \sqrt{\lambda_{\min}}}{\sqrt{\lambda_{\max}} + \sqrt{\lambda_{\min}}}\Bigr)^k \\
&\quad = 2\Bigl(\frac{\sqrt{c} - 1}{\sqrt{c} + 1}\Bigr)^k
\end{aligned}
$$
이하이다(분자와 분모를 $\sqrt{\lambda_{\min}}$으로 나누었다). $\lambda_{\min} = \lambda_{\max}$이면 $c = 1$이고 $A$의 고윳값은 하나이므로 켤레기울기 방법의 (3)의 (iii)에 의해 $k \ge 1$에서 왼쪽이 $0$이다. $k = 0$이면 오른쪽은 $2\lVert x_* - x_0 \rVert_A$이다.

**(3).** 행렬의 분리로 만드는 반복법의 (2), (5)에 의해 $x_* - y_k = (I_n - \alpha A)^ke_0$이다. $q(x) = (1 - \alpha x)^k$로 정한 $q$는 [[product-of-polynomial-functions|다항함수의 곱]]에 의해 $\mathcal{P}_k$에 들고 $q(0) = 1$이다. (1)의 (ii)의 증명의 $u_i$에서 $(I_n - \alpha A)^ku_i = (1 - \alpha\lambda_i)^ku_i = q(A)u_i$이고 $u_1, \dots, u_n$은 기저이므로 $(I_n - \alpha A)^k = q(A)$이다. 따라서 (1)의 (i)에서 (i)이 나온다. $\alpha = 2/(\lambda_{\max} + \lambda_{\min})$이면 행렬의 분리로 만드는 반복법의 (5)의 (i), (iii)에 의해 모든 $i$에서 $|1 - \alpha\lambda_i| \le (c - 1)/(c + 1)$이므로 (1)의 (ii)에서 (ii)가 나온다.

**(4).** $s \ge 1$이면 $0 \le (s - 1)/(s + 1) = 1 - 2/(s + 1)$이고, [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4), (3)에 의해
$$
\begin{aligned}
\Bigl(\frac{s - 1}{s + 1}\Bigr)^k &\le \exp\Bigl(-\frac{2}{s + 1}\Bigr)^k \\
&= \exp\Bigl(-\frac{2k}{s + 1}\Bigr)
\end{aligned}
$$
이다. (i)에서는 $s = \sqrt{c}$로 둔다. $2k/(\sqrt{c} + 1) \ge \ln(2/\varepsilon)$이므로 위의 수는 $\exp(-\ln(2/\varepsilon)) = \varepsilon/2$ 이하이고 (2)에서 결론이 나온다. (ii)에서는 $s = c$로 두고 (3)의 (ii)를 쓴다.
:::

## 예시와 반례

:::example[조건수가 100일 때의 걸음 수]
$c = 100$이면 (2)의 비는 $(10 - 1)/(10 + 1) = 9/11$이고 (3)의 (ii)의 비는 $99/101$입니다. 오차를 처음의 $10^{-6}$배 이하로 줄이는 데 $2(9/11)^k \le 10^{-6}$이면 충분하고, 이것은 $k = 73$부터 성립합니다. 리처드슨 방법에서 $(99/101)^k \le 10^{-6}$은 $k = 691$부터 성립합니다. 두 방법 모두 한 걸음에 행렬을 벡터에 한 번 곱하므로, 여기서 견준 것은 충분하다고 보장되는 곱셈의 횟수입니다.
:::

:::example[부등식이 등식이 되는 출발점]
$A = \operatorname{diag}(1, 9)$, $x_0 = 0$, $b = (1, 1)$이면 $x_* = (1, 1/9)$이고 $\lVert x_* - x_0 \rVert_A^2 = 1 + 1/9 = 10/9$입니다. 켤레기울기 방법의 (4)에서 $\lVert x_* - x_1 \rVert_A^2 = 10/9 - 4/10 = 32/45$입니다. 두 수의 비는 $16/25$이고, $\operatorname{Cheb}_1(\xi) = \xi = 10/8$이므로 (2)의 첫 부등식은 $k = 1$에서 $4/5$배, 곧 등식입니다. $k = 2$이면 왼쪽은 $0$이지만 $\operatorname{Cheb}_2(\xi) = 2\xi^2 - 1 = 17/8$이어서 오른쪽은 $0$이 아닙니다.
:::

:::counterexample[조건수는 크지만 두 걸음에 끝나는 행렬]
$n \ge 2$이고 $A = \operatorname{diag}(10^6, 1, \dots, 1)$이면 $\operatorname{cond}(A) = 10^6$이고 (2)의 비는 $999/1001$입니다. 그러나 서로 다른 고윳값이 둘이므로 켤레기울기 방법은 많아야 두 걸음에 끝납니다. (2)의 어림이 크다는 것만으로 걸음이 많이 필요하다고 말할 수는 없습니다.
:::

## 확인 질문

:::check[(1)의 (iii)에서 $q(0) = 1$이라는 조건을 빼면 어떤 문제가 생기는가?]
$q = o$를 넣으면 $M = 0$이 되어 $x_k = x_*$라는 틀린 결론이 나옵니다. $q(0) = 1$은 $q(A)(x_* - x_0)$이 크릴로프 공간만큼 옮긴 자리의 오차가 되게 하는 조건입니다.
:::

:::check[$k = 0$일 때 (2)의 두 부등식은 무엇을 말하는가?]
$\operatorname{Cheb}_0 = t^0$이므로 첫 부등식은 등식입니다. 둘째 부등식의 오른쪽은 $2\lVert x_* - x_0 \rVert_A$여서 $\lVert x_* - x_0 \rVert_A \le 2\lVert x_* - x_0 \rVert_A$라는 말입니다.
:::
