---
title: 표준정규 밀도함수의 격자 합
title_en: Lattice Sums of the Standard Normal Density
aliases: [격자 합과 적분, 이항확률의 합과 적분, 격자 점에서의 φ 의 합, "|(1/s)Σφ(x_k) − ∫_a^b φ| ≤ (b − a + 3)/(s√(2π))", lattice sums of the normal density, normal density sums as Riemann sums]
kind: lemma
field: probability
msc: ["26A42", "60F05"]
level: undergrad
summary: "양수 s 와 실수 c 에 대하여 x_k = (k − c)/s 로 둔 격자 점 가운데 [a, b] 에 드는 것의 번호 집합 K 는 연속한 정수 k_0, …, k_1 이고 원소가 (b − a)s + 1 개 이하이다. 그 점들에서 표준정규 밀도함수의 값을 더해 s 로 나눈 합은 ∫_a^b φ = Φ(b) − Φ(a) 와 (b − a + 3)/(s√(2π)) 이하만큼 다르다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, floor-function, finite-set, number-of-elements-is-unique, finite-sum-of-reals, telescoping-sum, sum-over-a-finite-set, oriented-integral, standard-normal-density, standard-normal-cumulative-function]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.1 Central Limit Theorem for Bernoulli Trials, Theorem 9.2 앞 문단 p.330 (prob.txt 16677–16685줄)과 Theorem 9.2 뒤 첫 문장 p.330 (16697–16699줄); 같은 절 Figure 9.2 뒤 문단 p.327 (16540–16553줄), Example 9.1 p.329 (16653–16667줄); 3.2절 Table 3.8 p.99 (5063–5075줄)"
    checked: original
    note: "출처는 구간 안의 확률을 구하려면 막대그래프의 높이를 더하고, 표준화한 합이 a* 와 b* 사이에 드는 확률로 바꾸어 볼 수 있으며, n 이 커지면 그 넓이의 합이 표준정규 밀도 아래의 넓이에 가까워지리라 기대할 수 있다고 적는다(p.330). Theorem 9.2 뒤에서는 그 정리를 Theorem 9.1 의 어림을 더해서 증명할 수 있다고만 하고 계산은 하지 않는다(p.330). 이 항목은 그 더하기('adding together')의 해석 쪽 절반, 곧 격자 점에서의 φ 의 값의 합과 적분의 차를 상수를 밝혀 어림한다. 출처 p.327 은 이웃한 막대 사이의 간격이 1/√(npq) 이므로 막대의 높이에 √(npq) 를 곱해야 넓이가 1 인 곡선과 맞는다고 적는데, 이 항목의 합 (1/s)Σφ(x_k) 는 그 간격을 곱한 직사각형 넓이의 합이다. 예시 's = 5, c = 50, [−1, 1] 에서의 합'의 격자는 출처 Example 9.1(p.329)과 Table 3.8(p.99)의 n = 100, p = 1/2 의 격자이고, (1/5)φ(x_k) 는 Table 3.8 의 k = 45, …, 55 의 이항확률 각각의 국소 어림이다."
  - ref: cerf-revisiting-de-moivre-laplace
    loc: "3절 de Moivre–Laplace theorem, (80)과 (81) p.15 (cerf.txt 929–941줄)"
    checked: original
    note: "출처 (80)은 exp(−t) 가 [0, ∞) 에서 감소한다는 것으로 격자 점의 값 exp(−(j − 1)²/(2(n + 1)pq)) 를 길이 1 인 구간 위의 적분 이하로 누르고, (81)은 그것을 j 에 대해 더해 합을 적분에 처음 두 항의 어림 2 를 더한 것 이하로 누른다(p.15). 이 항목은 단조성 대신 φ 의 립시츠 부등식으로 조각마다의 차를 어림하므로, 0 을 가운데 둔 구간에도 그대로 쓴다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 격자 합과 명시적 어림을 세 경우에 수치로 확인"
---

