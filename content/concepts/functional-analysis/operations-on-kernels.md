---
title: 커널의 연산과 가우스 커널
title_en: Operations on Kernels and the Gaussian Kernel
aliases: [커널의 합과 곱, 성분마다의 곱과 양의 준정부호, 다항식 커널, Gaussian kernel, polynomial kernel, Schur product theorem]
kind: theorem
field: functional-analysis
msc: ["46E22", "15A45"]
level: undergrad
summary: 양의 준정부호 커널의 합, 0 이상인 상수배, 곱, 점마다의 극한과 지수함수는 다시 양의 준정부호 커널이다. 이것으로 다항식 커널과 가우스 커널이 양의 준정부호 커널임을 보인다.
requires: [positive-semidefinite-kernel, finite-sum-of-reals, linearity-and-order-of-finite-sums, double-sum-interchange, positive-definite-matrix, spectral-theorem, standard-inner-product, matrix-product, limit-of-sequence, limit-of-sum-and-product, limits-preserve-inequalities, power-of-a-real-number, exponential-power-series, exponential-function, laws-of-exponential-function, factorial-from-zero, series-indexed-from-zero, inner-product-space, norm-in-inner-product-space]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "4.2절 Kernels: definition and examples, 식 (348)–(350) (pp.110–111), General principles for checking kernels 와 세 커널의 확인 (p.112)"
    checked: original
    note: "한 함수의 값의 곱, 합, 곱의 세 원리로 다항식 커널과 가우스 커널을 확인하는 길이 출처와 같다. 선형 커널은 출처가 좌표함수로 만든 커널의 합으로 얻고, 여기서는 내적 자체를 특징사상으로 본다. 곱의 증명에서 출처는 두 행렬을 모두 고유벡터로 분해하고, 여기서는 하나만 분해한다. 출처는 커널이 극한에서 닫혀 있다고 한 문장으로 적고, 그 까닭(양의 준정부호 행렬의 집합이 닫혀 있다)을 괄호 안에 적는다. (3)은 한 함수의 값의 곱인 커널과 곱의 원리를 합친 것이다. 예시 '함께 포함하는 부분집합의 수'는 성분이 0 과 1 인 입력에서 다항식 커널이 성분의 논리곱을 특징으로 삼는 것이라는 출처 p.110 의 말과 같은 발상이다."
  - ref: shashua-introduction-to-machine-learning
    loc: "4.3.2 The non-homogeneous Polynomial Kernel (p.38), 4.3.3 The RBF Kernel (p.39)"
    checked: original
    note: "예시 '실수에서의 이차 다항식 커널'은 상수를 더한 내적의 거듭제곱을 전개해 특징사상을 읽는 4.3.2 와 같은 발상이다. 출처의 예는 평면에서 6 차원으로 가는 사상이다. 가우스 커널을 두 지수함수의 곱과 내적의 지수함수로 나누어 급수로 펼치는 것도 4.3.3 과 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
양의 준정부호 커널과 커널 행렬은 [[positive-semidefinite-kernel|양의 준정부호 커널]]의 것이다. 거듭제곱 $t^r$($r$은 $0$ 이상인 정수, $t^0 = 1$)은 [[power-of-a-real-number|실수의 거듭제곱]], $\exp$는 [[exponential-function|지수함수]]의 것이고, 수열의 수렴은 [[limit-of-sequence|수열의 극한]]의 것이다. 두 함수의 합과 곱은 값마다의 합과 곱이다.

$X$가 집합이고 $k$, $k'$이 $X$ 위의 양의 준정부호 커널이라 하자. 다음 함수들은 모두 $X$ 위의 양의 준정부호 커널이다.

1. (합과 상수배) $k + k'$과, $a \ge 0$인 실수 $a$에 대한 $a k$. 값이 늘 $a$인 상수함수도 그렇다.
2. (곱) $(x, y)$에서의 값이 $k(x, y) k'(x, y)$인 함수. 따라서 $0$ 이상인 모든 정수 $r$에서 $(x, y)$에서의 값이 $k(x, y)^r$인 함수도 그렇다.
3. (함수로 눈금 바꾸기) $f : X \to \mathbb{R}$가 함수일 때 $(x, y)$에서의 값이 $f(x)\, k(x, y)\, f(y)$인 함수.
4. (점마다의 극한) $k_1, k_2, \dots$이 $X$ 위의 양의 준정부호 커널의 열이고, 모든 $x, y \in X$에서 실수열 $(k_N(x, y))$가 $h(x, y)$로 수렴할 때의 함수 $h$.
5. (지수함수) $(x, y)$에서의 값이 $\exp(k(x, y))$인 함수.

