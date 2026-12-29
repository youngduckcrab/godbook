---
title: 시프트의 엔트로피
title_en: Entropy of Shifts
aliases: [베르누이 시프트의 엔트로피, 마르코프 시프트의 엔트로피, 첫 글자 분할, entropy of a Bernoulli shift, entropy of a Markov shift, time-zero partition]
kind: theorem
field: dynamical-systems
msc: ["37A35", "28D20", "60J10"]
level: undergrad
summary: "글자가 유한 개인 무한 열의 시프트에서는 첫 글자로 나누는 분할이 생성 분할이다. 그래서 시프트의 엔트로피는 긴 낱말의 엔트로피를 길이로 나눈 값의 극한이고, 베르누이 시프트에서는 글자 하나의 엔트로피, 마르코프 시프트에서는 전이행렬의 행의 엔트로피의 평균이라는 것을 증명한다."
requires: [kolmogorov-sinai-entropy, entropy-of-a-map-and-a-partition, entropy-of-a-partition, stationary-measure-on-sequences, probability-on-infinite-sequences, measure-preserving-map, function-composition, sum-over-a-finite-set, limit-of-sum-and-product, natural-logarithm, laws-of-logarithm, x-log-x-function, stochastic-matrix, entropy-of-a-finite-distribution, bounds-of-entropy, binary-entropy-function]
proof: full
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "12절의 (12.64)–(12.67)과 Exercise 12.16 (p.121)"
    checked: original
    note: "(12.64)가 (2)의 (i)의 값이고, 첫 글자로 나눈 분할과 길이 N 인 기둥집합을 쓰는 길도 같다. (12.67)이 이름의 엔트로피이고 증명은 출처에서 연습문제이다. 출처는 양쪽으로 무한한 열도 함께 다루고, 이 항목은 한쪽으로 무한한 열만 다룬다."
  - ref: shi-ergodic-theory-notes
    loc: "Week 10: Example 10.1 (p.18)"
    checked: original
    note: "베르누이 시프트에서 이름의 엔트로피와 분할에 관한 엔트로피를 적은 예이다."
  - ref: unakafov-keller-conditional-entropy-of-ordinal-patterns
    loc: "3.2절의 끝 (p.10), Definition 5 (p.11), 6.3절의 첫 문단 (p.18)"
    checked: original
    note: "마르코프 시프트의 엔트로피를 길이 2 인 이름의 엔트로피에서 길이 1 인 이름의 엔트로피를 뺀 값으로 적는다. (3)의 (i)에서 n = 1, 2 로 두고 뺀 것이 이 값이다. 출처는 처음 분포의 성분이 모두 양수라고 가정한다. 이 항목은 0 인 성분을 허락한다."
  - ref: bowen-examples-in-the-entropy-theory-of-group-actions
    loc: "1.1절 (p.6–7), 1.3절 (p.9)"
    checked: original
    note: "베르누이 시프트의 엔트로피가 한 글자의 분포의 엔트로피와 같다는 것을 자리 0 의 글자로 나눈 분할이 생성 분할이라는 것에서 얻는다. 글자 n 개가 고르게 나오는 시프트의 엔트로피가 log n 이라는 것은 p.9 에 있고, 예시 '동전 던지기와 주사위'의 앞의 두 값이 이런 경우이다. 출처의 정수의 작용은 양쪽으로 무한한 열의 시프트이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
