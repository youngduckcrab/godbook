---
title: 조밀하지만 등분포가 아닌 수열
title_en: A Dense Sequence That Is Not Equidistributed
aliases: [밑이 2인 로그의 수열, ln n / ln 2, dense but not equidistributed sequence, logarithms are not equidistributed modulo 1]
kind: theorem
field: number-theory
msc: ["11K06"]
level: undergrad
summary: n번째 항이 ln n/ln 2 인 수열에서 바닥을 뺀 값은 0 이상 1 미만의 모든 구간에 무한히 많이 들어가지만, 이 수열은 법 1로 등분포가 아니다. 구간 하나를 잡아 처음 N 개 가운데 그 구간에 드는 항의 비율이 극한을 갖지 않는다는 것을 개수를 정확히 세어 보인다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, archimedean-property, floor-function, power-of-a-real-number, natural-logarithm, laws-of-logarithm, real-power, geometric-sequence-limit, sequence, limit-of-sequence, limit-is-unique, subsequence, finite-set, number-of-elements-is-unique, disjoint-union-count, equidistributed-sequence]
proof: full
sources:
  - ref: planetmath-dynamical-systems
    loc: "uniformly distributed, 11K06-UniformlyDistributed.tex:38–51"
    checked: original
    note: "출처에서 쓰는 것은 법 1 등분포의 정의이다. (1)–(3)의 증명은 이 사이트가 썼다."
  - ref: planetmath-dynamical-systems
    loc: "Salem number, 11R06-SalemNumber.tex:34"
    checked: original
    note: "출처는 조밀하지만 등분포가 아닌 다른 예로 세일럼 수의 거듭제곱을 증명 없이 적는다: 'are everywhere dense modulo $1$, but are not uniformly distributed modulo $1$'."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
법 $1$로 등분포와 $Z(N; a, b)$는 [[equidistributed-sequence|법 1로 등분포인 수열]], 자연로그는 [[natural-logarithm]], 바닥은 [[floor-function|바닥 함수]]의 것이다. 자연수 $n$마다
$$
x_n = \frac{\ln n}{\ln 2}, \qquad t_n = x_n - \lfloor x_n \rfloor
$$
으로 두고 $b_0 = \dfrac{\ln(3/2)}{\ln 2}$로 둔다. $0 < b_0 < 1$이다.

1. (어느 구간에나 들어간다) $0 \le a < b \le 1$인 모든 실수 $a$, $b$에 대하여 $a \le t_n < b$인 자연수 $n$이 무한히 많다.
2. (정확한 개수) 수열 $(x_n)$에 대하여, 모든 자연수 $k$에서
   $$
   \begin{aligned}
   Z(2^k; 0, b_0) &= 2^{k-1} + 1, \\
   Z(3 \cdot 2^{k-1}; 0, b_0) &= 2^k
   \end{aligned}
   $$
   이다.
3. (등분포가 아니다) $N$번째 항이 $Z(N; 0, b_0)/N$인 수열은 수렴하지 않는다. 따라서 $(x_n)$은 법 $1$로 등분포가 아니다.
:::

:::english
Equidistribution modulo $1$ and $Z(N; a, b)$ are as in the entry on sequences equidistributed modulo $1$, and the natural logarithm and the floor are as in the corresponding entries. For each natural number $n$ put
$$
x_n = \frac{\ln n}{\ln 2}, \qquad t_n = x_n - \lfloor x_n \rfloor,
$$
and put $b_0 = \dfrac{\ln(3/2)}{\ln 2}$. Then $0 < b_0 < 1$.

1. (Every interval is visited) For all real numbers $a$, $b$ with $0 \le a < b \le 1$ there are infinitely many natural numbers $n$ with $a \le t_n < b$.
2. (Exact counts) For the sequence $(x_n)$ and every natural number $k$,
   $$
   \begin{aligned}
   Z(2^k; 0, b_0) &= 2^{k-1} + 1, \\
   Z(3 \cdot 2^{k-1}; 0, b_0) &= 2^k.
   \end{aligned}
   $$
3. (Not equidistributed) The sequence whose $N$th term is $Z(N; 0, b_0)/N$ does not converge. Hence $(x_n)$ is not equidistributed modulo $1$.
:::

## 직관

$\ln n/\ln 2$는 $n$이 두 배가 될 때마다 꼭 $1$씩 커집니다. 그래서 $n$이 $2^j$에서 $2^{j+1}$까지 가는 동안 $t_n$은 $0$에서 $1$ 가까이까지 한 번 훑습니다. $j$가 커질수록 이 한 바퀴에 드는 점이 $2^j$개로 많아지고 걸음이 촘촘해지므로, 어떤 좁은 구간도 건너뛸 수 없습니다. 이것이 (1)입니다.

