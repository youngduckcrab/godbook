---
title: 행렬 로그의 급수
title_en: The Series for the Matrix Logarithm
aliases: [행렬 로그 급수, 멱영행렬의 로그, exp(log(I + B)) = I + B, matrix logarithm series]
kind: theorem
field: linear-algebra
msc: ["15A16", "22E15"]
level: undergrad
summary: 정사각행렬 B 의 프로베니우스 노름이 1 보다 작거나 B 가 멱영이면 급수 B − B²/2 + B³/3 − ⋯ 은 수렴하고 그 합의 행렬 지수는 I + B 이다. B 의 노름이 1/6 이하이면 이 합은 I + B 의 국소 로그이다.
requires: [absolute-value, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, series-indexed-from-zero, complex-series, power-series, radius-of-convergence, termwise-differentiation-of-power-series, logarithm-power-series, natural-logarithm, interval, derivative-of-complex-valued-function, harmonic-series-diverges, matrix-exponential, matrix-space-metric, complex-matrix-exponential-laws, exponential-estimates, local-matrix-logarithm]
proof: full
sources:
  - ref: hall-groups-and-representations
    loc: "Chapter 3 Lie Algebras and the Exponential Mapping, 3절 The Matrix Logarithm, Theorem 3.6 과 증명 (p.32–33), Proposition 3.7 과 증명 (p.33); 2절 Computing the Exponential of a Matrix, 2.2소절 (p.30); 10절 Exercises, Exercise 4 (p.51), Exercise 17 (p.52)"
    checked: original
    note: "출처 Theorem 3.6 은 연산자 노름으로 ‖A − I‖ < 1 일 때 급수로 정한 log A 가 연속이고 e^{log A} = A 라고 진술한다. 증명은 A 가 대각화 가능하면 고윳값마다 수의 등식을 쓰고, 아니면 A 로 수렴하는 대각화 가능한 행렬의 수열을 잡아 극한으로 넘어간다(그런 수열은 Exercise 4 의 것이다). 이 항목은 행렬의 수열을 잡지 않고, tB 의 급수의 합을 Λ(t) 라 할 때 exp(−Λ(t))(I + tB) 의 도함수가 영행렬임을 보인다. 출처 Proposition 3.7 은 ‖B‖ < 1/2 에서 ‖log(I + B) − B‖ ≤ c‖B‖² 인 상수 c 가 있다고 진술한다. 이 항목의 (1)의 둘째 부등식이 상수를 밝힌 꼴이다. 출처 Exercise 17 은 하이젠베르크 군의 리 대수에서 그 군으로 가는 지수사상이 일대일이고 위로의 사상임을 보이라 한다. 예시 '대각성분이 1인 3 × 3 위삼각행렬의 로그'는 그 가운데 위로의 사상이라는 부분과 같은 계산이다. 2.2소절은 거꾸로 대각성분이 0 인 3 × 3 위삼각행렬의 지수를 계산한다."
  - ref: etingof-lie-groups
    loc: "6.1절 First examples of classical groups, log(A) 를 정하는 급수와 성질 (1) (p.36)"
    checked: original
    note: "출처는 log(A) = −Σ_{n≥1} (1 − A)^n/n 이 1 − A 의 스펙트럼 반지름이 1 보다 작을 때 정해진다고 적고, exp 와 서로 역이라는 것을 증명 없이 성질로 적는다. 반례 '노름이 1 이상이지만 급수가 수렴하는 예'는 노름 조건이 스펙트럼 반지름 조건보다 강하다는 것의 한 예이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이다. 행렬과 $M_{n \times n}(F)$, 영행렬 $O$, 단위행렬 $I_n$, 복소수로 옮긴 행렬 $\iota(B)$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 가역과 역행렬은 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 것이다. 노름 $\lVert \cdot \rVert_F$는 [[matrix-space-metric|행렬 공간의 노름과 거리]], 거듭제곱과 행렬 지수 $\exp$는 [[matrix-exponential|행렬 지수]], 행렬의 급수와 그 합은 [[exponential-estimates|행렬 지수의 어림]], 국소 로그 $\mathsf{L}_n$은 [[local-matrix-logarithm|단위행렬 근처의 국소 로그]]의 것이다. $k \ge 1$에서 정해진 행렬 $D_k$의 급수 $\sum_{k=1}^{\infty} D_k$는 $D_0 = O$로 둔 급수 $\sum_{k=0}^{\infty} D_k$이다.

