---
title: 대칭군의 중심
title_en: Center of the Symmetric Group
aliases: [S_n의 중심, 대칭군의 중심은 자명하다, center of S_n, center of the symmetric group]
kind: theorem
field: group-theory
msc: ["20B30"]
level: undergrad
summary: "서로 다른 세 원소를 갖는 집합 X 위의 대칭군 S_X 에서 항등치환이 아닌 치환마다 그것과 교환되지 않는 호환이 있고, 따라서 S_X 의 중심은 항등치환 하나뿐이다. 유한집합 X 에서 S_X 의 중심이 항등치환 하나뿐인 것은 정확히 X 의 원소가 2 개가 아닐 때이다."
requires: [set, subset, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, group, group-basic-properties, subgroup-examples, symmetric-group, cycle-permutation, alternating-group, laws-of-exponents, power-in-a-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "5.4절 Exercises, 연습문제 33 (p.73), 17 (p.72)과 부록 B 의 힌트 5.4.17 (p.322); 10.4절 Exercises, 연습문제 13 (a) (p.131); 5.3절 Reading Questions, 4 (p.70); 6.1절 Example 6.2 (p.74)"
    checked: original
    note: "출처 연습문제 5.4.33(p.73)은 n ≥ 3 이고 α ∈ S_n 이 모든 β ∈ S_n 과 교환되면 α 가 항등치환임을 증명하고 S_n 의 중심이 자명한 부분군임을 결론 내리라고 한다. 이것이 (1)을 X = {1, …, n} 에 쓴 것이다. 출처는 이것을 연습문제로 두고, 부록 B 에 5.4.33 의 힌트는 없다. 증명은 이 사이트가 썼다. (1)은 X 가 유한이라는 가정 없이 서로 다른 세 원소만 가정하고, 교환되지 않는 β 를 호환으로 찾는다. (2)와 (3)의 X 의 원소가 둘 이하인 경우는 출처의 연습문제가 다루지 않는 범위(n ≥ 3 밖)이다. 출처 연습문제 5.4.17(p.72)은 n ≥ 3 에서 S_n 이 아벨군이 아님을 보이라 하고, 힌트(p.322)는 (1 2 3)(1 2) 와 (1 2)(1 2 3) 을 계산하라고 한다. 출처 연습문제 10.4.13 (a)(p.131)는 S₃ 의 중심을 구하게 하고, 이것은 (1)을 원소가 셋인 집합에 쓴 것이다. 확인 질문 '$A_3$의 중심은 무엇인가?'의 A₃ 는 출처 5.3절 Reading Questions 4(p.70, A₃ 와 본질적으로 같은 군을 묻는다)와 Example 6.2(p.74, S₃ 의 부분군 {(1), (1 2 3), (1 3 2)})와 같은 대상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(출처 연습 6.5.15 의 예에 고정점 6 이 빠진 것을 원문으로 대조, Example 14.14 가 증명 없이 적는 것 확인). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$X$가 [[set|집합]]이라 하자. $S_X$와 그 곱(합성), 항등치환 $i_X$는 [[symmetric-group|대칭군]], 중심 $Z(S_X)$는 [[subgroup-examples|부분군의 예]]의 (5), 호환 $(a\ b)$는 [[cycle-permutation|순환치환]]의 것이다.

1. (원소가 셋 이상) $X$에 서로 다른 세 원소가 있으면, $\sigma \ne i_X$인 모든 $\sigma \in S_X$에 대하여 $\sigma\tau \ne \tau\sigma$인 호환 $\tau \in S_X$가 있다. 따라서 $Z(S_X) = \{i_X\}$이다.
2. (원소가 둘 이하) $X$가 [[finite-set|유한집합]]이고 $|X| \le 2$이면 $S_X$는 아벨군이고 $Z(S_X) = S_X$이다. $|X| \le 1$이면 $Z(S_X) = S_X = \{i_X\}$이고, $|X| = 2$이면 $Z(S_X) = S_X$는 원소가 $2$개이다.
3. (판정) $X$가 유한집합이면, $Z(S_X) = \{i_X\}$인 것은 정확히 $|X| \ne 2$일 때이다.
:::

:::english
Let $X$ be a set. The group $S_X$ with its product (composition) and the identity permutation $i_X$ are as in the entry on the symmetric group, the center $Z(S_X)$ is as in (5) of the entry on examples of subgroups, and transpositions $(a\ b)$ are as in the entry on cycles.

1. (Three or more elements) If $X$ has three distinct elements, then for every $\sigma \in S_X$ with $\sigma \ne i_X$ there is a transposition $\tau \in S_X$ with $\sigma\tau \ne \tau\sigma$. Hence $Z(S_X) = \{i_X\}$.
2. (At most two elements) If $X$ is a finite set with $|X| \le 2$, then $S_X$ is abelian and $Z(S_X) = S_X$. If $|X| \le 1$, then $Z(S_X) = S_X = \{i_X\}$; if $|X| = 2$, then $Z(S_X) = S_X$ has $2$ elements.
3. (Criterion) If $X$ is a finite set, then $Z(S_X) = \{i_X\}$ exactly when $|X| \ne 2$.
:::

## 직관

중심은 모든 원소와 교환되는 원소의 모임입니다. 항등치환이 아닌 치환 $\sigma$는 어떤 점 $a$를 다른 점 $b$로 옮깁니다. 이때 $b$를 제3의 점 $c$와 맞바꾸는 호환 $\tau$를 생각하면, "$\sigma$ 다음에 $\tau$"는 $a$를 $c$로 보내고 "$\tau$ 다음에 $\sigma$"는 $a$를 $b$로 보냅니다. $\tau$는 $a$를 건드리지 않기 때문입니다. 그래서 $\sigma$는 $\tau$와 교환되지 않습니다.

이 논법에 필요한 것은 $a$, $b$ 말고 제3의 점 $c$ 하나뿐이므로, $X$가 유한일 필요는 없고 서로 다른 세 원소만 있으면 됩니다. 점이 둘뿐이면 $c$가 없고, 실제로 그때 $S_X$는 원소가 둘인 아벨군이라 중심이 $S_X$ 전체입니다. 점이 하나 이하이면 $S_X$에 항등치환밖에 없으므로 중심도 $\{i_X\}$입니다. 그래서 유한집합에서 예외는 원소가 정확히 $2$개일 때뿐입니다((3)).

## 증명

:::idea
$\sigma(a) = b \ne a$인 $a$를 잡고 $\{a, b\}$ 밖의 점 $c$로 호환 $\tau = (b\ c)$를 만들면, $\tau\sigma(a) = c$이고 $\sigma\tau(a) = b$이다.
:::

:::hint
$\tau = (b\ c)$는 $a$를 고정합니다. $a \ne b$, $a \ne c$이기 때문입니다.
:::

:::proof
**(1)** $x$, $y$, $z$가 $X$의 서로 다른 세 원소라 하자. $\sigma \in S_X$이고 $\sigma \ne i_X$이면 두 함수가 다르므로 $\sigma(a) \ne a$인 $a \in X$가 있다. $b = \sigma(a)$로 둔다.

$\{a, b\}$에 속하지 않는 $X$의 원소 $c$가 있다. 만일 $x$, $y$, $z$가 모두 $\{a, b\}$에 속하면, $\{x, y, z\}$는 원소가 $3$개인 집합인데 원소가 $2$개인 $\{a, b\}$의 부분집합이 되어 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)의 $|\{x, y, z\}| \le 2$에 어긋난다. 따라서 셋 가운데 하나는 $\{a, b\}$에 속하지 않고, 그것을 $c$라 한다.