문제는 한 바퀴를 도는 데 걸리는 시간이 매번 두 배가 된다는 것입니다. 마지막 바퀴의 점이 앞의 모든 바퀴의 점을 합친 것과 맞먹기 때문에, 마지막 바퀴를 어디까지 돌았는지에 따라 전체 비율이 크게 흔들립니다. 점이 구간 $0 \le t < b_0$을 막 지났을 때는 그 구간의 비율이 약 $\frac{2}{3}$이고, 바퀴를 마쳤을 때는 약 $\frac{1}{2}$로 내려갑니다. 이 흔들림이 언제까지나 되풀이됩니다.

## 증명

:::idea
$2^j \le n < 2^{j+1}$이면 $\lfloor x_n \rfloor = j$이다. 그래서 $t_n$이 어느 구간에 든다는 조건은 $n$이 $2^j$의 상수배 사이에 있다는 조건이 되고, 그런 정수를 직접 셀 수 있다.
:::

:::hint
(1)에서 $a \le t_n < b$는 $2^{j+a} \le n < 2^{j+b}$에서 따라 나온다. 이 구간의 길이는 $j$와 함께 한없이 커진다.
:::

:::hint
(2)에서 $0 \le t_n < b_0$은 $2^j \le n < \frac{3}{2} \cdot 2^j$인 $0$ 이상인 정수 $j$가 있다는 것과 같다. $j \ge 1$이면 그런 $n$은 $2^{j-1}$개이다.
:::

:::proof
$\ln$은 순증가이고 $\ln 1 = 0$, $\ln 2 > 0$이다([[natural-logarithm|자연로그]]의 (1), (3)). $1 < \frac{3}{2} < 2$이므로 $0 < b_0 < 1$이다. 실수 $y$에 대하여 $2^y$는 [[real-power|양수의 실수 거듭제곱]]의 것이고, 그 (4)의 (i)에 의해 $\ln(2^y) = y \ln 2$이다. 그래서 자연수 $n$과 실수 $y$에 대하여 $2^y \le n$인 것은 정확히 $y \le x_n$일 때이고, $n < 2^y$인 것은 정확히 $x_n < y$일 때이다.

**(1)** $j$가 $0$ 이상인 정수이고 $2^{j+a} \le n < 2^{j+b}$이면 $j \le j + a \le x_n < j + b \le j + 1$이므로 바닥 함수의 (1)에 의해 $\lfloor x_n \rfloor = j$이고 $a \le t_n < b$이다. 구간의 길이는 $2^{j+b} - 2^{j+a} = 2^j(2^b - 2^a)$이고 실수 거듭제곱의 (6)의 (i)에 의해 $2^b - 2^a > 0$이다. $2^j \ge j$이므로 [[archimedean-property|아르키메데스 성질]]의 (2)에 의해 자연수 $J$가 있어 $j \ge J$이면 이 길이는 $1$보다 크다. 이때 $n = \lfloor 2^{j+a} \rfloor + 1$은 $2^{j+a} < n \le 2^{j+a} + 1 < 2^{j+b}$를 만족하는 자연수이다. $\lfloor x_n \rfloor = j$이므로 서로 다른 $j$에서 얻은 $n$은 서로 다르고, 그런 $n$은 무한히 많다.

**(2)** 자연수 $n$에 대하여 $j = \lfloor x_n \rfloor$으로 두면 $x_n \ge 0$이므로 $j \ge 0$이고 $j \le x_n$이다. $0 \le t_n < b_0$이면 $x_n < j + b_0$이고, $2^{b_0} = \frac{3}{2}$이므로(로그를 잡으면 $b_0 \ln 2 = \ln \frac{3}{2}$이다) $2^j \le n < \frac{3}{2} \cdot 2^j$이다. 거꾸로 $0$ 이상인 정수 $j$에 대하여 $2^j \le n < \frac{3}{2} \cdot 2^j$이면 $j \le x_n < j + b_0 < j + 1$이므로 $\lfloor x_n \rfloor = j$이고 $0 \le t_n < b_0$이다. 따라서
$$
G_j = \{n \in \mathbb{N} : 2^j \le n < \tfrac{3}{2} \cdot 2^j\}
$$
로 두면 $0 \le t_n < b_0$인 $n$의 집합은 $G_0, G_1, G_2, \dots$의 합집합이고, $j = \lfloor x_n \rfloor$이므로 이들은 서로소이다. $G_0 = \{1\}$이다. $j \ge 1$이면 $\frac{3}{2} \cdot 2^j = 2^j + 2^{j-1}$은 정수이고 $G_j$의 원소는 $2^{j-1}$개이다.