$B \in M_{n \times n}(F)$가 다음 둘 가운데 적어도 하나를 만족한다고 하자.

- (가) $\lVert B \rVert_F < 1$이다.
- (나) $B^p = O$인 자연수 $p$가 있다.

그러면 다음이 성립한다.

1. (수렴과 어림) 행렬의 급수
   $$
   S = \sum_{k=1}^{\infty} \frac{(-1)^{k+1}}{k}B^k
   $$
   은 수렴한다. (가)이면 $b = \lVert B \rVert_F$에 대하여
   $$
   \begin{aligned}
   \lVert S \rVert_F &\le \frac{b}{1 - b}, \\
   \lVert S - B \rVert_F &\le \frac{b^2}{2(1 - b)}
   \end{aligned}
   $$
   이다. $B^p = O$이면 $S = \sum_{k=1}^{p-1} \frac{(-1)^{k+1}}{k}B^k$이고($p = 1$이면 $S = O$) $S^p = O$이다.
2. (행렬 지수의 역) $\exp(S) = I_n + B$이다. 특히 $I_n + B$는 가역이다.
3. (국소 로그) $\lVert B \rVert_F \le \frac{1}{6}$이면 $S = \mathsf{L}_n(I_n + B)$이다.
4. (교환과 켤레)
   - (i) $C \in M_{n \times n}(F)$이고 $BC = CB$이면 $SC = CS$이다.
   - (ii) $Q \in M_{n \times n}(F)$가 가역이면, $B$ 대신 $QBQ^{-1}$로 쓴 급수도 수렴하고 그 합은 $QSQ^{-1}$이다.
   - (iii) $F = \mathbb{R}$이면, $B$ 대신 $\iota(B)$로 쓴 급수의 합은 $\iota(S)$이다.
5. (크기가 $1$인 실행렬) $n = 1$, $F = \mathbb{R}$, $B = (b)$이고 $|b| < 1$이면 $S = (\ln(1 + b))$이다. $\ln$은 [[natural-logarithm|자연로그]]이다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$ and let $n$ be a natural number. Matrices and $M_{n \times n}(F)$, the zero matrix $O$, the identity matrix $I_n$ and the matrix $\iota(B)$ carried to the complex numbers are those of the entry on matrices over a ring, and invertibility and inverses those of the entry on invertible matrices over a field. The norm $\lVert \cdot \rVert_F$ is that of the entry on the metric on spaces of matrices, powers and the matrix exponential $\exp$ those of the entry on the matrix exponential, series of matrices and their sums those of the entry on estimates for the matrix exponential, and the local logarithm $\mathsf{L}_n$ that of the entry on the local matrix logarithm. For matrices $D_k$ given for $k \ge 1$, the series $\sum_{k=1}^{\infty} D_k$ means the series $\sum_{k=0}^{\infty} D_k$ with $D_0 = O$.

Suppose that $B \in M_{n \times n}(F)$ satisfies at least one of the following.

- (a) $\lVert B \rVert_F < 1$.
- (b) There is a natural number $p$ with $B^p = O$.

Then the following hold.

