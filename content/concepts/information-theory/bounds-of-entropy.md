---
title: 엔트로피의 범위
title_en: Bounds for the Entropy
aliases: [엔트로피의 최댓값, 최대 엔트로피, bounds of entropy, maximum entropy, maximality of the uniform distribution]
kind: theorem
field: information-theory
msc: ["94A17"]
level: undergrad
summary: 유한집합 A 위의 확률 질량 함수의 엔트로피는 0 이상 ln|A| 이하이다. 0 이 되는 것은 한 점의 확률이 1 일 때뿐이고 ln|A| 가 되는 것은 균등 분포일 때뿐이다. 확률이 양수인 점의 개수와 가장 큰 확률로 하는 어림도 함께 다룬다.
requires: [set, function, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, natural-logarithm, laws-of-logarithm, maximum-of-finite-set, sum-over-a-finite-set, x-log-x-function, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, entropy-of-a-finite-distribution]
proof: full
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "1절의 Exercise 1.1 (p.13)"
    checked: original
    note: "출처는 0 ≤ S(p) ≤ log(|A|) 와 두 등호 조건, 곧 이 항목의 (1)과 (2)를 연습문제로 낸다. 예시 '확률이 양수인 점만 고른 경우'처럼 0 인 확률을 빼고 보는 것은 출처의 조건 3 (p.14)과 같은 내용이다."
  - ref: galvin-entropy-and-counting
    loc: "2.3절 Property 2.6 (p.5)"
    checked: original
    note: "출처는 X 가 양의 확률로 갖는 값의 개수로 위 어림을 적고, 이것이 (3)에 해당한다. 출처는 로그가 오목하다는 것과 옌센 부등식(Theorem 2.5, p.4)에서 이것을 얻는다. 이 항목은 옌센 부등식 대신 두 수를 견주는 부등식 nlog(x) ≤ −x ln y + (y − x) 를 점마다 써서 등호 조건을 함께 얻는다."
  - ref: infotheo-rocq-formalization
    loc: "information_theory/entropy.v:68 (entropy_ge0), 108 (entropy_uniform), 128 (entropy_max)"
    checked: original
    note: "출처의 entropy_max 는 균등 분포에 대한 상대 엔트로피가 0 이상이라는 것으로 위 어림을 증명한다."
  - ref: witten-mini-introduction-to-information-theory
    loc: "2.1절 Shannon Entropy, 식 (2.9), (2.10)과 그 앞뒤의 문장 (p.3–4)"
    checked: original
    note: "출처는 엔트로피가 0 이상이고, 0 이 되려면 한 글자의 확률이 1 이고 나머지가 0 이어야 하며, 글자가 k 개이면 확률이 모두 1/k 일 때 가장 큰 값 log k 가 된다고 적는다. (1)과 (2)에 해당한다. 출처는 아래 끝을 메시지의 개수로 설명하고, 위 끝은 라그랑주 승수법으로 증명해 보라고 독자에게 남긴다."
  - ref: pfr-lean-entropy
    loc: "PFR/ForMathlib/Entropy/Basic.lean:74 (entropy_nonneg), 82 (entropy_le_log_card), 88 (entropy_le_log_card_of_mem)"
    checked: original
    note: "74행은 (5)의 (i)의 부등식이다. 82행은 값이 유한집합 S 에 들 때 엔트로피가 log |S| 이하라는 것이고, 88행은 X 가 확률 1 로 S 의 유한 부분집합 A 에 들면 log |A| 이하라는 것으로 (5)의 (ii)의 부등식에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\operatorname{PM}(A)$, $\operatorname{supp} p$, 엔트로피 $\operatorname{H}(p)$와 $\operatorname{H}(X)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, 균등 분포는 [[uniform-distribution|균등 분포]]의 것이며, "균등 분포를 따른다"는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. $\ln$은 [[natural-logarithm|자연로그]]이고, 원소의 개수 $|A|$는 실수로 본다. $A$는 공집합이 아닌 유한집합이고 $p \in \operatorname{PM}(A)$이다.

