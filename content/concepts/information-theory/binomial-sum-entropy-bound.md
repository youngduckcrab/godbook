---
title: 이항계수의 부분합과 이진 엔트로피
title_en: Partial Sums of Binomial Coefficients and Binary Entropy
aliases: [이항계수의 합의 엔트로피 한계, 작은 부분집합의 개수, entropy bound for binomial sums, partial sums of binomial coefficients]
kind: theorem
field: information-theory
msc: ["05A20", "94A17"]
level: undergrad
summary: 원소가 n 개인 집합에서 원소를 k 개 이하로 갖는 부분집합의 개수는, k 가 n 의 절반 이하이면 exp(n h(k/n)) 이하이다. 여기서 h 는 이진 엔트로피 함수이다. 그런 부분집합을 고르게 뽑아 그 엔트로피를 원소마다의 엔트로피의 합으로 누른다.
requires: [set, subset, power-set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, number-of-functions, binomial-coefficient, number-of-subsets-of-given-size, floor-function, real-number-arithmetic, order-properties-of-reals, finite-sum-of-reals, sum-over-a-finite-set, interval, derivative-and-monotonicity, convex-set, convex-function, jensen-inequality, exponential-function, uniform-distribution, random-variable-and-its-distribution, entropy-of-a-finite-distribution, bounds-of-entropy, binary-entropy-function, joint-and-conditional-entropy, conditioning-reduces-entropy]
proof: full
sources:
  - ref: galvin-entropy-and-counting
    loc: "3.1절 Sums of binomial coefficients, Theorem 3.1 과 그 증명 (p.10), Exercise 3.2 (p.11)"
    checked: original
    note: "(2)가 Theorem 3.1 이고 출처의 로그와 지수는 밑이 2 이다. 균등하게 뽑은 부분집합에 준가법성을 쓰는 것까지 증명이 같다. 출처는 대칭에 의해 원소마다의 엔트로피가 모두 같다고 보고, 원소 하나가 들 확률이 α 이하임을 크기를 조건으로 걸어 보인다. 이 항목은 대칭 대신 오목성과 평균 크기를 쓴다. Exercise 3.2 는 이 정리에서 공정한 동전의 앞면의 수가 평균에서 멀 확률을 누르는 연습문제이고, 둘째 확인 질문이 같은 방향의 물음이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
이항계수 $C(n, i)$는 [[binomial-coefficient|이항계수]]의 것이고, 원소가 $i$개인 부분집합 전체의 집합 $\mathscr{P}_i(I)$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이다. $\operatorname{h}$는 [[binary-entropy-function|이진 엔트로피 함수]], $\lfloor x \rfloor$는 [[floor-function|바닥 함수]], $\exp$는 [[exponential-function|지수함수]]이다. 정수는 실수로도 본다. $n$은 자연수이다.

1. ($k$개 이하) $k$가 $0 \le 2k \le n$인 정수이면
   $$
   \sum_{i=0}^{k} C(n, i) \le \exp\bigl(n \operatorname{h}(k/n)\bigr)
   $$
   이다. 왼쪽은 원소가 $n$개인 집합의 부분집합 가운데 원소를 $k$개 이하로 갖는 것의 개수이다.
2. (비율로 쓴 꼴) $\alpha$가 $0 \le \alpha \le 1/2$인 실수이면
   $$
   \sum_{i=0}^{\lfloor \alpha n \rfloor} C(n, i) \le \exp\bigl(n \operatorname{h}(\alpha)\bigr)
   $$
   이다.
3. (이항계수 하나) $k$가 $0 \le k \le n$인 정수이면 $C(n, k) \le \exp\bigl(n \operatorname{h}(k/n)\bigr)$이다.
:::

:::english
The binomial coefficient $C(n, i)$, the set $\mathscr{P}_i(I)$ of subsets with $i$ elements, the binary entropy function $\operatorname{h}$, the floor $\lfloor x \rfloor$ and the exponential function $\exp$ are as in the linked entries. Integers are also regarded as real numbers. $n$ is a natural number.