글자의 집합 $S = \{1, \dots, N\}$($N$은 자연수), 낱말, $S^n$, $[W]_n$, $[u]$, 집합대수 $\mathcal{C}_S$, 일관된 함수는 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 것이다. 이동 사상 $\operatorname{shift}$, 정상인 일관된 함수, 베르누이 확률 $\mu_\rho$, 마르코프 확률 $\mu_{w,P}$는 [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 것이다. 유한 분할과 $\operatorname{H}(\xi)$는 [[entropy-of-a-partition|유한 분할의 엔트로피]], 이름 $\xi_{T,n}$과 $\operatorname{ent}(T, \xi)$는 [[entropy-of-a-map-and-a-partition|분할에 관한 변환의 엔트로피]], $\operatorname{ent}(T)$와 생성 분할은 [[kolmogorov-sinai-entropy|콜모고로프–시나이 엔트로피]]의 것이다. $\operatorname{nlog}$는 [[x-log-x-function|함수 −x ln x]]이고, $p \in \operatorname{PM}(S)$의 엔트로피 $\operatorname{H}(p)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이다. 로그는 [[natural-logarithm|자연로그]]이다.

아래에서 $p : S^* \to \mathbb{R}$는 정상인 일관된 함수이고 $\mu$는 $p$가 정하는 확률이다. $\operatorname{shift}$는 $(S^{\mathbb{N}}, \mathcal{C}_S, \mu)$의 보측변환이다. $x$에서의 값이 $x_1$인 함수 $\beta : S^{\mathbb{N}} \to S$를 **첫 글자 분할**이라 한다. $\{\beta = a\} = [a]$이므로 $\beta$는 유한 분할이다.

다음이 성립한다. $n$은 자연수이다.

1. (첫 글자 분할)
   - (i) $\beta_{\operatorname{shift},n}(x) = (x_1, \dots, x_n)$이고
     $$
     \operatorname{H}(\beta_{\operatorname{shift},n}) = \sum_{u \in S^n} \operatorname{nlog}(p(u))
     $$
     이다.
   - (ii) $S^{\mathbb{N}}$의 모든 유한 분할 $\zeta : S^{\mathbb{N}} \to L$에 대하여 $\zeta = \alpha \circ \beta_{\operatorname{shift},n}$인 자연수 $n$과 함수 $\alpha : S^n \to L$이 있다. 특히 $\beta$는 $\operatorname{shift}$의 생성 분할이다.
   - (iii) $n$이 커질 때
     $$
     \frac{1}{n} \sum_{u \in S^n} \operatorname{nlog}(p(u))
     $$
     는 $\operatorname{ent}(\operatorname{shift})$로 수렴하고, 모든 $n$에서 $\operatorname{ent}(\operatorname{shift})$는 이 수 이하이다. 특히 $\operatorname{ent}(\operatorname{shift}) \le \ln N$이다.
2. (베르누이 시프트) $\rho \in \operatorname{PM}(S)$이고 $\mu = \mu_\rho$라 하자.
   - (i) $\operatorname{H}(\beta_{\operatorname{shift},n}) = n \operatorname{H}(\rho)$이고 $\operatorname{ent}(\operatorname{shift}) = \operatorname{H}(\rho)$이다.
   - (ii) $\operatorname{ent}(\operatorname{shift}) = 0$인 것은 정확히 $\rho(a) = 1$인 $a \in S$가 있을 때이고, $\operatorname{ent}(\operatorname{shift}) = \ln N$인 것은 정확히 모든 $a \in S$에서 $\rho(a) = 1/N$일 때이다.
3. (마르코프 시프트) $w$가 확률벡터, $P$가 $N \times N$ 전이행렬이고 $wP = w$이며 $\mu = \mu_{w,P}$라 하자. $j \in S$에서의 값이 $P_{i,j}$인 함수 $P_i \in \operatorname{PM}(S)$를 $P$의 $i$번째 행으로 보고, $j$에서의 값이 $w_j$인 함수도 $w$로 쓴다.
   - (i)
     $$
     \begin{aligned}
     &\operatorname{H}(\beta_{\operatorname{shift},n}) \\
     &\quad = \operatorname{H}(w) \\
     &\qquad + (n - 1) \sum_{i \in S} w_i \operatorname{H}(P_i)
     \end{aligned}
     $$
     이고
     $$
     \operatorname{ent}(\operatorname{shift}) = \sum_{i \in S} w_i \operatorname{H}(P_i)
     $$
     이다.
   - (ii) $\operatorname{ent}(\operatorname{shift}) \le \operatorname{H}(w)$이다. 등호가 성립하는 것은 정확히 $w_i > 0$인 모든 $i$와 모든 $j \in S$에서 $P_{i,j} = w_j$일 때이다.
   - (iii) $\operatorname{ent}(\operatorname{shift}) = 0$인 것은 정확히 $w_i > 0$인 모든 $i$에 대하여 $P_{i,j} = 1$인 $j$가 있을 때이다.
:::

:::english
The set of letters $S = \{1, \dots, N\}$ ($N$ a natural number), words, $S^n$, $[W]_n$, $[u]$, the algebra of sets $\mathcal{C}_S$ and consistent functions are as in the entry on probabilities on the space of infinite sequences. The shift map $\operatorname{shift}$, stationary consistent functions, the Bernoulli probability $\mu_\rho$ and the Markov probability $\mu_{w,P}$ are as in the entry on stationary probabilities on infinite sequences and the shift. Finite partitions and $\operatorname{H}(\xi)$, names $\xi_{T,n}$ and $\operatorname{ent}(T, \xi)$, and $\operatorname{ent}(T)$ and generating partitions are as in the entries on the entropy of a finite partition, on the entropy of a map with respect to a partition, and on Kolmogorov–Sinai entropy. $\operatorname{nlog}$ is the function $-x \ln x$, and the entropy $\operatorname{H}(p)$ of $p \in \operatorname{PM}(S)$ is as in the entry on the entropy of a finite distribution. The logarithm is the natural logarithm.

Below, $p : S^* \to \mathbb{R}$ is a stationary consistent function and $\mu$ is the probability determined by $p$. The map $\operatorname{shift}$ is a measure-preserving map of $(S^{\mathbb{N}}, \mathcal{C}_S, \mu)$. The function $\beta : S^{\mathbb{N}} \to S$ whose value at $x$ is $x_1$ is called the **first-letter partition**. Since $\{\beta = a\} = [a]$, it is a finite partition.

The following hold. Here $n$ is a natural number.

1. (The first-letter partition)
   - (i) $\beta_{\operatorname{shift},n}(x) = (x_1, \dots, x_n)$ and
     $$
     \operatorname{H}(\beta_{\operatorname{shift},n}) = \sum_{u \in S^n} \operatorname{nlog}(p(u)) .
     $$
   - (ii) For every finite partition $\zeta : S^{\mathbb{N}} \to L$ of $S^{\mathbb{N}}$ there are a natural number $n$ and a function $\alpha : S^n \to L$ with $\zeta = \alpha \circ \beta_{\operatorname{shift},n}$. In particular $\beta$ is a generating partition for $\operatorname{shift}$.
   - (iii) As $n$ grows,
     $$
     \frac{1}{n} \sum_{u \in S^n} \operatorname{nlog}(p(u))
     $$
     converges to $\operatorname{ent}(\operatorname{shift})$, and $\operatorname{ent}(\operatorname{shift})$ is at most this number for every $n$. In particular $\operatorname{ent}(\operatorname{shift}) \le \ln N$.
2. (Bernoulli shifts) Let $\rho \in \operatorname{PM}(S)$ and $\mu = \mu_\rho$.
   - (i) $\operatorname{H}(\beta_{\operatorname{shift},n}) = n \operatorname{H}(\rho)$ and $\operatorname{ent}(\operatorname{shift}) = \operatorname{H}(\rho)$.
   - (ii) $\operatorname{ent}(\operatorname{shift}) = 0$ if and only if $\rho(a) = 1$ for some $a \in S$, and $\operatorname{ent}(\operatorname{shift}) = \ln N$ if and only if $\rho(a) = 1/N$ for every $a \in S$.
3. (Markov shifts) Let $w$ be a probability vector and $P$ an $N \times N$ transition matrix with $wP = w$, and let $\mu = \mu_{w,P}$. We regard the function $P_i \in \operatorname{PM}(S)$ whose value at $j \in S$ is $P_{i,j}$ as the $i$-th row of $P$, and also write $w$ for the function whose value at $j$ is $w_j$.
   - (i) We have
     $$
     \begin{aligned}
     &\operatorname{H}(\beta_{\operatorname{shift},n}) \\
     &\quad = \operatorname{H}(w) \\
     &\qquad + (n - 1) \sum_{i \in S} w_i \operatorname{H}(P_i)
     \end{aligned}
     $$
     and
     $$
     \operatorname{ent}(\operatorname{shift}) = \sum_{i \in S} w_i \operatorname{H}(P_i) .
     $$
   - (ii) $\operatorname{ent}(\operatorname{shift}) \le \operatorname{H}(w)$. Equality holds if and only if $P_{i,j} = w_j$ for every $i$ with $w_i > 0$ and every $j \in S$.
   - (iii) $\operatorname{ent}(\operatorname{shift}) = 0$ if and only if for every $i$ with $w_i > 0$ there is $j$ with $P_{i,j} = 1$.
:::

## 직관

무한 열을 왼쪽부터 한 글자씩 읽는다고 합시다. 시프트를 한 번 쓰면 읽은 글자를 버리고 다음 글자가 맨 앞에 옵니다. 그러므로 첫 글자만 보면서 시프트를 되풀이하면 열을 차례로 읽게 됩니다. $\mathcal{C}_S$의 집합은 모두 앞의 유한 개 글자로 정해지므로, 충분히 오래 읽으면 어떤 유한 분할의 답이든 정확히 압니다.

베르누이 시프트에서는 앞의 글자들이 다음 글자에 대해 아무것도 알려 주지 않습니다. 그래서 글자마다 $\operatorname{H}(\rho)$만큼 새로 알게 됩니다. 마르코프 시프트에서는 바로 앞의 글자가 $i$라는 것을 알면 다음 글자의 분포가 $P$의 $i$번째 행입니다. 남은 불확실함은 $\operatorname{H}(P_i)$이고, 앞의 글자가 $i$일 확률 $w_i$로 평균한 것이 한 글자에 드는 엔트로피입니다.

## 증명

:::idea
첫 글자 분할이 생성 분할임을 보이면 콜모고로프–시나이 정리에 의해 이름의 엔트로피만 셈하면 된다. 베르누이와 마르코프의 경우에는 앞 글자들을 알 때 다음 글자에 남는 엔트로피가 $n$에 따라 달라지지 않는다.
:::

:::hint[1]
유한 분할의 조각은 $\mathcal{C}_S$의 원소이다. 조각이 유한 개이므로 모든 조각을 정하는 데 필요한 자리의 개수를 하나로 잡을 수 있다.
:::

:::hint[2]
$x_1, \dots, x_n$을 알 때 $x_{n+1}$의 조건부 분포는 마르코프 확률에서 무엇인가?
:::

:::proof
[[entropy-of-a-partition|유한 분할의 엔트로피]]의 번호를 "분할의 (4)"처럼, [[entropy-of-a-map-and-a-partition|분할에 관한 변환의 엔트로피]]의 번호를 "이름의 (3)"처럼, [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 번호를 "시프트의 (4)"처럼 쓴다. $\beta_n = \beta_{\operatorname{shift},n}$으로 줄인다.

**(1)** (i) 시프트의 (1)의 (i)에 의해 $\operatorname{shift}^{i-1}(x)$의 첫 글자는 $x_i$이다. $u \in S^n$이면 $\{\beta_n = u\} = [u]$이고 그 확률은 $p(u)$이다.

(ii) $l \in L$마다 $\{\zeta = l\} \in \mathcal{C}_S$는 앞 $n_l$자리로 정해진다. $L$이 유한집합이므로 모든 $n_l$ 이상인 자연수 $n$이 있고, 모든 조각은 앞 $n$자리로 정해진다([[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 (1)의 (ii)). 그러므로 앞 $n$자리가 같은 두 열에서 $\zeta$의 값이 같다. $u \in S^n$에 $u$ 뒤로 글자 $1$만 이어지는 열에서의 $\zeta$의 값을 대응시키는 함수를 $\alpha$라 하면 $\zeta = \alpha \circ \beta_n$이다. 분할의 (3)의 (iii)에 의해 $\operatorname{H}(\zeta \mid \beta_n) = 0$이므로 $\beta$는 생성 분할이다.

(iii) [[kolmogorov-sinai-entropy|콜모고로프–시나이 엔트로피]]의 (2)의 (ii)에 의해 $\operatorname{ent}(\operatorname{shift}) = \operatorname{ent}(\operatorname{shift}, \beta) \le \ln N$이다. 나머지는 이름의 (2)의 (ii)와 이 항목의 (i)이다.

**(2)** (i) 자연수 $n$과 $a \in S$, $u \in S^n$에 대하여 $\{\beta = a\} \cap \{\beta_n \circ \operatorname{shift} = u\} = [au]$이고, 시프트의 (3)의 (i)에 의해 그 확률은 $\rho(a)\,p_\rho(u)$이다. $\rho(a) = \mu(\{\beta = a\})$이고 $p_\rho(u) = \mu(\{\beta_n = u\})$이므로 이름의 (3)의 (iii)에 의해 $\operatorname{ent}(\operatorname{shift}, \beta) = \operatorname{H}(\beta) = \operatorname{H}(\rho)$이다. $\beta$는 생성 분할이므로 이것이 $\operatorname{ent}(\operatorname{shift})$이다. 이름의 (2)의 (ii)에 의해 $\operatorname{H}(\rho) \le \operatorname{H}(\beta_n)/n \le \operatorname{H}(\rho)$이므로 $\operatorname{H}(\beta_n) = n \operatorname{H}(\rho)$이다.

(ii) [[bounds-of-entropy|엔트로피의 범위]]의 (1)과 (2)이다.

**(3)** (i) 이름의 (3)의 (i)에 의해 $c_n = \operatorname{H}(\beta_{n+1}) - \operatorname{H}(\beta_n)$은 $\operatorname{H}(\beta \circ \operatorname{shift}^n \mid \beta_n)$이다. $n \ge 1$이라 하자. $u \in S^n$이고 $p_{w,P}(u) > 0$이면, $\{\beta_n = u\}$ 안에서 다음 글자가 $j$인 열의 집합은 $[uj]$이고
$$
\frac{p_{w,P}(uj)}{p_{w,P}(u)} = P_{u_n, j}
$$
이다. 따라서 조건부 엔트로피의 정의에 의해
$$
c_n = \sum_{u} p_{w,P}(u) \operatorname{H}(P_{u_n})
$$
이고, 합은 $p_{w,P}(u) > 0$인 $u \in S^n$에 걸친다. $p_{w,P}(u) = 0$인 $u$를 넣어도 합은 같다. 끝 글자가 $i$인 낱말끼리 묶으면, 그 확률의 합은 $\mu(\{x : x_n = i\}) = w_i$이다(시프트의 (4)의 (ii)). 그러므로 모든 $n \ge 1$에서 $c_n = \sum_{i \in S} w_i \operatorname{H}(P_i)$이다. $\operatorname{H}(\beta_1) = \operatorname{H}(w)$에 $c_1, \dots, c_{n-1}$을 더하면 첫 식이고, $c_n$의 극한이 $\operatorname{ent}(\operatorname{shift}, \beta)$이므로(이름의 (3)의 (ii)) 둘째 식이다.

(ii) $\operatorname{ent}(\operatorname{shift}, \beta) \le \operatorname{H}(\beta) = \operatorname{H}(w)$이다. $c_n$은 $n \ge 1$에서 모두 같으므로 등호가 성립하는 것은 정확히 $c_1 = \operatorname{H}(\beta \circ \operatorname{shift} \mid \beta)$가 $\operatorname{H}(w) = \operatorname{H}(\beta \circ \operatorname{shift})$와 같을 때이다. 분할의 (5)의 (ii)에 의해 이것은 모든 $i$, $j$에서 $w_i P_{i,j} = w_i w_j$라는 말이다. $w_i = 0$이면 늘 성립하고, $w_i > 0$이면 $P_{i,j} = w_j$라는 말이다.

(iii) $w_i \operatorname{H}(P_i)$는 모두 $0$ 이상이므로 합이 $0$인 것은 정확히 $w_i > 0$인 모든 $i$에서 $\operatorname{H}(P_i) = 0$일 때이다. 엔트로피의 범위의 (1)에 의해 이것은 진술의 조건이다.
:::

## 예시와 반례

:::example[동전 던지기와 주사위]
앞뒤가 고르게 나오는 동전을 끝없이 던지는 베르누이 시프트 $\rho = (\tfrac12, \tfrac12)$의 엔트로피는 $\ln 2$입니다. 세 글자가 고르게 나오는 $\rho = (\tfrac13, \tfrac13, \tfrac13)$에서는 $\ln 3$입니다. 고르지 않은 $\rho = (\tfrac12, \tfrac14, \tfrac14)$에서는
$$
\tfrac12 \ln 2 + \tfrac12 \ln 4 = \tfrac32 \ln 2
$$
이고 약 $1.040$입니다. $\ln 3$은 약 $1.099$입니다.
:::

:::example[두 번 잇달아 나오지 않는 글자]
상태가 둘이고 $P$의 행이 $(\tfrac12, \tfrac12)$, $(1, 0)$인 전이행렬을 봅시다. 글자 $2$ 다음에는 반드시 $1$이 옵니다. $w = (\tfrac23, \tfrac13)$이면 $wP = (\tfrac13 + \tfrac13, \tfrac13) = w$입니다. 엔트로피는
$$
\tfrac23 \operatorname{H}(P_1) + \tfrac13 \operatorname{H}(P_2) = \tfrac23 \ln 2
$$
이고 약 $0.462$입니다. 글자의 비율만 같은 베르누이 시프트 $\rho = (\tfrac23, \tfrac13)$에서는 $\operatorname{h}(\tfrac13)$, 약 $0.637$입니다([[binary-entropy-function|이진 엔트로피 함수]]). 앞 글자가 다음 글자를 조금 알려 주는 만큼 작습니다.
:::

:::counterexample[글자가 고르게 나오지만 엔트로피가 0 인 시프트]
$P$의 행이 $(0, 1)$, $(1, 0)$이고 $w = (\tfrac12, \tfrac12)$이면 $wP = w$입니다. 두 글자가 고르게 나오지만 $\operatorname{ent}(\operatorname{shift}) = 0$입니다. 첫 글자만 알면 $1, 2, 1, 2, \dots$처럼 뒤가 모두 정해지기 때문입니다. $n$이 무엇이든 $\operatorname{H}(\beta_{\operatorname{shift},n}) = \ln 2$입니다.
:::

## 확인 질문

:::check[$P$가 단위행렬이면 마르코프 시프트의 엔트로피는 얼마인가?]
어떤 확률벡터 $w$든 $wP = w$이고, 모든 행의 엔트로피가 $0$이므로 엔트로피는 $0$입니다. 첫 글자가 끝없이 되풀이되는 열만 확률을 갖습니다. $\operatorname{H}(w)$는 $0$이 아닐 수 있지만, 그 불확실함은 첫 글자에서 한 번 드러날 뿐입니다.
:::

:::check[글자가 $N$개인 시프트의 엔트로피가 $\ln N$이면 $\mu$는 무엇인가?]
모든 글자가 고르게 나오는 베르누이 확률입니다. (1)의 (iii)에 의해 모든 $n$에서 $n \ln N \le \operatorname{H}(\beta_{\operatorname{shift},n})$이고, 낱말이 $N^n$개이므로 $\operatorname{H}(\beta_{\operatorname{shift},n}) \le \ln (N^n) = n \ln N$입니다. 등호가 성립하므로 [[entropy-of-a-partition|유한 분할의 엔트로피]]의 (3)의 (i)에 의해 길이 $n$인 낱말의 확률은 모두 $1/N^n$입니다.
:::
