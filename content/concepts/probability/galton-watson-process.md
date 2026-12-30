---
title: 갈톤–왓슨 분기과정
title_en: Galton–Watson Branching Process
aliases: [분기과정, 갈톤 왓슨 과정, 비에네메–갈톤–왓슨 과정, 자손 분포, 분기 성질, branching process, Bienaymé–Galton–Watson process, offspring distribution, branching property]
kind: definition
field: probability
msc: ["60J80", "60J10"]
level: undergrad
summary: "모두가 서로 독립으로 같은 분포에 따라 자손을 남길 때 세대의 크기가 이루는 연쇄를, 지금 i 명이면 다음 세대의 분포가 자손 분포를 i 번 합성곱한 것인 마르코프 연쇄로 정한다. 자손의 수를 더해 가는 처음의 뜻과 같다는 것, i 명에서 시작한 과정이 한 명에서 시작한 과정 i 개의 합과 같은 분포라는 분기 성질, 0 이 되면 다시 살아나지 않는다는 것을 보인다."
requires: [markov-chain-on-countable-states, path-space-over-countable-times, events-with-determined-probability, independent-coordinates-and-transfer, discrete-probability-space, distribution-of-a-sum, independent-random-variables, random-variable-and-its-distribution, sum-of-nonnegative-terms-over-a-set, power-of-a-real-number, mathematical-induction, number-of-subsets-of-given-size]
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "3.2절, 식 (3.4) (p.38)"
    checked: original
    note: "출처는 n세대의 i번째 구성원의 자손의 수를 X_{n,i} 로 두고 Z_0 = 1, Z_{n+1} = X_{n,1} + ⋯ + X_{n,Z_n} 으로 정한다. 이 항목은 자손 분포의 거듭 합성곱을 전이확률로 하는 연쇄로 정하고, 출처의 식으로 정한 열이 그 연쇄라는 것을 (3)으로 증명한다."
  - ref: abraham-delmas-galton-watson-trees
    loc: "2장 머리, 식 (1) (p.3), 2.2.1절 Definition 2.2 (p.6), 2.2.2절의 특별한 경우 (p.6)"
    checked: original
    note: "식 (1)이 (3)의 꼴이고, Definition 2.2 의 'branching property' 는 첫 자손들에서 시작하는 가지들이 서로 독립이고 처음 나무와 같은 분포라는 나무의 성질이다. (4)는 나무를 쓰지 않고 세대의 크기의 분포에 대해 말한 것이다. 2.2.2절은 p(0) = 0, p(0) = 1, p(1) = 1, p(0) + p(1) = 1 인 경우를 나무의 말로 나누어 적는다. (6)은 이런 특별한 자손 분포를 세대의 크기의 말로 적은 것이다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "10.2절, 'Problem of Extinction' 과 Example 10.8 (p.378)"
    checked: original
    note: "출처는 첫 세대가 k명이면 둘째 세대가 서로 독립인 k개의 합이라고 설명하고 유한한 세대의 나무 확률을 만든다. 예시 '두 세대의 확률'은 출처 Example 10.8 과 같은 발상이고 자손 분포가 다르다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
전이함수, $n$단계 전이확률 $p_n$, 분포 $\nu$, $\nu p$, $\delta_i$, 연쇄의 확률 $P_\nu$와 $P_i$는 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 것이고, 경로 공간과 좌표는 [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]], 거의 확실히는 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. 합성곱 $u * v$는 [[distribution-of-a-sum|독립인 정수값 확률변수의 합의 분포]]의 것이다. $0$ 이상인 항의 합은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 것이고, 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이며 $0^0 = 1$이다. $\mathbb{Z}_{\ge 0} = \{0, 1, 2, \dots\}$이다.

**합성곱.** 함수 $u, v : \mathbb{Z}_{\ge 0} \to [0, \infty)$는 음의 정수에서 값을 $0$으로 두어 $\mathbb{Z}$ 위의 함수로 본다. 그러면 $j \in \mathbb{Z}_{\ge 0}$에서
$$
(u * v)(j) = \sum_{k=0}^{j} u(k)\,v(j - k)
$$
이고 음의 정수에서는 $0$이므로, $u * v$도 $\mathbb{Z}_{\ge 0}$ 위의 함수로 본다. $\rho$가 $\mathbb{Z}_{\ge 0}$ 위의 분포일 때 **거듭 합성곱** $\rho^{*i}$($i \in \mathbb{Z}_{\ge 0}$)를
$$
\rho^{*0} = \delta_0, \qquad \rho^{*(i+1)} = \rho^{*i} * \rho
$$
로 정한다.