1. (Convergence and estimates) The series of matrices
   $$
   S = \sum_{k=1}^{\infty} \frac{(-1)^{k+1}}{k}B^k
   $$
   converges. In case (a), with $b = \lVert B \rVert_F$,
   $$
   \begin{aligned}
   \lVert S \rVert_F &\le \frac{b}{1 - b}, \\
   \lVert S - B \rVert_F &\le \frac{b^2}{2(1 - b)}.
   \end{aligned}
   $$
   If $B^p = O$, then $S = \sum_{k=1}^{p-1} \frac{(-1)^{k+1}}{k}B^k$ (so $S = O$ if $p = 1$) and $S^p = O$.
2. (Inverse of the matrix exponential) $\exp(S) = I_n + B$. In particular $I_n + B$ is invertible.
3. (Local logarithm) If $\lVert B \rVert_F \le \frac{1}{6}$, then $S = \mathsf{L}_n(I_n + B)$.
4. (Commuting and conjugation)
   - (i) If $C \in M_{n \times n}(F)$ and $BC = CB$, then $SC = CS$.
   - (ii) If $Q \in M_{n \times n}(F)$ is invertible, then the series written with $QBQ^{-1}$ in place of $B$ also converges, and its sum is $QSQ^{-1}$.
   - (iii) If $F = \mathbb{R}$, then the sum of the series written with $\iota(B)$ in place of $B$ is $\iota(S)$.
5. (Real matrices of size $1$) If $n = 1$, $F = \mathbb{R}$, $B = (b)$ and $|b| < 1$, then $S = (\ln(1 + b))$, where $\ln$ is the natural logarithm.
:::

## 직관

수의 로그는 $\ln(1 + b) = b - \frac{b^2}{2} + \frac{b^3}{3} - \cdots$이라는 급수로 계산할 수 있습니다. $b$의 자리에 행렬 $B$를 넣어도 식은 뜻이 있고, $B$ 하나의 거듭제곱끼리는 곱의 순서를 바꿀 수 있으니 수처럼 행동하리라고 기대할 수 있습니다. 요리법에서 재료 하나만 바꾸어도 순서가 그대로 통하는 경우와 비슷합니다. (2)가 그 기대가 맞다는 말입니다.

증명은 한꺼번에 $B$까지 가지 않고 $tB$로 천천히 갑니다. $tB$로 쓴 급수의 합을 $\Lambda(t)$라 하면 $\exp(\Lambda(t))$와 $I_n + tB$는 $t = 0$에서 같습니다. $\exp(-\Lambda(t))(I_n + tB)$가 $t$에 따라 변하지 않는다는 것을 도함수로 확인하면, $t = 1$에서도 단위행렬이므로 두 행렬이 같습니다. 도함수를 계산할 때 $\Lambda(s)$와 $\Lambda(t)$를 바꾸어 곱할 수 있다는 것을 씁니다. 둘 다 $B$의 거듭제곱으로 만든 것이어서 그럴 수 있습니다.

멱영행렬이면 급수가 유한 합으로 끝나므로 노름이 아무리 커도 됩니다. 그래서 가정 (가)와 (나)를 나누어 적었습니다.

## 증명

:::idea
$tB$로 쓴 급수의 합 $\Lambda(t)$를 성분마다 멱급수로 보아 미분하고, $\exp(-\Lambda(t))(I_n + tB)$의 도함수가 영행렬임을 보인다.
:::

:::hint
$\Lambda'(t) = BN(t)$이고 $N(t) = \sum_{k=0}^{\infty} (-t)^kB^k$는 $I_n + tB$의 역행렬이다.
:::

:::hint
$\Lambda(s)$와 $\Lambda(t)$는 교환하므로 $\exp(-\Lambda(s)) = \exp(-\Lambda(t))\exp(-(\Lambda(s) - \Lambda(t)))$이다. 오른쪽 인수를 행렬 지수의 어림의 (3)으로 어림한다.
:::

