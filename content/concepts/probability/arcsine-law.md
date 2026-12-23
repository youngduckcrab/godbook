---
title: 단순 걷기의 아크사인 법칙
title_en: Arcsine Law for the Simple Walk
aliases: [아크사인 법칙, 아크사인 분포, 마지막 귀환 시각의 극한 분포, 0 위에 머문 시간의 극한 분포, arcsine law, arc sine law, Lévy arcsine law for random walk]
kind: theorem
field: probability
msc: ["60F05", "60G50"]
level: undergrad
summary: 2m 걸음의 단순 걷기에서 마지막으로 0 에 있던 시각을 2m 으로 나눈 값이 x 이하일 확률과 0 위에 머문 시간의 비율이 x 이하일 확률은, m 이 커질 때 둘 다 arccos(1 − 2x)/π 로 간다. 가운데 구간에서는 어림의 오차를 상수까지 밝혀 증명한다.
requires: [simple-walk-on-integers, last-visit-to-zero, time-on-the-positive-side, inverse-cosine, sum-over-a-finite-set, square-root-exists, order-properties-of-reals, central-binomial-coefficient-and-wallis, composition-of-continuous-functions, chain-rule, mean-value-theorem, binomial-sums-as-riemann-sums, finite-sums-in-a-ring, limit-of-sum-and-product, squeeze-lemma]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "12.3 Arc Sine Laws p.493 (24971–25018줄), Theorem 12.6 p.496, Exercises 의 1 p.496 (25153–25165줄)"
    checked: original
    note: "출처는 u_{2k} 가 1/√(πk) 와 비슷하다는 것에서 시작해, x 가 0 과 1 사이의 수일 때 k < xm 인 확률의 합이 (2/π) arcsin √x 에 가깝다고 어림 기호로 적고, k 가 작거나 m 에 가까운 항을 따로 다루지는 않는다. (2)의 함수 A 는 이 함수와 같다(θ = arccos(1 − 2x) 이면 sin²(θ/2) = x 이다). 연습문제 1 은 걸음이 0 의 어느 쪽에 있는지를 1 과 −1 로 적은 것의 평균이 x 보다 작을 확률의 극한을 구하게 하고, 이것은 (6)의 둘째 극한을 [−1, 1] 로 옮겨 적은 것이다. (3)의 상수와 (4)의 양 끝을 다루는 증명은 이 사이트가 썼다. (1)의 두 부등식은 중심 이항계수의 월리스 어림에서 나온다. Theorem 12.6 은 걸음의 분포가 연속이고 대칭인 걷기에서 처음 최댓값에 이르는 시각의 비율도 같은 극한 분포를 갖는다고 증명 없이 적는다."
  - ref: pitters-second-arcsine-law-via-ballot
    loc: "Introduction, Theorem 1 (p.1), p.2 의 첫 문단"
    checked: original
    note: "Theorem 1 은 브라운 운동이 0 위에 머문 시간의 비율이 밀도 1/(π√(x(1 − x))) 인 분포를 갖는다는 것이다. 이 밀도가 (2)의 도함수이고, (6)의 둘째 극한은 걸음 수가 유한한 걷기에서 같은 분포를 극한으로 얻는다. p.2 는 브라운 운동을 걷기의 극한으로 보는 증명이 있다고 문헌을 가리킨다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathsf{W}_n$, 확률 $P_n$, $u_{2m}$은 [[simple-walk-on-integers|정수 위의 단순 걷기]]의 것이고, $\mathsf{L}_{2m}$은 [[last-visit-to-zero|마지막으로 0 에 있던 시각]]의, $\mathsf{U}_{2m}$은 [[time-on-the-positive-side|0 위에 머문 시간]]의 것이다. $\arccos$는 [[inverse-cosine|아크코사인]]의, 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. $0 \le x \le 1$인 실수 $x$에 대하여