:::statement
표준정규 밀도함수 $\varphi(x)$는 [[standard-normal-density|표준정규 밀도함수]]의 것이고, 표준정규 누적함수 $\Phi(x)$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다. 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이고, 원소의 개수 $|K|$는 [[finite-set]]의 것이고(하나로 정해진다는 것은 [[number-of-elements-is-unique]]의 것이다). 유한집합 위의 합 $\sum_{k \in K}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 방향 있는 적분 $\int_a^b$는 [[oriented-integral]]의 것이다.

$s$를 양의 실수, $c$를 실수라 하고, 정수 $k$마다
$$
x_k = \frac{k - c}{s}
$$
로 둔다. 실수 $a < b$에 대하여
$$
\begin{gathered}
K = \{k \in \mathbb{Z} : a \le x_k \le b\}, \\
k_0 = -\lfloor -(c + as) \rfloor, \\
k_1 = \lfloor c + bs \rfloor
\end{gathered}
$$
로 둔다. $x_k$, $K$, $k_0$, $k_1$은 이 항목과 이 항목을 인용하는 곳에서 쓰는 이름이다.

다음이 성립한다.

1. (격자 점의 집합)
   - (i) 정수 $k$에서 $a \le x_k \le b$인 것은 정확히 $k_0 \le k \le k_1$일 때이다. 곧 $K = \{k \in \mathbb{Z} : k_0 \le k \le k_1\}$이다.
   - (ii) 모든 정수 $k$에서 $x_{k+1} = x_k + 1/s$이다. $k_0 \le k_1$이면 $a \le x_{k_0} < a + 1/s$이고 $b - 1/s < x_{k_1} \le b$이다.
   - (iii) $K$는 유한집합이다. $k_0 \le k_1$이면 $|K| = k_1 - k_0 + 1$이고, $k_1 < k_0$이면 $K = \emptyset$이다. 어느 경우든 $|K| \le (b - a)s + 1$이다.
   - (iv) $(b - a)s \ge 1$이면 $k_0 \le k_1$이다.
2. (적분과의 차) $\int_a^b \varphi(t)\,dt = \Phi(b) - \Phi(a)$이고
   $$
   \begin{aligned}
   &\Bigl|\frac{1}{s}\sum_{k \in K}\varphi(x_k) - \int_a^b \varphi(t)\,dt\Bigr| \\
   &\quad \le \frac{b - a + 3}{s\sqrt{2\pi}}
   \end{aligned}
   $$
   이다.
:::

:::english
The standard normal density function $\varphi(x)$ and the standard normal cumulative distribution function $\Phi(x)$ are those of the entries on them. The floor $\lfloor x \rfloor$ is that of the entry on the floor function, finite sets and the number of elements $|K|$ are those of the entries on finite sets and on the uniqueness of the number of elements, and sums over finite sets $\sum_{k \in K}$ are those of the entry on sums over finite sets. Oriented integrals $\int_a^b$ are those of the entry on oriented integrals.

Let $s$ be a positive real number and $c$ a real number, and for every integer $k$ let
$$
x_k = \frac{k - c}{s}.
$$
For real numbers $a < b$ let
$$
\begin{gathered}
K = \{k \in \mathbb{Z} : a \le x_k \le b\}, \\
k_0 = -\lfloor -(c + as) \rfloor, \\
k_1 = \lfloor c + bs \rfloor.
\end{gathered}
$$
The names $x_k$, $K$, $k_0$, $k_1$ are used in this entry and where it is cited.

The following hold.

1. (The set of lattice points)
   - (i) For an integer $k$, we have $a \le x_k \le b$ exactly when $k_0 \le k \le k_1$. That is, $K = \{k \in \mathbb{Z} : k_0 \le k \le k_1\}$.
   - (ii) For every integer $k$, $x_{k+1} = x_k + 1/s$. If $k_0 \le k_1$, then $a \le x_{k_0} < a + 1/s$ and $b - 1/s < x_{k_1} \le b$.
   - (iii) $K$ is a finite set. If $k_0 \le k_1$, then $|K| = k_1 - k_0 + 1$, and if $k_1 < k_0$, then $K = \emptyset$. In either case $|K| \le (b - a)s + 1$.
   - (iv) If $(b - a)s \ge 1$, then $k_0 \le k_1$.