:::proof
**(1)** $k \ge 1$이면 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (2)에 의해 $\lVert B^k \rVert_F \le b^k$이다. (가)이면 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (13)에 의해 $b^k$의 급수가 수렴하므로, [[exponential-estimates|행렬 지수의 어림]]의 (1)에 의해 급수는 수렴하고
$$
\begin{aligned}
\lVert S \rVert_F &\le \sum_{k=1}^{\infty} b^k = \frac{b}{1 - b}, \\
\lVert S - B \rVert_F &\le \sum_{k=2}^{\infty} \frac{b^k}{k} \\
&\le \frac{1}{2}\sum_{k=2}^{\infty} b^k = \frac{b^2}{2(1 - b)}
\end{aligned}
$$
이다. $B^p = O$이면 $k \ge p$인 항이 모두 $O$이므로 급수는 수렴하고 합은 적은 유한 합이다. $p \ge 2$이면 이 유한 합은 $B$의 거듭제곱의 일차결합 $P$에 대하여 $S = BP = PB$ 꼴이므로 $S^p = B^pP^p = O$이고, $p = 1$이면 $S = O$이다.

**(4)** (i) $BC = CB$이면 [[matrix-exponential|행렬 지수]]의 (1)의 (iii)에 의해 모든 $k$에서 $B^kC = CB^k$이다. $SC$의 성분은 $S$의 성분에 $C$의 성분을 곱한 것의 유한 합이므로, 수렴하는 급수의 선형성(0부터 번호가 붙은 수열의 합의 (9), [[complex-series|복소 급수]]의 (5))에 의해 $SC = \sum_{k=1}^{\infty} \frac{(-1)^{k+1}}{k}B^kC$이다. $CS$도 같은 방법으로 $\sum_{k=1}^{\infty} \frac{(-1)^{k+1}}{k}CB^k$이므로 $SC = CS$이다. (ii)는 행렬 지수의 (1)의 (iv)의 $(QBQ^{-1})^k = QB^kQ^{-1}$과 같은 선형성에서, (iii)은 행렬 지수의 (1)의 (v)와 복소 급수의 (3)에서 나온다.

**(2)** (가)이면 $R = \frac{2}{1 + b}$, (가)가 아니고 (나)이면 $R = 2$라 하고 $J = (-R, R)$이라 하자. $R > 1$이고, (가)이면 $Rb < 1$이다. 따라서 $t \in J$이면 $tB$도 (가)나 (나)를 만족한다. $B$ 대신 $tB$로 쓴 급수의 합을 $\Lambda(t)$라 하자. $\Lambda(0) = O$이고 $\Lambda(1) = S$이다.

**$\Lambda$의 미분.** 성분의 자리 $(j, l)$을 고정하고 $c_0 = 0$, $k \ge 1$에서 $c_k = \frac{(-1)^{k+1}}{k}(B^k)_{j,l}$이라 하면, 모든 $t \in J$에서 $\Lambda(t)_{j,l} = \sum_{k=0}^{\infty} c_kt^k$이다. $F = \mathbb{R}$이면 이것은 $|t| < R$인 모든 점에서 수렴하는 [[power-series|멱급수]]이므로, [[radius-of-convergence|수렴 반지름]]의 (6)의 (ii)에 의해 이 멱급수는 모든 실수에서 수렴하거나 수렴 반지름이 $R$ 이상이다. 따라서 [[termwise-differentiation-of-power-series|멱급수의 항별 미분]]의 (2)에 의해 이 함수는 $J$에서 미분가능하고 도함수는 $\sum_{k=0}^{\infty} (k + 1)c_{k+1}t^k$이며, $(k + 1)c_{k+1} = (-1)^k(B^{k+1})_{j,l}$이다. $F = \mathbb{C}$이면 복소 급수의 (2)에 의해 실수부와 허수부에 같은 말을 할 수 있다. $t \in J$에 대하여
$$
N(t) = \sum_{k=0}^{\infty} (-t)^kB^k
$$
이라 하자. (가)이면 $k \ge 1$에서 $\lVert (-t)^kB^k \rVert_F \le (|t|b)^k$이고 $|t|b < 1$이므로, (나)이면 유한 개의 항만 $O$가 아닐 수 있으므로 이 급수는 수렴한다. (4)의 (i)의 선형성으로 $\Lambda'(t) = BN(t)$이다.