$$
\mathsf{A}(x) = \frac{\arccos(1 - 2x)}{\pi}
$$
로 둔다. $m$이 자연수이고 $a$, $b$가 $0 \le a \le b \le 1$인 실수일 때 $am \le k \le bm$인 정수 $k$ 전체의 집합을 $K_m(a, b)$로 쓴다. 이 집합은 $\{0, \dots, m\}$의 부분집합이므로 유한집합이다.

다음이 성립한다. 아래에서 $m$은 자연수이다.

1. (한 항의 어림) $k$가 $0 < k < m$인 정수이면
   $$
   \begin{aligned}
   &\frac{r_{m,k}}{\pi\sqrt{k(m - k)}} \le u_{2k}\,u_{2m-2k} \\
   &\qquad < \frac{1}{\pi\sqrt{k(m - k)}}, \\
   &r_{m,k} = \frac{1}{\sqrt{\bigl(1 + \frac{1}{2k}\bigr)\bigl(1 + \frac{1}{2(m-k)}\bigr)}}
   \end{aligned}
   $$
   이다.
2. (함수 $\mathsf{A}$) $\mathsf{A}$는 $[0, 1]$ 위의 순증가인 연속함수이고 $\mathsf{A}(0) = 0$, $\mathsf{A}(\tfrac12) = \tfrac12$, $\mathsf{A}(1) = 1$이다. $0 \le x \le 1$이면 $\mathsf{A}(1 - x) = 1 - \mathsf{A}(x)$이다. $0 < x < 1$이면 $\mathsf{A}$는 $x$에서 미분가능하고 $\mathsf{A}'(x) = \dfrac{1}{\pi\sqrt{x(1 - x)}}$이다.
3. (가운데 구간의 합) $0 < a < b < 1$이고 $\delta = a(1 - b)$이면
   $$
   \begin{aligned}
   &\Bigl|\sum_{k \in K_m(a,b)} \frac{1}{\pi\sqrt{k(m-k)}} \\
   &\qquad - \bigl(\mathsf{A}(b) - \mathsf{A}(a)\bigr)\Bigr| \\
   &\quad \le \frac{1}{m} \cdot \frac{1}{\pi\sqrt{\delta}}\Bigl(3 + \frac{1}{2\delta}\Bigr)
   \end{aligned}
   $$
   이다.
4. (분포의 극한) $0 \le x \le 1$이면
   $$
   \lim_{m \to \infty} \sum_{k \in K_m(0,x)} u_{2k}\,u_{2m-2k} = \mathsf{A}(x)
   $$
   이다.
5. (구간의 확률의 극한) $0 \le a < b \le 1$이면
   $$
   \begin{aligned}
   &\lim_{m \to \infty} \sum_{k \in K_m(a,b)} u_{2k}\,u_{2m-2k} \\
   &\quad = \mathsf{A}(b) - \mathsf{A}(a)
   \end{aligned}
   $$
   이다.
6. (**아크사인 법칙**, arcsine law) $0 \le x \le 1$이면
   $$
   \begin{aligned}
   &\lim_{m \to \infty} P_{2m}(\mathsf{L}_{2m} \le 2xm) = \mathsf{A}(x), \\
   &\lim_{m \to \infty} P_{2m}(\mathsf{U}_{2m} \le 2xm) = \mathsf{A}(x)
   \end{aligned}
   $$
   이다.
:::

:::english
The set $\mathsf{W}_n$, the probability $P_n$ and $u_{2m}$ are as in the entry on the simple walk on the integers, $\mathsf{L}_{2m}$ is as in the entry on the last visit to $0$, and $\mathsf{U}_{2m}$ is as in the entry on the time spent on the positive side. The function $\arccos$ and sums over finite sets are as in their entries. For a real number $x$ with $0 \le x \le 1$ put
$$
\mathsf{A}(x) = \frac{\arccos(1 - 2x)}{\pi}.
$$
For a natural number $m$ and real numbers $a$, $b$ with $0 \le a \le b \le 1$, the set of all integers $k$ with $am \le k \le bm$ is written $K_m(a, b)$. It is a subset of $\{0, \dots, m\}$ and hence finite.

The following hold. Below, $m$ is a natural number.