1. (At most $k$ elements) If $k$ is an integer with $0 \le 2k \le n$, then $\sum_{i=0}^{k} C(n, i) \le \exp(n \operatorname{h}(k/n))$. The left-hand side is the number of subsets with at most $k$ elements of a set with $n$ elements.
2. (In terms of a proportion) If $\alpha$ is a real number with $0 \le \alpha \le 1/2$, then $\sum_{i=0}^{\lfloor \alpha n \rfloor} C(n, i) \le \exp(n \operatorname{h}(\alpha))$.
3. (A single binomial coefficient) If $k$ is an integer with $0 \le k \le n$, then $C(n, k) \le \exp(n \operatorname{h}(k/n))$.
:::

## 직관

원소가 $n$개인 집합의 부분집합은 $2^n = \exp(n \ln 2)$개입니다. 부분집합 하나를 정하는 일은 원소마다 넣을지 뺄지를 정하는 일이고, 그 선택마다 엔트로피가 $\ln 2$까지 듭니다. 그런데 크기가 $k$ 이하인 부분집합만 허락하면, 원소마다 평균해서 "넣는다"의 비율이 $k/n$ 이하가 됩니다. 이 비율이 $1/2$보다 작으면 선택 하나의 엔트로피는 $\operatorname{h}(k/n)$ 이하이고, $n$번의 선택이 함께 갖는 엔트로피는 그 $n$배를 넘지 못합니다. 개수의 로그가 엔트로피이므로 개수는 $\exp(n\operatorname{h}(k/n))$ 이하입니다.

$k$가 $n/2$ 이하라는 가정은 $\operatorname{h}$가 $1/2$까지만 증가하기 때문에 필요합니다. 비율이 $1/2$보다 큰 것까지 허락하면 평균 비율이 $1/2$인 때의 엔트로피가 더 크므로, $\operatorname{h}(k/n)$이 위 끝이 되지 못합니다.

## 증명

:::idea
원소가 $k$개 이하인 부분집합 전체 위의 균등 분포를 잡는다. 원소 $i$가 드는지를 나타내는 함수 $X_i$를 두고 준가법성과 $\operatorname{h}$의 오목성을 쓴다.
:::

:::hint
고르게 뽑은 부분집합에 원소 $i$가 들 확률을 모든 $i$에 걸쳐 더하면 무엇의 평균이 되는가?
:::

:::proof
$I = \{1, \dots, n\}$으로 쓴다.

**(1)의 증명.** $I$의 부분집합 $B$ 가운데 $|B| \le k$인 것 전체의 집합을 $T$라 하자. $\emptyset \in T$이므로 $T$는 공집합이 아닌 유한집합이다. 크기마다 나누어 세면([[sum-over-a-finite-set|유한집합 위의 합]]의 (6), 원소의 개수가 정해진 부분집합의 개수의 (1), (4)) $|T| = \sum_{i=0}^{k} C(n, i)$이다. 원소가 $n$개인 다른 집합에서도 개수는 같다.