$V$가 [[inner-product-space|내적공간]]이고 $\lVert \cdot \rVert$가 그 [[norm-in-inner-product-space|노름]]이라 하자.

6. (내적에서 만든 커널) $a \ge 0$이 실수, $r$이 $0$ 이상인 정수, $\tau$가 양수이면 $(x, y)$에서의 값이 각각
   $$
   \begin{aligned}
   &(a + \langle x, y \rangle)^r, \\
   &\exp\Bigl(-\frac{\lVert x - y \rVert^2}{2\tau^2}\Bigr)
   \end{aligned}
   $$
   인 함수는 $V$ 위의 양의 준정부호 커널이다. 앞의 것을 **다항식 커널**(polynomial kernel), 뒤의 것을 너비가 $\tau$인 **가우스 커널**(Gaussian kernel)이라 한다. 가우스 커널의 값은 $0$보다 크고 $1$ 이하이며, 값이 $1$인 것은 정확히 $x = y$일 때이다.
:::

:::english
Positive semidefinite kernels and kernel matrices are as in the entry on positive semidefinite kernels. Powers $t^r$ ($r$ a nonnegative integer, $t^0 = 1$) are as in the entry on powers of a real number, $\exp$ is the exponential function, and convergence of sequences is as in the entry on limits of sequences. Sums and products of two functions are taken value by value.

Let $X$ be a set and let $k$, $k'$ be positive semidefinite kernels on $X$. All of the following functions are positive semidefinite kernels on $X$.

1. (Sums and multiples) $k + k'$, and $a k$ for a real number $a \ge 0$. So is the constant function with value $a$.
2. (Products) The function whose value at $(x, y)$ is $k(x, y) k'(x, y)$. Hence, for every nonnegative integer $r$, so is the function whose value at $(x, y)$ is $k(x, y)^r$.
3. (Rescaling by a function) For a function $f : X \to \mathbb{R}$, the function whose value at $(x, y)$ is $f(x)\, k(x, y)\, f(y)$.
4. (Pointwise limits) The function $h$, whenever $k_1, k_2, \dots$ is a sequence of positive semidefinite kernels on $X$ such that the real sequence $(k_N(x, y))$ converges to $h(x, y)$ for all $x, y \in X$.
5. (Exponential) The function whose value at $(x, y)$ is $\exp(k(x, y))$.

Let $V$ be an inner product space with norm $\lVert \cdot \rVert$.

6. (Kernels built from the inner product) If $a \ge 0$ is a real number, $r$ is a nonnegative integer and $\tau$ is positive, then the functions whose values at $(x, y)$ are
   $$
   \begin{aligned}
   &(a + \langle x, y \rangle)^r, \\
   &\exp\Bigl(-\frac{\lVert x - y \rVert^2}{2\tau^2}\Bigr)
   \end{aligned}
   $$
   are positive semidefinite kernels on $V$. The first is called a **polynomial kernel** and the second the **Gaussian kernel** of width $\tau$. The values of the Gaussian kernel are greater than $0$ and at most $1$, and a value is $1$ if and only if $x = y$.
:::

## 직관

커널인지를 정의로 확인하려면 모든 유한한 점의 모임을 살펴야 합니다. 이 정리는 그 일을 부품의 조립으로 바꿉니다. 내적이나 $f(x)f(y)$ 같은 간단한 커널에서 출발해 더하고 곱하고 극한을 잡는 동안에는 커널이라는 성질이 깨지지 않습니다.

더하기와 극한은 부등식 $0 \le \cdots$이 그대로 남는다는 말이라 놀랍지 않습니다. 놀라운 것은 곱입니다. 두 대칭행렬의 보통 곱은 대칭이 아닐 수도 있지만, 성분끼리 곱한 행렬은 양의 준정부호를 지킵니다. 값이 $0$과 $1$ 사이인 두 커널이 닮음을 재는 두 기준이라면, 그 곱은 두 기준에서 모두 닮아야 $1$에 가까워지는 새 기준입니다.

가우스 커널은 가까우면 $1$에 가깝고 멀면 $0$에 가까운 수입니다. 식만 보면 내적과 상관이 없어 보이지만, 지수를 펼치면 내적의 지수함수에 점마다의 눈금 바꾸기를 한 것입니다.

## 증명

:::idea
곱은 한쪽 커널 행렬을 고유벡터로 분해하여, 다른 커널의 이중합을 계수만 바꾸어 여러 번 더한 것으로 쓴다. 지수함수는 다항식인 부분합의 극한이고, 가우스 커널은 $\lVert x - y \rVert^2$을 펼쳐 (3)과 (5)를 쓴다.
:::