$K$가 자연수일 때 $N_K = \sum_{k=0}^{K} (-tB)^k$이라 하면 $N_K(I_n + tB) = I_n - (-tB)^{K+1}$이다. $N(t)$의 급수가 수렴하므로 그 항 $(-tB)^{K+1}$의 성분은 $K$가 커질 때 $0$으로 수렴한다. 성분마다 극한을 취하면
$$
N(t)(I_n + tB) = I_n
$$
이다.

**교환.** $B$는 $tB$와 교환하므로 (4)의 (i)에 의해 $\Lambda(t)B = B\Lambda(t)$이다. 따라서 $s \in J$이면 $sB$가 $\Lambda(t)$와 교환하고, 다시 (4)의 (i)에 의해 $\Lambda(s)\Lambda(t) = \Lambda(t)\Lambda(s)$이다.

**$\exp(-\Lambda)$의 미분.** $t \in J$를 고정하고 $D = \Lambda'(t)$, $L = \lVert D \rVert_F + 1$, $H = \Lambda(s) - \Lambda(t)$라 하자. $0 < \varepsilon \le 1$이라 하자. [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (5)의 (iv)에 의해 $\delta > 0$이 있어 $|s - t| < \delta$인 $s \in J$에서
$$
\lVert H - (s - t)D \rVert_F \le \varepsilon|s - t|
$$
이고, 따라서 $\lVert H \rVert_F \le L|s - t|$이다. $|s - t| \le \frac{1}{2L}$이기도 하면 $\lVert H \rVert_F \le \frac{1}{2}$이므로, 행렬 지수의 어림의 (3)과 (5)에 의해
$$
\begin{aligned}
&\lVert \exp(-H) - I_n + H \rVert_F \\
&\quad \le \tfrac{1}{2}\lVert H \rVert_F^2\exp\bigl(\tfrac{1}{2}\bigr) \\
&\quad \le \lVert H \rVert_F^2 \le L^2|s - t|^2
\end{aligned}
$$
이다. $-\Lambda(t)$와 $-H$는 교환하므로 복소 행렬 지수의 법칙의 (1)에 의해 $\exp(-\Lambda(s)) = \exp(-\Lambda(t))\exp(-H)$이다. $c = \lVert \exp(-\Lambda(t)) \rVert_F$라 하면
$$
\begin{aligned}
&\lVert \exp(-\Lambda(s)) - \exp(-\Lambda(t)) \\
&\qquad + (s - t)\exp(-\Lambda(t))D \rVert_F \\
&\quad \le c\,\lVert \exp(-H) - I_n \\
&\qquad\qquad + (s - t)D \rVert_F \\
&\quad \le c\,(\varepsilon + L^2|s - t|)|s - t|
\end{aligned}
$$
이다. $|s - t| \le \varepsilon L^{-2}$이기도 하면 이것은 $2c\varepsilon|s - t|$ 이하이다. $\varepsilon$은 얼마든지 작게 잡을 수 있으므로 같은 (5)의 (iv)에 의해 $t$에서의 값이 $\exp(-\Lambda(t))$인 함수는 미분가능하고 미분계수는 $-\exp(-\Lambda(t))\Lambda'(t)$이다.

**마무리.** $\Phi(t) = \exp(-\Lambda(t))(I_n + tB)$라 하자. 복소 행렬 지수의 법칙의 (5)의 (ii)와 $\Lambda'(t) = BN(t)$, $N(t)(I_n + tB) = I_n$에 의해
$$
\begin{aligned}
&\Phi'(t) \\
&\quad = -\exp(-\Lambda(t))BN(t)(I_n + tB) \\
&\qquad\quad + \exp(-\Lambda(t))B \\
&\quad = O
\end{aligned}
$$
이다. 같은 (5)의 (iii)에 의해 $\Phi$는 $J$에서 상수함수이고 $\Phi(0) = \exp(O)I_n = I_n$이다. $1 \in J$이므로 $\exp(-S)(I_n + B) = I_n$이고, 왼쪽에 $\exp(S)$를 곱하면 $I_n + B = \exp(S)$이다. $\exp(S)$는 가역이다.