**갈톤–왓슨 분기과정.** $\rho$가 $\mathbb{Z}_{\ge 0}$ 위의 분포라 하자. 상태의 집합이 $\mathbb{Z}_{\ge 0}$이고 전이함수가
$$
p(i, j) = \rho^{*i}(j)
$$
인 마르코프 연쇄를 **자손 분포**(offspring distribution)가 $\rho$인 **갈톤–왓슨 분기과정**(Galton–Watson branching process)이라 한다. 그 좌표를 $Z_0, Z_1, \dots$으로 쓰고 $Z_n$을 $n$**세대의 크기**라 한다. $i$명에서 시작한 과정의 확률은 $P_i$이다. 처음에 한 명이 있을 때의 확률은 $P_1$이다.

다음이 성립한다. $i$, $j$, $n$은 $0$ 이상인 정수이다.

1. (거듭 합성곱)
   - (i) $\rho^{*i}$는 $\mathbb{Z}_{\ge 0}$ 위의 분포이고 $\rho^{*(i+j)} = \rho^{*i} * \rho^{*j}$이다.
   - (ii) $u$, $v$가 $\mathbb{Z}_{\ge 0}$ 위의 분포이고 $F : \mathbb{Z}_{\ge 0} \to [0, \infty]$이면
     $$
     \begin{aligned}
     &\sum_{j \ge 0} F(j)\,(u * v)(j) \\
     &= \sum_{a, b \ge 0} F(a + b)\,u(a)\,v(b)
     \end{aligned}
     $$
     이다. 오른쪽은 순서쌍 $(a, b)$ 전체에 걸친 합이고, 양쪽은 $[0, \infty]$의 원소이다.
   - (iii) $\rho^{*i}(j)$는 $w_1 + \dots + w_i = j$인 $0$ 이상인 정수의 열 $(w_1, \dots, w_i)$ 전체에 걸친 $\rho(w_1) \cdots \rho(w_i)$의 합이다. 이런 열은 유한 개이고, $i = 0$이면 빈 열 하나의 빈 곱을 $1$로 둔다. 이산 확률공간 위의 확률변수 $\xi_1, \dots, \xi_i$($i \ge 1$)가 서로 독립이고 모두 $\rho$를 따르면 $\xi_1 + \dots + \xi_i$가 $j$일 확률은 $\rho^{*i}(j)$이다.
