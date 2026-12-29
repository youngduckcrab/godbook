---
title: 크로네커 근사 정리
title_en: Kronecker's Approximation Theorem
aliases: [크로네커의 디오판토스 근사 정리, 비동차 동시 근사, 크로네커 정리 (디오판토스 근사), Kronecker's theorem on Diophantine approximation, inhomogeneous simultaneous approximation]
kind: theorem
field: number-theory
msc: ["11J20", "11J71"]
level: undergrad
summary: "1, θ₁, …, θₙ 이 유리수체 위에서 일차독립이면, 어떤 목표 (α₁, …, αₙ) 을 잡아도 정수만큼의 차이를 빼고 (qθ₁, …, qθₙ) 이 목표에 얼마든지 가까운 자연수 q 가 있다. 거꾸로 모든 목표에 가까이 갈 수 있으면 일차독립이다."
proof: full
requires: [set, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, archimedean-property, power-of-a-real-number, floor-function, finite-sum-of-reals, nth-root, limit-of-sequence, limits-of-nth-roots, rational-and-irrational-numbers, rational-numbers-field, extension-field, span-and-independence-over-a-field, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, averages-of-trigonometric-products, exponent-in-linear-forms-is-sharp, dirichlet-simultaneous-approximation, dense-orbits-of-irrational-rotations]
sources:
  - ref: isabelle-hol-plane-topology
    loc: "Kronecker_thm_2, Kronecker_Approximation_Theorem.thy:1173; Kronecker_thm_1, Kronecker_Approximation_Theorem.thy:1011; Kronecker_simult_aux2, Kronecker_Approximation_Theorem.thy:609; Kronecker_approx_1_explicit, Kronecker_approx_1, sequence_of_fractional_parts_is_dense, Kronecker_Approximation_Theorem.thy:305, 457, 478"
    checked: original
    note: "Kronecker_thm_2 가 1 을 포함한 일차독립을 가정하고 정수 k 와 정수들로 목표에 가까이 가는 정리이다. 이 항목의 (1)은 q 를 자연수로 잡고 목표와 무관한 길이 T 를 함께 준다. 출처는 실수 t 로 가까이 가는 Kronecker_thm_1 에서 이 꼴을 끌어낸다. 유한 합의 거듭제곱과 평균을 견주는 큰 흐름은 같고, 쓰는 함수와 평균을 잡는 방법은 다르다. Kronecker_approx_1 과 그 앞뒤의 두 정리는 n = 1 인 경우이며, 분수부분들이 닫힌 구간 [0, 1] 에서 조밀하다는 꼴이 (3)과 견줄 수 있다."
  - ref: mathlib4-geometry-of-numbers
    loc: "DenseSubgroup.lean 의 dense_addSubgroupClosure_pair_iff (34–35), denseRange_zsmul_coe_iff (60–61)"
    checked: original
    note: "n = 1 인 경우와 견줄 수 있는 정리들이다. 앞의 것은 두 실수 a, b 가 생성하는 실수의 덧셈 부분군이 조밀한 것이 정확히 a/b 가 무리수일 때라는 것이고, 뒤의 것은 둘레가 p 인 원 위에서 a 의 정수배가 조밀한 것이 정확히 a/p 가 무리수일 때라는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\theta = (\theta_1, \dots, \theta_n) \in \mathbb{R}^n$이다. 절댓값은 [[absolute-value|절댓값]], $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. $\mathbb{R}$를 $\mathbb{Q}$ 위의 벡터공간으로 보는 것은 [[extension-field|확대체]]의 (1)의 (i)이고, $\mathbb{Q}$ 위에서 일차독립이라는 것은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 뜻이다.

1. (근사) 길이 $n + 1$인 열 $1, \theta_1, \dots, \theta_n$이 $\mathbb{Q}$ 위에서 일차독립이고 $\varepsilon$이 양수라 하자. 그러면 자연수 $T$가 있어, 모든 $\alpha \in \mathbb{R}^n$과 $0$ 이상인 모든 정수 $r$에 대하여
   $$
   \begin{gathered}
   r < q \le r + T, \\
   |q\theta_i - p_i - \alpha_i| < \varepsilon \quad (1 \le i \le n)
   \end{gathered}
   $$
   인 정수 $q$, $p_1, \dots, p_n$이 있다. $T$는 $\theta$와 $\varepsilon$에만 기대고 $\alpha$와 $r$에는 기대지 않는다.
2. (역) 모든 $\alpha \in \mathbb{R}^n$과 모든 양수 $\varepsilon$에 대하여, 모든 $i \in \{1, \dots, n\}$에서 $|q\theta_i - p_i - \alpha_i| < \varepsilon$인 정수 $q$, $p_1, \dots, p_n$이 있다고 하자. 그러면 열 $1, \theta_1, \dots, \theta_n$은 $\mathbb{Q}$ 위에서 일차독립이다.
3. (바닥을 뺀 점) $1, \theta_1, \dots, \theta_n$이 $\mathbb{Q}$ 위에서 일차독립이면, 모든 $i$에서 $0 \le y_i \le 1$인 모든 $y \in \mathbb{R}^n$과 모든 양수 $\varepsilon$에 대하여
   $$
   \begin{gathered}
   \bigl| q\theta_i - \lfloor q\theta_i \rfloor - y_i \bigr| < \varepsilon \\
   (1 \le i \le n)
   \end{gathered}
   $$
   인 자연수 $q$가 무한히 많다.
:::

:::english
Let $n$ be a natural number and $\theta = (\theta_1, \dots, \theta_n) \in \mathbb{R}^n$. Absolute values and $\lfloor x \rfloor$ are as in the corresponding entries. $\mathbb{R}$ is regarded as a vector space over $\mathbb{Q}$, and linear independence over $\mathbb{Q}$ is meant in that vector space.

1. (Approximation) Suppose that the sequence $1, \theta_1, \dots, \theta_n$ of length $n + 1$ is linearly independent over $\mathbb{Q}$ and that $\varepsilon$ is a positive number. Then there is a natural number $T$ such that for every $\alpha \in \mathbb{R}^n$ and every integer $r \ge 0$ there are integers $q$, $p_1, \dots, p_n$ with
   $$
   \begin{gathered}
   r < q \le r + T, \\
   |q\theta_i - p_i - \alpha_i| < \varepsilon \quad (1 \le i \le n).
   \end{gathered}
   $$
   The number $T$ depends only on $\theta$ and $\varepsilon$, not on $\alpha$ or $r$.
2. (Converse) Suppose that for every $\alpha \in \mathbb{R}^n$ and every positive $\varepsilon$ there are integers $q$, $p_1, \dots, p_n$ with $|q\theta_i - p_i - \alpha_i| < \varepsilon$ for every $i \in \{1, \dots, n\}$. Then the sequence $1, \theta_1, \dots, \theta_n$ is linearly independent over $\mathbb{Q}$.
3. (Points with the floor removed) If $1, \theta_1, \dots, \theta_n$ is linearly independent over $\mathbb{Q}$, then for every $y \in \mathbb{R}^n$ with $0 \le y_i \le 1$ for every $i$, and for every positive $\varepsilon$, there are infinitely many natural numbers $q$ with
   $$
   \begin{gathered}
   \bigl| q\theta_i - \lfloor q\theta_i \rfloor - y_i \bigr| < \varepsilon \\
   (1 \le i \le n).
   \end{gathered}
   $$
:::

## 직관

[[dirichlet-simultaneous-approximation|디리클레 동시 근사]]는 $q\theta_1, \dots, q\theta_n$이 모두 정수에 가까운 $q$를 찾습니다. 그 일은 $\theta$가 무엇이든 됩니다. 이제 목표를 정수 대신 마음대로 고른 수 $\alpha_1, \dots, \alpha_n$으로 바꿉니다. $q\theta_i$에서 정수를 뺀 나머지가 $\alpha_i$에 가까워지기를 바라는 것입니다.

이번에는 $\theta$에 따라 될 때와 안 될 때가 있습니다. $\theta_2 = 2\theta_1$이면 $q\theta_2$는 늘 $q\theta_1$의 두 배이므로 두 목표를 따로 고를 수 없습니다. $m_1, \dots, m_n$이 모두 $0$은 아닌 정수 계수의 관계 $m_1\theta_1 + \cdots + m_n\theta_n = k$가 하나라도 있으면 목표도 비슷한 관계를 지켜야 합니다. 정리는 이런 관계가 유일한 장애라고 말합니다.

증명은 가까이 간 $q$를 직접 찾지 않습니다. 목표에 가까울 때만 값이 큰 함수를 만들고 $q = 1, \dots, N$에서의 평균을 봅니다. 가까이 간 $q$가 하나도 없으면 값이 모두 작아 평균도 작아야 하는데, 앞 항목이 계산한 평균은 그보다 큽니다.

## 증명

:::idea
[[averages-of-trigonometric-products|코사인 곱의 평균]]의 함수 $P$를 씁니다. $q\theta - \alpha$의 어떤 좌표가 모든 정수에서 $\varepsilon$ 이상 떨어져 있으면 $P(q\theta - \alpha) \le \rho$이고 $\rho = (\cos(\pi\varepsilon))^2 < 1$입니다. $\rho^K$은 상수항의 아래 어림 $\frac{1}{(2K)^n}$보다 빨리 작아집니다.
:::

:::hint
$\rho^K < \frac{1}{(2K)^n}$인 $K$가 있다는 것은 양변의 $K$제곱근을 견주면 보입니다. $(2K)^n$의 $K$제곱근은 어디로 갑니까?
:::

:::hint
(2)에서는 관계 $\sum_i m_i\theta_i = k$를 하나 잡고, $\sum_i m_i\alpha_i = \frac{1}{2}$인 목표 $\alpha$를 고르십시오.
:::

:::proof
"평균 ($k$)"는 [[averages-of-trigonometric-products|코사인 곱의 평균]]의 번호이고, $P$와 $c_K(0)$은 그 항목의 것이다.

**1의 증명.** $\varepsilon$을 줄이면 결론이 강해지므로 $\varepsilon \le \frac{1}{2}$이라 해도 된다. $\rho = (\cos(\pi\varepsilon))^2$이라 하자. $0 < \pi\varepsilon \le \frac{\pi}{2}$이므로 [[definition-of-pi|원주율]]의 (2)의 (i)과 (6)에 의해 $0 \le \cos(\pi\varepsilon) < \cos 0 = 1$이고, $0 \le \rho < 1$이다.

*($P$의 값)* $x \in \mathbb{R}^n$이고, 어떤 $i$가 있어 모든 정수 $p$에서 $|x_i - p| \ge \varepsilon$이라 하자. 그러면 $P(x) \le \rho$이다. $p = \lfloor x_i + \frac{1}{2} \rfloor$로 두고 $u = |x_i - p|$라 하면 $\varepsilon \le u \le \frac{1}{2}$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $\pi$의 정수배를 빼면 코사인은 부호만 바뀔 수 있고, 코사인은 짝함수이므로
$$
(\cos(\pi x_i))^2 = (\cos(\pi u))^2
$$
이다. $0 < \pi\varepsilon \le \pi u \le \frac{\pi}{2}$이므로 $0 \le \cos(\pi u) \le \cos(\pi\varepsilon)$이고, 따라서 $(\cos(\pi x_i))^2 \le \rho$이다. $P(x)$의 다른 인수는 모두 $0$ 이상 $1$ 이하이므로 $P(x) \le \rho$이다.

*($K$와 $T$ 고르기)* [[limits-of-nth-roots|n제곱근의 극한]]의 (3)에 의해 $K$번째 항이 $\sqrt[K]{(2^nK^n)^{-1}}$인 수열은 $1$로 수렴한다. $\rho < 1$이므로 이 값이 $\rho$보다 큰 자연수 $K$가 있다. 양변을 $K$제곱하고 평균 (3)을 쓰면
$$
\rho^K < \frac{1}{(2K)^n} \le c_K(0)
$$
이다. 이 $K$에 대하여 평균 (4)의 실수 $E$를 잡고, [[archimedean-property|아르키메데스 성질]]로 $\frac{E}{T} < c_K(0) - \rho^K$인 자연수 $T$를 잡는다. $T$는 $\alpha$에 기대지 않는다.

*($r = 0$인 경우)* $\alpha \in \mathbb{R}^n$이라 하자. $1 \le q \le T$인 모든 $q$에서 $P(q\theta - \alpha) \le \rho$라고 가정하면 평균도 $\rho^K$ 이하이고, 평균 (4)에 의해
$$
\begin{aligned}
&c_K(0) - \rho^K \\
&\quad \le c_K(0) - \frac{1}{T}\sum_{q=1}^{T} P(q\theta - \alpha)^K \\
&\quad \le \frac{E}{T}
\end{aligned}
$$
가 되어 $T$를 잡은 방법에 어긋난다. 따라서 $1 \le q \le T$이고 $P(q\theta - \alpha) > \rho$인 $q$가 있다. 앞에서 보인 것에 의해 이 $q$에서는 모든 $i$에 대하여 $|q\theta_i - \alpha_i - p_i| < \varepsilon$인 정수 $p_i$가 있다.

*(일반 경우)* $r \ge 0$이 정수이면 $r = 0$인 경우를 목표 $\alpha - r\theta$에 쓴다. $1 \le q' \le T$이고 모든 $i$에서 $|q'\theta_i - p_i - \alpha_i + r\theta_i| < \varepsilon$인 정수가 있으므로 $q = q' + r$로 두면 된다.

**2의 증명.** $1, \theta_1, \dots, \theta_n$이 일차독립이 아니라고 하자. 평균 (1)에 의해 $0$이 아닌 $m \in \mathbb{Z}^n$이 있어 $k = \sum_{i=1}^{n} m_i\theta_i$가 정수이다. $m_l \ne 0$인 $l$을 잡고 $\alpha_l = \frac{1}{2m_l}$, 나머지 $\alpha_i$는 $0$으로 두면 $\sum_{i=1}^{n} m_i\alpha_i = \frac{1}{2}$이다. $A = |m_1| + \cdots + |m_n| > 0$이라 하고 $\varepsilon = \frac{1}{2A}$로 두자. 가정의 $q$, $p_1, \dots, p_n$을 잡으면
$$
\begin{aligned}
&\Bigl| \sum_{i=1}^{n} m_i(q\theta_i - p_i - \alpha_i) \Bigr| \\
&\quad < A\varepsilon = \frac{1}{2}
\end{aligned}
$$
이다. 그런데 왼쪽은 $\bigl| qk - \sum_{i=1}^{n} m_ip_i - \frac{1}{2} \bigr|$이고, 정수에서 $\frac{1}{2}$을 뺀 수의 절댓값은 $\frac{1}{2}$ 이상이다. 이것은 모순이다.

**3의 증명.** $\eta$를 $\frac{\varepsilon}{2}$과 $\frac{1}{4}$ 가운데 크지 않은 쪽이라 하자. $i$마다 $\eta \le \alpha_i \le 1 - \eta$이고 $|\alpha_i - y_i| \le \eta$인 $\alpha_i$를 정한다. $y_i < \eta$이면 $\alpha_i = \eta$, $y_i > 1 - \eta$이면 $\alpha_i = 1 - \eta$, 그 밖에는 $\alpha_i = y_i$로 두면 된다. (1)을 $\eta$와 $\alpha$에 쓰면, 어떤 정수 $r \ge 0$에 대해서도 $q > r$이고 모든 $i$에서 $|q\theta_i - p_i - \alpha_i| < \eta$인 정수 $q$, $p_1, \dots, p_n$이 있다. 따라서 이런 $q$는 무한히 많다. 이때 $0 < q\theta_i - p_i < 1$이므로 [[floor-function|바닥 함수]]의 (1)에 의해 $p_i = \lfloor q\theta_i \rfloor$이고, $|q\theta_i - p_i - y_i| < 2\eta \le \varepsilon$이다.
:::

## 예시와 반례

:::example[$n = 1$]
$1, \theta_1$이 $\mathbb{Q}$ 위에서 일차독립인 것은 $\theta_1$이 무리수인 것과 같습니다. 이때 (1)은 $q\theta_1 - p$가 어떤 실수에도 얼마든지 가까워진다는 말이고, [[dense-orbits-of-irrational-rotations|무리수 회전의 조밀한 궤도]]의 (1)에서도 얻을 수 있습니다. (1)에는 목표를 어디에 잡아도 통하는 길이 $T$가 있다는 말이 더 들어 있습니다.
:::

:::example[$\sqrt[3]{2}$와 $\sqrt[3]{4}$]
[[exponent-in-linear-forms-is-sharp|세제곱근 2 의 일차형식과 지수의 한계]]의 (3)에 의해 $1$, $\sqrt[3]{2}$, $\sqrt[3]{4}$는 $\mathbb{Q}$ 위에서 일차독립입니다. 그래서 $q\sqrt[3]{2}$의 소수점 아래가 $0.123$으로 시작하고 동시에 $q\sqrt[3]{4}$의 소수점 아래가 $0.987$로 시작하는 자연수 $q$가 무한히 많습니다. (3)에서 $y = (0.1235, 0.9875)$, $\varepsilon = 0.0005$로 두면 됩니다.
:::

:::counterexample[둘 다 무리수인 $\sqrt{2}$와 $1 - \sqrt{2}$]
두 수는 모두 무리수이고, 열 $\sqrt{2}, 1 - \sqrt{2}$는 $\mathbb{Q}$ 위에서 일차독립입니다. 그러나 두 수의 합이 $1$이므로 $1$을 넣은 열은 일차독립이 아닙니다. 목표를 $(0, \frac{1}{2})$로 잡으면
$$
\begin{aligned}
&(q\sqrt{2} - p_1) + \bigl(q(1 - \sqrt{2}) - p_2 - \tfrac{1}{2}\bigr) \\
&\quad = q - p_1 - p_2 - \tfrac{1}{2}
\end{aligned}
$$
의 절댓값이 늘 $\frac{1}{2}$ 이상입니다. 그래서 두 오차가 모두 $\frac{1}{4}$보다 작을 수는 없습니다. 가정에 $1$이 들어 있는 까닭입니다.
:::

## 확인 질문

:::check[목표가 $\alpha = 0$이면 디리클레 동시 근사와 무엇이 다른가?]
$\alpha = 0$이면 일차독립이라는 가정이 없어도 디리클레 동시 근사로 $q\theta_i$가 모두 정수에 가까운 $q$를 얻고, $q \le Q^n$이면 오차가 $\frac{1}{Q}$ 이하라는 크기까지 압니다. 크로네커 근사 정리는 모든 목표에 통하는 대신, $T$가 $\varepsilon$에 따라 얼마나 커지는지를 말하지 않습니다.
:::

:::check[(1)의 증명에서 $K$를 $1$로 두면 왜 안 되는가?]
$K = 1$이면 상수항은 $c_1(0) = \frac{1}{2^n}$이고 견줄 수는 $\rho = (\cos(\pi\varepsilon))^2$입니다. $\varepsilon$이 작으면 $\rho$는 $1$에 가까우므로 $\rho < \frac{1}{2^n}$이 되지 않습니다. 거듭제곱하면 $\rho^K$은 등비수열로 줄고 상수항은 $\frac{1}{(2K)^n}$ 아래로 내려가지 않으므로, $K$가 크면 부등식이 성립합니다.
:::