$T$ 위의 [[uniform-distribution|균등 확률공간]]에서, $i \in I$마다 $B \in T$에서의 값이 $i \in B$이면 $1$, $i \notin B$이면 $0$인 함수를 $X_i$라 하자. $X_1, \dots, X_n$의 결합 함수의 $B$에서의 값은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 $c_B$이고, $B$에 $c_B$를 대응시키는 함수는 단사이다. $T$의 원소를 고르게 뽑은 것의 엔트로피는 $\ln |T|$이므로([[bounds-of-entropy|엔트로피의 범위]]의 (5)의 (ii)), [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 (4)와 [[conditioning-reduces-entropy|조건을 걸면 엔트로피는 커지지 않는다]]의 (3)에 의해
$$
\begin{aligned}
\ln |T| &= \operatorname{H}(X_1, \dots, X_n) \\
&\le \sum_{i=1}^{n} \operatorname{H}(X_i)
\end{aligned}
$$
이다.

$t_i = P(X_i = 1)$로 두면 이진 엔트로피 함수의 (2)의 (ii)에 의해 $\operatorname{H}(X_i) = \operatorname{h}(t_i)$이다. 균등 분포이므로 $t_i = \frac{1}{|T|} \sum_{B \in T} c_B(i)$이고, 합의 순서를 바꾸면(유한집합 위의 합의 (7))
$$
\begin{aligned}
\sum_{i=1}^{n} t_i &= \frac{1}{|T|} \sum_{B \in T} \sum_{i \in I} c_B(i) \\
&= \frac{1}{|T|} \sum_{B \in T} |B| \le k
\end{aligned}
$$
이다. $\bar{t} = \frac{1}{n} \sum_{i=1}^{n} t_i$로 두면 $0 \le \bar{t} \le k/n \le 1/2$이다. $\operatorname{h}$는 $[0, 1]$에서 순오목이므로 오목이고([[convex-function|볼록함수]]의 (1)), 가중치가 모두 $1/n$인 [[jensen-inequality|옌센 부등식]]의 (2)와 $\operatorname{h}$가 $[0, 1/2]$에서 순증가라는 것에 의해
$$
\begin{aligned}
\sum_{i=1}^{n} \operatorname{h}(t_i) &\le n \operatorname{h}(\bar{t}) \\
&\le n \operatorname{h}(k/n)
\end{aligned}
$$
이다. 따라서 $\ln |T| \le n \operatorname{h}(k/n)$이고, 증가함수 $\exp$를 씌운다.

**(2)의 증명.** $k = \lfloor \alpha n \rfloor$로 두자. $0 \le \alpha n$이므로 $0 \le k$이고, $k \le \alpha n \le n/2$이다. (1)에 의해 왼쪽은 $\exp(n \operatorname{h}(k/n))$ 이하이다. $0 \le k/n \le \alpha \le 1/2$이고 $\operatorname{h}$는 이 구간에서 증가하므로 $\operatorname{h}(k/n) \le \operatorname{h}(\alpha)$이다.

**(3)의 증명.** $2k \le n$이면 $C(n, k)$는 (1)의 왼쪽의 한 항이고 다른 항은 $0$ 이상이다. $2k > n$이면 $l = n - k$로 두자. $0 \le 2l < n$이고, 이항계수의 (3)에 의해 $C(n, k) = C(n, l)$이며, $\operatorname{h}(l/n) = \operatorname{h}(1 - k/n) = \operatorname{h}(k/n)$이다. 앞의 경우를 $l$에 쓴다.
:::

## 예시와 반례

:::example[열 개에서 셋 이하]
$n = 10$, $k = 3$이면 왼쪽은 $1 + 10 + 45 + 120 = 176$이고 오른쪽은 $\exp(10\operatorname{h}(3/10)) \approx 449.7$입니다. 부분집합 전체는 $1024$개입니다.
:::

:::example[두 끝]
$\alpha = 0$이면 (2)는 $C(n, 0) = 1 \le \exp(0) = 1$이어서 등식입니다. $\alpha = 1/2$이면 오른쪽은 $\exp(n \ln 2) = 2^n$입니다. 왼쪽은 크기가 $n/2$ 이하인 부분집합의 개수이므로 부분집합 전체의 개수 $2^n$을 넘지 않는다는 말이 됩니다.
:::

:::counterexample[$\alpha = 1$인 경우]
$\alpha = 1$이면 왼쪽은 $2^n$이고 오른쪽은 $\exp(n\operatorname{h}(1)) = 1$입니다. (2)의 부등식은 성립하지 않습니다. (3)에는 $k \le n/2$라는 가정이 없지만, 그것은 항 하나만 보기 때문입니다.
:::

## 확인 질문

:::check[$0 < \alpha \le 1/2$이고 $\alpha < 1/n$이면 (2)의 왼쪽은 얼마인가?]
$\lfloor \alpha n \rfloor = 0$이므로 $1$입니다. 이때는 (1)을 $k = 0$으로 쓴 것이 더 정확해서 등식이 됩니다.
:::

:::check[공정한 동전을 $n$번 서로 독립으로 던질 때, 앞면이 $\alpha n$번 이하로 나올 확률에 대해 (2)는 무엇을 말하는가? 단 $0 \le \alpha \le 1/2$이다.]
앞면이 나온 자리의 집합은 $\{1, \dots, n\}$의 부분집합 $2^n$개 가운데 하나이고 모두 확률이 같습니다. 그러므로 이 확률은 (2)의 왼쪽을 $2^n$으로 나눈 것이고
$$
\exp\bigl(-n(\ln 2 - \operatorname{h}(\alpha))\bigr)
$$
이하입니다. $\alpha < 1/2$이면 $\ln 2 - \operatorname{h}(\alpha) > 0$이므로 이 위 끝은 $n$이 커지면 $0$으로 갑니다.
:::
