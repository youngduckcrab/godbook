---
title: 긴 순환치환에서의 지표의 값
title_en: Character Values at Long Cycles
aliases: [n-순환치환에서의 지표, 길이 n 인 순환치환에서의 기약 지표, character values on n-cycles]
kind: theorem
field: group-theory
msc: ["20C30", "05E10"]
level: undergrad
summary: Sₙ 의 치환이 모든 수를 한 궤도로 돌리면, 그 치환에서 기약 지표 χ^λ 의 값은 λ 가 훅 모양 (n − k, 1^k) 이면 (−1)^k 이고 그 밖에는 0 이다. 값이 0 이 아닌 기약 지표는 정확히 n개이다.
requires: [prime-power-divisors, symmetric-group, orbits-of-a-permutation, cycle-permutation, integer-partition, young-diagram, standard-young-tableau, standard-basis-theorem, hook-lengths-in-a-row, hook-length-formula-examples, binomial-theorem, binomial-coefficient, regular-representation-decomposition, specht-representation, specht-representation-examples, murnaghan-nakayama-rule, rim-hooks]
proof: full
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.17.8. Characters of small symmetric groups, n = 4 의 표 (p. 538); 5.17.10. An outlook on the Murnaghan–Nakayama rule, Corollary 5.17.41, Exercise 5.17.11 (p. 546), Exercise 5.17.6 (p. 544)"
    checked: original
    note: "Corollary 5.17.41 은 기운 모양의 슈페히트 표현의 지표가 길이 n 인 순환치환에서 갖는 값을, 그 모양이 'rim hook' 이면 다리 길이로 정한 부호, 아니면 0 이라고 진술한다. 곧은 모양이 'rim hook' 인 것은 훅 모양일 때이므로(Exercise 5.17.6) 곧은 모양에서는 (1)이 된다. Exercise 5.17.11 은 이 따름정리를 무르나간–나카야마 규칙에서 끌어내는 문제와, 규칙을 쓰지 않고 증명하는 문제이다. p. 538 의 표에서 순환형이 (4)인 열이 'S₄ 와 S₅ 에서의 값'의 첫째 표와 같다."
  - ref: kochhar-wildon-murnaghan-nakayama
    loc: "1. Introduction, 식 (1.1) (p. 2); 6. Proof of Theorem 1.1, Lemma 6.2, Proposition 6.3 (p. 20)"
    checked: original
    note: "Lemma 6.2 는 길이 n 인 순환치환에서 값이 0 이 아닌 것이 정확히 훅 모양일 때라는 진술이다. 출처는 훅 모양에서의 값을 먼저 구한 뒤, 값의 제곱의 합이 순환치환의 중심화군의 원소의 개수 n 이라는 열 직교 관계로 나머지가 0 임을 얻는다. 이 항목은 훅 길이가 n 인 칸을 찾는다. Lemma 6.2 의 증명은 훅 모양 (n − ℓ, 1^ℓ) 에서의 값을 (−1)^{ℓ−1} 로 적는데, ℓ = 0 이면 자명한 표현의 지표의 값이 −1 이 되므로 지수는 ℓ 이어야 한다. 같은 증명이 인용하는 (1.1)의 지수로도 ℓ 이 나온다."
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "5.4. The Hopf algebra NSym dual to QSym, Exercise 5.4.12 (g) (p.161); 4.4. Symmetric groups, Theorem 4.4.1 의 증명 (p.126)"
    checked: original
    note: "Exercise 5.4.12 (g)는 멱합 p_n 이 훅 모양의 슈어 함수 s_{(n−i, 1^i)} 에 (−1)^i 를 붙여 더한 것이라는 문제이다. Theorem 4.4.1 의 대응은 기약 지표를 슈어 함수로, 길이 n 인 순환치환 전체에서만 1 인 류함수를 p_n/n 으로 보내므로, 이 등식의 계수가 (1)의 값이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고, $\sigma \in S_n$([[symmetric-group|대칭군]])은 $\{1, \dots, n\}$ 전체가 하나의 [[orbits-of-a-permutation|궤도]]인 치환이다. $n = 1$이면 $\sigma$는 항등치환이고, $n \ge 2$이면 이 조건은 $\sigma$가 길이 $n$인 [[cycle-permutation|순환치환]]이라는 것과 같다. $\lambda$는 $n$의 [[integer-partition|분할]]이고 $\chi^\lambda$는 [[specht-representation|폴리타블로이드와 슈페히트 표현]] $S^\lambda$의 지표이다. 훅 모양 분할은 [[hook-lengths-in-a-row|한 행의 훅 길이]]의 (2)의 (iv)의 것, 곧 $0 \le k \le n - 1$인 정수 $k$에 대한 $(n - k, 1^k)$이다.

1. (값) $\lambda = (n - k, 1^k)$이고 $0 \le k \le n - 1$이면
   $$
   \chi^\lambda(\sigma) = (-1)^k
   $$
   이다. $\lambda$가 훅 모양 분할이 아니면 $\chi^\lambda(\sigma) = 0$이다.