$b \ne c$이므로 $\tau = (b\ c)$는 호환이다. [[cycle-permutation|순환치환]]의 표기의 정의에 의해 $\tau(b) = c$이고, $a \ne b$, $a \ne c$이므로 $\tau(a) = a$이다. 따라서
$$\begin{aligned} (\tau\sigma)(a) &= \tau(\sigma(a)) = \tau(b) = c, \\ (\sigma\tau)(a) &= \sigma(\tau(a)) = \sigma(a) = b \end{aligned}$$
이고 $b \ne c$이므로 $\tau\sigma \ne \sigma\tau$이다.

$Z(S_X)$의 정의에 의해 $\sigma \in Z(S_X)$이면 $\sigma$는 모든 $\tau \in S_X$와 교환되므로, 방금 본 것에 의해 $\sigma = i_X$이다. 거꾸로 $i_X$는 항등원이므로 모든 원소와 교환되고 $i_X \in Z(S_X)$이다. 따라서 $Z(S_X) = \{i_X\}$이다.

**(2)** $|X| = n \le 2$이고 $h : \{1, \dots, n\} \to X$가 전단사라 하자([[finite-set|유한집합]]). $n = 0$이면 $X = \emptyset$, $n = 1$이면 $X = \{h(1)\}$이므로 [[symmetric-group|대칭군]]의 (2)에 의해 $S_X = \{i_X\}$는 아벨군이다. $n = 2$이면 $X = \{h(1), h(2)\}$이고 $h(1) \ne h(2)$이므로 대칭군의 (3)에 의해 $S_X$는 원소가 $2$개인 아벨군이다. [[subgroup-examples|부분군의 예]]의 (5)에 의해 아벨군에서는 $Z(S_X) = S_X$이다. ($n$은 $0$ 이상의 정수이고 $n \le 2$이므로 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z5)에 의해 $0$, $1$, $2$ 가운데 하나이다.)

