---
title: 디리클레 동시 근사
title_en: Dirichlet's Simultaneous Approximation Theorem
aliases: [디리클레 동시 근사 정리, 연립 디오판토스 근사, 공통 분모로 하는 유리수 근사, simultaneous Diophantine approximation, Dirichlet simultaneous approximation]
kind: theorem
field: number-theory
msc: ["11J13", "11H06"]
level: undergrad
summary: "실수 n개를 분모가 같은 분수들로 한꺼번에 근사한다. 분모를 Qⁿ 까지 허락하면 모든 i 에서 |qθᵢ − pᵢ| ≤ 1/Q 이고, 좌표 가운데 무리수가 있는 것과 분모의 거듭제곱만큼 가까운 분수점이 무한히 많은 것이 같은 말이다."
proof: full
requires: [set, finite-set, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, rational-and-irrational-numbers, rational-numbers-field, archimedean-property, floor-function, power-of-a-real-number, finite-product-of-reals, nth-root, matrix, matrix-vector-product, determinant, determinant-of-triangular-matrix, minkowski-theorem-examples, dirichlet-approximation-theorem]
sources:
  - ref: mathlib4-geometry-of-numbers
    loc: "Basic.lean 의 exists_pi_nat_abs_mul_sub_lt (163–168), finite_rat_abs_sub_lt_one_div_den_sq (278–280), Real.infinite_rat_abs_sub_lt_one_div_den_sq_iff_irrational (301–304)"
    checked: original
    note: "앞의 정리가 (1)에 해당한다. 출처는 부등호가 < 인 꼴이고 비둘기집 원리로 증명한다. 이 항목은 ≤ 인 꼴을 민코프스키 정리로 증명하며, 두 꼴의 차이는 '(1)에서 등호를 뺄 수 있는가?' 질문에서 다룬다. 뒤의 두 정리는 n = 1 일 때 좋은 근사가 유한 개인 것과 유리수인 것이 같은 말이라는 것이고, (2)의 n = 1 인 경우와 견줄 수 있다."
  - ref: isabelle-hol-plane-topology
    loc: "Dirichlet_approx_simult, Kronecker_Approximation_Theorem.thy:13; infinite_approx_set, Kronecker_Approximation_Theorem.thy:159; rational_iff_finite_approx_set, Kronecker_Approximation_Theorem.thy:198"
    checked: original
    note: "앞의 정리가 (1)에 해당하고, 역시 < 인 꼴이다. 뒤의 두 정리는 n = 1 일 때 무리수이면 좋은 근사가 무한히 많고, 유리수인 것과 좋은 근사가 유한 개인 것이 같은 말임을 보이며, (2)의 n = 1 인 경우와 견줄 수 있다."
  - ref: hahnle-lattices-and-convex-bodies
    loc: "1장, chapter01-basics.tex:450–456"
    checked: original
    note: "같은 분모로 여러 실수를 근사하는 문제를 민코프스키 정리의 고전적인 응용으로 소개한다. 그 자리는 문제만 적고 풀이를 비워 두었으므로 증명은 이 사이트가 적었다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\theta = (\theta_1, \dots, \theta_n) \in \mathbb{R}^n$이다. 유리수와 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]], 절댓값은 [[absolute-value|절댓값]], $n$제곱근 $\sqrt[n]{q}$는 [[nth-root|n제곱근]]의 것이다.

1. (공통 분모로 근사하기) $Q$가 자연수이면
   $$
   \begin{gathered}
   1 \le q \le Q^n, \\
   |q\theta_i - p_i| \le \frac{1}{Q} \quad (1 \le i \le n)
   \end{gathered}
   $$
   인 정수 $q$, $p_1, \dots, p_n$이 있다.
2. (가까운 분수점의 개수) 자연수 $q$와 정수 $p_1, \dots, p_n$으로 $(p_1/q, \dots, p_n/q)$로 쓸 수 있고, 그 $q$, $p_1, \dots, p_n$이
   $$
   \Bigl|\theta_i - \frac{p_i}{q}\Bigr| \le \frac{1}{q\,\sqrt[n]{q}} \quad (1 \le i \le n)
   $$
   을 만족하는 $\mathbb{R}^n$의 점을 모두 모은 집합을 $G_\theta$라 하자. $G_\theta$가 무한집합인 것은 정확히 $\theta_1, \dots, \theta_n$ 가운데 적어도 하나가 무리수일 때이다.
