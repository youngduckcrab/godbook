---
title: 선형함수의 라데마허 복잡도
title_en: Rademacher Complexity of Classes of Linear Functions
aliases: [노름이 제한된 선형함수류, norm-constrained linear class, Rademacher complexity of the Euclidean ball, Rademacher complexity of the l1 ball]
kind: theorem
field: optimization
msc: ["68Q32", "68T05", "60E15"]
level: undergrad
summary: 벡터의 노름을 제한한 선형함수들의 라데마허 복잡도를 점들의 크기로 막는다. 유클리드 노름을 제한하면 한계에 차원이 나오지 않고 표본의 길이의 제곱근에 반비례한다. 좌표의 절댓값의 합을 제한하면 점의 가장 큰 좌표만 중요하고 차원은 로그의 제곱근으로만 나온다.
requires: [rademacher-complexity, finite-class-rademacher-bound, supervised-learning-problem, inner-product-space, norm-in-inner-product-space, cauchy-schwarz-inequality, jensen-inequality, convex-function, linearity-of-expectation, upper-bound-and-supremum, sum-over-a-finite-set, absolute-value, standard-inner-product, natural-logarithm, laws-of-logarithm, maximum-of-finite-set, orthonormal-list]
proof: full
sources:
  - ref: ma-machine-learning-theory-notes
    loc: "5.2.1 Linear models with weights bounded in ℓ2 norm, Theorem 5.5 와 증명 pp.50–51, Remark 5.6 p.51, 5.2.2 Linear models with weights bounded in ℓ1 norm, Theorem 5.7 과 증명 pp.51–53, 5.2.3 Comparing the bounds for different H p.53"
    checked: original
    note: "(1)과 (3)은 Theorem 5.5 와 5.7 의 경험 라데마허 복잡도의 부등식이고, 제곱의 평균으로 누르는 증명도 같다. 출처의 공간은 ℝᵈ 이고 여기서는 (1)을 아무 내적공간에서 말한다. 출처의 (5.17)은 점의 노름의 제곱의 기댓값만 막혀 있으면 되지만, (2)는 노름이 R 이하라고 가정한다. Remark 5.6 은 자료를 상수배하면 한계도 그만큼 바뀐다고 적는다. 5.2.3 은 두 한계를 좌표가 1 과 −1 에 가까운 점에서 견주며, 예시 '두 자의 비교'와 이어진다."
  - ref: liang-statistical-learning-theory
    loc: "3.12 Norm-constrained hypothesis classes (Lecture 7), Theorem 11 pp.82–83, Theorem 12 p.83, 두 한계를 견주는 설명 p.84"
    checked: original
    note: "두 한계를 기댓값을 취한 꼴로 적는다. 좌표의 절댓값의 합을 제한한 집합을 꼭짓점 2d 개의 볼록 껍질로 보고 유한한 함수류의 한계를 쓰는 길이 Theorem 12 의 증명이다. p.84 는 0 이 아닌 성분이 적은 벡터에서는 절댓값의 합을 제한하는 쪽의 한계가 작다고 설명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $B \ge 0$, $R \ge 0$은 실수이다. 라데마허 복잡도 $\mathfrak{R}(A)$, 경험 라데마허 복잡도 $\mathfrak{R}_u(F)$, $\mathfrak{R}_{\mu, n}(F)$는 [[rademacher-complexity|라데마허 복잡도]]의 것이고, 자료분포와 그 표본공간은 [[supervised-learning-problem|학습 문제와 위험]]의 것이다. 다음이 성립한다.

1. (노름을 제한한 함수) $V$가 실수 위의 [[inner-product-space|내적공간]]이고 $u = (x_1, \dots, x_n) \in V^n$이며, $F_B$를 $\lVert w \rVert \le B$인 $w \in V$마다 $x$에서의 값이 $\langle w, x \rangle$인 함수를 모은 집합이라 하자. $F_B(u)$는 유계이고
   $$
   \begin{aligned}
   &\mathfrak{R}_u(F_B) \\
   &\quad = \frac{B}{n} \cdot \frac{1}{2^n}\sum_{\sigma \in \{-1, 1\}^n} \Bigl\lVert \sum_{i=1}^{n} \sigma_ix_i \Bigr\rVert \\
   &\quad \le \frac{B}{n}\sqrt{\sum_{i=1}^{n} \lVert x_i \rVert^2}
   \end{aligned}
   $$
   이다. 특히 모든 $i$에서 $\lVert x_i \rVert \le R$이면 $\mathfrak{R}_u(F_B) \le BR/\sqrt{n}$이다.