**(3)** (1)에 의해 $\lVert S \rVert_F \le \frac{1/6}{5/6} = \frac{1}{5} \le \frac{1}{3}$이고 (2)에 의해 $\exp(S) = I_n + B$이다. [[local-matrix-logarithm|단위행렬 근처의 국소 로그]]의 (1)의 유일성에 의해 $S = \mathsf{L}_n(I_n + B)$이다.

**(5)** $B^k = (b^k)$이므로 [[logarithm-power-series|로그함수의 멱급수]]의 (1)이다.
:::

## 예시와 반례

:::example[대각성분이 1인 3 × 3 위삼각행렬의 로그]
$a, b, c \in \mathbb{R}$이고
$$
A = \begin{pmatrix} 1 & a & b \\ 0 & 1 & c \\ 0 & 0 & 1 \end{pmatrix}
$$
이라 합시다. $B = A - I_3$이면 $B^2$은 $(1, 3)$ 성분만 $ac$이고 나머지가 $0$이며 $B^3 = O$입니다. 따라서 (나)를 쓸 수 있고
$$
\begin{aligned}
S &= B - \tfrac{1}{2}B^2 \\
&= \begin{pmatrix} 0 & a & b - \frac{1}{2}ac \\ 0 & 0 & c \\ 0 & 0 & 0 \end{pmatrix}
\end{aligned}
$$
입니다. 검산해 보면 $S^2 = B^2$이고 $S^3 = O$이므로 $\exp(S) = I_3 + S + \frac{1}{2}S^2 = I_3 + B = A$입니다. $a$, $b$, $c$가 아무리 커도 됩니다.
:::

:::counterexample[노름이 1인 경계의 예]
(가)를 $\lVert B \rVert_F \le 1$로 바꾸면 틀립니다. $n = 1$, $B = (-1)$이면 급수의 항은 $-\frac{1}{k}$이고, 이 급수는 [[harmonic-series-diverges|조화급수의 발산]]에 의해 수렴하지 않습니다. $I_1 + B = (0)$은 가역이 아니므로 어떤 행렬의 지수도 아닙니다.
:::

:::counterexample[노름이 1 이상이지만 급수가 수렴하는 예]
(가)와 (나)는 급수가 수렴하기 위한 필요조건이 아닙니다. $n = 5$, $B = \frac{1}{2}I_5$이면 $\lVert B \rVert_F = \frac{1}{2}\sqrt{5} > 1$이고 $B$는 멱영이 아니지만, $B^k = 2^{-k}I_5$이므로 급수는 $\ln\frac{3}{2}\cdot I_5$로 수렴합니다. 그 지수는 $\frac{3}{2}I_5 = I_5 + B$입니다.
:::

## 확인 질문

:::check[$B^2 = O$이면 $S$는 무엇인가?]
$S = B$입니다. (1)에서 $p = 2$로 두면 $k = 1$인 항만 남습니다. (2)는 $\exp(B) = I_n + B$라는 등식이 됩니다.
:::

:::check[$F = \mathbb{C}$일 때 $\exp(X) = I_n + B$인 $X$는 $S$ 하나뿐인가?]
아닙니다. $2\pi i\,I_n$은 모든 행렬과 교환하고 그 지수가 $I_n$이므로 $\exp(S + 2\pi i\,I_n) = \exp(S)$입니다. (3)이 말하는 유일성은 노름이 $\frac{1}{3}$ 이하인 행렬 가운데서의 것입니다.
:::