$k$를 자연수라 하자. $0$ 이상 $k - 1$ 이하인 $j$에서 $G_j$의 원소는 모두 $\frac{3}{2} \cdot 2^{k-1} < 2^k$보다 작고, 그 개수를 모두 더하면
$$
\begin{aligned}
1 + \sum_{j=1}^{k-1} 2^{j-1} &= 1 + (2^{k-1} - 1) \\
&= 2^{k-1}
\end{aligned}
$$
이다($k = 1$이면 합은 빈 합이고 양쪽이 $1$이다). $2^k$ 이하이고 $G_k$에 드는 수는 $2^k$ 하나이고, $j > k$이면 $G_j$의 원소는 $2^k$보다 크다. 따라서 $Z(2^k; 0, b_0) = 2^{k-1} + 1$이다.

$3 \cdot 2^{k-1} = \frac{3}{2} \cdot 2^k$이므로 $G_k$의 원소 $2^{k-1}$개는 모두 $3 \cdot 2^{k-1}$보다 작다. $j > k$이면 $G_j$의 원소는 $2^{k+1} > 3 \cdot 2^{k-1}$ 이상이다. 따라서 $Z(3 \cdot 2^{k-1}; 0, b_0) = 2^{k-1} + 2^{k-1} = 2^k$이다.

**(3)** (2)에 의해
$$
\begin{gathered}
\frac{Z(2^k; 0, b_0)}{2^k} = \frac{1}{2} + \frac{1}{2^k}, \\
\frac{Z(3 \cdot 2^{k-1}; 0, b_0)}{3 \cdot 2^{k-1}} = \frac{2}{3}
\end{gathered}
$$
이다. $N$번째 항이 $Z(N; 0, b_0)/N$인 수열이 $L$로 수렴한다고 하자. $2^k$과 $3 \cdot 2^{k-1}$은 $k$에 대하여 순증가이므로 두 식은 이 수열의 부분수열이고, 같은 $L$로 수렴해야 한다([[subsequence|부분수열]]의 (3)). 첫 식은 $\frac{1}{2}$로 가고 둘째 식은 언제나 $\frac{2}{3}$이므로 극한이 하나뿐이라는 것에 어긋난다. 따라서 이 수열은 수렴하지 않는다. 등분포이면 $b_0$로 수렴해야 하므로 $(x_n)$은 등분포가 아니다.
:::

## 예시와 반례

:::example[N = 32 와 N = 48]
$32 = 2^5$까지에서 $0 \le t_n < b_0$인 $n$은 $1$; $2$; $4, 5$; $8, \dots, 11$; $16, \dots, 23$; $32$로 $1 + 1 + 2 + 4 + 8 + 1 = 17$개이고, (2)의 $2^4 + 1$과 같습니다. 비율은 약 $0.531$입니다. $48 = 3 \cdot 2^4$까지에서는 $32, \dots, 47$이 모두 더해져 $32$개이고 비율은 $\frac{2}{3}$입니다. $b_0$는 약 $0.585$로 두 극한 $\frac{1}{2}$과 $\frac{2}{3}$ 사이에 있습니다.
:::

:::counterexample[(1)에서 등분포로 가는 추론]
[[equidistributed-sequence|법 1로 등분포인 수열]]의 (3)에 의해 등분포이면 어느 구간에나 항이 무한히 많이 들어갑니다. 이 수열은 그 역이 거짓임을 보입니다. (1)에 의해 어느 구간에나 항이 무한히 많이 들어가지만 등분포는 아닙니다. 게다가 비율이 엉뚱한 값으로 가는 것이 아니라 아예 극한이 없습니다.
:::

## 확인 질문

:::check[$x_{n+1} - x_n$이 $0$으로 간다는 것이 (1)과 (3)에서 각각 하는 일은?]
$x_{n+1} - x_n = \ln(1 + 1/n)/\ln 2$는 $0$으로 가고 $x_n$은 한없이 커집니다. 그래서 $n$이 크면 $x_n$은 $[a, b)$를 정수만큼 옮긴 구간들을 하나도 뛰어넘지 못하고, 이것이 (1)의 까닭입니다. 그러나 이 수열에서는 걸음이 아주 빨리 작아져서, 한 구간에 머무는 동안 지나가는 항의 수가 그 앞의 항을 모두 합친 수에 견줄 만합니다. (3)에서 비율이 흔들리는 까닭이 이것입니다.
:::

:::check[$\ln n/\ln 2$ 대신 $n$번째 항이 $\ln(2^n)/\ln 2$인 수열은 어떨까?]
$\ln(2^n)/\ln 2 = n$이므로 바닥을 뺀 값이 모두 $0$입니다. $n = 2^k$인 항만 뽑은 이 부분수열은 (1)의 성질도 갖지 않습니다. (1)의 성질은 부분수열로 내려가지 않습니다.
:::