2. (Difference from the integral) $\int_a^b \varphi(t)\,dt = \Phi(b) - \Phi(a)$, and
   $$
   \begin{aligned}
   &\Bigl|\frac{1}{s}\sum_{k \in K}\varphi(x_k) - \int_a^b \varphi(t)\,dt\Bigr| \\
   &\quad \le \frac{b - a + 3}{s\sqrt{2\pi}}.
   \end{aligned}
   $$
:::

## 직관

점 $x_k$는 간격이 $1/s$인 격자를 이룹니다. 격자 점 $x_k$마다 밑변이 $[x_k, x_k + 1/s]$이고 높이가 $\varphi(x_k)$인 직사각형을 세우면, 그 넓이는 $\varphi(x_k)/s$이고 이것을 $[a, b]$ 안의 격자 점에 대해 모두 더한 것이 (2)의 합입니다. 리만 적분의 다르부 합이나 리만 합과 닮은 꼴이지만, 격자 점이 $a$와 $b$에 맞춰져 있지 않다는 점이 다릅니다.

차는 세 곳에서 생깁니다. 첫째, 직사각형 하나마다 높이를 왼쪽 끝의 값으로 고정했으므로 넓이가 실제 넓이와 다릅니다. 기울기가 $1/\sqrt{2\pi}$ 이하이므로([[standard-normal-density|표준정규 밀도함수]]의 (4)) 한 조각의 차는 $(1/s)^2/\sqrt{2\pi}$ 이하이고, 조각이 $(b - a)s$개 이하이므로 합하면 $(b - a)/(s\sqrt{2\pi})$ 이하입니다. 둘째, 마지막 직사각형은 $b$를 넘어 삐져나갑니다. 셋째, $a$와 첫 격자 점 사이, 마지막 격자 점과 $b$ 사이의 넓이는 어느 직사각형에도 들지 않습니다. 이 둘째와 셋째의 세 조각은 각각 폭이 $1/s$ 이하이고 높이가 $1/\sqrt{2\pi}$ 이하라서 셋을 합해 $3/(s\sqrt{2\pi})$ 이하입니다.

## 증명

:::idea
$\Phi$의 망원 합으로 $\int_{x_{k_0}}^{x_{k_1}}\varphi$를 조각 $\int_{x_k}^{x_{k+1}}\varphi$의 합으로 쓰고, 조각마다 방향 있는 적분의 "상수 가까이에서의 어림"과 $\varphi$의 립시츠 부등식을 쓴다. 남는 두 끝의 넓이와 마지막 항은 $\varphi \le 1/\sqrt{2\pi}$와 $\Phi$의 립시츠 부등식으로 누른다.
:::

:::hint
$k_0 \le k \le k_1 - 1$이면 $\Phi(x_{k+1}) - \Phi(x_k)$와 $\varphi(x_k)/s$의 차는 $1/(s^2\sqrt{2\pi})$ 이하입니다.
:::

:::proof
"밀도 (4)"처럼 쓴 것은 [[standard-normal-density|표준정규 밀도함수]]의 번호이고, "누적 (2)"는 [[standard-normal-cumulative-function|표준정규 누적함수]]의, "바닥 (1)"은 [[floor-function|바닥 함수]]의, "합 (4)"는 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호이다. 아래에서 $\kappa = 1/\sqrt{2\pi}$로 둔다. 이 글자는 이 증명 안에서만 쓴다. $0 < s$이므로 정수 $k$와 실수 $r$에서 $r \le x_k$인 것은 정확히 $c + rs \le k$일 때이고, $x_k \le r$인 것은 정확히 $k \le c + rs$일 때이다.