2. ($0$이 아닌 값의 개수) $k$가 다르면 $(n - k, 1^k)$도 다르다. 따라서 $\chi^\lambda(\sigma) \ne 0$인 $n$의 분할 $\lambda$는 정확히 $n$개이다. $n \le 3$이면 $n$의 분할은 모두 훅 모양이고, $n \ge 4$이면 훅 모양이 아닌 $n$의 분할이 있다.

거듭제곱 $(-1)^k$는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다.
:::

:::english
Let $n$ be a natural number, and let $\sigma \in S_n$ be a permutation for which the whole set $\{1, \dots, n\}$ is a single orbit. If $n = 1$, $\sigma$ is the identity; if $n \ge 2$, the condition says that $\sigma$ is a cycle of length $n$. Let $\lambda$ be a partition of $n$ and $\chi^\lambda$ the character of the Specht representation $S^\lambda$. Hook-shaped partitions are those of (2)(iv) of the entry on hook lengths in a row, that is, $(n - k, 1^k)$ for integers $k$ with $0 \le k \le n - 1$.

1. (Values) If $\lambda = (n - k, 1^k)$ with $0 \le k \le n - 1$, then $\chi^\lambda(\sigma) = (-1)^k$. If $\lambda$ is not hook-shaped, then $\chi^\lambda(\sigma) = 0$.
2. (Number of nonzero values) Different $k$ give different partitions $(n - k, 1^k)$. Hence exactly $n$ partitions $\lambda$ of $n$ satisfy $\chi^\lambda(\sigma) \ne 0$. If $n \le 3$, every partition of $n$ is hook-shaped; if $n \ge 4$, some partition of $n$ is not.

The powers $(-1)^k$ are those of the entry on divisors of a prime power.
:::

## 직관

무르나간–나카야마 규칙에서 궤도 하나를 떼려면 영 그림에서 그만한 길이의 테두리 띠를 떼어야 합니다. 궤도가 하나뿐이면 한 번에 그림 전체를 떼어야 합니다. 그림 전체가 한 겹의 띠인 것은 첫째 행과 첫째 열만으로 이루어진 훅 모양일 때입니다. 다른 모양에는 $(2, 2)$ 칸이 있어 한 겹이 아닙니다.

훅 모양일 때에는 떼는 방법이 하나이고, 부호는 띠가 지나간 행의 개수에서 $1$을 뺀 $k$로 정해집니다. 지표표에서 $S_n$의 이 열은 $1, -1, 1, \dots$이 훅 모양의 행에만 놓이고 나머지는 $0$인 열입니다.

## 증명

:::idea
테두리 띠로 적은 무르나간–나카야마 규칙에 $r = n$을 넣는다. 훅 길이가 $n$인 칸은 훅 모양일 때 $(1, 1)$ 하나이고 그 밖에는 없다.
:::

:::hint
$\lambda = (n - k, 1^k)$이면 $\lambda'_1$은 얼마인가?
:::

:::proof
**순환치환과의 관계.** $n = 1$이면 $S_1$의 원소는 항등치환뿐이다. $n \ge 2$라 하자. $\{1, \dots, n\}$이 $\sigma$의 궤도이면 궤도는 이것 하나이고 서로 다른 두 원소를 가지므로, [[cycle-permutation|순환치환]]의 (8)에 의해 $\sigma$는 길이 $n$인 순환치환이다. 거꾸로 $\sigma$가 길이 $n$인 순환치환이면 같은 항목의 (2)와 (4)에 의해 원소가 $n$개인 궤도를 가지고, 그것은 $\{1, \dots, n\}$이다.

