---
title: 코사인 곱의 평균
title_en: Averages of Products of Cosines
aliases: [코사인 제곱의 곱의 평균, 크로네커 근사 정리의 보조정리, averages of trigonometric products, averages of cosine products along a rotation]
kind: lemma
field: number-theory
msc: ["11J71", "42A05"]
level: undergrad
summary: "코사인 제곱을 좌표마다 곱한 함수의 거듭제곱을 지수함수의 유한 합으로 펼친다. 1, θ₁, …, θₙ 이 유리수체 위에서 일차독립이면 q = 1, …, N 에서 잡은 평균은 상수항으로 가고, 오차는 출발점과 무관하게 상수를 N 으로 나눈 수 이하이다."
proof: full
requires: [set, finite-set, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, finite-sum-of-reals, rational-numbers-field, extension-field, span-and-independence-over-a-field, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-finite-sum, complex-exponential-function, addition-law-of-complex-exponential, cosine-and-sine, definition-of-pi, binomial-coefficient, binomial-theorem, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, product-of-finite-sums, central-binomial-coefficient-bounds, irrationality-of-square-root-of-nonsquare, equidistribution-of-irrational-rotations]
sources:
  - ref: isabelle-hol-plane-topology
    loc: "Kronecker_simult_aux1, Kronecker_Approximation_Theorem.thy:508; Kronecker_simult_aux3, Kronecker_Approximation_Theorem.thy:933"
    checked: original
    note: "지수함수의 유한 합에서 평균으로 계수를 꺼내는 생각이 같다. 출처는 1 에 지수함수들을 더한 함수의 거듭제곱을 쓰고 적분으로 평균을 잡는다. 이 항목은 코사인 제곱의 곱을 쓰고 정수 q 에서의 값의 평균을 잡으며, 진술과 계산은 이 사이트가 정했다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\theta = (\theta_1, \dots, \theta_n) \in \mathbb{R}^n$이다. 코사인은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]], $\exp$는 [[complex-exponential-function|복소 지수함수]], 이항계수 $C(m, k)$는 [[binomial-coefficient|이항계수]]의 것이다. $\mathbb{R}$를 $\mathbb{Q}$ 위의 벡터공간으로 보는 것은 [[extension-field|확대체]]의 (1)의 (i), 일차독립은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이다. 유한집합 위의 합과 곱은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]과 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이고, $j$는 $\{1, \dots, n\}$을 움직인다. $x \in \mathbb{R}^n$에 대하여
$$
P(x) = \prod_{j} \bigl(\cos(\pi x_j)\bigr)^2
$$
으로 둔다. 자연수 $K$에 대하여 모든 $j$에서 $|s_j| \le K$인 $s = (s_1, \dots, s_n) \in \mathbb{Z}^n$ 전체의 유한집합을 $S_K$라 하고, $s \in S_K$에 대하여
$$
c_K(s) = \prod_{j} \frac{C(2K, K + s_j)}{4^K}
$$
로 둔다.

1. (정수 계수로 확인하기) 열 $1, \theta_1, \dots, \theta_n$이 $\mathbb{Q}$ 위에서 일차독립인 것은 정확히, $0$이 아닌 모든 $m \in \mathbb{Z}^n$에서 $\sum_{j} m_j\theta_j$가 정수가 아닐 때이다.
2. (지수함수의 합) $K$가 자연수이면 모든 $s \in S_K$에서 $c_K(s) > 0$이고, 모든 $x \in \mathbb{R}^n$에서
   $$
   \begin{aligned}
   &P(x)^K = \sum_{s \in S_K} c_K(s) \\
   &\qquad \cdot \exp\Bigl(2\pi i \sum_{j} s_jx_j\Bigr)
   \end{aligned}
   $$
   이다. 특히 $\sum_{s \in S_K} c_K(s) = 1$이다.
3. (상수항의 크기) $K$가 자연수이면
   $$
   \begin{aligned}
   c_K(0) &= \Bigl(\frac{C(2K, K)}{4^K}\Bigr)^n \\
   &\ge \frac{1}{(2K)^n}
   \end{aligned}
   $$
   이다.
4. (평균) $1, \theta_1, \dots, \theta_n$이 $\mathbb{Q}$ 위에서 일차독립이고 $K$가 자연수라 하자. 그러면 실수 $E$가 있어, 모든 $\alpha \in \mathbb{R}^n$과 모든 자연수 $N$에서
   $$
   \begin{aligned}
   &\Bigl| \frac{1}{N} \sum_{q=1}^{N} P(q\theta - \alpha)^K - c_K(0) \Bigr| \\
   &\quad \le \frac{E}{N}
   \end{aligned}
   $$
   이다. $E$는 $\theta$와 $K$에만 기대고 $\alpha$와 $N$에는 기대지 않는다.