**1의 증명.** (i) $y = c + as$로 두자. 정수 $k$에서 $y \le k$인 것은 정확히 $-k \le -y$일 때이고, 바닥 (1)의 (i)에 의해 정확히 $-k \le \lfloor -y \rfloor$, 곧 $k_0 \le k$일 때이다. 또 바닥 (1)의 (i)에 의해 $k \le c + bs$인 것은 정확히 $k \le k_1$일 때이다. 첫 문단의 말과 합치면 (i)이 나온다.

(ii) 실수의 계산으로 $x_{k+1} = (k + 1 - c)/s = x_k + 1/s$이다. $k_0 \le k_1$이라 하자. (i)에 의해 $k_0 \in K$이므로 $a \le x_{k_0}$이다. 바닥 (1)에 의해 $\lfloor -y \rfloor \le -y < \lfloor -y \rfloor + 1$이므로 $k_0 - 1 < y \le k_0$이고, $k_0 - 1 < c + as$이므로 $x_{k_0 - 1} < a$, 곧 $x_{k_0} < a + 1/s$이다. 같은 방법으로 $k_1 \in K$이므로 $x_{k_1} \le b$이고, 바닥 (1)에 의해 $c + bs < k_1 + 1$이므로 $b < x_{k_1 + 1} = x_{k_1} + 1/s$이다.

(iii) $k_1 < k_0$이면 (i)에 의해 $K = \emptyset$이고 $|K| = 0$이다. $k_0 \le k_1$이면 $M = k_1 - k_0$으로 두고, $\{1, \dots, M + 1\}$의 원소 $i$에서의 값이 $k_0 + i - 1$인 함수를 생각하면, (i)에 의해 그 값은 $K$에 들고, $k \in K$에서의 값이 $k - k_0 + 1$인 함수가 그 역함수이다. 따라서 이것은 전단사이고, [[finite-set]]의 정의에 의해 $K$는 원소를 $M + 1$개 갖는 유한집합이며 [[number-of-elements-is-unique]]에 의해 $|K| = k_1 - k_0 + 1$이다. 이때 (ii)에 의해
$$
\begin{aligned}
k_1 - k_0 &= s\,(x_{k_1} - x_{k_0}) \\
&\le s\,(b - a)
\end{aligned}
$$
이므로 $|K| \le (b - a)s + 1$이다. $K = \emptyset$이면 $|K| = 0 < (b - a)s + 1$이다.

(iv) $(b - a)s \ge 1$이라 하자. 바닥 (1)에 의해 $c + bs - 1 < k_1$이고, $c + bs - 1 \ge c + as$이므로 $c + as < k_1$이다. 따라서 $a < x_{k_1}$이고, $x_{k_1} \le b$와 함께 $k_1 \in K$이다. (i)에 의해 $k_0 \le k_1$이다.

**2의 증명.** 첫 등식은 누적 (2)이다. 누적 (4)에 의해 $\Phi$는 순증가이고 모든 실수 $u$, $v$에서 $|\Phi(u) - \Phi(v)| \le \kappa\,|u - v|$이다. 밀도 (5)에 의해 모든 실수 $t$에서 $0 < \varphi(t) \le \kappa$이다.

$K = \emptyset$인 경우. 합 (1)의 (ii)에 의해 합은 $0$이다. (1)의 (iv)의 대우에 의해 $(b - a)s < 1$이므로
$$
\begin{aligned}
\bigl|0 - \bigl(\Phi(b) - \Phi(a)\bigr)\bigr| &\le \kappa\,(b - a) \\
&< \frac{\kappa}{s} \\
&\le \frac{\kappa\,(b - a + 3)}{s}
\end{aligned}
$$
이다.

$K \ne \emptyset$인 경우. (1)의 (iii)에 의해 $k_0 \le k_1$이다. $M = k_1 - k_0$, $K' = K - \{k_1\}$로 두면, (1)의 (i)에 의해 $K' = \{k \in \mathbb{Z} : k_0 \le k \le k_1 - 1\}$이고, (iii)의 증명과 같은 방법으로 $\{1, \dots, M\}$의 원소 $i$에서의 값이 $k_0 + i - 1$인 함수 $h$는 $\{1, \dots, M\}$에서 $K'$으로의 전단사이다($M = 0$이면 둘 다 공집합이다). $k \in K'$마다
$$
D_k = \Phi(x_{k+1}) - \Phi(x_k)
$$
로 두자.