**(1)의 증명.** $r = n$으로 두면 $\{x \in \mathbb{Z} : n - r + 1 \le x \le n\} = \{1, \dots, n\}$은 $\sigma$의 궤도이므로 [[rim-hooks|테두리 띠]]의 (6)을 쓸 수 있다. 훅 길이가 $n$인 칸 전체의 집합을 $H_n$이라 하면 $\chi^\lambda(\sigma)$는 $(i, j) \in H_n$에 걸친 $(-1)^{\lambda'_j - i}$의 합이다.

[[hook-lengths-in-a-row|한 행의 훅 길이]]의 (2)의 (iv)에 의해, $\lambda$가 훅 모양이 아니면 $H_n = \emptyset$이고 값은 $0$이다. $\lambda = (n - k, 1^k)$이면 $H_n = \{(1, 1)\}$이고 $\lambda'_1 = \ell(\lambda) = k + 1$이므로([[young-diagram|영 그림과 켤레 분할]]의 (3)의 (iii)) 값은 $(-1)^{(k+1) - 1} = (-1)^k$이다.

**(2)의 증명.** $(n - k, 1^k)$의 길이는 $k + 1$이므로 $k$가 다르면 분할도 다르다. $k$는 $0$부터 $n - 1$까지 $n$개이고 $(-1)^k \ne 0$이므로 (1)에서 둘째 문장이 나온다. $\lambda$가 훅 모양이 아니면 $\lambda_2 \ge 2$이다. $\lambda_2 \le 1$이면 둘째 항부터 모두 $1$이거나 없어서 훅 모양이기 때문이다. $\lambda_2 \ge 2$이면 $\lambda_1 \ge 2$이므로 $n \ge 4$이다. 따라서 $n \le 3$이면 모두 훅 모양이다. $n \ge 4$이면 $(n - 2, 2)$는 $n$의 분할이고 둘째 항이 $2$이므로 훅 모양이 아니다.
:::

## 예시와 반례

:::example[S₄ 와 S₅ 에서의 값]
$\sigma = (1\ 2\ 3\ 4)$일 때의 값은 다음과 같습니다.
$$
\begin{array}{c|c}
\lambda & \chi^\lambda(\sigma) \\ \hline
(4) & 1 \\
(3, 1) & -1 \\
(2, 2) & 0 \\
(2, 1, 1) & 1 \\
(1^4) & -1
\end{array}
$$
$\sigma = (1\ 2\ 3\ 4\ 5)$일 때의 값은 다음과 같습니다.
$$
\begin{array}{c|c}
\lambda & \chi^\lambda(\sigma) \\ \hline
(5) & 1 \\
(4, 1) & -1 \\
(3, 2) & 0 \\
(3, 1, 1) & 1 \\
(2, 2, 1) & 0 \\
(2, 1^3) & -1 \\
(1^5) & 1
\end{array}
$$
$0$이 아닌 값은 각각 넷과 다섯입니다. $k = 0, 1, n - 1$에서는 이미 아는 지표로 확인할 수 있습니다. $\chi^{(n)}$은 늘 $1$, $\chi^{(n-1,1)}$은 고정점의 개수에서 $1$을 뺀 수, $\chi^{(1^n)}$은 부호입니다([[specht-representation-examples|슈페히트 표현의 예]]의 (1)–(3)).
:::

:::counterexample[고정점이 없다는 것만으로는 부족하다]
$\sigma = (1\ 2)(3\ 4) \in S_4$는 고정점이 없지만 궤도가 둘입니다. 훅 모양이 아닌 $\lambda = (2, 2)$에서 값은 $0$이 아니라 $2$입니다. $N = 2$이면 번호 집합은 $\{3, 2\}$이고, [[murnaghan-nakayama-rule|무르나간–나카야마 규칙]]은 $\chi^{(2)}(\pi) - \chi^{(1,1)}(\pi)$를 줍니다. $\pi$는 호환이므로 $1 - (-1) = 2$입니다.
:::

:::counterexample[훅 모양이어도 다른 치환에서는 0 이 나올 수 있다]
$\lambda = (2, 1)$은 훅 모양이지만 호환 $(1\ 2) \in S_3$에서 $\chi^{(2,1)}$의 값은 고정점의 개수 $1$에서 $1$을 뺀 $0$입니다. 이 항목의 값은 궤도가 하나인 치환에서의 값입니다.
:::

## 확인 질문

:::check[$n \ge 2$일 때 $\sum_\lambda f^\lambda \chi^\lambda(\sigma)$를 이 항목의 값으로 계산하면 얼마인가요?]
$0$입니다. $f^\lambda$는 [[standard-young-tableau|표준 타블로의 개수]]이고, 훅 모양에서는 $f^{(n-k, 1^k)}$이 [[binomial-coefficient|이항계수]] $C(n - 1, k)$입니다([[hook-length-formula-examples|두 행 분할, 훅 모양 분할과 카탈란 수]]의 (1)). 따라서 합은 $\sum_{k=0}^{n-1} (-1)^k C(n - 1, k)$이고, [[binomial-theorem|이항정리]]로 $(1 - 1)^{n-1} = 0$입니다. $f^\lambda$는 $S^\lambda$의 차원이므로([[standard-basis-theorem|표준 폴리타블로이드 기저]]의 (2)) 이 합은 [[regular-representation-decomposition|정칙 표현의 분해]]의 (2)에 있는 합이고, 항등원이 아닌 원소에서 $0$이라는 그 진술과 맞습니다.
:::

:::check[$n = 1$일 때 이 항목은 무엇을 말하나요?]
$S_1$의 항등치환 하나와 분할 $(1)$ 하나뿐입니다. $k = 0$이고 값은 $(-1)^0 = 1$입니다. $S^{(1)}$은 $1$차원 자명한 표현이므로 맞습니다.
:::

:::check[$\lambda$와 켤레 분할 $\lambda'$에서의 값은 어떻게 다른가요?]
$(n - k, 1^k)$의 켤레는 $(k + 1, 1^{n-1-k})$이므로 두 값은 $(-1)^k$와 $(-1)^{n-1-k}$입니다. $n$이 홀수이면 두 값이 같고, 짝수이면 부호가 반대입니다. $\lambda$가 훅 모양이 아니면 켤레도 훅 모양이 아니므로 둘 다 $0$입니다.
:::