2. (자료분포에서) $V$와 $B$가 (1)과 같고, $Y$가 공집합이 아닌 집합, $\mu$가 $V \times Y$ 위의 자료분포, $T$가 그 표본공간이며 모든 $(x, y) \in T$에서 $\lVert x \rVert \le R$이라 하자. $\lVert w \rVert \le B$인 $w \in V$마다 $(x, y)$에서의 값이 $\langle w, x \rangle$인 함수를 모은 집합을 $F$라 하면
   $$
   \mathfrak{R}_{\mu, n}(F) \le \frac{BR}{\sqrt{n}}
   $$
   이다.
3. (좌표의 절댓값의 합을 제한한 함수) $d$가 자연수이고 $\mathbb{R}^d$에 [[standard-inner-product|표준내적]]을 주자. $u = (x_1, \dots, x_n) \in (\mathbb{R}^d)^n$이고 모든 $x_i$의 모든 좌표의 절댓값이 $R$ 이하라 하자. $|w_1| + \cdots + |w_d| \le B$인 $w \in \mathbb{R}^d$마다 $x$에서의 값이 $\langle w, x \rangle$인 함수를 모은 집합을 $F$라 하면 $F(u)$는 유계이고
   $$
   \mathfrak{R}_u(F) \le BR\sqrt{\frac{2\ln(2d)}{n}}
   $$
   이다.
:::

:::english
Let $n$ be a natural number and let $B \ge 0$, $R \ge 0$ be real numbers. The Rademacher complexities $\mathfrak{R}(A)$, $\mathfrak{R}_u(F)$ and $\mathfrak{R}_{\mu, n}(F)$ are as in the entry on Rademacher complexity, and data distributions and their sample spaces are as in the entry on supervised learning problems. The following hold.

1. (Functions of bounded norm) Let $V$ be a real inner product space and $u = (x_1, \dots, x_n) \in V^n$, and let $F_B$ be the set of the functions with value $\langle w, x \rangle$ at $x$, for $w \in V$ with $\lVert w \rVert \le B$. Then $F_B(u)$ is bounded and
   $$
   \begin{aligned}
   &\mathfrak{R}_u(F_B) \\
   &\quad = \frac{B}{n} \cdot \frac{1}{2^n}\sum_{\sigma \in \{-1, 1\}^n} \Bigl\lVert \sum_{i=1}^{n} \sigma_ix_i \Bigr\rVert \\
   &\quad \le \frac{B}{n}\sqrt{\sum_{i=1}^{n} \lVert x_i \rVert^2}.
   \end{aligned}
   $$
   In particular, if $\lVert x_i \rVert \le R$ for every $i$, then $\mathfrak{R}_u(F_B) \le BR/\sqrt{n}$.
2. (For a data distribution) Let $V$ and $B$ be as in (1), let $Y$ be a nonempty set, let $\mu$ be a data distribution on $V \times Y$ with sample space $T$, and suppose $\lVert x \rVert \le R$ for every $(x, y) \in T$. If $F$ is the set of the functions with value $\langle w, x \rangle$ at $(x, y)$, for $w \in V$ with $\lVert w \rVert \le B$, then
   $$
   \mathfrak{R}_{\mu, n}(F) \le \frac{BR}{\sqrt{n}}.
   $$
3. (Functions with bounded sum of absolute values of the coordinates) Let $d$ be a natural number and give $\mathbb{R}^d$ the standard inner product. Let $u = (x_1, \dots, x_n) \in (\mathbb{R}^d)^n$, where every coordinate of every $x_i$ has absolute value at most $R$. If $F$ is the set of the functions with value $\langle w, x \rangle$ at $x$, for $w \in \mathbb{R}^d$ with $|w_1| + \cdots + |w_d| \le B$, then $F(u)$ is bounded and
   $$
   \mathfrak{R}_u(F) \le BR\sqrt{\frac{2\ln(2d)}{n}}.
   $$
:::

## 직관

노름이 $B$ 이하인 벡터 가운데 부호 $\sigma_i$를 가장 잘 흉내 내는 $w$는 $\sum_i \sigma_ix_i$와 같은 방향의 벡터입니다. 그래서 복잡도는 "점 $x_i$에 제멋대로 부호를 붙여 더한 벡터가 평균 얼마나 긴가"라는 물음이 됩니다. 부호가 제멋대로이면 더한 것들이 서로 지워집니다. 길이 $1$인 벡터 $n$개를 더해도 평균 길이는 $n$이 아니라 많아야 $\sqrt{n}$이고, $n$으로 나누면 $1/\sqrt{n}$이 남습니다.