:::

:::english
Let $n$ be a natural number and $\theta = (\theta_1, \dots, \theta_n) \in \mathbb{R}^n$. The cosine, $\pi$, the complex exponential $\exp$ and the binomial coefficients $C(m, k)$ are as in the corresponding entries. $\mathbb{R}$ is regarded as a vector space over $\mathbb{Q}$, and linear independence is meant in that vector space. Sums and products over finite sets are as in the corresponding entries, and $j$ runs over $\{1, \dots, n\}$. For $x \in \mathbb{R}^n$ put
$$
P(x) = \prod_{j} \bigl(\cos(\pi x_j)\bigr)^2 .
$$
For a natural number $K$ let $S_K$ be the finite set of all $s = (s_1, \dots, s_n) \in \mathbb{Z}^n$ with $|s_j| \le K$ for every $j$, and for $s \in S_K$ put
$$
c_K(s) = \prod_{j} \frac{C(2K, K + s_j)}{4^K} .
$$

1. (Checking with integer coefficients) The sequence $1, \theta_1, \dots, \theta_n$ is linearly independent over $\mathbb{Q}$ if and only if $\sum_{j} m_j\theta_j$ is not an integer for any nonzero $m \in \mathbb{Z}^n$.
2. (A sum of exponentials) If $K$ is a natural number, then $c_K(s) > 0$ for every $s \in S_K$, and for every $x \in \mathbb{R}^n$
   $$
   \begin{aligned}
   &P(x)^K = \sum_{s \in S_K} c_K(s) \\
   &\qquad \cdot \exp\Bigl(2\pi i \sum_{j} s_jx_j\Bigr) .
   \end{aligned}
   $$
   In particular $\sum_{s \in S_K} c_K(s) = 1$.
3. (The size of the constant term) If $K$ is a natural number, then
   $$
   \begin{aligned}
   c_K(0) &= \Bigl(\frac{C(2K, K)}{4^K}\Bigr)^n \\
   &\ge \frac{1}{(2K)^n}
   \end{aligned} .
   $$
4. (Averages) Suppose that $1, \theta_1, \dots, \theta_n$ is linearly independent over $\mathbb{Q}$ and that $K$ is a natural number. Then there is a real number $E$ such that for all $\alpha \in \mathbb{R}^n$ and all natural numbers $N$
   $$
   \begin{aligned}
   &\Bigl| \frac{1}{N} \sum_{q=1}^{N} P(q\theta - \alpha)^K - c_K(0) \Bigr| \\
   &\quad \le \frac{E}{N}.
   \end{aligned}
   $$
   The number $E$ depends only on $\theta$ and $K$, not on $\alpha$ or $N$.
:::

## 직관

$(\cos(\pi t))^2$은 $t$가 정수일 때 $1$이고 정수에서 멀어질수록 작아집니다. 그래서 $P(x)$는 $x$의 모든 좌표가 정수에 가까울 때만 $1$에 가깝습니다. 거듭제곱 $P(x)^K$은 이 차이를 더 크게 벌립니다. $P(q\theta - \alpha)$가 큰 $q$를 찾으면 $q\theta$가 정수만큼의 차이를 빼고 $\alpha$에 가까운 $q$를 찾은 것입니다.

그런 $q$가 있는지는 평균으로 알아봅니다. $P^K$을 지수함수의 합으로 펼치면 $s \ne 0$인 항은 $q$가 움직일 때 원을 돌며 서로 지워지고, $s = 0$인 상수항만 남습니다. 지워지는 까닭은 $\sum_j s_j\theta_j$가 정수가 아니어서 회전이 멈춰 있지 않기 때문입니다. 이것이 일차독립이라는 가정의 쓰임입니다.

남은 상수항은 $K$가 커지면 작아지지만, (3)에 의해 $\frac{1}{(2K)^n}$보다는 작지 않습니다. 지수적으로 줄어드는 것보다 훨씬 느립니다.

## 증명

:::idea
$2\cos(\pi t) = \exp(\pi i t) + \exp(-\pi i t)$를 $2K$제곱하여 이항정리로 펼치고, 좌표마다 얻은 합을 곱합니다. 평균은 항마다 등비합의 어림을 씁니다.
:::

