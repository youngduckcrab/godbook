---
title: 정규 근사의 계산 예
title_en: Examples of the Normal Approximation
aliases: [반 칸 보정, 이항확률의 합의 정규 근사, 1/2 correction, half-unit correction, normal approximation of binomial sums examples]
kind: proposition
field: probability
msc: ["60F05", "60E05"]
level: undergrad
summary: 이항확률의 합 하나에 드무아브르–라플라스 정리의 구간을 두 가지로 잡을 수 있다는 것(끝점을 반 칸씩 넓혀도 합이 같다)과, 그 두 정규 근사값의 차만큼은 어느 한쪽이 반드시 틀린다는 것을 보이고, 동전 100번에서 정리의 명시적 어림이 1보다 커 아무것도 보장하지 않는다는 것을 확인한 뒤, 보정한 근사와 보정하지 않은 근사를 실제 값과 견준다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, square-root-exists, exponential-function, laws-of-exponential-function, definition-of-pi, continuous-function, derivative, differentiable-implies-continuous, mean-value-theorem, sum-over-a-finite-set, binomial-distribution, standard-normal-density, standard-normal-cumulative-function, local-de-moivre-laplace-theorem, de-moivre-laplace-theorem]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.1절 Central Limit Theorem for Bernoulli Trials, Approximation of Binomial Probabilities 소절과 Example 9.2 (p.330–332, prob.txt 줄 16712–16798), 9.1절 연습문제 1 (p.338, 줄 17052–17058), 12 (p.339, 줄 17123–17125); 3.2절 Combinations, Table 3.8 (p.99, 줄 5063–5075)"
    checked: original
    note: "출처는 P(i ≤ S_n ≤ j) 를 i − 1/2 와 j + 1/2 를 표준화한 두 점 사이의 정규 넓이로 어림하는 것이 'a slightly more accurate approximation' 이라고 적고(p.330–332), 뒤에서 이것을 'the 1/2 correction' 이라 부른다(p.332). 이 항목의 반 칸 보정한 정규 근사값은 그 어림이다. 출처는 근사가 'only approximations' 이며 때로 실제 값과 멀다고 적는다(p.332, 연습문제 12 를 가리킨다). 출처 Example 9.2(p.332)는 동전 100번에 앞면이 40번부터 60번까지일 확률을 2NA(0, 2.1) ≈ .9642, 실제 값 .96480 으로, 35번부터 65번까지를 2NA(0, 3.1) = .9980, 실제 값 .99821 로 적는다. 예시 '동전 $100$번에 앞면이 $40$번부터 $60$번까지'는 이 예와 같은 n, p, 범위이고, 이 항목은 보정하지 않은 값과 (1)–(3)의 어림을 더한다. 다시 계산하면 보정한 값은 0.964271… 과 0.998064… 이고 실제 값은 0.964799… 과 0.998210… 이다. 출처 9.1절 연습문제 12(p.339)는 동전 400번에서 앞면의 수가 200 − x 와 200 + x 사이일 확률이 대략 .80 이 되는 x 를 묻는다. 예시 '동전 $100$번에 앞면이 $45$번부터 $55$번까지'의 T_{45,55} 는 출처 Table 3.8(p.99)에 적힌 열한 확률의 합이고, 9.1절 연습문제 1 (b)(p.338)는 같은 동전에서 끝점을 뺀 P(45 < S_100 < 55) 를 어림하라고 묻는다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 반 칸 보정의 반례(n = 20, p = 3/10), 동전 100번의 꼬리, n = 10^4 의 어림을 다시 계산"
updated: 2026-12-17
---