1. (Estimate of one term) If $k$ is an integer with $0 < k < m$, then
   $$
   \begin{aligned}
   &\frac{r_{m,k}}{\pi\sqrt{k(m - k)}} \le u_{2k}\,u_{2m-2k} \\
   &\qquad < \frac{1}{\pi\sqrt{k(m - k)}}, \\
   &r_{m,k} = \frac{1}{\sqrt{\bigl(1 + \frac{1}{2k}\bigr)\bigl(1 + \frac{1}{2(m-k)}\bigr)}}.
   \end{aligned}
   $$
2. (The function $\mathsf{A}$) $\mathsf{A}$ is a strictly increasing continuous function on $[0, 1]$ with $\mathsf{A}(0) = 0$, $\mathsf{A}(\tfrac12) = \tfrac12$ and $\mathsf{A}(1) = 1$. If $0 \le x \le 1$, then $\mathsf{A}(1 - x) = 1 - \mathsf{A}(x)$. If $0 < x < 1$, then $\mathsf{A}$ is differentiable at $x$ and $\mathsf{A}'(x) = \dfrac{1}{\pi\sqrt{x(1 - x)}}$.
3. (Sums over a middle interval) If $0 < a < b < 1$ and $\delta = a(1 - b)$, then
   $$
   \begin{aligned}
   &\Bigl|\sum_{k \in K_m(a,b)} \frac{1}{\pi\sqrt{k(m-k)}} \\
   &\qquad - \bigl(\mathsf{A}(b) - \mathsf{A}(a)\bigr)\Bigr| \\
   &\quad \le \frac{1}{m} \cdot \frac{1}{\pi\sqrt{\delta}}\Bigl(3 + \frac{1}{2\delta}\Bigr).
   \end{aligned}
   $$
4. (Limit of the distribution) If $0 \le x \le 1$, then
   $$
   \lim_{m \to \infty} \sum_{k \in K_m(0,x)} u_{2k}\,u_{2m-2k} = \mathsf{A}(x).
   $$
5. (Limit of the probability of an interval) If $0 \le a < b \le 1$, then
   $$
   \begin{aligned}
   &\lim_{m \to \infty} \sum_{k \in K_m(a,b)} u_{2k}\,u_{2m-2k} \\
   &\quad = \mathsf{A}(b) - \mathsf{A}(a).
   \end{aligned}
   $$
6. (**Arcsine law**) If $0 \le x \le 1$, then
   $$
   \begin{aligned}
   &\lim_{m \to \infty} P_{2m}(\mathsf{L}_{2m} \le 2xm) = \mathsf{A}(x), \\
   &\lim_{m \to \infty} P_{2m}(\mathsf{U}_{2m} \le 2xm) = \mathsf{A}(x).
   \end{aligned}
   $$
:::

## 직관

[[last-visit-to-zero|마지막으로 0 에 있던 시각]]이 $2k$일 확률은 $u_{2k}\,u_{2m-2k}$이고, $u_{2k}$는 $1/\sqrt{\pi k}$에 가깝습니다. $k/m = t$로 두면 이 확률은 $\tfrac1m \cdot \tfrac{1}{\pi\sqrt{t(1-t)}}$에 가까우므로, $am \le k \le bm$에서 더한 값은 폭이 $\tfrac1m$인 막대의 넓이를 더한 것이 됩니다. $m$이 커지면 이 합은 곡선 $\tfrac{1}{\pi\sqrt{t(1-t)}}$ 아래의 넓이, 곧 이 함수의 원시함수 $\mathsf{A}$의 차로 갑니다.

이 곡선은 가운데가 낮고 양 끝에서 한없이 높아지는 그릇 모양입니다. 그래서 (3)의 오차의 상한은 $a$가 $0$에, 또는 $b$가 $1$에 가까워지면 쓸모없이 커집니다. (4)의 증명은 끝을 바로 어림하지 않습니다. 확률을 모두 더하면 $1$이고 $\mathsf{A}(1) - \mathsf{A}(0)$도 $1$이므로, 가운데에 거의 다 있다는 것을 알면 끝에 남은 양이 작다는 것도 알 수 있습니다.