:::hint
$\exp\bigl(2\pi i\sum_j s_j(q\theta_j - \alpha_j)\bigr)$에서 $\alpha$가 있는 부분은 $q$에 기대지 않는 인수로 묶입니다. 그 절댓값은 얼마입니까?
:::

:::proof
**1의 증명.** 일차독립이라 하고 $m \in \mathbb{Z}^n$에서 $k = \sum_{j} m_j\theta_j$가 정수라 하자. $-k + \sum_{j} m_j\theta_j = 0$이고 계수가 모두 유리수이므로 $m = 0$이다. 거꾸로 오른쪽 조건이 성립한다고 하고, 유리수 $r_0, r_1, \dots, r_n$에 대하여 $r_0 + \sum_{j} r_j\theta_j = 0$이라 하자. [[rational-numbers-field|유리수체]]의 (3)에 의해 $dr_0, \dots, dr_n$이 모두 정수인 자연수 $d$가 있다. $m_j = dr_j$로 두면 $\sum_{j} m_j\theta_j = -dr_0$은 정수이므로 $m = 0$이고, $r_1 = \cdots = r_n = 0$이다. 그러면 $r_0 = 0$이다.

**2의 증명.** $|s_j| \le K$이면 $0 \le K + s_j \le 2K$이므로 $C(2K, K + s_j) \ge 1$이고, 따라서 $c_K(s) > 0$이다. $t$를 실수라 하자. [[cosine-and-sine|코사인과 사인]]의 (1), (3)에 의해 $2\cos(\pi t) = \exp(\pi i t) + \exp(-\pi i t)$이다. [[binomial-theorem|이항정리]]의 (1)과 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1), (3)에 의해
$$
\begin{aligned}
&4^K (\cos(\pi t))^{2K} \\
&\quad = \bigl(\exp(\pi i t) + \exp(-\pi i t)\bigr)^{2K} \\
&\quad = \sum_{k=0}^{2K} C(2K, k) \\
&\qquad\quad \cdot \exp\bigl(2\pi i(k - K)t\bigr)
\end{aligned}
$$
이다. $k$번째 항의 지수가 $k\pi i t - (2K - k)\pi i t = 2\pi i(k - K)t$이기 때문이다. $B = \{u \in \mathbb{Z} : |u| \le K\}$라 하고 $u = k - K$로 첨자를 바꾸면
$$
\begin{aligned}
&(\cos(\pi t))^{2K} \\
&\quad = \sum_{u \in B} \frac{C(2K, K + u)}{4^K} \exp(2\pi i ut)
\end{aligned}
$$
이다. $P(x)^K = \prod_{j} (\cos(\pi x_j))^{2K}$이므로 $t = x_j$로 둔 이 등식들을 곱한다. $s \in S_K$는 $\{1, \dots, n\}$에서 $B$로의 함수이므로 [[product-of-finite-sums|유한 합들의 곱의 전개]]의 (5)의 (ii)가 (2)의 등식을 준다. $x = 0$을 넣으면 왼쪽은 $1$이고 오른쪽은 $c_K(s)$의 합이다.

**3의 증명.** 등식은 $c_K(0)$의 정의에서 $n$개의 인수가 모두 같다는 것이다. [[central-binomial-coefficient-bounds|중심 이항계수의 어림]]의 (4)에 의해 $4^K \le 2K \cdot C(2K, K)$이므로 $\frac{C(2K, K)}{4^K} \ge \frac{1}{2K}$이고, 양변을 $n$제곱한다.

**4의 증명.** $s \in S_K$에 대하여 $\lambda_s = \sum_{j} s_j\theta_j$라 하자. $s \ne 0$이면 (1)에 의해 $\lambda_s$는 정수가 아니므로, [[equidistribution-of-irrational-rotations|nα 의 등분포]]의 (1)에 의해 $\exp(2\pi i\lambda_s) \ne 1$이고 모든 자연수 $N$에서
$$
\Bigl| \sum_{q=1}^{N} \exp(2\pi i q\lambda_s) \Bigr| \le D_s
$$
이다. 여기서 $D_s = \dfrac{2}{|\exp(2\pi i\lambda_s) - 1|}$이다. $E$를 $s \ne 0$인 $s \in S_K$에 걸친 $c_K(s)D_s$의 합이라 하자.