:::

:::english
Let $n$ be a natural number and $\theta = (\theta_1, \dots, \theta_n) \in \mathbb{R}^n$. Rational and irrational numbers, absolute values and $n$th roots $\sqrt[n]{q}$ are as in the corresponding entries.

1. (Approximation with a common denominator) If $Q$ is a natural number, there are integers $q$, $p_1, \dots, p_n$ with
   $$
   \begin{gathered}
   1 \le q \le Q^n, \\
   |q\theta_i - p_i| \le \frac{1}{Q} \quad (1 \le i \le n).
   \end{gathered}
   $$
2. (The number of close fractional points) Let $G_\theta$ be the set of all points of $\mathbb{R}^n$ that can be written as $(p_1/q, \dots, p_n/q)$ with a natural number $q$ and integers $p_1, \dots, p_n$ satisfying
   $$
   \Bigl|\theta_i - \frac{p_i}{q}\Bigr| \le \frac{1}{q\,\sqrt[n]{q}} \quad (1 \le i \le n).
   $$
   Then $G_\theta$ is infinite if and only if at least one of $\theta_1, \dots, \theta_n$ is irrational.
:::

## 직관

실수 하나를 분수로 근사하는 일은 [[dirichlet-approximation-theorem|디리클레 근사 정리]]가 맡습니다. 여기서는 실수 여러 개를 **같은 분모**로 근사합니다. $q\theta_1, \dots, q\theta_n$이 모두 정수에 가까워지는 $q$를 찾는 문제입니다.

$q$를 바꾸면 $q\theta_1, \dots, q\theta_n$이 저마다 움직이므로, 모두가 함께 정수에 가까워지려면 오래 기다려야 합니다. 각 좌표가 폭 $\frac{2}{Q}$인 범위에 들 비율을 $\frac{2}{Q}$쯤으로 보면 $n$개가 함께 들 비율은 $\bigl(\frac{2}{Q}\bigr)^n$쯤입니다. 그래서 $q$를 $Q^n$쯤까지 허락하는 것이 자연스럽습니다. 이것은 짐작이고, 증명은 상자의 부피를 세는 민코프스키 정리가 합니다.

$q \le Q^n$이면 $\frac{1}{Q} \le \frac{1}{\sqrt[n]{q}}$입니다. 그래서 (1)의 오차를 $Q$ 대신 $q$만으로 적을 수 있고, 이것이 (2)의 부등식입니다. $n$이 커질수록 이 부등식은 약해집니다.

## 증명

:::idea
$(p_1, \dots, p_n, q)$를 $\mathbb{Z}^{n+1}$의 점으로 봅니다. $n + 1$개의 일차식 $p_i - \theta_i q$와 $q$의 행렬은 대각성분이 모두 $1$인 삼각행렬이므로 행렬식이 $1$이고, 허락한 크기의 곱도 $\frac{1}{Q^n} \cdot Q^n = 1$입니다.
:::

:::hint
민코프스키 정리가 주는 점은 $0$이 아니라는 것만 압니다. $q = 0$이면 $p_1, \dots, p_n$이 어떻게 되는지 보십시오. (2)에서는 유리수 $\theta_i$가 분모 $d$를 가지면 $q\theta_i - p_i$가 $\frac{1}{d}$의 정수배라는 것을 쓰십시오.
:::

:::proof
**1의 증명.** $Q = 1$이면 $q = 1$, $p_i = \lfloor \theta_i \rfloor$로 둔다. [[floor-function|바닥 함수]]의 (3)에 의해 $0 \le \theta_i - p_i < 1$이다.

