---
title: 사이먼 문제의 고전 하한
title_en: Classical lower bound for Simon's problem
aliases: [사이몬 문제의 고전 하한, 사이먼 문제의 고전 물음의 수, "classical query complexity of Simon's problem"]
kind: theorem
field: quantum-theory
msc: ["68Q12", "81P68"]
level: undergrad
summary: "확률적 고전 알고리즘이 n 비트의 사이먼 문제를 T 번 물어 맞힐 확률은 (T(T−1)/2 + 1)/(2^n − 1) 을 넘지 못합니다. 그래서 절반의 확률로 맞히는 데에도 2^{n/2} 번 이상 물어야 하고, 양자 알고리즘은 n+1 번이면 됩니다."
requires: [simon-algorithm, quantum-query-algorithm, quantum-register, number-of-injections, counting-by-fibres]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 5, 5.4 Simon's algorithm, p.154"
    checked: original
    note: "확률적 고전 알고리즘이 2^{n/2−1} − 1 번보다 적게 물으면 1/2 이상의 확률로 실패한다는 것을 진술과 직관으로 적는다. 같은 값이 나오지 않으면 알 수 있는 것이 거의 없다는 직관은 이 항목의 증명과 같은 발상이다."
  - ref: de-wolf-quantum-computing
    loc: "3.3절, pp.24–26"
    checked: original
    note: "pp.24–25 는 점을 약 2^{n/2} 개 뽑아 같은 값을 찾는 확률적 상한, pp.25–26 은 s 가 0 인지 아닌지를 가르는 문제에 대한 하한이다. 이 하한도 s 를 고르게 뽑은 함수 위의 분포를 쓰고, 답이 모두 다를 때 지워지는 s 를 물은 점의 쌍의 수로 센다. (1)과 같은 발상이다. 이 항목은 s 를 맞히는 문제로 적고, 답의 열을 세어 증명한다. (3)의 상한은 정해 놓은 점만 묻는 결정적 알고리즘이다. 증명은 스스로 쓴 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
사이먼 문제, $\mathcal{F}$, $s_f$는 [[simon-algorithm|사이먼 알고리즘]]의 것이고, $T$번 묻는 결정적·확률적 고전 알고리즘, 답의 열, 물음 문제, 확률 $p$ 이상으로 푼다는 말은 [[quantum-query-algorithm|물음 알고리즘]], $\mathbb{Z}_2^n$은 [[quantum-register|레지스터와 상태공간]]의 것이다. $n$, $m$은 $m \ge n$인 자연수이고 $T \ge 0$은 정수이다.

사이먼 문제의 약속을 $f \in \mathcal{F}$이고 $s_f \ne 0$이라는 것으로 바꾼 물음 문제를 **$s \ne 0$인 사이먼 문제**라 한다. 사이먼 문제를 확률 $p$ 이상으로 푸는 알고리즘은 $s \ne 0$인 사이먼 문제도 확률 $p$ 이상으로 푼다.

1. (맞힐 확률) $T$번 묻는 확률적 고전 알고리즘이 $s \ne 0$인 사이먼 문제를 확률 $p$ 이상으로 풀면
   $$
   p \le \frac{1}{2^n - 1}\Bigl(\frac{T(T-1)}{2} + 1\Bigr)
   $$
   이다.