"아크사인"이라는 이름은 $\mathsf{A}(x)$를 사인의 역함수로도 적을 수 있기 때문에 붙었습니다. $\theta = \arccos(1 - 2x)$이면 $\sin(\theta/2) = \sqrt{x}$이고 $\mathsf{A}(x) = \theta/\pi$입니다.

(6)의 두 극한은 $m$마다 따로 구한 확률의 극한입니다. 앞서 있던 시간의 비율이 $\tfrac{1}{10}$ 이하이거나 $\tfrac{9}{10}$ 이상일 확률은 약 $0.41$로 가고, $\tfrac{4}{10}$과 $\tfrac{6}{10}$ 사이일 확률은 약 $0.13$으로 갑니다.

## 증명

:::idea
이웃한 두 점 $k/m$, $(k+1)/m$ 사이에서 $\mathsf{A}$가 늘어난 양을 평균값 정리로 한 항과 견주고, 이웃한 항이 지워지는 합으로 (3)을 얻습니다. 양 끝은 전체 합이 $1$이라는 것으로 처리합니다.
:::

:::hint
$g = \mathsf{A}'$가 $[a, b]$에서 어떤 상수 $L$로 $|g(s) - g(t)| \le L|s - t|$를 만족하는지 $\delta = a(1 - b)$로 적어 보세요.
:::