:::hint
$k'$의 커널 행렬을 $QDQ^T$로 쓰면 $(i, j)$ 성분은 $\sum_{m} \lambda_m q_{i,m} q_{j,m}$이다.
:::

:::hint
$\lVert x - y \rVert^2 = \lVert x \rVert^2 - 2\langle x, y \rangle + \lVert y \rVert^2$을 지수에 넣어 보라.
:::

:::proof
새 함수들이 대칭인 것은 식에서 바로 보인다. $n$이 자연수, $x_1, \dots, x_n \in X$, $c_1, \dots, c_n$이 실수라 하고 이중합이 $0$ 이상임을 보인다.

**(1).** [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (1)에 의해 $ak + k'$의 이중합은 $k$의 이중합의 $a$배와 $k'$의 이중합의 합이므로 $0$ 이상이다. 값이 모두 $0$인 함수는 양의 준정부호 커널이므로 $ak$와 $k + k'$이 모두 그러하다. 상수함수 $a$는 값이 늘 $\sqrt{a}$인 함수 $f$로 만든 $f(x)f(y)$이므로 양의 준정부호 커널의 (3)에 의해 그러하다.

**(2).** $k'$의 점 $x_1, \dots, x_n$에서의 커널 행렬 $B$는 양의 준정부호 커널의 (1)에 의해 대칭이고 양의 준정부호이다. [[spectral-theorem|실스펙트럼 정리]]의 (3)에 의해 $B = QDQ^T$인 직교행렬 $Q$와 $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이 있고 $\lambda_m$은 $B$의 고윳값이다. [[positive-definite-matrix|양의 정부호 행렬]]의 (3)의 (ii)에 의해 모든 $m$에서 $0 \le \lambda_m$이다. $Q$의 $(i, m)$ 성분을 $q_{i,m}$이라 하면 [[matrix-product|행렬의 곱]]의 성분의 식에서
$$
k'(x_i, x_j) = \sum_{m=1}^{n} \lambda_m q_{i,m} q_{j,m}
$$
이다. 이것을 넣고 합의 차례를 바꾸면([[double-sum-interchange|이중 합의 순서 바꾸기]])
$$
\begin{aligned}
&\sum_{i=1}^{n} \sum_{j=1}^{n} c_i c_j\, k(x_i, x_j) \\
&\qquad\qquad \cdot k'(x_i, x_j) \\
&\quad = \sum_{m=1}^{n} \lambda_m S_m, \\
&S_m = \sum_{i=1}^{n} \sum_{j=1}^{n} (c_i q_{i,m})(c_j q_{j,m}) \\
&\qquad\qquad \cdot k(x_i, x_j)
\end{aligned}
$$
이다. $S_m$은 계수 $c_1 q_{1,m}, \dots, c_n q_{n,m}$에 대한 $k$의 이중합이므로 $0$ 이상이고, 따라서 전체가 $0$ 이상이다.

거듭제곱은 $r$에 대한 귀납이다. $r = 0$이면 상수함수 $1$이므로 (1)이고, $k^{r+1}$은 $k^r$과 $k$의 곱이다.

**(3).** $f(x)f(y)$는 양의 준정부호 커널의 (3)에 의해 양의 준정부호 커널이고, 주어진 함수는 그것과 $k$의 곱이므로 (2)이다.

**(4).** 자연수 $N$마다 $k_N$의 이중합을 $s_N$이라 하면 $0 \le s_N$이다. 유한 합의 극한은 극한의 합이므로([[limit-of-sum-and-product|극한의 사칙연산]]의 (1), (5)) $(s_N)$은 $h$의 이중합으로 수렴하고, [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 그 값은 $0$ 이상이다. $h(x, y)$와 $h(y, x)$는 같은 수열의 극한이므로 $h$는 대칭이다.

**(5).** 자연수 $N$에 대하여 $(x, y)$에서의 값이
$$
k_N(x, y) = \sum_{r=0}^{N} \frac{k(x, y)^r}{r!}
$$
인 함수는 (1)과 (2)에 의해 양의 준정부호 커널이다. [[exponential-power-series|지수함수의 멱급수]]의 (1)에 의해 모든 $x, y$에서 $(k_N(x, y))$는 $\exp(k(x, y))$로 수렴하므로 (4)를 쓴다.

**(6).** $V$의 내적은 $V$ 위의 양의 준정부호 커널이고(양의 준정부호 커널의 (3)), (1)과 (2)에 의해 $(a + \langle x, y \rangle)^r$도 그러하다. [[norm-in-inner-product-space|내적공간의 노름]]의 (5)와 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해, $f(x) = \exp(-\lVert x \rVert^2 / (2\tau^2))$으로 두면
$$
\begin{aligned}
&\exp\Bigl(-\frac{\lVert x - y \rVert^2}{2\tau^2}\Bigr) \\
&\quad = f(x)\, \exp\Bigl(\frac{\langle x, y \rangle}{\tau^2}\Bigr) f(y)
\end{aligned}
$$
이다. $\langle x, y \rangle / \tau^2$은 (1), 그 지수함수는 (5), 전체는 (3)에 의해 양의 준정부호 커널이다.

지수함수의 값은 양수이다([[exponential-function|지수함수]]). $u = \lVert x - y \rVert^2 / (2\tau^2)$으로 두면 $0 \le u$이고, 지수함수의 덧셈 법칙의 (4)에 의해 $1 + u \le \exp(u)$이므로 $\exp(-u) = \exp(u)^{-1} \le (1 + u)^{-1} \le 1$이다. $x \ne y$이면 $0 < u$이므로 마지막 부등식에서 $\exp(-u) < 1$이고, $x = y$이면 $\exp(0) = 1$이다.
:::

## 예시와 반례

:::example[실수에서의 이차 다항식 커널]
$V = \mathbb{R}$, $a = 1$, $r = 2$이면
$$
(1 + xy)^2 = 1 + 2xy + x^2 y^2
$$
입니다. 이것은 $\varphi(x) = (1, \sqrt{2}\,x, x^2) \in \mathbb{R}^3$의 내적 $\langle \varphi(x), \varphi(y) \rangle$입니다. 다항식을 펼치지 않고 수 $1 + xy$를 제곱하기만 해도, 점을 $\mathbb{R}^3$으로 옮긴 뒤의 내적을 얻습니다.
:::

:::example[함께 포함하는 부분집합의 수]
$X$를 $\{1, \dots, N\}$의 부분집합 전체의 집합이라 하고, $A, B \in X$에 대하여 $k(A, B)$를 $A \cap B$의 원소의 개수라 합시다. 이것은 $i \in A$일 때 $1$, 아닐 때 $0$인 벡터의 내적이므로 양의 준정부호 커널입니다. (1)과 (5)에 의해 $\exp(k(A, B) \ln 2) = 2^{k(A, B)}$도 양의 준정부호 커널입니다. 이 값은 $A$와 $B$가 함께 포함하는 집합의 개수, 곧 $A \cap B$의 부분집합의 개수입니다.
:::

:::counterexample[음수를 더한 내적]
$\mathbb{R}$에서 $xy - 1$은 $x = y = 0$일 때 값이 $-1$입니다. 양의 준정부호 커널의 (2)에 의해 $x = y$인 곳의 값은 $0$ 이상이어야 하므로 이것은 양의 준정부호 커널이 아닙니다. (6)에서 $a \ge 0$을 뺄 수 없고, (1)에서 두 커널의 차는 커널이 아닐 수 있습니다.
:::

:::counterexample[부호를 바꾼 지수]
$\mathbb{R}$에서 $h(x, y) = \exp((x - y)^2)$은 대칭이고 값이 모두 양수입니다. 그러나 $h(0, 0) = h(1, 1) = 1$이고 $h(0, 1) = \exp(1)$은 $1$보다 크므로 $h(0, 1)^2 \le h(0, 0) h(1, 1)$이 깨집니다. $\mathbb{R}$ 위의 가우스 커널의 지수에서 음의 부호를 떼면 커널이 아닙니다.
:::

## 확인 질문

:::check[$|x| < 1$인 실수 $x$ 전체의 집합에서 $(x, y)$에서의 값이 $1/(1 - xy)$인 함수는 양의 준정부호 커널인가?]
그렇습니다. $|xy| < 1$이므로 등비급수의 합 공식([[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (13))에 의해 $1/(1 - xy)$는 부분합 $\sum_{r=0}^{N} (xy)^r$의 극한입니다. $xy$는 양의 준정부호 커널이므로 (1)과 (2)에 의해 부분합이 양의 준정부호 커널이고, (4)에 의해 극한도 그렇습니다.
:::

:::check[$\exp(-xy)$는 $\mathbb{R}$ 위의 양의 준정부호 커널인가? $\exp(xy) + \exp(-xy)$는 어떤가?]
앞의 것은 아닙니다. $x = 0$, $y = 1$이면 $\exp(0) = 1$의 제곱이 $\exp(0)\exp(-1)$보다 큽니다. 뒤의 것은 그렇습니다. [[exponential-power-series|지수함수의 멱급수]]에서 홀수 번째 항이 서로 지워지므로, $r \le N$인 짝수 $r$에 대한 $2(xy)^r / r!$의 합의 극한입니다. 이 합은 (1)과 (2)에 의해 양의 준정부호 커널이고 (4)를 쓰면 됩니다.
:::