:::statement
이항분포 $b_{n,p}$는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이고, 표준정규 밀도함수 $\varphi(x)$와 표준정규 누적함수 $\Phi(x)$는 [[standard-normal-density|표준정규 밀도함수]]와 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다. $s = \sqrt{npq}$, $x_k = (k - np)/s$, $B_n(A)$는 [[local-de-moivre-laplace-theorem|드무아브르–라플라스 국소 극한 정리]]의 것이고, $K_n$과 $P_n$은 [[de-moivre-laplace-theorem|드무아브르–라플라스 정리]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다.

$p$를 $0 < p < 1$인 실수, $q = 1 - p$, $n$을 자연수라 하고 $h = 1/(2s)$로 둔다. $0 \le i \le j \le n$인 정수 $i$, $j$에 대하여
$$
\begin{aligned}
T_{i,j} &= \sum_{k \in \{i, \dots, j\}} b_{n,p}(k), \\
G^0_{i,j} &= \Phi(x_j) - \Phi(x_i), \\
G^1_{i,j} &= \Phi(x_j + h) - \Phi(x_i - h)
\end{aligned}
$$
로 둔다. $G^1_{i,j}$를 $T_{i,j}$의 **반 칸 보정한 정규 근사값**이라 한다. $h$, $T_{i,j}$, $G^0_{i,j}$, $G^1_{i,j}$는 이 항목에서만 쓰는 이름이다.

1. (같은 합을 주는 두 구간) $\{0, \dots, n\}$의 원소 $k$ 가운데 $x_i \le x_k \le x_j$인 것 전체의 집합과 $x_i - h \le x_k \le x_j + h$인 것 전체의 집합은 모두 $\{i, \dots, j\}$이다. 따라서 $i < j$이면, 드무아브르–라플라스 정리의 $P_n$을 $a = x_i$, $b = x_j$에 쓴 것과 $a = x_i - h$, $b = x_j + h$에 쓴 것은 모두 $T_{i,j}$이다.
2. (어느 한쪽은 틀린다) 실수 $u$와 양의 실수 $t$에 대하여
   $$
   \begin{aligned}
   &\Phi(u + t) - \Phi(u) \\
   &\quad \ge t\,\min\bigl(\varphi(u), \varphi(u + t)\bigr) \\
   &\quad > 0
   \end{aligned}
   $$
   이다. 따라서
   $$
   \begin{aligned}
   &|T_{i,j} - G^0_{i,j}| + |T_{i,j} - G^1_{i,j}| \\
   &\quad \ge G^1_{i,j} - G^0_{i,j} > 0
   \end{aligned}
   $$
   이고, $|T_{i,j} - G^0_{i,j}|$와 $|T_{i,j} - G^1_{i,j}|$ 가운데 적어도 하나는 $(G^1_{i,j} - G^0_{i,j})/2$ 이상이다.
3. (동전 $100$번) $n = 100$, $p = 1/2$, $i = 40$, $j = 60$이면 $s = 5$, $h = 1/10$, $x_{40} = -2$, $x_{60} = 2$이고
   $$
   G^1_{40,60} - G^0_{40,60} \ge \frac{\varphi(2.1)}{5}
   $$
   이다. 또 $a = -2$, $b = 2$이면 $A = 2$이고 $s \ge 2A$이지만, 드무아브르–라플라스 정리의 (2)의 오른쪽은 $1$보다 크다.
:::

:::english
The binomial distribution $b_{n,p}$, the standard normal density $\varphi(x)$ and cumulative function $\Phi(x)$ are as in their entries; $s = \sqrt{npq}$, $x_k = (k - np)/s$ and $B_n(A)$ are those of the local de Moivre–Laplace theorem, and $K_n$, $P_n$ are those of the de Moivre–Laplace theorem.

Let $0 < p < 1$, $q = 1 - p$, let $n$ be a natural number and put $h = 1/(2s)$. For integers $0 \le i \le j \le n$ put
$$
\begin{aligned}
T_{i,j} &= \sum_{k \in \{i, \dots, j\}} b_{n,p}(k), \\
G^0_{i,j} &= \Phi(x_j) - \Phi(x_i), \\
G^1_{i,j} &= \Phi(x_j + h) - \Phi(x_i - h).
\end{aligned}
$$
We call $G^1_{i,j}$ the **normal approximation of $T_{i,j}$ with the half-unit correction**. The names $h$, $T_{i,j}$, $G^0_{i,j}$, $G^1_{i,j}$ are used only in this entry.

1. (Two intervals giving the same sum) The set of $k \in \{0, \dots, n\}$ with $x_i \le x_k \le x_j$ and the set of those with $x_i - h \le x_k \le x_j + h$ are both $\{i, \dots, j\}$. Hence, if $i < j$, the $P_n$ of the de Moivre–Laplace theorem for $a = x_i$, $b = x_j$ and for $a = x_i - h$, $b = x_j + h$ are both $T_{i,j}$.
2. (One of them is off) For a real number $u$ and a positive real number $t$,
   $$
   \begin{aligned}
   &\Phi(u + t) - \Phi(u) \\
   &\quad \ge t\,\min\bigl(\varphi(u), \varphi(u + t)\bigr) \\
   &\quad > 0.
   \end{aligned}
   $$
   Hence
   $$
   \begin{aligned}
   &|T_{i,j} - G^0_{i,j}| + |T_{i,j} - G^1_{i,j}| \\
   &\quad \ge G^1_{i,j} - G^0_{i,j} > 0,
   \end{aligned}
   $$
   and at least one of $|T_{i,j} - G^0_{i,j}|$, $|T_{i,j} - G^1_{i,j}|$ is at least $(G^1_{i,j} - G^0_{i,j})/2$.
3. (A coin tossed $100$ times) If $n = 100$, $p = 1/2$, $i = 40$, $j = 60$, then $s = 5$, $h = 1/10$, $x_{40} = -2$, $x_{60} = 2$, and
   $$
   G^1_{40,60} - G^0_{40,60} \ge \frac{\varphi(2.1)}{5}.
   $$
   Moreover, for $a = -2$, $b = 2$ we have $A = 2$ and $s \ge 2A$, but the right-hand side of (2) of the de Moivre–Laplace theorem exceeds $1$.
:::

## 직관

드무아브르–라플라스 정리는 $x_k$가 $a$와 $b$ 사이에 드는 $k$에 대한 이항확률의 합이 $\Phi(b) - \Phi(a)$로 간다고 말합니다. $n$을 하나 정해 놓고 이 정리로 합 $T_{i,j}$를 어림하려 하면, 구간 $[a, b]$를 고르는 방법이 하나가 아닙니다. 격자 점 $x_k$는 간격이 $1/s$이므로, 끝점을 이웃한 격자 점 쪽으로 반 칸($h = 1/(2s)$)까지 넓혀도 구간에 드는 $k$는 그대로입니다. 그래서 같은 합에 정규 근사값이 둘($G^0_{i,j}$와 $G^1_{i,j}$) 생기고, (2)에 의해 둘의 차만큼은 어느 한쪽이 틀립니다. (2)에 의해 그 차는 $h = 1/(2s)$에 $\varphi$의 두 값을 곱해 더한 것 이상이어서, 드무아브르–라플라스 정리의 (2)가 품은 $1/s$에 비례하는 항이 없어질 수 없는 까닭이 여기에 있습니다.

Grinstead 와 Snell 은 두 끝을 $1/2$씩 넓히는 쪽, 곧 $G^1_{i,j}$가 조금 더 정확한 어림이라고 적습니다. 아래 두 예시에서는 그쪽이 실제 값에 더 가깝지만, 이것은 계산으로 본 것이고 이 항목이 증명하는 것은 아닙니다. 반례에서 보듯 보정한 값이 더 먼 경우도 있습니다.

## 증명

:::idea
$x_k$는 $k$가 $1$ 늘 때마다 $1/s$씩 늘므로 반 칸 넓혀도 새 격자 점이 들어오지 않는다. $\Phi$의 증가량은 평균값 정리와 $\varphi$의 단조로 아래에서 누른다.
:::

:::proof
실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이다.

**(1)의 증명.** 정수 $k$에서 $x_k - x_i = (k - i)/s$이다. $k \ge i$이면 $x_k \ge x_i$이고, $k \le i - 1$이면 $x_k - x_i \le -1/s < -h$이다. 따라서 $x_i \le x_k$인 것과 $x_i - h \le x_k$인 것은 모두 정확히 $k \ge i$일 때이다. 같은 방법으로 $x_k \le x_j$인 것과 $x_k \le x_j + h$인 것은 모두 정확히 $k \le j$일 때이다. 그러므로 두 집합은 모두 $\{i, \dots, j\}$이다. $i < j$이면 $x_i < x_j$이고 $x_i - h < x_j + h$이므로 드무아브르–라플라스 정리의 $P_n$이 두 경우에 정해지고, 각각의 $K_n$이 $\{i, \dots, j\}$이므로 둘 다 $T_{i,j}$이다.

**(2)의 증명.** [[standard-normal-cumulative-function|표준정규 누적함수]]의 (4)에 의해 $\Phi$는 미분가능하고 $\Phi'(x) = \varphi(x)$이므로, [[differentiable-implies-continuous|미분가능하면 연속이다]]에 의해 $[u, u + t]$에서 연속이다. [[mean-value-theorem|평균값 정리]]에 의해 $\Phi(u + t) - \Phi(u) = t\,\varphi(c)$인 $c \in (u, u + t)$가 있다. $c \ge 0$이면 $|c| = c < u + t \le |u + t|$이고, $c < 0$이면 $|c| = -c < -u \le |u|$이다. 어느 경우든 [[standard-normal-density|표준정규 밀도함수]]의 (5)에 의해 $\varphi(c)$는 $\varphi(u + t)$ 이상이거나 $\varphi(u)$ 이상이고, 따라서 $\min\bigl(\varphi(u), \varphi(u + t)\bigr)$ 이상이다. 같은 항목의 (1)에 의해 이 최솟값은 양수이다.

$G^1_{i,j} - G^0_{i,j} = \bigl(\Phi(x_j + h) - \Phi(x_j)\bigr) + \bigl(\Phi(x_i) - \Phi(x_i - h)\bigr)$이고, 앞 문단을 $u = x_j$, $t = h$와 $u = x_i - h$, $t = h$에 쓰면 두 괄호는 양수이다. [[triangle-inequality|삼각부등식]]에 의해
$$
\begin{aligned}
&G^1_{i,j} - G^0_{i,j} \\
&\quad = \bigl|(T_{i,j} - G^0_{i,j}) - (T_{i,j} - G^1_{i,j})\bigr| \\
&\quad \le |T_{i,j} - G^0_{i,j}| + |T_{i,j} - G^1_{i,j}|
\end{aligned}
$$
이다. 두 수가 모두 $(G^1_{i,j} - G^0_{i,j})/2$보다 작으면 그 합이 $G^1_{i,j} - G^0_{i,j}$보다 작아 모순이다.

**(3)의 증명.** $npq = 100 \cdot (1/2) \cdot (1/2) = 25$이므로 $s = 5$, $h = 1/10$, $x_k = (k - 50)/5$이다. (2)의 첫 부등식을 $u = 2$, $t = 1/10$과 $u = -2.1$, $t = 1/10$에 쓰면, $\varphi$가 짝함수이고 (5)에 의해 $\varphi(2.1) \le \varphi(2)$이므로 두 최솟값은 모두 $\varphi(2.1)$이다. 따라서 $G^1_{40,60} - G^0_{40,60} \ge 2 \cdot \varphi(2.1)/10 = \varphi(2.1)/5$이다.

$A = \max(|-2|, |2|) = 2$이고 $s = 5 \ge 4 = 2A$이다. 국소 극한 정리의 $B_n(A)$는
$$
B_{100}(2) = \frac{\frac32 \cdot 8 + 2}{5} + \frac{1}{6 \cdot 25} = \frac{421}{150}
$$
이고 $2$보다 크다. [[laws-of-exponential-function|지수함수의 성질]]의 (4)에 의해 $\exp(B_{100}(2)) - 1 \ge B_{100}(2) > 2$이다. [[definition-of-pi]]의 (4)에 의해 $\pi < 4$이므로 $2\pi < 9$이고, [[square-root-exists]]의 (2)에 의해 $\sqrt{2\pi} < 3$이다. $b - a + 1/s = 21/5 > 4$이므로, 드무아브르–라플라스 정리의 (2)의 오른쪽의 첫 항만으로도 $2 \cdot 4/3 = 8/3$보다 크고, 둘째 항은 양수이다. 따라서 오른쪽은 $1$보다 크다.
:::

## 예시와 반례

:::example[동전 $100$번에 앞면이 $40$번부터 $60$번까지]
$n = 100$, $p = 1/2$입니다. 계산하면 다음과 같습니다.

| 범위 | $T_{i,j}$ | $G^0_{i,j}$ | $G^1_{i,j}$ |
|---|---|---|---|
| $40$–$60$ | $0.964800$ | $0.954500$ | $0.964271$ |
| $35$–$65$ | $0.998210$ | $0.997300$ | $0.998065$ |

$40$–$60$에서 두 근사값의 차는 $0.009771$이고, (3)의 아래 끝 $\varphi(2.1)/5$는 $0.008797$입니다. 보정하지 않은 값의 오차는 $0.010300$, 보정한 값의 오차는 $0.000529$입니다. (3)이 보이듯 이 $n$에서 드무아브르–라플라스 정리의 명시적 어림은 아무것도 보장하지 않으므로, 두 근사값이 실제 값에 얼마나 가까운지는 이 계산으로만 압니다.
:::

:::example[동전 $100$번에 앞면이 $45$번부터 $55$번까지]
같은 $n$, $p$에서 $x_{45} = -1$, $x_{55} = 1$이고 반 칸 넓힌 구간은 $[-1.1, 1.1]$입니다. 계산하면 $T_{45,55} = 0.728747$, $G^0_{45,55} = 0.682689$, $G^1_{45,55} = 0.728668$입니다. 보정하지 않은 값의 오차는 $0.046058$로, 범위가 $40$–$60$일 때보다 훨씬 큽니다. 두 근사값의 차는 $0.045978$이고, 보정하지 않은 값의 오차는 이 차와 거의 같습니다.
:::

:::counterexample[$n = 20$, $p = 3/10$에서 $k$가 $0$ 또는 $1$]
$s = \sqrt{4.2} = 2.04939\ldots$이고 $x_0 = -2.9277\ldots$, $x_1 = -2.4397\ldots$입니다. 계산하면
$$
\begin{aligned}
T_{0,1} &= 0.007637, \\
G^0_{0,1} &= 0.005641, \\
G^1_{0,1} &= 0.013296
\end{aligned}
$$
입니다. 보정하지 않은 값의 오차는 $0.001996$, 보정한 값의 오차는 $0.005659$여서 이 경우에는 반 칸 보정한 값이 더 멉니다. (2)가 말하는 것은 둘 가운데 적어도 하나가 $(G^1_{0,1} - G^0_{0,1})/2 = 0.003827$ 이상 틀린다는 것뿐이고, 어느 쪽인지는 말하지 않습니다.
:::

## 역사와 맥락

이항확률의 합을 정규 넓이로 어림할 때 끝점을 $1/2$씩 넓히는 방법을 Grinstead 와 Snell 은 '1/2 correction'이라 부르고, 근사가 때로 실제 값과 멀 수 있다고 함께 적습니다. 이 항목은 그 두 근사값이 같은 합을 겨냥한다는 것과, 그 차가 고정된 $n$에서 피할 수 없는 오차의 크기라는 것을 진술로 둡니다.

## 확인 질문

:::check[$n = 100$, $p = 1/2$에서 구간 $[-2.19, 2.19]$에 $x_k$가 드는 $k$는 무엇인가?]
$x_k = (k - 50)/5$이므로 조건은 $|k - 50| \le 10.95$, 정수로는 $|k - 50| \le 10$입니다. 곧 $40 \le k \le 60$이어서 합은 $T_{40,60}$ 그대로입니다. 반 칸($0.1$)보다 넓혀도 다음 격자 점($2.2$)에 닿기 전까지는 합이 바뀌지 않고, $\Phi(2.19) - \Phi(-2.19)$는 또 다른 근사값이 됩니다.
:::

:::check[$i = j$이면 $G^0_{i,i}$와 $G^1_{i,i}$는 무엇인가?]
$G^0_{i,i} = \Phi(x_i) - \Phi(x_i) = 0$이고 $G^1_{i,i} = \Phi(x_i + h) - \Phi(x_i - h)$입니다. $T_{i,i} = b_{n,p}(i)$이므로 보정하지 않은 값은 한 점의 확률을 늘 $0$으로 어림합니다. 보정한 값은 폭 $2h = 1/s$인 구간의 넓이이고, (2)의 첫 부등식에 의해 $\min\bigl(\varphi(x_i - h), \varphi(x_i + h)\bigr)/s$ 이상입니다. 이것은 국소 극한 정리의 어림 $\varphi(x_i)/s$와 같은 크기입니다.
:::