$Q \ge 2$라 하자. $M$을 $(n+1) \times (n+1)$ 행렬로서, $1 \le i \le n$이면 $i$번째 행의 $i$번째 성분이 $1$, $(n+1)$번째 성분이 $-\theta_i$이고, $(n+1)$번째 행의 $(n+1)$번째 성분이 $1$이며, 나머지 성분이 모두 $0$인 것이라 하자. $M$은 대각성분이 모두 $1$인 위삼각행렬이므로 [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 (3)에 의해 $\det M = 1$이다. $x = (p_1, \dots, p_n, q)$이면 [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해
$$
\begin{aligned}
(Mx)_i &= p_i - \theta_i q \quad (1 \le i \le n), \\
(Mx)_{n+1} &= q
\end{aligned}
$$
이다. $c_1 = \cdots = c_n = \frac{1}{Q}$, $c_{n+1} = Q^n$으로 두면 $c_1 \cdots c_{n+1} = 1 = |\det M|$이다. [[minkowski-theorem-examples|민코프스키 정리로 얻는 정수해]]의 (1)에 의해 $0$이 아닌 $x = (p_1, \dots, p_n, q) \in \mathbb{Z}^{n+1}$이 있어 모든 $i \le n$에서 $|q\theta_i - p_i| \le \frac{1}{Q}$이고 $|q| \le Q^n$이다.

$q = 0$이면 모든 $i$에서 $|p_i| \le \frac{1}{Q} < 1$이고, $p_i$는 정수이므로 $p_i = 0$이다. 그러면 $x = 0$이 되어 모순이다. 따라서 $q \ne 0$이다. $q < 0$이면 $x$를 $-x$로 바꾼다. 두 부등식은 그대로이므로 $1 \le q \le Q^n$인 해를 얻는다.

**2의 증명.** 먼저 $\theta_k$가 무리수라 하고 $G_\theta$가 유한집합이라고 가정하자. $G_\theta$의 점 $r$의 $k$번째 좌표 $r_k$는 유리수이므로 $|\theta_k - r_k| > 0$이다. 이 유한 개의 수보다 모두 작은 양수 $\delta$를 잡고($G_\theta = \emptyset$이면 $\delta = 1$로 둔다), [[archimedean-property|아르키메데스 성질]]로 $\frac{1}{Q} < \delta$인 자연수 $Q$를 잡는다. (1)의 $q$, $p_1, \dots, p_n$을 이 $Q$에 대하여 잡자. $q \le Q^n$이므로 [[nth-root|n제곱근]]의 (5)의 (ii)에 의해 $\sqrt[n]{q} \le Q$이고
$$
\begin{aligned}
\Bigl|\theta_i - \frac{p_i}{q}\Bigr| &\le \frac{1}{qQ} \\
&\le \frac{1}{q\,\sqrt[n]{q}} \quad (1 \le i \le n)
\end{aligned}
$$
이다. 곧 $r = (p_1/q, \dots, p_n/q)$는 $G_\theta$의 점이다. 그런데 $|\theta_k - r_k| \le \frac{1}{qQ} \le \frac{1}{Q} < \delta$이므로 $\delta$를 잡은 방법에 어긋난다. 따라서 $G_\theta$는 무한집합이다.

이제 $\theta_1, \dots, \theta_n$이 모두 유리수라 하자. [[rational-numbers-field|유리수체]]의 (3)에 의해 모든 $d\theta_i$가 정수인 자연수 $d$가 있다. $r \in G_\theta$이고 $r \ne \theta$라 하고, $r = (p_1/q, \dots, p_n/q)$를 부등식을 만족하는 표현이라 하자. $\theta_i \ne p_i/q$인 $i$가 있고, 그 $i$에서 $d(q\theta_i - p_i)$는 $0$이 아닌 정수이므로
$$
\frac{1}{d} \le |q\theta_i - p_i| \le \frac{1}{\sqrt[n]{q}}
$$
이다. 따라서 $\sqrt[n]{q} \le d$이고 $q \le d^n$이다. 이런 자연수 $q$는 유한 개이고, $q$마다 $|q\theta_i - p_i| \le 1$인 정수 $p_i$는 $i$마다 많아야 $3$개이다. 그러므로 $\theta$와 다른 $G_\theta$의 점은 유한 개이고, $G_\theta$는 유한집합이다.
:::

## 예시와 반례

:::example[$\sqrt{2}$와 $\sqrt{3}$을 같은 분모로]
$n = 2$, $Q = 10$이면 $100$ 이하의 $q$ 가운데 두 오차가 모두 $0.1$ 이하인 것이 있습니다. $q = 41$이 그렇습니다. $41\sqrt{2} = 57.98\cdots$, $41\sqrt{3} = 71.01\cdots$이므로 $\frac{58}{41}$과 $\frac{71}{41}$이 두 수의 근사입니다.
:::

:::example[한 수씩 근사한 뒤 통분하면]
한 변수의 정리를 $\theta_1, \theta_2, \theta_3$에 따로 쓰면 $Q$ 이하인 분모 $q_1, q_2, q_3$과 $|q_i\theta_i - p_i| \le \frac{1}{Q+1}$인 정수 $p_i$를 얻습니다. 공통 분모 $q = q_1q_2q_3$도 $Q^3$ 이하이지만, $q\theta_1$과 정수 $q_2q_3p_1$의 차이에 대해 이 방법으로 아는 것은 $\frac{q_2q_3}{Q+1}$ 이하라는 것뿐입니다. $q_2$, $q_3$이 $Q$에 가까우면 이 어림은 $1$보다 큽니다. 통분은 오차를 키우므로 처음부터 함께 근사해야 합니다.
:::

:::counterexample[분모를 $Q$까지만 허락하면]
$n = 2$, $\theta = (\sqrt{2}, \sqrt{3})$, $Q = 5$라 합시다. $q = 1$과 $q = 4$에서는 $q\sqrt{2}$가, $q = 2$와 $q = 5$에서는 $q\sqrt{3}$이 가장 가까운 정수와 $0.3$ 넘게 떨어져 있고, $q = 3$에서는 $3\sqrt{2} = 4.24\cdots$가 $0.2$ 넘게 떨어져 있습니다. 그래서 $q \le 5$ 가운데에는 두 오차가 모두 $\frac{1}{5}$ 이하인 것이 없습니다. (1)이 허락하는 $q \le 25$까지 가면 $q = 7$이 됩니다. $7\sqrt{2} = 9.89\cdots$, $7\sqrt{3} = 12.12\cdots$입니다.
:::

:::counterexample[모두 유리수인 $\theta = (\frac{1}{2}, \frac{1}{3})$]
$d = 6$으로 잡을 수 있습니다. $\theta$와 다른 $G_\theta$의 점은 분모 $q$가 $36$ 이하인 표현을 가지므로 유한 개입니다. $q$ 자체는 얼마든지 클 수 있습니다. $q$가 $6$의 배수이면 $(p_1/q, p_2/q) = \theta$로 오차가 $0$이기 때문입니다. (2)가 $q$가 아니라 점의 개수를 세는 까닭입니다.
:::

## 확인 질문

:::check[$n = 1$이면 디리클레 근사 정리와 어떻게 다른가?]
(1)은 $1 \le q \le Q$이고 $|q\theta - p| \le \frac{1}{Q}$인 정수가 있다는 말이 됩니다. [[dirichlet-approximation-theorem|디리클레 근사 정리]]의 (1)은 같은 범위에서 $\frac{1}{Q+1}$까지 줄이므로 조금 더 강합니다. (2)의 부등식은 $|\theta - \frac{p}{q}| \le \frac{1}{q^2}$이 됩니다.
:::

:::check[(1)에서 등호를 뺄 수 있는가?]
뺄 수 있습니다. $Q^n + 1$개의 점 $(q\theta_1, \dots, q\theta_n)$, $0 \le q \le Q^n$에서 각 좌표의 바닥을 빼면 모두 $0$ 이상 $1$ 미만입니다. 각 좌표의 범위를 길이 $\frac{1}{Q}$인 반열린구간 $Q$개로 나누면 칸이 $Q^n$개이므로 두 점이 같은 칸에 듭니다. 그 두 $q$의 차가 원하는 분모이고, 오차는 $\frac{1}{Q}$보다 작습니다. 민코프스키 정리로 얻는 꼴은 등호를 포함하지만 (2)에는 그것으로 충분합니다.
:::