1. (아래 끝) $0 \le \operatorname{H}(p)$이다. $\operatorname{H}(p) = 0$인 것은 정확히 $p(a) = 1$인 $a \in A$가 있을 때이다.
2. (위 끝) $\operatorname{H}(p) \le \ln |A|$이다. 등호가 성립하는 것은 정확히 $p$가 $A$ 위의 균등 분포일 때, 곧 모든 $a \in A$에서 $p(a) = 1/|A|$일 때이다.
3. (확률이 양수인 점의 개수) $\operatorname{H}(p) \le \ln |\operatorname{supp} p|$이다. 등호가 성립하는 것은 정확히 모든 $a \in \operatorname{supp} p$에서 $p(a) = 1/|\operatorname{supp} p|$일 때이다.
4. (가장 큰 확률) $M$이 실수이고 모든 $a \in A$에서 $p(a) \le M$이면, $0 < M$이고 $-\ln M \le \operatorname{H}(p)$이다. 등호가 성립하는 것은 정확히 모든 $a \in A$에서 $p(a)$가 $0$이거나 $M$일 때이다. 특히 $M = \max\{p(a) : a \in A\}$로 둘 수 있다.
5. (함수의 엔트로피) $(\Omega, m)$이 이산 확률공간이고 $P$가 그 확률이며, $S$가 집합이고 $X : \Omega \to S$가 $X(\Omega)$가 유한집합인 함수라 하자.
   - (i) $0 \le \operatorname{H}(X)$이고, $\operatorname{H}(X) = 0$인 것은 정확히 $P(X = c) = 1$인 $c \in S$가 있을 때이다.
   - (ii) $T$가 $S$의 유한 부분집합이고 $X(\Omega) \subseteq T$이면 $\operatorname{H}(X) \le \ln |T|$이고, 등호가 성립하는 것은 정확히 $X$가 $T$ 위의 균등 분포를 따를 때이다. 특히 $\operatorname{H}(X) \le \ln |X(\Omega)|$이다.
:::

:::english
$\operatorname{PM}(A)$, $\operatorname{supp} p$, and the entropies $\operatorname{H}(p)$ and $\operatorname{H}(X)$ are as in the entry on the entropy of a finite probability distribution; the uniform distribution is as in its own entry, and "follows the uniform distribution" is as in the entry on random variables and their distributions. $\ln$ is the natural logarithm, and the number of elements $|A|$ is regarded as a real number. $A$ is a nonempty finite set and $p \in \operatorname{PM}(A)$.

1. (Lower end) $0 \le \operatorname{H}(p)$, and $\operatorname{H}(p) = 0$ exactly when there is $a \in A$ with $p(a) = 1$.
2. (Upper end) $\operatorname{H}(p) \le \ln |A|$, with equality exactly when $p$ is the uniform distribution on $A$, that is, $p(a) = 1/|A|$ for all $a \in A$.
3. (Number of points of positive probability) $\operatorname{H}(p) \le \ln |\operatorname{supp} p|$, with equality exactly when $p(a) = 1/|\operatorname{supp} p|$ for all $a \in \operatorname{supp} p$.
4. (Largest probability) If $M$ is a real number with $p(a) \le M$ for all $a \in A$, then $0 < M$ and $-\ln M \le \operatorname{H}(p)$, with equality exactly when $p(a)$ is $0$ or $M$ for every $a \in A$. In particular one may take $M = \max\{p(a) : a \in A\}$.
5. (Entropy of a function) Let $(\Omega, m)$ be a discrete probability space with probability $P$, $S$ a set, and $X : \Omega \to S$ a function with $X(\Omega)$ finite.
   - (i) $0 \le \operatorname{H}(X)$, and $\operatorname{H}(X) = 0$ exactly when there is $c \in S$ with $P(X = c) = 1$.
   - (ii) If $T$ is a finite subset of $S$ with $X(\Omega) \subseteq T$, then $\operatorname{H}(X) \le \ln |T|$, with equality exactly when $X$ follows the uniform distribution on $T$. In particular $\operatorname{H}(X) \le \ln |X(\Omega)|$.
:::

## 직관

엔트로피가 $0$이라는 것은 결과를 미리 알 수 있다는 뜻이고, $\ln |A|$라는 것은 모든 결과가 똑같이 그럴듯하다는 뜻입니다. 나머지 분포는 그 사이에 놓입니다.

(2)를 (3)으로 좁힐 수 있는 것은 엔트로피가 확률이 $0$인 점을 보지 않기 때문입니다. 목록에 이름만 올려놓고 결코 나오지 않는 결과는 엔트로피를 늘리지 못합니다.