$\alpha \in \mathbb{R}^n$이라 하고 $v_s = \exp\bigl(-2\pi i\sum_{j} s_j\alpha_j\bigr)$이라 하자. $|v_s| = 1$이고 $v_0 = 1$이다. (2)에 $x = q\theta - \alpha$를 넣고 $q = 1, \dots, N$에 걸쳐 더한 뒤 두 합의 순서를 바꾸면
$$
\begin{aligned}
&\sum_{q=1}^{N} P(q\theta - \alpha)^K \\
&\quad = \sum_{s \in S_K} c_K(s)\,v_s \sum_{q=1}^{N} \exp(2\pi i q\lambda_s)
\end{aligned}
$$
이다. $s = 0$인 항은 $N c_K(0)$이다. 이것을 왼쪽으로 옮기고 [[complex-finite-sum|복소수의 유한 합]]의 (7)을 쓰면
$$
\begin{aligned}
&\Bigl| \sum_{q=1}^{N} P(q\theta - \alpha)^K - N c_K(0) \Bigr| \\
&\quad \le \sum_{s \in S_K,\, s \ne 0} c_K(s) D_s = E
\end{aligned}
$$
이다. 양변을 $N$으로 나눈다. $E$를 정할 때 $\alpha$와 $N$은 쓰지 않았다.
:::

## 예시와 반례

:::example[$n = 1$, $K = 1$]
$(\cos(\pi x))^2 = \frac{1}{4}\exp(-2\pi i x) + \frac{1}{2} + \frac{1}{4}\exp(2\pi i x)$입니다. $c_1(-1) = c_1(1) = \frac{1}{4}$이고 $c_1(0) = \frac{C(2, 1)}{4} = \frac{1}{2}$입니다. (3)의 아래 어림도 $\frac{1}{2}$이므로 이때는 등호가 성립합니다.
:::

:::example[$\theta = (\sqrt{2}, \sqrt{3})$에서 계산한 평균]
정수 $m_1$, $m_2$, $k$에 대하여 $m_1\sqrt{2} + m_2\sqrt{3} = k$이면, 제곱한 $2m_1^2 + 3m_2^2 + 2m_1m_2\sqrt{6} = k^2$에서 $\sqrt{6}$이 무리수이므로 $m_1m_2 = 0$이고, $\sqrt{2}$와 $\sqrt{3}$도 무리수이므로 $m_1 = m_2 = 0$입니다. (1)에 의해 $1$, $\sqrt{2}$, $\sqrt{3}$은 $\mathbb{Q}$ 위에서 일차독립입니다. 세 제곱근이 무리수라는 것은 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)입니다. $K = 3$이면 $c_3(0) = \bigl(\frac{20}{64}\bigr)^2 = 0.09765\cdots$입니다. $\alpha = (0.3, 0.8)$로 두고 $q = 1, \dots, 20000$에서 평균을 계산하면 $0.0976\cdots$으로 거의 같습니다.
:::

:::counterexample[일차독립이 아닌 $\theta = (\sqrt{2}, 2\sqrt{2})$]
$2\theta_1 - \theta_2 = 0$이므로 (4)의 가정이 깨집니다. $K = 2$이면 $s = (2, -1)$과 $s = (-2, 1)$에서 $\lambda_s = 0$이고, 이 두 항은 $q$가 움직여도 지워지지 않습니다. 두 항의 계수는 모두 $\frac{1}{16} \cdot \frac{4}{16} = \frac{1}{64}$입니다. 평균은 $\alpha = (0, 0)$이면 $\frac{9}{64} + \frac{2}{64}$로, $\alpha = (0, \frac{1}{2})$이면 $\frac{9}{64} - \frac{2}{64}$로 가서 출발점에 따라 달라집니다. $c_2(0) = \frac{9}{64}$는 어느 쪽도 아닙니다.
:::

## 확인 질문

:::check[(4)의 $E$는 $K$가 커지면 어떻게 되는가?]
더하는 $s$가 많아지고, 그 가운데에는 $\lambda_s$가 정수에 아주 가까워 $D_s$가 큰 것도 섞일 수 있습니다. 그래서 $K$마다 $E$를 새로 정해야 합니다. (4)는 $K$를 먼저 정한 뒤 $N$을 키우는 순서로 씁니다.
:::

:::check[(1)에서 왜 "$0$이 아니다"가 아니라 "정수가 아니다"라고 하는가?]
열에 $1$이 들어 있기 때문입니다. $\sum_j m_j\theta_j$가 정수 $k$이면 $-k \cdot 1 + \sum_j m_j\theta_j = 0$이라는 일차관계가 생깁니다. $n = 1$이면 (1)은 $\theta_1$이 무리수라는 말입니다.
:::