**(3)** $|X| = n$이라 하자. $n = 2$이면 (2)에 의해 $Z(S_X)$는 원소가 $2$개이므로 $\{i_X\}$와 다르다. $n \ne 2$이면 (Z1), (Z5)에 의해 $n \le 1$이거나 $n \ge 3$이다. $n \le 1$이면 (2)에 의해 $Z(S_X) = \{i_X\}$이다. $n \ge 3$이면 전단사 $h : \{1, \dots, n\} \to X$에서 $h(1)$, $h(2)$, $h(3)$은 서로 다른 세 원소이므로 (1)에 의해 $Z(S_X) = \{i_X\}$이다.
:::

## 예시와 반례

:::example[정수 전체 위의 대칭군]
$X = \mathbb{Z}$이면 $X$는 유한집합이 아니지만 서로 다른 세 원소 $0$, $1$, $2$가 있으므로 (1)에 의해 $Z(S_\mathbb{Z}) = \{i_\mathbb{Z}\}$입니다. 예를 들어 모든 정수 $n$을 $n + 1$로 보내는 치환 $\sigma$에서 증명을 따라가면 $a = 0$, $b = 1$이고 $c$로 $2$를 잡을 수 있습니다. $\tau = (1\ 2)$이면 $(\tau\sigma)(0) = \tau(1) = 2$이고 $(\sigma\tau)(0) = \sigma(0) = 1$이므로 $\sigma$와 $\tau$는 교환되지 않습니다.
:::

:::counterexample[원소가 둘인 집합 위의 대칭군]
$X = \{1, 2\}$이면 $S_X = \{i_X, (1\ 2)\}$이고 (2)에 의해 $Z(S_X) = S_X$입니다. 항등치환이 아닌 $(1\ 2)$도 중심에 있습니다. 증명이 쓰는 제3의 점 $c$가 없기 때문이고, 이것이 (1)에 "서로 다른 세 원소"라는 가정이 있는 까닭입니다.
:::

## 확인 질문

:::check[$X = \{1, 2, 3, 4\}$에서 $\sigma = (1\ 2)(3\ 4)$와 교환되지 않는 호환을 하나 찾아라.]
증명을 따라 $a = 1$, $b = \sigma(1) = 2$로 두고 $\{1, 2\}$ 밖의 $c = 3$을 잡으면 $\tau = (2\ 3)$입니다. $(\tau\sigma)(1) = \tau(2) = 3$이고 $(\sigma\tau)(1) = \sigma(1) = 2$이므로 $\tau\sigma \ne \sigma\tau$입니다.
:::

:::check[$A_3$의 중심은 무엇인가?]
$A_3$ 전체입니다. [[alternating-group|교대군]]의 (4)에 의해 $A_3 = \{i, (1\ 2\ 3), (1\ 3\ 2)\}$입니다. $\rho = (1\ 2\ 3)$이라 하면 $\rho^2$은 $1 \to 3$, $3 \to 2$, $2 \to 1$로 보내므로 $(1\ 3\ 2)$이고, $A_3 = \{\rho^0, \rho^1, \rho^2\}$입니다. 같은 원소의 거듭제곱끼리는 [[laws-of-exponents|지수법칙]]에 의해 $\rho^j\rho^l = \rho^{j+l} = \rho^l\rho^j$로 교환되므로 $A_3$은 아벨군이고, [[subgroup-examples|부분군의 예]]의 (5)에 의해 중심은 $A_3$ 전체입니다. $S_3$의 중심은 (1)에 의해 $\{i\}$이므로, 부분군의 중심이 큰 군의 중심보다 클 수 있습니다.
:::