:::hint
(4)에서 $0 < x < 1$일 때, 아래쪽 어림은 작은 $a$로 $K_m(a, x)$ 위의 합을 쓰고, 위쪽 어림은 $1$에서 $K_m(x', b)$ 위의 합을 빼서 얻어 보세요. 여기서 $x < x' < b < 1$입니다.
:::

:::proof
[[inverse-cosine|아크코사인]]의 번호를 "아크코사인의 (5)"처럼 쓴다. 제곱근의 계산은 [[square-root-exists|제곱근의 존재]]의 (2)로, 부등식의 계산은 [[order-properties-of-reals]]로 한다. $0 < t < 1$에서 $g(t) = \dfrac{1}{\pi\sqrt{t(1 - t)}}$로 둔다.

**1의 증명.** [[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]의 (1)에 의해 자연수 $j$에서
$$
\frac{1}{\sqrt{\pi j}\,\sqrt{1 + \frac{1}{2j}}} \le u_{2j} < \frac{1}{\sqrt{\pi j}}
$$
이다($u_{2j} = C(2j, j)/4^j$). 이것을 $j = k$와 $j = m - k$에 쓰고 양수끼리 곱한다.

**2의 증명.** $0 \le x \le 1$이면 $-1 \le 1 - 2x \le 1$이다. $x$가 커지면 $1 - 2x$는 작아지고 $\arccos$는 순감소이므로(아크코사인의 (5)) $\mathsf{A}$는 순증가이다. 연속은 아크코사인의 (5)와 [[composition-of-continuous-functions|연속함수의 합성]]의 (3)이다. 세 값과 $\mathsf{A}(1 - x) = 1 - \mathsf{A}(x)$는 아크코사인의 (3)과 $1 - 2(1 - x) = -(1 - 2x)$에서 나온다. $0 < x < 1$이면 아크코사인의 (6)의 (i)과 [[chain-rule|연쇄법칙]]의 (3)에 의해
$$
\begin{aligned}
\mathsf{A}'(x) &= \frac{1}{\pi} \cdot \frac{2}{\sqrt{1 - (1 - 2x)^2}} \\
&= \frac{2}{\pi\sqrt{4x(1 - x)}} = g(x)
\end{aligned}
$$
이다.

**3의 증명.** $a \le t \le b$이면 $t(1 - t) \ge a(1 - b) = \delta > 0$이므로 $0 < g(t) \le M$이다. 여기서 $M = \tfrac{1}{\pi\sqrt{\delta}}$이다. $s, t \in [a, b]$에 대하여 $v = s(1 - s)$, $w = t(1 - t)$로 두면
$$
\begin{aligned}
|w - v| &= |t - s|\,|1 - s - t| \\
&\le |t - s|
\end{aligned}
$$
이고
$$
\begin{aligned}
\Bigl|\frac{1}{\sqrt{v}} - \frac{1}{\sqrt{w}}\Bigr| &= \frac{|w - v|}{\sqrt{v}\sqrt{w}(\sqrt{v} + \sqrt{w})} \\
&\le \frac{|t - s|}{2\delta\sqrt{\delta}}
\end{aligned}
$$
이다. 따라서 $L = \tfrac{1}{2\pi\delta\sqrt{\delta}}$로 두면 $|g(s) - g(t)| \le L|s - t|$이다. (2)와 [[mean-value-theorem|평균값 정리]]에 의해 $a \le s < t \le b$이면 $\mathsf{A}(t) - \mathsf{A}(s) = g(\xi)(t - s)$인 $\xi \in (s, t)$가 있고, 특히 $0 < \mathsf{A}(t) - \mathsf{A}(s) \le M(t - s)$이다.

$k \in K_m(a, b)$이면 $0 < k < m$이고 $\tfrac{1}{\pi\sqrt{k(m - k)}} = \tfrac1m g(\tfrac{k}{m})$이다. [[binomial-sums-as-riemann-sums|표준정규 밀도함수의 격자 합]]의 (1)을 $c = 0$, $s = m$에 쓰면, $K_m(a, b)$는 공집합이거나 $\{k_0, \dots, k_1\}$ 꼴이다.

공집합이면 그 (iv)에 의해 $(b - a)m < 1$이므로 $0 < \mathsf{A}(b) - \mathsf{A}(a) \le M(b - a) < \tfrac{M}{m}$이고, 주장하는 상한은 $\tfrac{3M + L}{m}$이므로 성립한다.

$K_m(a, b) = \{k_0, \dots, k_1\}$이고 $k_0 \le k_1$이라 하자. $x_k = \tfrac{k}{m}$로 쓰면 그 (ii)에 의해 $a \le x_{k_0} < a + \tfrac1m$이고 $b - \tfrac1m < x_{k_1} \le b$이다. $k_0 \le k < k_1$이면 위에서 본 $\xi \in (x_k, x_{k+1})$로
$$
\begin{aligned}
&\Bigl|\tfrac1m g(x_k) - \bigl(\mathsf{A}(x_{k+1}) - \mathsf{A}(x_k)\bigr)\Bigr| \\
&\quad = \tfrac1m |g(x_k) - g(\xi)| \le \tfrac{L}{m^2}
\end{aligned}
$$
이다. 이런 $k$는 $k_1 - k_0 \le (b - a)m \le m$개이고 $\mathsf{A}(x_{k+1}) - \mathsf{A}(x_k)$를 모두 더하면 이웃한 항이 지워져 $\mathsf{A}(x_{k_1}) - \mathsf{A}(x_{k_0})$이므로([[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (vi))
$$
\begin{aligned}
&\Bigl|\sum_{k=k_0}^{k_1 - 1} \tfrac1m g(x_k) \\
&\quad - \bigl(\mathsf{A}(x_{k_1}) - \mathsf{A}(x_{k_0})\bigr)\Bigr| \le \tfrac{L}{m}
\end{aligned}
$$
이다. 남은 항 $\tfrac1m g(x_{k_1})$은 $0$과 $\tfrac{M}{m}$ 사이에 있고, $\mathsf{A}(b) - \mathsf{A}(x_{k_1})$과 $\mathsf{A}(x_{k_0}) - \mathsf{A}(a)$도 $0$과 $\tfrac{M}{m}$ 사이에 있다. 삼각부등식에 의해 구하는 차는 $\tfrac{L + 3M}{m}$ 이하이고, $L + 3M = \tfrac{1}{\pi\sqrt{\delta}}\bigl(3 + \tfrac{1}{2\delta}\bigr)$이다.

**가운데 구간의 확률.** $0 < a < b < 1$이면
$$
\begin{aligned}
&\lim_{m \to \infty} \sum_{k \in K_m(a,b)} u_{2k}\,u_{2m-2k} \\
&\quad = \mathsf{A}(b) - \mathsf{A}(a)
\end{aligned}
$$
임을 보이자. 왼쪽의 합을 $S_m$, (3)의 합을 $R_m$이라 하고 $\eta$를 $a$와 $1 - b$ 가운데 크지 않은 수라 하자. $k \in K_m(a, b)$이면 $k \ge \eta m$이고 $m - k \ge \eta m$이므로 (1)의 $r_{m,k}$는 $\bigl(1 + \tfrac{1}{2\eta m}\bigr)^{-1}$ 이상이다. (1)을 더하면
$$
\Bigl(1 + \frac{1}{2\eta m}\Bigr)^{-1} R_m \le S_m \le R_m
$$
이다. (3)에 의해 $R_m$은 $\mathsf{A}(b) - \mathsf{A}(a)$로 수렴하고 앞의 인수는 $1$로 수렴하므로, [[limit-of-sum-and-product|극한의 사칙연산]]과 [[squeeze-lemma|조임 정리]]에 의해 주장이 나온다.

**4의 증명.** $F_m(x) = \sum_{k \in K_m(0,x)} u_{2k}\,u_{2m-2k}$로 쓴다. [[last-visit-to-zero|마지막으로 0 에 있던 시각]]의 (2)에 의해 $F_m(1) = 1 = \mathsf{A}(1)$이다. $F_m(0) = u_{2m}$은 [[simple-walk-on-integers|정수 위의 단순 걷기]]의 (6)의 (iii)에 의해 $0 = \mathsf{A}(0)$으로 수렴한다.

$0 < x < 1$이고 $\varepsilon > 0$이라 하자. $\mathsf{A}$가 $0$, $x$, $1$에서 연속이므로 $0 < a < x < x' < b < 1$이고 $\mathsf{A}(a) < \varepsilon$, $\mathsf{A}(x') < \mathsf{A}(x) + \varepsilon$, $\mathsf{A}(b) > 1 - \varepsilon$인 $a$, $x'$, $b$가 있다. 항은 모두 양수이고, $K_m(a, x) \subseteq K_m(0, x)$이며, $K_m(x', b)$와 $K_m(0, x)$는 서로소인 $\{0, \dots, m\}$의 부분집합이고, $\{0, \dots, m\}$ 위의 합은 $1$이다. 따라서
$$
\begin{aligned}
&\sum_{k \in K_m(a,x)} u_{2k}\,u_{2m-2k} \le F_m(x) \\
&\quad \le 1 - \sum_{k \in K_m(x',b)} u_{2k}\,u_{2m-2k}
\end{aligned}
$$
이다. 앞에서 보인 것에 의해 왼쪽 끝은 $\mathsf{A}(x) - \mathsf{A}(a) > \mathsf{A}(x) - \varepsilon$으로, 오른쪽 끝은
$$
\begin{aligned}
&1 - \mathsf{A}(b) + \mathsf{A}(x') \\
&\quad < \mathsf{A}(x) + 2\varepsilon
\end{aligned}
$$
으로 수렴한다. 그러므로 어떤 자연수 이상의 모든 $m$에서 $\mathsf{A}(x) - \varepsilon < F_m(x) < \mathsf{A}(x) + 2\varepsilon$이다. $\varepsilon$은 임의의 양수이므로 $F_m(x)$는 $\mathsf{A}(x)$로 수렴한다.

**5의 증명.** $a = 0$이면 $\mathsf{A}(0) = 0$이므로 (4)이다. $a > 0$이라 하자. $K_m(0, b)$는 $K_m(a, b)$와 $k < am$인 $k$의 집합으로 나뉘고, 뒤의 집합은 $K_m(0, a)$에서 $am$이 정수일 때 $k = am$ 하나를 뺀 것이다. $am$이 정수이면 $e_m = u_{2am}\,u_{2m-2am}$, 아니면 $e_m = 0$으로 두면 구하는 합은 $F_m(b) - F_m(a) + e_m$이다. $am$이 정수이면 자연수이고 $u_{2m-2am} \le 1$이므로 $0 \le e_m < \tfrac{1}{\sqrt{\pi a m}}$이다. 따라서 $e_m$은 $0$으로 수렴하고, (4)에 의해 합은 $\mathsf{A}(b) - \mathsf{A}(a)$로 수렴한다.

**6의 증명.** $\mathsf{L}_{2m}$의 값은 $0 \le k \le m$인 정수 $k$로 $2k$이고, $2k \le 2xm$인 것은 정확히 $k \in K_m(0, x)$일 때이다. 마지막으로 $0$에 있던 시각의 (1)에 의해 첫째 확률은 $F_m(x)$이다. [[time-on-the-positive-side|0 위에 머문 시간]]의 (2)에 의해 둘째 확률도 $F_m(x)$이다. (4)를 쓴다.
:::

## 예시와 반례

:::example[처음 10분의 1 안에 마지막으로 0 에 있을 확률]
$\mathsf{A}(\tfrac{1}{10}) = \arccos(0.8)/\pi$는 약 $0.2048$입니다. 걸음 수가 많으면, 전체의 처음 $\tfrac1{10}$이 지난 뒤로 한 번도 $0$에 있지 않을 확률이 다섯에 하나꼴입니다. 정확한 확률은 $m = 10$에서 약 $0.2689$, $m = 100$에서 약 $0.2121$, $m = 1000$에서 약 $0.2056$입니다. 극한과의 차는 차례로 약 $0.0641$, $0.0073$, $0.0007$입니다.
:::

:::example[네 등분점의 값]
$\mathsf{A}(\tfrac14) = \arccos(\tfrac12)/\pi = \tfrac13$이고 $\mathsf{A}(\tfrac34) = \tfrac23$입니다. 앞서 있던 시간의 비율이 $\tfrac14$ 이하일 확률, $\tfrac14$과 $\tfrac34$ 사이일 확률, $\tfrac34$ 이상일 확률이 모두 $\tfrac13$로 갑니다. 가운데 구간의 길이가 양쪽 구간의 두 배인데도 확률의 극한은 같습니다.
:::

:::counterexample[m = 1 에서의 확률]
(6)은 극한에 관한 것이고 작은 $m$에서의 값은 $\mathsf{A}(x)$와 다릅니다. $m = 1$이면 $0 \le x < 1$인 모든 $x$에서 $P_2(\mathsf{L}_2 \le 2x) = P_2(\mathsf{L}_2 = 0) = \tfrac12$입니다. $x = 0$에서 $\mathsf{A}(0) = 0$과의 차가 $\tfrac12$입니다. $x = 0$에서의 확률 $u_{2m}$은 모든 $m$에서 양수이고, 극한에서만 $0$이 됩니다.
:::

## 확인 질문

:::check[(3)의 상한에서 a 를 0 으로 보내면 어떻게 되는가?]
$\delta = a(1 - b)$가 $0$으로 가므로 $\tfrac{1}{\sqrt{\delta}}\bigl(3 + \tfrac{1}{2\delta}\bigr)$은 한없이 커집니다. $m$을 고정하고 $a$를 $0$으로 보내면 (3)은 아무것도 말해 주지 않습니다. 그래서 (4)의 증명은 $a$를 먼저 정하고 $m$을 키웁니다.
:::

:::check[걸음 수가 많을 때, 마지막으로 0 에 있던 시각이 앞쪽 절반에 있을 확률은 무엇에 가까운가?]
$\mathsf{A}(\tfrac12) = \tfrac12$이므로 $P_{2m}(\mathsf{L}_{2m} \le m)$은 $\tfrac12$로 갑니다. $m$이 홀수이면 [[last-visit-to-zero|마지막으로 0 에 있던 시각]]의 (4)에 의해 정확히 $\tfrac12$이고, $m$이 짝수이면 $\tfrac12(1 + u_m^2)$입니다.
:::