(1)에는 차원이 나오지 않습니다. 벡터가 들어 있는 공간이 천 차원이든 무한차원이든 점의 크기와 $w$의 크기만 묻습니다. 나눌 수 있는 방법의 수를 세는 VC 차원은 차원이 커지면 함께 커지지만, 여기서는 $w$의 크기를 묶어 둔 덕에 차원을 피합니다.

(3)은 크기를 재는 자를 바꾼 것입니다. 좌표의 절댓값의 합을 제한하면 가장 좋은 $w$는 좌표 하나에 모든 무게를 싣습니다. 고를 것이 부호까지 쳐서 $2d$가지뿐이므로 유한한 집합의 한계를 쓸 수 있고, 차원은 로그 안에만 들어갑니다. 좌표는 아주 많지만 정작 중요한 것은 몇 개뿐이라고 믿을 때 알맞은 자입니다.

## 증명

:::idea
$\lVert w \rVert \le B$인 $w$에 대한 $\langle w, v \rangle$의 최댓값은 $B\lVert v \rVert$이다. 평균을 제곱의 평균으로 누르면 서로 다른 번호의 곱 $\sigma_i\sigma_j$의 항은 평균이 $0$이라 사라진다. (3)에서는 최댓값이 벡터 $2d$개 가운데에서 나온다.
:::

:::hint
$v_\sigma = \sum_i \sigma_ix_i$라 하고 $\lVert v_\sigma \rVert^2$을 전개한 뒤, $\sigma$ 전체에 대하여 더해 봅시다.
:::

:::hint
(3)에서는 $\langle w, v \rangle \le (|w_1| + \cdots + |w_d|)\max_j |v_j|$이고, 등호가 좌표벡터의 배수에서 성립합니다.
:::

:::proof
**(1).** $\lVert w \rVert \le B$이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $|\langle w, x_i \rangle| \le B\lVert x_i \rVert$이므로 $F_B(u)$는 유계이다. $\sigma \in \{-1, 1\}^n$에 대하여 $v_\sigma = \sum_{i=1}^{n} \sigma_ix_i$라 하면 $\sum_i \sigma_i\langle w, x_i \rangle = \langle w, v_\sigma \rangle \le B\lVert v_\sigma \rVert$이다. $v_\sigma \ne 0_V$이면 $w = B\lVert v_\sigma \rVert^{-1}v_\sigma$에서, $v_\sigma = 0_V$이면 모든 $w$에서 등호가 성립한다. 따라서 상한은 $B\lVert v_\sigma \rVert$이고 첫 등식을 얻는다.

제곱함수는 볼록하므로([[convex-function|볼록함수]]의 (5)의 (iii)) [[jensen-inequality|옌센 부등식]]의 (2)에 의해 평균의 제곱은 제곱의 평균 이하이다. 곧
$$
\begin{aligned}
&\Bigl( \frac{1}{2^n}\sum_{\sigma} \lVert v_\sigma \rVert \Bigr)^2 \le \frac{1}{2^n}\sum_{\sigma} \lVert v_\sigma \rVert^2 \\
&\quad = \sum_{i=1}^{n}\sum_{j=1}^{n} \Bigl( \frac{1}{2^n}\sum_{\sigma} \sigma_i\sigma_j \Bigr)\langle x_i, x_j \rangle
\end{aligned}
$$
이다. $i = j$이면 괄호 안은 $1$이다. $i \ne j$이면 $i$번째 부호만 바꾸는 전단사가 $\sigma_i\sigma_j$의 부호를 바꾸므로 합은 자신의 $-1$배와 같고 $0$이다. 그러므로 오른쪽은 $\sum_i \lVert x_i \rVert^2$이고, 제곱근을 취하면 (1)의 부등식이다. 모든 $i$에서 $\lVert x_i \rVert \le R$이면 오른쪽은 $\tfrac{B}{n}\sqrt{nR^2} = BR/\sqrt{n}$ 이하이다.

**(2).** $(x, y) \in T$이고 $\lVert w \rVert \le B$이면 $-BR \le \langle w, x \rangle \le BR$이므로 $\mathfrak{R}_{\mu, n}(F)$가 정해진다. $s = ((x_1, y_1), \dots, (x_n, y_n)) \in T^n$이면 $F(s) = F_B((x_1, \dots, x_n))$이므로 (1)에 의해 $\mathfrak{R}_s(F) \le BR/\sqrt{n}$이다. 상수 이하인 확률변수의 기댓값은 그 상수 이하이다([[linearity-of-expectation|기댓값의 선형성]]의 (3)).