(4)는 거꾸로 엔트로피를 아래에서 받칩니다. 어떤 결과도 확률이 $M$을 넘지 못하면 확률이 양수인 모든 결과의 정보량이 $-\ln M$ 이상이고, 그 평균도 $-\ln M$ 이상입니다. 균등 분포에서는 $M = 1/|A|$이어서 (4)와 (2)가 같은 값 $\ln |A|$에서 만납니다.

## 증명

:::idea
$\operatorname{H}(p)$의 항은 모두 $0$ 이상이다. 위 끝은 항마다 $\operatorname{nlog}(x) \le -x \ln y + (y - x)$를 $y = 1/|A|$로 써서 더한다. 남는 $y - x$의 합은 $1 - 1 = 0$이다.
:::

:::hint
$0 \le x \le 1$에서 $\operatorname{nlog}(x) = 0$이 되는 $x$는 어느 것인가요?
:::

:::hint
두 합이 같고 항마다 한쪽이 다른 쪽 이하이면, 항마다 같아야 합니다.
:::

:::proof
[[x-log-x-function|함수 −x ln x]]의 번호를 "nlog의 (6)"처럼, [[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (4)"처럼, [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 번호를 "엔트로피의 (3)"처럼 쓴다.

**(가) 등호를 항마다 보기.** $f$, $g$가 $A$ 위의 실숫값 함수이고 모든 $a \in A$에서 $f(a) \le g(a)$이면 합의 (4)의 (ii)에 의해 $\sum_{a \in A} f(a) \le \sum_{a \in A} g(a)$이다. 두 합이 같은 것은 정확히 모든 $a$에서 $f(a) = g(a)$일 때이다. 실제로 $u = g - f$의 값은 $0$ 이상이고, 합의 (1)의 (iii)과 (5)의 (iii)에 의해 모든 $b \in A$에서 $u(b) \le \sum_{a \in A} u(a)$이다. 오른쪽은 합의 (4)의 (i)에 의해 두 합의 차이므로, 두 합이 같으면 $u(b) = 0$이다.

**(1)의 증명.** 모든 $a \in A$에서 $0 \le p(a) \le 1$이므로 nlog의 (1)에 의해 $0 \le \operatorname{nlog}(p(a))$이고, 등호는 정확히 $p(a)$가 $0$이거나 $1$일 때 성립한다. (가)를 $f = 0$에 쓰면 $0 \le \operatorname{H}(p)$이고, $\operatorname{H}(p) = 0$인 것은 정확히 모든 $a$에서 $p(a)$가 $0$이거나 $1$일 때이다. 이때 값이 모두 $0$이면 합이 $1$일 수 없으므로 $p(a) = 1$인 $a$가 있다. 거꾸로 $p(a) = 1$이면 합의 (5)의 (ii)에 의해 나머지 점의 값의 합이 $0$이고, (가)에 의해 나머지 값은 모두 $0$이다.

**(2)의 증명.** $n = |A|$, $y = 1/n$으로 두자. $A$가 공집합이 아니므로 $n \ge 1$이고 $y > 0$이며, [[laws-of-logarithm|로그의 성질]]의 (2)에 의해 $-\ln y = \ln n$이다. nlog의 (6)에 의해 모든 $a \in A$에서
$$
\operatorname{nlog}(p(a)) \le p(a) \ln n + (y - p(a))
$$
이고, 등호는 정확히 $p(a) = 1/n$일 때 성립한다. $A$ 위에서 더하면 합의 (4)에 의해 오른쪽의 합은 $\ln n + (n \cdot \tfrac{1}{n} - 1) = \ln n$이다. 따라서 $\operatorname{H}(p) \le \ln n$이고, (가)에 의해 등호는 정확히 모든 $a$에서 $p(a) = 1/n$일 때 성립한다.

**(3)의 증명.** 엔트로피의 (1)의 (iii)에 의해 $\operatorname{H}(p)$는 $\operatorname{PM}(\operatorname{supp} p)$의 원소 $p|_{\operatorname{supp} p}$의 엔트로피와 같다. 여기에 (2)를 쓴다.

**(4)의 증명.** $\operatorname{supp} p$는 공집합이 아니므로 $0 < p(a) \le M$인 $a$가 있고, $0 < M$이다. $a \in A$라 하자. $p(a) > 0$이면 [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln p(a) \le \ln M$이고 등호는 정확히 $p(a) = M$일 때 성립하므로,
$$
p(a) \cdot (-\ln M) \le \operatorname{nlog}(p(a))
$$
이고 등호는 정확히 $p(a) = M$일 때 성립한다. $p(a) = 0$이면 양쪽이 모두 $0$이다. $A$ 위에서 더하면 왼쪽의 합은 $-\ln M$이다. 등호는 (가)에 의해 정확히 모든 $a$에서 $p(a) \in \{0, M\}$일 때 성립한다. $\{p(a) : a \in A\}$의 최댓값은 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 있다.

**(5)의 증명.** (i) (1)을 $m_X \in \operatorname{PM}(X(\Omega))$에 쓰면 $0 \le \operatorname{H}(X)$이고, $\operatorname{H}(X) = 0$인 것은 정확히 $P(X = c) = 1$인 $c \in X(\Omega)$가 있을 때이다. $c \in S - X(\Omega)$이면 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (1)에 의해 $P(X = c) = 0$이므로, $c \in S$로 바꾸어 말해도 같다. (ii) $X(\Omega)$가 공집합이 아니므로 $T$도 공집합이 아니다. $x \in T$에서의 값이 $P(X = x)$인 함수 $\mu$는 엔트로피의 (1)의 (ii)에 의해 $\operatorname{PM}(T)$의 원소이고, $X$는 $(T, \mu)$를 따르므로 엔트로피의 (3)의 (i)에 의해 $\operatorname{H}(X) = \operatorname{H}(\mu)$이다. $\mu$에 (2)를 쓰면 된다.
:::

## 예시와 반례

:::example[값이 셋인 분포를 두 쪽에서 어림하기]
$p = (1/2, 1/4, 1/4)$의 엔트로피는 $\frac{3}{2}\ln 2 \approx 1.0397$입니다. 가장 큰 확률이 $1/2$이므로 (4)는 $\ln 2 \approx 0.6931$ 이상이라고, (2)는 $\ln 3 \approx 1.0986$ 이하라고 말합니다.
:::

:::example[확률이 양수인 점만 고른 경우]
$p = (1/2, 1/2, 0)$이면 $\operatorname{H}(p) = \ln 2$입니다. (2)의 어림 $\ln 3$은 등호가 아니지만 (3)의 어림 $\ln 2$는 등호입니다. 값이 $0$이거나 $1/2$이므로 $M = 1/2$로 둔 (4)도 등호입니다.
:::

:::counterexample[점이 많지만 엔트로피가 작은 분포]
원소가 $101$개인 집합에서 한 점의 확률이 $0.99$이고 나머지 $100$개의 확률이 $0.0001$씩인 분포를 생각합시다. 확률이 양수인 점이 $101$개이므로 (3)의 어림은 $\ln 101 \approx 4.6151$입니다. 그러나 엔트로피는
$$
\begin{aligned}
&\operatorname{nlog}(0.99) + 100\operatorname{nlog}(0.0001) \\
&\quad \approx 0.00995 + 0.09210 = 0.10205
\end{aligned}
$$
입니다. (3)은 위쪽 어림일 뿐이어서, 점의 개수만으로 엔트로피가 크다고 말할 수는 없습니다.
:::

## 확인 질문

:::check[$\operatorname{H}(X) = 0$이면 $X$는 상수함수인가?]
그렇다고 할 수 없습니다. (5)의 (i)은 $P(X = c) = 1$인 $c$가 있다는 것까지만 말합니다. 확률이 $0$인 결과에서 $X$가 다른 값을 가질 수 있습니다. 모든 결과의 확률이 양수이면 $X$는 상수함수입니다.
:::

:::check[$\operatorname{H}(p) \le \ln 2$이면 확률이 $1/2$ 이상인 점이 있는가?]
있습니다. $M$을 가장 큰 확률이라 하면 (4)에 의해 $-\ln M \le \operatorname{H}(p) \le \ln 2$이므로 $\ln M \ge \ln(1/2)$이고 $M \ge 1/2$입니다. 거꾸로는 성립하지 않습니다. 한 점의 확률이 $1/2$이고 나머지를 네 점에 고르게 나누면 엔트로피는 $\frac{1}{2}\ln 2 + \frac{1}{2}\ln 8 = 2\ln 2$입니다.
:::