조각마다의 어림. $k \in K'$이라 하자. 누적 (2)에 의해 $D_k = \int_{x_k}^{x_{k+1}}\varphi(t)\,dt$이고, 특히 $\varphi$는 $x_k$와 $x_{k+1}$ 사이에서 적분가능하다. $x_k$와 $x_{k+1}$ 사이에 있는 $t$에서 $|t - x_k| \le 1/s$이므로, 밀도 (4)에 의해 $|\varphi(t) - \varphi(x_k)| \le \kappa/s$이다. [[oriented-integral]]의 (3)을 상수 $\varphi(x_k)$와 $\kappa/s$에 쓰면, $x_{k+1} - x_k = 1/s$이므로
$$
\Bigl|D_k - \frac{\varphi(x_k)}{s}\Bigr| \le \frac{\kappa}{s^2}
$$
이다.

망원 합. $0 \le i \le M$인 정수 $i$마다 $e_i = \Phi(x_{k_0 + i})$로 두면, $1 \le i \le M$에서 $D_{h(i)} = e_i - e_{i-1}$이다. 유한집합 위의 합의 정의(나열 $h$에 대한 합)와 [[telescoping-sum|망원 합]]의 (1)에 의해
$$
\begin{aligned}
\sum_{k \in K'} D_k &= \sum_{i=1}^{M}(e_i - e_{i-1}) \\
&= \Phi(x_{k_1}) - \Phi(x_{k_0})
\end{aligned}
$$
이다.

나누기. 합 (5)의 (ii)를 $E = K'$에 쓰고 합 (1)의 (iii)을 쓰면 $\sum_{k \in K}\varphi(x_k) = \sum_{k \in K'}\varphi(x_k) + \varphi(x_{k_1})$이다. 실수의 계산으로 $\Phi(b) - \Phi(a)$는 $\Phi(x_{k_1}) - \Phi(x_{k_0})$, $\Phi(x_{k_0}) - \Phi(a)$, $\Phi(b) - \Phi(x_{k_1})$의 합이다. 이것과 합 (4)의 (i), 망원 합으로
$$
\begin{aligned}
&\frac{1}{s}\sum_{k \in K}\varphi(x_k) - \bigl(\Phi(b) - \Phi(a)\bigr) \\
&\quad = \sum_{k \in K'}\Bigl(\frac{\varphi(x_k)}{s} - D_k\Bigr) \\
&\qquad + \frac{\varphi(x_{k_1})}{s} \\
&\qquad - \bigl(\Phi(x_{k_0}) - \Phi(a)\bigr) \\
&\qquad - \bigl(\Phi(b) - \Phi(x_{k_1})\bigr)
\end{aligned}
$$
이다.

네 항의 어림. 합 (4)의 (iii), (ii), (iv)와 조각마다의 어림에 의해 첫 항의 절댓값은 $M\kappa/s^2$ 이하이고, (1)의 (iii)의 증명에서 $M \le (b - a)s$이므로 $\kappa(b - a)/s$ 이하이다. 둘째 항은 $0$과 $\kappa/s$ 사이에 있다. (1)의 (ii)에 의해 $a \le x_{k_0} < a + 1/s$이므로, $\Phi$가 순증가이고 립시츠 부등식을 만족한다는 것에서 $0 \le \Phi(x_{k_0}) - \Phi(a) \le \kappa(x_{k_0} - a) < \kappa/s$이다. 같은 방법으로 $0 \le \Phi(b) - \Phi(x_{k_1}) < \kappa/s$이다. [[triangle-inequality|삼각부등식]]으로 네 항을 합하면 차의 절댓값은
$$
\frac{\kappa\,(b - a)}{s} + \frac{3\kappa}{s} = \frac{\kappa\,(b - a + 3)}{s}
$$
이하이다.
:::

## 예시와 반례

:::example[s = 5, c = 50, [−1, 1] 에서의 합]
$s = 5$, $c = 50$, $a = -1$, $b = 1$이면 $x_k = (k - 50)/5$이고 $k_0 = 45$, $k_1 = 55$입니다. 끝의 두 격자 점 $x_{45} = -1$, $x_{55} = 1$이 정확히 $a$와 $b$에 놓이고, $K$는 원소가 $11 = (b - a)s + 1$개여서 (1)의 (iii)의 부등식이 등호입니다. 수치로 계산하면 $\frac{1}{5}\sum_{k=45}^{55}\varphi(x_k) \approx 0.72947$이고 $\Phi(1) - \Phi(-1) \approx 0.68269$이어서 차는 약 $0.04678$입니다. (2)가 허락하는 차는 $5/(5\sqrt{2\pi}) \approx 0.39894$입니다. 실제 차는 마지막 직사각형이 $b$를 넘어 삐져나간 넓이 $\varphi(1)/5 \approx 0.04839$와 가깝습니다.
:::

:::counterexample[격자 점이 하나도 없는 [a, b]]
$s = 5$, $c = 50$, $a = 0.05$, $b = 0.15$이면 $(b - a)s = 1/2 < 1$이고, $c + as = 50.25$, $c + bs = 50.75$ 사이에 정수가 없어 $k_0 = 51 > 50 = k_1$, 곧 $K = \emptyset$입니다. 이때 합은 $0$이고 $\int_a^b\varphi(t)\,dt \approx 0.03968$은 $0$이 아닙니다. (1)의 (iv)의 가정 $(b - a)s \ge 1$을 빼면 $K$가 공집합일 수 있고, 그래도 (2)는 성립합니다(차 $0.03968$은 $(b - a + 3)/(5\sqrt{2\pi}) \approx 0.24734$보다 작습니다).
:::

## 역사와 맥락

이항확률의 합이 표준정규 밀도함수 아래의 넓이로 간다는 드무아브르–라플라스 정리의 증명은 두 부분으로 나뉩니다. 하나는 이항확률 하나하나를 $\varphi$의 값으로 어림하는 국소 극한 정리이고, 다른 하나는 그 값들의 합을 적분으로 바꾸는 이 항목의 계산입니다. Grinstead 와 Snell 의 교과서는 뒤의 부분을 "막대의 높이를 더하면 넓이에 가까워지리라 기대할 수 있다"는 말과 "국소 근사를 더하면 증명된다"는 말로만 적습니다. Cerf 의 해설은 $\exp(-t)$가 감소한다는 것으로 격자 점의 값을 적분으로 누릅니다. 이 항목은 $\varphi$의 기울기와 높이의 어림으로 $0$을 가운데 둔 구간까지 한꺼번에 다루고, 차를 상수를 밝힌 부등식으로 적습니다.

## 확인 질문

:::check[(2)의 위 끝은 s 가 두 배가 되면 어떻게 바뀌는가?]
$(b - a + 3)/(s\sqrt{2\pi})$는 $s$에 반비례하므로 절반이 됩니다. 격자의 간격 $1/s$가 절반이 되기 때문입니다. 위 예시의 $s = 5$, $[-1, 1]$에서 실제 차는 약 $0.04678$이고, $s = 10$, $c = 100$이면 실제 차는 약 $0.02379$로 거의 절반입니다.
:::

:::check[c 를 정수만큼 바꾸면 합은 어떻게 되는가?]
$c$를 $c + m$($m$은 정수)으로 바꾸면 새 격자 점은 $(k - c - m)/s = x_{k-m}$이므로, 격자 점의 집합은 그대로이고 번호만 $m$만큼 밀립니다. 따라서 $K$는 $\{k + m : k \in K\}$로 바뀌고 합은 그대로입니다. $c$를 정수가 아닌 수만큼 바꾸면 격자 점 자체가 옮겨 가서 합이 달라질 수 있습니다.
:::