2. (전이함수) $p$는 전이함수이고 $p(0, 0) = 1$, $p(1, j) = \rho(j)$, $p(i, 0) = \rho(0)^i$이다.
3. (자손을 세어 만들기) 시각의 집합이 $\mathbb{Z}_{\ge 0} \times \mathbb{N}$, 상태의 집합이 $\mathbb{Z}_{\ge 0}$인 경로 공간에, 모든 좌표가 $\rho$를 따르는 [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (1)의 확률 $P$를 준다. $(n, l)$에서의 좌표를 $\xi_{n,l}$로 쓰고
   $$
   Z'_0 = i, \qquad Z'_{n+1} = \sum_{l=1}^{Z'_n} \xi_{n,l}
   $$
   로 정한다. $(Z'_n)_{n \ge 0}$은 $P$에 대하여 처음 분포가 $\delta_i$이고 전이함수가 $p$인 마르코프 연쇄이다.
4. (**분기 성질**, branching property) $p_n(i, \cdot)$는 $p_n(1, \cdot)$를 $i$번 거듭 합성곱한 것이다. 곧 $\alpha_n(j) = P_1(Z_n = j)$이면 $P_i(Z_n = j) = \alpha_n^{*i}(j)$이다.
5. ($0$에 머무름) 처음 분포 $\nu$가 무엇이든, $n \le n'$이면 $P_\nu(Z_n = 0,\ Z_{n'} \ne 0) = 0$이다. 거의 확실히, $Z_n = 0$인 $n$이 있으면 $n' \ge n$인 모든 $n'$에서 $Z_{n'} = 0$이다.
6. (특별한 자손 분포) "거의 확실히"는 처음 분포가 무엇이든 $P_\nu$에 대한 것이다.
   - (i) $\rho(1) = 1$이면 거의 확실히 모든 $n$에서 $Z_n = Z_0$이다. $\rho(0) = 1$이면 거의 확실히 모든 $n \ge 1$에서 $Z_n = 0$이다.
   - (ii) $\rho(0) + \rho(1) = 1$이면 $P_1(Z_n = 1) = \rho(1)^n$이고 $P_1(Z_n = 0) = 1 - \rho(1)^n$이다.
   - (iii) $\rho(0) = 0$이면 $j < i$일 때 $p(i, j) = 0$이고 $p(i, i) = \rho(1)^i$이다. 거의 확실히 모든 $n$에서 $Z_n \le Z_{n+1}$이다.
7. (떠난 크기로 돌아올 확률) $\rho(1) < 1$이고 $k \ge 1$이라 하자. $P_k\bigl(\bigcup_{n=1}^{\infty} \{Z_n = k\}\bigr)$은 $1$보다 작다. 이 확률은 $\rho(0) > 0$이면 $1 - \rho(0)^k$ 이하이고, $\rho(0) = 0$이면 $\rho(1)^k$이다.
:::

:::english
Transition functions, the $n$-step transition probabilities $p_n$, distributions $\nu$, $\nu p$, $\delta_i$, and the probabilities $P_\nu$ and $P_i$ of the chain are as in the entry on Markov chains on countably many states; path spaces and coordinates as in the entry on path space over countably many times; "almost surely" as in the entry on events with determined probability. The convolution $u * v$ is as in the entry on the distribution of a sum of independent integer-valued random variables. Sums of nonnegative terms are as in the entry on sums of nonnegative terms over a set, and powers as in the entry on powers of a real number, with $0^0 = 1$. $\mathbb{Z}_{\ge 0} = \{0, 1, 2, \dots\}$.

**Convolution.** Functions $u, v : \mathbb{Z}_{\ge 0} \to [0, \infty)$ are regarded as functions on $\mathbb{Z}$ with value $0$ at the negative integers. Then for $j \in \mathbb{Z}_{\ge 0}$
$$
(u * v)(j) = \sum_{k=0}^{j} u(k)\,v(j - k),
$$
and the value is $0$ at negative integers, so $u * v$ is also regarded as a function on $\mathbb{Z}_{\ge 0}$. For a distribution $\rho$ on $\mathbb{Z}_{\ge 0}$ the **convolution powers** $\rho^{*i}$ ($i \in \mathbb{Z}_{\ge 0}$) are defined by
$$
\rho^{*0} = \delta_0, \qquad \rho^{*(i+1)} = \rho^{*i} * \rho.
$$

**Galton–Watson branching process.** Let $\rho$ be a distribution on $\mathbb{Z}_{\ge 0}$. The Markov chain with state set $\mathbb{Z}_{\ge 0}$ and transition function
$$
p(i, j) = \rho^{*i}(j)
$$
is called the **Galton–Watson branching process** with **offspring distribution** $\rho$. Its coordinates are written $Z_0, Z_1, \dots$, and $Z_n$ is called the **size of the $n$th generation**. The probability of the process started from $i$ individuals is $P_i$. The probability when there is one individual at the start is $P_1$.

The following hold. Here $i$, $j$, $n$ are nonnegative integers.

1. (Convolution powers)
   - (i) $\rho^{*i}$ is a distribution on $\mathbb{Z}_{\ge 0}$, and $\rho^{*(i+j)} = \rho^{*i} * \rho^{*j}$.
   - (ii) If $u$, $v$ are distributions on $\mathbb{Z}_{\ge 0}$ and $F : \mathbb{Z}_{\ge 0} \to [0, \infty]$, then
     $$
     \begin{aligned}
     &\sum_{j \ge 0} F(j)\,(u * v)(j) \\
     &= \sum_{a, b \ge 0} F(a + b)\,u(a)\,v(b).
     \end{aligned}
     $$
     The right-hand side is the sum over all pairs $(a, b)$, and both sides are elements of $[0, \infty]$.
   - (iii) $\rho^{*i}(j)$ is the sum of $\rho(w_1) \cdots \rho(w_i)$ over all sequences $(w_1, \dots, w_i)$ of nonnegative integers with $w_1 + \dots + w_i = j$. There are finitely many such sequences, and for $i = 0$ the empty product of the single empty sequence is taken to be $1$. If random variables $\xi_1, \dots, \xi_i$ ($i \ge 1$) on a discrete probability space are mutually independent and all follow $\rho$, then the probability that $\xi_1 + \dots + \xi_i$ equals $j$ is $\rho^{*i}(j)$.
2. (Transition function) $p$ is a transition function, and $p(0, 0) = 1$, $p(1, j) = \rho(j)$, $p(i, 0) = \rho(0)^i$.
3. (Construction by counting offspring) On the path space with set of times $\mathbb{Z}_{\ge 0} \times \mathbb{N}$ and set of states $\mathbb{Z}_{\ge 0}$, take the probability $P$ of (1) of the entry on independent coordinates and maps that transfer probability with every coordinate following $\rho$. Write $\xi_{n,l}$ for the coordinate at $(n, l)$ and put
   $$
   Z'_0 = i, \qquad Z'_{n+1} = \sum_{l=1}^{Z'_n} \xi_{n,l}.
   $$
   Then $(Z'_n)_{n \ge 0}$ is, with respect to $P$, a Markov chain with initial distribution $\delta_i$ and transition function $p$.
4. (**Branching property**) $p_n(i, \cdot)$ is the $i$th convolution power of $p_n(1, \cdot)$. That is, if $\alpha_n(j) = P_1(Z_n = j)$, then $P_i(Z_n = j) = \alpha_n^{*i}(j)$.
5. (Staying at $0$) For every initial distribution $\nu$ and $n \le n'$ we have $P_\nu(Z_n = 0,\ Z_{n'} \ne 0) = 0$. Almost surely, if $Z_n = 0$ for some $n$, then $Z_{n'} = 0$ for all $n' \ge n$.
6. (Special offspring distributions) "Almost surely" refers to $P_\nu$ for an arbitrary initial distribution $\nu$.
   - (i) If $\rho(1) = 1$, then almost surely $Z_n = Z_0$ for all $n$. If $\rho(0) = 1$, then almost surely $Z_n = 0$ for all $n \ge 1$.
   - (ii) If $\rho(0) + \rho(1) = 1$, then $P_1(Z_n = 1) = \rho(1)^n$ and $P_1(Z_n = 0) = 1 - \rho(1)^n$.
   - (iii) If $\rho(0) = 0$, then $p(i, j) = 0$ for $j < i$ and $p(i, i) = \rho(1)^i$. Almost surely $Z_n \le Z_{n+1}$ for all $n$.
7. (Probability of returning to a size that was left) Let $\rho(1) < 1$ and $k \ge 1$. Then $P_k\bigl(\bigcup_{n=1}^{\infty} \{Z_n = k\}\bigr)$ is less than $1$. This probability is at most $1 - \rho(0)^k$ if $\rho(0) > 0$, and equals $\rho(1)^k$ if $\rho(0) = 0$.
:::

## 직관

한 집안의 세대를 생각합시다. 세대마다 각 사람이 다른 사람과 관계없이 같은 확률 분포에 따라 자손을 남기고 물러납니다. 지금 $i$명이 있으면 다음 세대의 크기는 서로 독립이고 분포가 $\rho$인 수 $i$개의 합입니다. 다음 세대의 분포가 지금 몇 명인지에만 달려 있으므로 이것은 마르코프 연쇄이고, 전이확률은 $\rho$를 $i$번 합성곱한 것입니다. 정의는 이 말을 그대로 옮긴 것이고, (3)은 거꾸로 사람마다 자손의 수를 하나씩 뽑아 더해 가도 같은 연쇄가 된다는 확인입니다.

(4)의 분기 성질은 "$i$명에서 시작한 집안은 한 명에서 시작한 집안 $i$개를 나란히 놓은 것"이라는 말입니다. 그래서 많은 물음은 한 명에서 시작한 경우로 줄어듭니다.

(5)는 아무도 없으면 자손도 없다는 뜻입니다. (7)은 자손 분포가 $\rho(1) = 1$인 경우만 빼면 세대의 크기가 $1$ 이상의 한 값을 영원히 되풀이해 찾지는 않으리라는 것을 알려 줍니다. 떠날 때마다 돌아오지 못할 위험이 일정하게 있기 때문입니다.

## 성질의 증명

:::proof
[[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 번호를 "연쇄의 (n)"으로, [[events-with-determined-probability|확률이 정해지는 사건]]의 번호를 "사건의 (n)"으로 인용한다.

**(1)** (i) 합성곱의 결합 법칙과 $\delta_0 * u = u$에서([[distribution-of-a-sum|독립인 정수값 확률변수의 합의 분포]]의 (3)의 (ii)) $j$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $\rho^{*(i+j)} = \rho^{*i} * \rho^{*j}$이다. 같은 항목의 (3)의 (iii)에 의해 분포의 합성곱은 값의 합이 $1$이므로 $\rho^{*i}$는 분포이다.

(ii) $(a, b)$에 $a + b$를 대응시키는 함수로 $\mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0}$을 나누면, 값이 $j$인 조각은 $(k, j - k)$($0 \le k \le j$)로 이루어지고 그 위에서 $F(a + b)\,u(a)\,v(b)$의 합은 $F(j)\,(u * v)(j)$이다. [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (8)에 의해 등식이 성립한다. 순서쌍에 걸친 합은 같은 항목의 (9)에 의해 $a$와 $b$에 차례로 걸친 합이다.

(iii) 합이 $j$인 열은 항이 모두 $0$ 이상 $j$ 이하이므로 유한 개이다. $i = 0$이면 합이 $0$인 빈 열뿐이고 $\delta_0(j)$와 같다. $i$에서 성립하면 $\rho^{*(i+1)}(j) = \sum_{k=0}^{j} \rho^{*i}(k)\,\rho(j - k)$에서 $j - k$를 마지막 항 $w_{i+1}$로 읽어 $i + 1$에서도 성립한다. 마지막 문장은, 서로 독립이면 $\xi_1 = w_1, \dots, \xi_i = w_i$일 확률이 $\rho(w_1) \cdots \rho(w_i)$이고 $\rho$를 따르는 확률변수가 $\mathbb{Z}_{\ge 0}$ 밖의 값을 가질 확률이 $0$이므로 나온다([[independent-random-variables|독립인 확률변수]], [[random-variable-and-its-distribution|확률변수와 그 분포]]).

**(2)** (1)의 (i)에 의해 모든 $i$에서 $\sum_{j \ge 0} p(i, j) = 1$이다. $p(0, 0) = \delta_0(0) = 1$이고 $p(1, \cdot) = \delta_0 * \rho = \rho$이다. 합이 $0$인 열은 항이 모두 $0$인 것뿐이므로 (1)의 (iii)에 의해 $p(i, 0) = \rho(0)^i$이다.

**(3)** $F_n = \{0, \dots, n\}$, $u : F_n \to \mathbb{Z}_{\ge 0}$이라 하고 $C_u$를 $Z'_0 = u(0), \dots, Z'_n = u(n)$인 경로 전체의 집합이라 하자. $u(0) \ne i$이면 $C_u = \emptyset$이다. $u(0) = i$이면 $C_u$는 $0 \le t < n$인 모든 $t$에서 $\sum_{l=1}^{u(t)} \xi_{t,l} = u(t + 1)$인 경로 전체의 집합이다. $t$에 대한 조건은 유한집합 $\{t\} \times \{1, \dots, u(t)\}$로 정해지고, 이 유한집합들은 $t$가 다르면 서로소이다. [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (1)의 (ii)에 의해 $P(C_u)$는 조건마다의 확률의 곱이고, 같은 항목의 (1)의 (i)과 이 항목의 (1)의 (iii)에 의해 조건 하나의 확률은 $\rho^{*u(t)}(u(t + 1)) = p(u(t), u(t + 1))$이다. 따라서
$$
\begin{aligned}
&P(C_u) = \delta_i(u(0))\,p(u(0), u(1)) \\
&\quad \cdots p(u(n - 1), u(n))
\end{aligned}
$$
이다.

남은 것은 사건 $\{Z'_n = a\}$들의 급수 표현의 족이다. $\{Z'_n = a\}$는 $u(n) = a$인 $u : F_n \to \mathbb{Z}_{\ge 0}$에 걸친 $C_u$들의 합집합이고, 모든 $C_u$는 유한한 시각으로 정해지는 집합이다. [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]]의 (1)의 (iv)의 단사함수로 $u$에 번호를 붙여, 자연수 $k$가 $u(n) = a$인 $u$의 번호이면 $E_{(n,a),k} = C_u$, 아니면 $E_{(n,a),k} = \emptyset$으로 둔다. 이 집합들은 모두 유한한 시각으로 정해지므로 그 급수 표현의 족이 주어져 있고, 사건의 (4)의 (iv)에 의해 합집합 $\{Z'_n = a\}$들의 급수 표현의 족이 정해진다. 이로써 연쇄의 (7)의 조건이 모두 성립한다.

**(4)** $u$, $v$가 분포이면 $(u * v)p = (up) * (vp)$이다. $j$를 정하고 $F(i) = \rho^{*i}(j)$로 두면 (1)의 (ii)와 (i)에 의해
$$
\begin{aligned}
&\bigl((u * v)p\bigr)(j) \\
&= \sum_{a \ge 0} \sum_{b \ge 0} u(a)\,v(b)\,\rho^{*(a+b)}(j) \\
&= \sum_{k=0}^{j} \Bigl(\sum_{a \ge 0} u(a)\,\rho^{*a}(k)\Bigr) \\
&\qquad \cdot \Bigl(\sum_{b \ge 0} v(b)\,\rho^{*b}(j - k)\Bigr) \\
&= \bigl((up) * (vp)\bigr)(j)
\end{aligned}
$$
이기 때문이다. 또 $\delta_0 p = p(0, \cdot) = \delta_0$이므로, 분포 $\alpha$에서 $i$에 대한 귀납법으로 $(\alpha^{*i})p = (\alpha p)^{*i}$이다.

이제 $\alpha_n = p_n(1, \cdot)$로 두고 $n$에 대한 귀납법을 쓴다. $\delta_a * \delta_b = \delta_{a+b}$이므로 $p_0(i, \cdot) = \delta_i = \delta_1^{*i} = \alpha_0^{*i}$이다. $p_n(i, \cdot) = \alpha_n^{*i}$이면 $p_{n+1}(i, \cdot) = (\alpha_n^{*i})p = (\alpha_n p)^{*i} = \alpha_{n+1}^{*i}$이다. $P_i(Z_n = j) = p_n(i, j)$이므로(연쇄의 (3)의 (i)) (4)가 성립한다.

**(5)** $u : \{0, \dots, n + 1\} \to \mathbb{Z}_{\ge 0}$에서 $u(n) = 0$이고 $u(n + 1) \ne 0$이면 $p(0, u(n + 1)) = 0$이므로 $P_\nu([u]) = 0$이다. 이런 $u$에 걸쳐 더하면 $P_\nu(Z_n = 0,\ Z_{n+1} \ne 0) = 0$이다. $Z_n = 0$이고 $Z_{n'} \ne 0$이면 $n \le t < n'$인 어떤 $t$에서 $Z_t = 0$, $Z_{t+1} \ne 0$이므로 첫 문장이 성립한다. $t$마다의 사건은 유한한 시각으로 정해지고 확률이 $0$이므로 사건의 (3)의 (i)에 의해 그 합집합의 확률도 $0$이다. 이 합집합 밖에서 둘째 문장이 성립한다.

**(6)** 일반적으로 $p(i, j) = 0$인 걸음은 (5)와 같이 거의 확실히 일어나지 않는다. (i) $\rho = \delta_1$이면 $p(i, \cdot) = \delta_1^{*i} = \delta_i$이고, $\rho = \delta_0$이면 $p(i, \cdot) = \delta_0$이다. (ii) $1$에서는 확률 $\rho(1)$로 $1$에, $\rho(0)$으로 $0$에 가고 $0$에서는 $0$에 머무른다. 따라서 $p_n(1, 1) = \rho(1)^n$이고 $p_n(1, 0) = 1 - \rho(1)^n$이다. (iii) $\rho(0) = 0$이면 (1)의 (iii)의 합에서 $0$이 아닌 항은 모든 $w_l$이 $1$ 이상인 것뿐이다. 그런 열의 합은 $i$ 이상이고, $i$인 것은 모든 $w_l$이 $1$인 것뿐이다. 따라서 $j < i$이면 $p(i, j) = 0$이고 $p(i, i) = \rho(1)^i$이며, 거의 확실히 $Z_n > Z_{n+1}$인 $n$은 없다.

**(7)** 이 확률은 사건의 (3)의 (i)에 의해 정해진다. $\rho(0) > 0$이면 $P_k(Z_1 = 0) = \rho(0)^k > 0$이다. (5)에 의해 거의 확실히, $Z_1 = 0$이면 $n \ge 1$에서 $Z_n = 0 \ne k$이다. 따라서 돌아온다는 사건은 영집합을 빼면 $\{Z_1 \ne 0\}$에 들고 확률은 $1 - \rho(0)^k$ 이하이다. $\rho(0) = 0$이면 (6)의 (iii)에 의해 거의 확실히 $k = Z_0 \le Z_1 \le Z_2 \le \cdots$이므로, $Z_n = k$인 $n \ge 1$이 있는 것은 $Z_1 = k$인 것과 거의 확실히 같다. 그 확률은 $\rho(1)^k$이고 $k \ge 1$이고 $\rho(1) < 1$이므로 $1$보다 작다.
:::

## 예시와 반례

:::example[두 세대의 확률]
$\rho(0) = \tfrac{1}{3}$, $\rho(1) = \tfrac{1}{6}$, $\rho(2) = \tfrac{1}{2}$라 합시다. 두 명이 있을 때 다음 세대도 두 명일 확률은 $p(2, 2) = 2 \cdot \tfrac{1}{3} \cdot \tfrac{1}{2} + \tfrac{1}{6} \cdot \tfrac{1}{6} = \tfrac{13}{36}$입니다. 한 명에서 시작해 둘째 세대가 비어 있을 확률은 $\rho(0) + \rho(1)\,p(1, 0) + \rho(2)\,p(2, 0) = \tfrac{1}{3} + \tfrac{1}{18} + \tfrac{1}{18} = \tfrac{4}{9}$입니다.
:::

:::example[자손이 두 명이거나 없는 세포]
세포 하나가 확률 $a$로 둘로 나뉘고 확률 $1 - a$로 죽는다고 합시다. $i$개가 있을 때 나뉘는 세포 $k$개를 고르는 방법이 $C(i, k)$가지이므로([[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]) (1)의 (iii)에 의해 $p(i, 2k) = C(i, k)\,a^k (1 - a)^{i-k}$이고, 홀수로 갈 확률은 $0$입니다. 그래서 $1$세대부터는 거의 확실히 크기가 짝수입니다.
:::

:::counterexample[같은 세대가 같은 수의 자손을 낳는 집안]
서로 독립이라는 조건을 빼면 다른 연쇄가 됩니다. 한 세대의 모든 사람이 똑같은 수의 자손을 낳고 그 수가 위 예시의 $\rho$를 따른다고 합시다. 두 명 다음에는 $0$, $2$, $4$명뿐이고 $2$명일 확률은 $\tfrac{1}{6}$입니다. 한 사람이 낳는 수의 분포는 같지만 $p(2, 2) = \tfrac{13}{36}$과 다르고, $p(2, 1) = 2 \cdot \tfrac{1}{3} \cdot \tfrac{1}{6} = \tfrac{1}{9}$이었던 확률은 $0$이 됩니다.
:::

## 확인 질문

:::check[위 첫째 예시의 자손 분포에서 $P_2(Z_2 = 0)$은?]
분기 성질에 의해 한 명에서 시작한 두 집안이 모두 둘째 세대에 비어 있을 확률이므로 $\bigl(\tfrac{4}{9}\bigr)^2 = \tfrac{16}{81}$입니다. (4)에서 $\alpha_2^{*2}(0) = \alpha_2(0)^2$입니다.
:::

:::check[$\rho(0) = 0$이고 $\rho(1) = \rho(2) = \tfrac{1}{2}$이면, 세 명에서 시작해 언젠가 다시 세 명일 확률은?]
크기는 줄지 않으므로 다시 세 명이려면 첫걸음에 세 명이어야 합니다. (7)에 의해 $\bigl(\tfrac{1}{2}\bigr)^3 = \tfrac{1}{8}$입니다.
:::