**(3).** $v \in \mathbb{R}^d$이고 $|w_1| + \cdots + |w_d| \le B$이면
$$
\begin{aligned}
\langle w, v \rangle &\le \sum_{j=1}^{d} |w_j|\,|v_j| \\
&\le B\max_{1 \le j \le d} |v_j|
\end{aligned}
$$
이다. $|v_j|$가 가장 큰 $j$를 잡고 $w$를 $j$번째 좌표가 $v_j \ge 0$이면 $B$, $v_j < 0$이면 $-B$이고 나머지 좌표가 $0$인 벡터라 하면 등호가 성립한다. $1 \le j \le d$와 $\tau \in \{1, -1\}$에 대하여 $a^{j, \tau} \in \mathbb{R}^n$을 $i$번째 성분이 $\tau B(x_i)_j$인 벡터라 하고, $A$를 이들 전체의 집합이라 하자. $\sigma \in \{-1, 1\}^n$이고 $v = \sum_i \sigma_ix_i$이면 $\langle \sigma, a^{j, \tau} \rangle = \tau Bv_j$이므로
$$
\begin{aligned}
\sup_{f \in F} \sum_{i=1}^{n} \sigma_if(x_i) &= B\max_{j} |v_j| \\
&= \max_{a \in A} \langle \sigma, a \rangle
\end{aligned}
$$
이고 $\mathfrak{R}_u(F) = \mathfrak{R}(A)$이다. $|f(x_i)| \le BR$이므로 $F(u)$는 유계이다. $A$의 원소는 많아야 $2d$개이고 노름이 $\sqrt{n}\,BR$ 이하이므로, [[finite-class-rademacher-bound|유한집합의 라데마허 복잡도]]의 (1)에 의해 $\mathfrak{R}(A) \le \tfrac{1}{n}\sqrt{n}\,BR\sqrt{2\ln(2d)}$이다.
:::

## 예시와 반례

:::example[서로 수직인 단위벡터]
$x_1, \dots, x_n$이 [[orthonormal-list|정규직교 열]]이면 어느 $\sigma$에서도 $\lVert \sum_i \sigma_ix_i \rVert = \sqrt{n}$입니다. 따라서 $\mathfrak{R}_u(F_B) = B/\sqrt{n}$이고 (1)의 모든 부등식이 등호입니다. (1)의 상수는 줄일 수 없습니다.
:::

:::example[같은 점이 두 번 나오면]
$n = 2$이고 $x_1 = x_2$가 단위벡터이면 $\sigma$ 네 개에서 노름은 $2, 0, 0, 2$이고 평균은 $1$입니다. $\mathfrak{R}_u(F_B) = \tfrac{B}{2}$이고 (1)의 한계는 $\tfrac{\sqrt{2}}{2}B \approx 0.707B$입니다. 등호가 늘 성립하는 것은 아닙니다.
:::

:::example[두 자의 비교]
$\mathbb{R}^d$의 점들의 좌표가 모두 $1$이나 $-1$이라 합시다. 유클리드 노름은 $\sqrt{d}$이므로 (1)의 한계는 $B\sqrt{d/n}$이고, (3)의 한계는 $B\sqrt{2\ln(2d)/n}$입니다. $d = 1000$, $n = 10000$, $B = 1$이면 각각 약 $0.316$과 $0.039$입니다. 다만 두 $B$는 서로 다른 자로 잰 크기입니다. 좌표 하나만 쓰는 $w$는 두 자로 잰 크기가 같지만, 모든 좌표가 같은 $w$는 절댓값의 합이 유클리드 노름의 $\sqrt{d}$배입니다.
:::

:::counterexample[벡터의 크기를 묶지 않으면]
$V = \mathbb{R}$이고 $x_1 = 1$, $n = 1$이라 합시다. $B$를 정하지 않고 모든 $w \in \mathbb{R}$를 허락하면 함숫값의 집합은 $\mathbb{R}$ 전체라 유계가 아니고, 라데마허 복잡도가 정의되지 않습니다. 복잡도를 막으려면 부호만 보지 말고 벡터의 크기를 함께 묶어야 합니다.
:::

## 확인 질문

:::check[점을 모두 두 배로 늘이고 $B$를 절반으로 줄이면 (1)의 두 쪽은 어떻게 됩니까?]
둘 다 그대로입니다. $\langle \tfrac{1}{2}w, 2x \rangle = \langle w, x \rangle$이므로 함숫값의 집합이 같고, 한계에도 $B$와 점의 크기가 곱으로만 들어갑니다.
:::

:::check[(3)에서 $d = 1$이면 (1)과 견주어 어느 한계가 작습니까?]
$d = 1$이면 두 함수류가 같고 (1)의 한계는 $BR/\sqrt{n}$, (3)의 한계는 $\sqrt{2\ln 2}\,BR/\sqrt{n} \approx 1.177BR/\sqrt{n}$입니다. 이때는 (1)이 조금 낫습니다.
:::