2. (물음의 수) $n \ge 2$이고, $T$번 묻는 확률적 고전 알고리즘이 $s \ne 0$인 사이먼 문제를 확률 $\tfrac{1}{2}$ 이상으로 풀면 $T \ge 2^{n/2}$이다.
3. (상한) $h$, $h'$이 $0$ 이상인 정수이고 $h + h' = n$이면, $2^h + 2^{h'} - 1$번 묻는 결정적 고전 알고리즘으로서 사이먼 문제를 푸는 것이 있다. 특히 $\tfrac{3}{\sqrt{2}} \cdot 2^{n/2}$번보다 적게 묻는 것이 있다.
:::

:::english
Simon's problem, $\mathcal{F}$ and $s_f$ are as in the item on Simon's algorithm; deterministic and randomized classical algorithms making $T$ queries, sequences of answers, query problems, and solving with probability at least $p$ are as in the item on query algorithms; $\mathbb{Z}_2^n$ is as in the item on registers and state spaces. Let $n$ and $m$ be positive integers with $m \ge n$, and let $T \ge 0$ be an integer.

The query problem obtained from Simon's problem by changing the promise to $f \in \mathcal{F}$ and $s_f \ne 0$ is called **Simon's problem with $s \ne 0$**. An algorithm that solves Simon's problem with probability at least $p$ also solves Simon's problem with $s \ne 0$ with probability at least $p$.

1. (Probability of success) If a randomized classical algorithm making $T$ queries solves Simon's problem with $s \ne 0$ with probability at least $p$, then
   $$
   p \le \frac{1}{2^n - 1}\Bigl(\frac{T(T-1)}{2} + 1\Bigr) .
   $$
2. (Number of queries) If $n \ge 2$ and a randomized classical algorithm making $T$ queries solves Simon's problem with $s \ne 0$ with probability at least $\tfrac{1}{2}$, then $T \ge 2^{n/2}$.
3. (Upper bound) If $h$ and $h'$ are nonnegative integers with $h + h' = n$, there is a deterministic classical algorithm making $2^h + 2^{h'} - 1$ queries that solves Simon's problem. In particular there is one making fewer than $\tfrac{3}{\sqrt{2}} \cdot 2^{n/2}$ queries.
:::

## 직관

고전 알고리즘이 $s$를 알아내는 길은 값이 같은 두 점 $x$, $y$를 찾는 것입니다. 그러면 $s = x + y$입니다. 값이 모두 다르면 알 수 있는 것은 물은 점들의 합 $x_i + x_j$가 $s$가 아니라는 것뿐입니다. $T$개의 점에서 이런 합은 많아야 $T(T-1)/2$개이므로, $0$이 아닌 $s$의 후보 $2^n - 1$개 가운데 그만큼만 지워집니다. 후보를 거의 다 지우거나 운 좋게 같은 값을 만나려면 $T^2$이 $2^n$쯤 되어야 합니다.

(3)은 이 횟수가 상수배를 빼면 더 나아질 수 없다는 것을 보입니다. 뒤쪽 좌표가 모두 $0$인 점들과 앞쪽 좌표가 모두 $0$인 점들을 물어 두면, 어떤 $s$든 두 모임에서 하나씩 고른 점의 합이 되기 때문입니다.

[[simon-algorithm|사이먼 알고리즘]]의 (4)와 견주면 다음과 같습니다. $n + 1$번 묻는 양자 알고리즘은 확률 $\tfrac{1}{2}$보다 크게 맞히지만, 확률 $\tfrac{1}{2}$ 이상으로 맞히는 고전 알고리즘은 $2^{n/2}$번 이상 물어야 합니다. 양자 알고리즘의 물음의 수를 $q = n + 1$로 쓰면 고전 알고리즘의 물음의 수는 $2^{(q-1)/2}$ 이상입니다. 물음의 수가 지수적으로 벌어진다는 말은 이 식을 뜻합니다. 이것은 $f$를 물음으로만 볼 수 있고 $f$가 약속을 만족할 때의 비교이며, 계산에 걸리는 시간의 비교는 아닙니다.

## 증명

:::idea
$s$와 $f$를 고르게 뽑으면 [[quantum-query-algorithm|물음 알고리즘]]의 (5)에 의해 결정적 알고리즘만 보면 됩니다. 답이 모두 다른 답의 열 $z$를 하나 고정합니다. 이 열을 받는 함수들은 지워지지 않은 $s$마다 똑같은 개수씩 있고, 알고리즘은 그 가운데 하나의 $s$만 답할 수 있습니다.
:::

:::hint
$s \ne 0$을 하나 정하면 $s_f = s$인 $f$는 몇 개입니까? 그 수가 $s$에 따라 달라집니까?
:::

:::hint
서로 다른 점 $x_1, \dots, x_T$에서 서로 다른 값 $z_1, \dots, z_T$를 갖고 $s_f = s$인 $f$는, $s$가 어떤 $x_i + x_j$와 같으면 없습니다. 같지 않으면 몇 개입니까?
:::

:::proof
$X = \mathbb{Z}_2^n$, $N = 2^n$, $M = 2^m$으로 쓴다. $N/2$는 자연수이고 $N \le M$이다. $P(a, b)$는 [[number-of-injections|단사의 개수와 순열의 수]]의 순열의 수이다.

**(1)의 증명.** 먼저 $T > N/2$이면 $T \ge N/2 + 1$이고
$$
\begin{aligned}
&\frac{T(T-1)}{2} + 1 - (N - 1) \\
&\quad \ge \frac{N}{4}\Bigl(\frac{N}{2} + 1\Bigr) + 2 - N \\
&\quad = \frac{(N - 3)^2 + 7}{8} > 0
\end{aligned}
$$
이므로 구하는 부등식의 오른쪽은 $1$보다 크고, $p \le 1$이므로 부등식이 성립한다. 이제 $T \le N/2$라 하자.

$s \in X$, $s \ne 0$일 때 $s_f = s$인 함수 전체를 $\mathcal{F}_s$라 하자. $X$는 $\{x, x + s\}$ 꼴의 묶음 $N/2$개로 나뉘고, $\mathcal{F}_s$의 함수는 이 묶음들에서 $\mathbb{Z}_2^m$으로의 단사로 정해진다. 그래서 단사의 개수와 순열의 수의 (7)에 의해 $|\mathcal{F}_s| = P(M, N/2)$이다. 이 수를 $K$라 하면 $K \ge 1$이고 $s$에 따라 달라지지 않는다. 사이먼 알고리즘의 (1)의 (i)에 의해 $\mathcal{F}_s$들은 서로 겹치지 않으므로, $s_f \ne 0$인 $f \in \mathcal{F}$는 모두 $(N - 1)K$개이다. 이 함수들에 모두 $1/((N - 1)K)$를 주는 확률 질량 함수를 $\nu$라 하자.

[[quantum-query-algorithm|물음 알고리즘]]의 (5)에 의해 $T$번 묻는 결정적 고전 알고리즘 $D$로서, $D(f) = s_f$인 $f$에서의 $\nu(f)$의 합이 $p$ 이상인 것이 있다. $T \le N$이므로 그 항목의 (3)의 (iii)에 의해 $D$는 모든 답의 열에서 서로 다른 $T$개의 점을 묻는다고 해도 된다. 답의 열 $z^D(f)$의 항이 모두 다르면 $f$에서 **충돌이 없다**고 하자.

항이 모두 다른 $z = (z_1, \dots, z_T) \in (\mathbb{Z}_2^m)^T$를 하나 고정하고, $x_t = x_t^D(z)$로 두자. 답의 열의 정의에 의해 $z^D(f) = z$인 것은 정확히 모든 $t$에서 $f(x_t) = z_t$일 때이다. $s \ne 0$일 때 이런 $f \in \mathcal{F}_s$를 센다.

- $s = x_i + x_j$인 $i < j$가 있으면 $f(x_i) = f(x_j)$이어야 하는데 $z_i \ne z_j$이므로 하나도 없다.
- 그렇지 않으면 $x_1, \dots, x_T$는 서로 다른 묶음에 속한다. 이 $T$개의 묶음의 값은 정해져 있고, 나머지 $N/2 - T$개의 묶음은 $z_1, \dots, z_T$가 아닌 $M - T$개의 값으로 단사가 되게 보내면 된다. 그래서 $P(M - T, N/2 - T)$개이다.

$J = P(M - T, N/2 - T)$로 쓴다. 원소가 $N/2$개인 집합에서 $\mathbb{Z}_2^m$으로의 단사를, 정해 둔 $T$개의 원소에서의 값에 따라 나누어 센다. 그 $T$개의 원소에서의 값은 $P(M, T)$가지이고, 값마다 나머지를 정하는 방법이 $J$가지이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해
$$
P(M, T)\, J = K
$$
이다. 항이 모두 다른 $z$는 $P(M, T)$개이다.

충돌이 없고 $D(f) = s_f$인 $f$를 센다. $z$를 고정하면 $D$의 결과는 하나로 정해지므로 그런 $f$는 $s$ 하나의 $\mathcal{F}_s$에만 있고 $J$개 이하이다. $z$에 대하여 더하면 $P(M, T)J = K$개 이하이다.

충돌이 있는 $f$를 센다. $z$를 고정하면 $x_i + x_j$($i < j$) 꼴의 원소는 많아야 $T(T-1)/2$개이므로, $z^D(f) = z$인 $f$는 $\bigl(N - 1 - T(T-1)/2\bigr)J$개 이상이다. $z$에 대하여 더하면 충돌이 없는 $f$는 $\bigl(N - 1 - T(T-1)/2\bigr)K$개 이상이고, 충돌이 있는 $f$는 $\tfrac{T(T-1)}{2}K$개 이하이다.

따라서 $D(f) = s_f$인 $f$는 $\bigl(T(T-1)/2 + 1\bigr)K$개 이하이고, 이것을 $(N - 1)K$로 나눈 것이 $p$ 이상이다.

**(2)의 증명.** (1)에서 $p = \tfrac{1}{2}$로 두면 $T(T - 1) + 2 \ge N - 1$, 곧 $T(T - 1) \ge N - 3$이다. $T^2 < N$이라고 하자. $N \ge T^2 + 1$이므로 $T^2 - T \ge T^2 - 2$이고 $T \le 2$이다. $n \ge 2$이므로 $N \ge 4$이다. $T \le 1$이면 $T(T-1) = 0 < N - 3$이어서 모순이다. $T = 2$이면 $N > 4$이므로 $N \ge 8$이고 $T(T - 1) = 2 < N - 3$이어서 모순이다. 따라서 $T^2 \ge N$이고 $T \ge 2^{n/2}$이다.

**(3)의 증명.** 뒤의 $h'$개 좌표가 모두 $0$인 $X$의 원소 전체를 $E$, 앞의 $h$개 좌표가 모두 $0$인 원소 전체를 $E'$이라 하자. $|E| = 2^h$, $|E'| = 2^{h'}$이고 $E \cap E' = \{0\}$이므로 $E \cup E'$의 원소는 $2^h + 2^{h'} - 1$개이다. 이 점들을 정해 둔 순서로 모두 묻고, 값이 같은 서로 다른 두 점 $x$, $y$가 있으면 $x + y$를, 없으면 $0$을 결과로 한다.

$f \in \mathcal{F}$라 하자. 서로 다른 $x$, $y$에서 $f(x) = f(y)$이면 $x + y = s_f$이므로, 그런 두 점이 있으면 결과는 두 점을 어떻게 고르든 $s_f$이다. $s_f \ne 0$이면 $s_f$의 앞의 $h$개 좌표를 남기고 나머지를 $0$으로 바꾼 $x \in E$와, 뒤의 $h'$개 좌표를 남기고 나머지를 $0$으로 바꾼 $y \in E'$에 대하여 $x + y = s_f \ne 0$이므로 $x \ne y$이고 $f(x) = f(y)$이다. 곧 그런 두 점이 있다. $s_f = 0$이면 $f$는 단사이므로 그런 두 점이 없고 결과는 $0$이다.

$n$이 짝수이면 $h = h' = n/2$로 두어 $2 \cdot 2^{n/2} - 1$번, 홀수이면 $h = (n-1)/2$, $h' = (n+1)/2$로 두어 $3 \cdot 2^{(n-1)/2} - 1 = \tfrac{3}{\sqrt{2}} \cdot 2^{n/2} - 1$번이다. $2 < \tfrac{3}{\sqrt{2}}$이므로 두 경우 모두 $\tfrac{3}{\sqrt{2}} \cdot 2^{n/2}$보다 작다.
:::

## 예시와 반례

:::example[묻지 않거나 한 번만 물을 때]
$T = 0$과 $T = 1$에서 (1)의 오른쪽은 모두 $\tfrac{1}{2^n - 1}$입니다. $0$이 아닌 $s$를 묻지 않고 고르게 찍어도 이 확률로 맞으므로, $s \ne 0$인 사이먼 문제에서 한 번의 물음은 아무 도움이 되지 않습니다. 값 하나만 보아서는 어느 두 점의 값이 같은지 알 수 없기 때문입니다.
:::

:::example[세 비트일 때]
$n = 3$이면 (1)의 오른쪽은 $T = 0, 1, 2, 3, 4$에서 차례로 $\tfrac{1}{7}$, $\tfrac{1}{7}$, $\tfrac{2}{7}$, $\tfrac{4}{7}$, $1$입니다. 확률 $\tfrac{1}{2}$ 이상이려면 세 번은 물어야 하고, 확률 $1$이려면 네 번은 물어야 합니다. (3)은 $h = 1$, $h' = 2$로 $2 + 4 - 1 = 5$번 묻는 알고리즘을 줍니다. 이 알고리즘은 $000$, $100$, $010$, $001$, $011$을 묻습니다.
:::

:::counterexample[한 비트일 때의 (2)]
(2)에서 $n \ge 2$라는 조건을 뺄 수 없습니다. $n = 1$이면 $0$이 아닌 $s$는 $1$뿐이므로 $s \ne 0$인 사이먼 문제는 묻지 않고도 확률 $1$로 풀립니다. $T = 0$이지만 $2^{1/2} > 0$입니다. 이때 (1)의 오른쪽은 $T = 0$에서 $1$이어서 (1)은 성립합니다.
:::

:::counterexample[약속이 없으면 양자 알고리즘도 답할 수 없다]
(2)는 약속을 만족하는 함수에서 사이먼 알고리즘과 견주어 물음의 수가 크게 벌어진다는 것을 말해 줍니다. 약속이 없는 함수에서는 비교할 문제 자체가 정해지지 않습니다. 예컨대 $n = 2$이고 $f$가 상수이면 $f(x) = f(y)$인 것이 정확히 $x + y \in \{0, s\}$일 때인 $s$가 없으므로 맞는 결과가 없습니다.
:::

## 확인 질문

:::check[(1)의 증명에서 답이 모두 다른 열 $z$를 받았을 때, 지워지지 않은 $s$ 가운데 더 그럴듯한 것이 있습니까?]
없습니다. $z$를 받는 함수의 개수는 지워지지 않은 $s$마다 똑같이 $J$개입니다. 그래서 알고리즘이 그 가운데 무엇을 답하든 맞는 함수의 개수는 같습니다.
:::

:::check[$n = 100$일 때 확률 $\tfrac{1}{2}$ 이상으로 $s$를 맞히는 데 필요한 물음의 수를 견주어 보세요.]
[[simon-algorithm|사이먼 알고리즘]]의 (4)에 의해 양자 알고리즘은 $101$번이면 충분합니다. 고전 알고리즘은 (2)에 의해 $2^{50}$번 이상 물어야 하고, 이것은 $10^{15}$보다 큽니다. (3)에 의해 $2^{51} - 1$번이면 확률 $1$로 맞힐 수 있습니다.
:::
