---
title: 갈라지는 켤레류와 자기켤레 분할
title_en: Split Conjugacy Classes and Self-Conjugate Partitions
aliases: [교대군에서 갈라지는 켤레류, 서로 다른 홀수로의 분할, 대각선 훅 길이, split conjugacy classes in the alternating group, partitions into distinct odd parts]
kind: theorem
field: group-theory
msc: ["20C30", "05A17"]
level: undergrad
summary: 짝치환의 켤레류가 교대군 Aₙ 에서 둘로 갈라지는 것은 정확히 순환형의 분할의 항이 서로 다른 홀수일 때이다. 자기켤레 분할에 대각선에 있는 칸의 훅 길이를 큰 것부터 적은 열을 대응시키면, 자기켤레 분할과 항이 서로 다른 홀수인 분할이 하나씩 짝지어진다. 그래서 갈라지는 켤레류의 개수는 갈라지는 기약 지표의 짝의 개수와 같다.
requires: [integer-partition, young-diagram, hook-lengths-in-a-row, symmetric-group, alternating-group, partitions-and-cycle-types, conjugacy-classes-in-a-subgroup-of-index-two, specht-representation, specht-representations-restricted-to-alternating-group, prime-number, well-ordering-principle, conjugacy-class-size-in-symmetric-group, characters-span-class-functions, conjugacy-classes-of-s5-and-a5, rim-hooks]
proof: full
sources:
  - ref: prasad-introduction-to-schur-polynomials
    loc: "16. Giambelli's Identity, Definition 16.1, Example 16.2 와 그 뒤의 두 문장 (p.24)"
    checked: original
    note: "출처는 대각선의 칸 (i, i) 의 오른쪽과 아래쪽에 있는 칸의 개수 α_i, β_i 로 분할을 적는 'Frobenius coordinates' 를 정하고, 'the Young diagram of λ can be recovered from the data' 라고 한다. 켤레 분할의 좌표는 (β|α) 라고도 적는다. 이 항목의 대각선 훅 길이는 α_i + β_i + 1 이고, 자기켤레이면 α_i = β_i 이므로 2α_i + 1 이다. Example 16.2 는 분할의 크기가 d + |α| + |β| 라고 적으며, 이것은 대각선 훅 길이의 합이 n 이라는 (2)의 등식이다. 출처의 'Durfee rank' 가 이 항목의 d 이다."
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "2.8. Skewing and Lam's proof of the skew Pieri rule, Exercise 2.8.6 (a) (p.79)"
    checked: original
    note: "출처의 연습문제는 길이가 k 인 n 의 분할의 개수 p(n, k) 와 자기켤레 분할의 개수 c(n) 에 대하여 (−1)ⁿc(n) = Σ(−1)ᵏp(n, k) 를 보이게 한다. 순환형의 분할이 λ 인 치환의 부호가 (−1)^{n−ℓ(λ)} 이므로 이 등식은 (5)와 같은 말이다. 이 항목은 (5)를 Aₙ 의 기약 지표와 켤레류의 개수를 견주어 얻는다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "12.2. Character Table of Some Groups, Example 12.9 (pp.58–59); 14.1. Character Table of A5 (pp.66–68)"
    checked: original
    note: "n = 5 의 경우가 출처에 나온다. S₅ 에서 켤레인 (12345) 와 (13452) 가 A₅ 에서 원소가 12 개씩인 두 켤레류로 나뉘고, 제한이 기약이 아닌 S₅ 의 기약 지표는 χ₅ 하나이다. Example 12.9 의 A₄ 의 표는 (123)과 (132)를 다른 열에 두며, n = 4 에서 순환형이 (3, 1)인 켤레류가 갈라진 것이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "3.3 Partitions of Integers, Exercises 3.3, 연습문제 7 (p.62)"
    checked: original
    note: "이 연습문제가 (3)에서 나오는, 자기켤레인 n 의 분할의 개수와 서로 다른 홀수로의 n 의 분할의 개수가 같다는 것이다. 출처는 자기켤레를 그림이 대각선에 대하여 대칭이라는 것으로 정의한다. (3)은 전단사와 그 역을 함께 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이다. $n$의 [[integer-partition|분할]] $\lambda$의 영 그림 $[\lambda]$, 켤레 분할 $\lambda'$, 자기켤레는 [[young-diagram|영 그림과 켤레 분할]], 훅 길이 $\operatorname{h}_\lambda(i, j)$는 [[hook-lengths-in-a-row|한 행의 훅 길이]]의 것이다. $S_n$은 [[symmetric-group|대칭군]], $A_n$과 짝치환은 [[alternating-group|교대군]], 순환형의 분할은 [[partitions-and-cycle-types|순환형의 분할]], 켤레류 $\operatorname{cl}_{S_n}(\sigma)$, $\operatorname{cl}_{A_n}(\sigma)$는 [[conjugacy-classes-in-a-subgroup-of-index-two|왼쪽 잉여류가 둘인 부분군의 켤레류]]의 것이다.

**대각선 훅 길이의 열.** $\lambda$가 $n$의 분할이라 하자. $\lambda_i \ge i$인 자연수 $i$는, 곧 $(i, i) \in [\lambda]$인 $i$는 어떤 자연수 $d$에 대하여 정확히 $1, \dots, d$이다. 열
$$
\operatorname{dh}(\lambda) = \bigl(\operatorname{h}_\lambda(1, 1), \dots, \operatorname{h}_\lambda(d, d)\bigr)
$$
를 $\lambda$의 **대각선 훅 길이의 열**(sequence of diagonal hook lengths)이라 한다.

1. (갈라지는 켤레류) $n \ge 2$이고 $\sigma \in A_n$이라 하자. $\operatorname{cl}_{S_n}(\sigma)$가 $A_n$의 서로 다른 두 켤레류의 합집합인 것은 정확히 $\sigma$의 순환형의 분할의 항이 모두 홀수이고 서로 다를 때이다. 그렇지 않으면 $\operatorname{cl}_{S_n}(\sigma) = \operatorname{cl}_{A_n}(\sigma)$이다.
2. (대각선 훅 길이) $\operatorname{dh}(\lambda)$는 항이 서로 다른 $n$의 분할이다. $\lambda = \lambda'$이면 $1 \le i \le d$인 $i$에서 $\operatorname{h}_\lambda(i, i) = 2(\lambda_i - i) + 1$이고, 따라서 $\operatorname{dh}(\lambda)$의 항은 모두 홀수이다.
3. (전단사) $\lambda$에 $\operatorname{dh}(\lambda)$를 대응시키는 것은 자기켤레인 $n$의 분할 전체의 집합에서 항이 서로 다른 홀수인 $n$의 분할 전체의 집합으로 가는 전단사이다. 항이 서로 다른 홀수인 $n$의 분할이 $\mu = (2a_1 + 1, \dots, 2a_d + 1)$이면, $\operatorname{dh}(\lambda) = \mu$인 자기켤레 분할 $\lambda$의 영 그림은
   $$
   \begin{aligned}
   \{&(a, b) \in \mathbb{N} \times \mathbb{N} : \\
   &m = \min(a, b) \le d, \\
   &\max(a, b) \le m + a_m\}
   \end{aligned}
   $$
   이다.
4. (두 개수가 같다) $n \ge 2$라 하자. $A_n$의 켤레류 둘로 갈라지는 $S_n$의 켤레류의 개수는, $S^\lambda$를 $A_n$으로 제한한 표현이 기약이 아닌 $n$의 분할 $\lambda$의 개수와 같다. 두 수는 모두 자기켤레인 $n$의 분할의 개수 $s$이다.
5. (짝치환과 홀치환의 순환형) $n \ge 2$라 하자. $S_n$의 켤레류 가운데 짝치환의 것의 개수를 $p_0$, 홀치환의 것의 개수를 $p_1$이라 하면 $p_0 - p_1 = s$이다.

(4)의 [[specht-representation|슈페히트 표현]] $S^\lambda$의 제한은 [[specht-representations-restricted-to-alternating-group|슈페히트 표현의 교대군으로의 제한]]의 것이다. 증명에서 정수의 계산과 부등식에 관하여 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을 쓴다.
:::

:::english
$n$ is a natural number. For a partition $\lambda$ of $n$, the Young diagram $[\lambda]$, the conjugate partition $\lambda'$ and the notion of self-conjugate are those of the entry on Young diagrams, and the hook length $\operatorname{h}_\lambda(i, j)$ is that of the entry on hook lengths in a row. $S_n$ is the symmetric group, $A_n$ and even permutations are those of the entry on alternating groups, cycle types as partitions are those of the entry on cycle types, and the conjugacy classes $\operatorname{cl}_{S_n}(\sigma)$, $\operatorname{cl}_{A_n}(\sigma)$ are those of the entry on conjugacy classes in a subgroup with two left cosets.

**Sequence of diagonal hook lengths.** Let $\lambda$ be a partition of $n$. The natural numbers $i$ with $\lambda_i \ge i$, that is, with $(i, i) \in [\lambda]$, are exactly $1, \dots, d$ for some natural number $d$. The sequence $\operatorname{dh}(\lambda) = (\operatorname{h}_\lambda(1, 1), \dots, \operatorname{h}_\lambda(d, d))$ is called the sequence of diagonal hook lengths of $\lambda$.

1. (Classes that split) Let $n \ge 2$ and $\sigma \in A_n$. Then $\operatorname{cl}_{S_n}(\sigma)$ is the union of two distinct conjugacy classes of $A_n$ if and only if the parts of the cycle type of $\sigma$ are all odd and distinct. Otherwise $\operatorname{cl}_{S_n}(\sigma) = \operatorname{cl}_{A_n}(\sigma)$.
2. (Diagonal hook lengths) $\operatorname{dh}(\lambda)$ is a partition of $n$ with distinct parts. If $\lambda = \lambda'$ then $\operatorname{h}_\lambda(i, i) = 2(\lambda_i - i) + 1$ for $1 \le i \le d$, so all parts of $\operatorname{dh}(\lambda)$ are odd.
3. (Bijection) Sending $\lambda$ to $\operatorname{dh}(\lambda)$ is a bijection from the set of self-conjugate partitions of $n$ to the set of partitions of $n$ into distinct odd parts. If $\mu = (2a_1 + 1, \dots, 2a_d + 1)$ is a partition of $n$ into distinct odd parts, the Young diagram of the self-conjugate partition $\lambda$ with $\operatorname{dh}(\lambda) = \mu$ is $\{(a, b) \in \mathbb{N} \times \mathbb{N} : m = \min(a, b) \le d,\ \max(a, b) \le m + a_m\}$.
4. (Two equal numbers) Let $n \ge 2$. The number of conjugacy classes of $S_n$ that split into two conjugacy classes of $A_n$ equals the number of partitions $\lambda$ of $n$ for which the restriction of $S^\lambda$ to $A_n$ is not irreducible. Both numbers equal the number $s$ of self-conjugate partitions of $n$.
5. (Cycle types of even and odd permutations) Let $n \ge 2$. If $p_0$ is the number of conjugacy classes of $S_n$ consisting of even permutations and $p_1$ the number of those consisting of odd permutations, then $p_0 - p_1 = s$.

The restriction of the Specht representation $S^\lambda$ in (4) is that of the entry on the restriction of Specht representations to the alternating group. In the proof, computations and inequalities with integers use (Z1) of the entry on prime numbers and the rules and (Z5)–(Z7) accepted in the statement of the well-ordering principle.
:::

## 직관

$\sigma$의 켤레류가 $A_n$에서 갈라지지 않으려면, $\sigma$와 교환되는 홀치환이 하나 있으면 됩니다. 그런 홀치환을 만드는 재료는 두 가지입니다. 짝수 크기의 궤도가 있으면 그 궤도만 돌리는 순환치환이 홀치환입니다. 크기가 같은 홀수 궤도가 둘 있으면 두 궤도를 통째로 맞바꾸는 치환이 홀수 개의 호환의 곱입니다. 두 재료가 모두 없는 경우가 항이 서로 다른 홀수일 때입니다.

자기켤레 분할 쪽은 그림으로 봅니다. 대각선에 대하여 대칭인 영 그림을 대각선의 칸에서 뻗는 훅으로 벗겨 내면, 훅마다 오른쪽 팔과 아래쪽 다리의 길이가 같으므로 칸의 개수가 홀수입니다. 안쪽 훅은 바깥쪽 훅보다 짧으므로 이 홀수들은 서로 다릅니다. 거꾸로 서로 다른 홀수들이 있으면 하나하나를 한가운데서 꺾어 훅으로 만들고, 큰 것부터 바깥에서 안으로 끼우면 대칭인 그림이 됩니다.

## 증명

:::idea
(1)은 $\sigma$의 중심화 부분군에 홀치환이 있는지의 문제이고, 답은 이미 순환형으로 알려져 있다. (2)와 (3)은 영 그림의 칸 $(a, b)$를 $\min(a, b)$의 값으로 나누는 셈이다. (5)는 $A_n$의 기약 지표의 개수와 켤레류의 개수가 같다는 등식을 푼 것이다.
:::

:::hint
- $\min(a, b) = i$인 칸 $(a, b) \in [\lambda]$ 전체는 어떤 집합인가?
- 대칭인 영 그림은 $\lambda_1, \dots, \lambda_d$만 알면 정해진다.
- $A_n$의 켤레류의 개수를 $p_0$과 갈라지는 켤레류의 개수로 적어 본다.
:::

:::proof
**1의 증명.** 교대군의 (2)에 의해 $[S_n : A_n] = 2$이다. 왼쪽 잉여류가 둘인 부분군의 켤레류의 (3), (4)에 의해, 중심화 부분군 $C_{S_n}(\sigma)$가 $A_n$에 포함되면 $\operatorname{cl}_{S_n}(\sigma)$는 $A_n$의 서로 다른 두 켤레류의 합집합이고, 포함되지 않으면 $\operatorname{cl}_{S_n}(\sigma) = \operatorname{cl}_{A_n}(\sigma)$이다. [[conjugacy-class-size-in-symmetric-group|대칭군의 켤레류의 크기와 중심화 부분군]]의 (4)에 의해 $C_{S_n}(\sigma) \subseteq A_n$인 것은 정확히 $\sigma$의 순환형의 분할의 항이 모두 홀수이고 서로 다를 때이다.

**정의의 $d$.** $\lambda$가 $n$의 분할이면 $\lambda_1 \ge 1$이고, $\lambda_i \ge \lambda_{i+1}$이므로 $\lambda_i - i > \lambda_{i+1} - (i + 1)$이다. 곧 $\lambda_i - i$는 $i$가 커지면 줄어든다. 또 $i > \ell(\lambda)$이면 $\lambda_i - i < 0$이다. 따라서 $\lambda_i - i \ge 0$인 $i$는 어떤 자연수 $d$에 대하여 $1, \dots, d$이다.

**2의 증명.** 자연수 $i$에 대하여 $H_i = \{(a, b) \in [\lambda] : \min(a, b) = i\}$라 하자. $(a, b) \in H_i$이면 $i \le a$, $i \le b$이므로 영 그림과 켤레 분할의 (2)에 의해 $(i, i) \in [\lambda]$, 곧 $i \le d$이다. $1 \le i \le d$이면 $H_i$는 $(i, i)$와, $i$행에서 그 오른쪽에 있는 칸 전체, $i$열에서 그 아래쪽에 있는 칸 전체로 이루어지므로 $(i, i)$의 훅이다. 한 행의 훅 길이의 (1)에 의해 $|H_i| = \operatorname{h}_\lambda(i, i) \ge 1$이다. $[\lambda]$는 겹치지 않는 $H_1, \dots, H_d$의 합집합이고 칸이 $n$개이므로 $\sum_{i=1}^{d} \operatorname{h}_\lambda(i, i) = n$이다. $1 \le i < d$이면 한 행의 훅 길이의 (2)의 (i)에 의해 $\operatorname{h}_\lambda(i + 1, i + 1) < \operatorname{h}_\lambda(i, i)$이다. 그러므로 $\operatorname{dh}(\lambda)$는 항이 서로 다른 $n$의 분할이다.

$\lambda = \lambda'$이면 $\operatorname{h}_\lambda(i, i) = (\lambda_i - i) + (\lambda'_i - i) + 1 = 2(\lambda_i - i) + 1$이고, $i \le d$에서 $\lambda_i - i \ge 0$이므로 홀수인 자연수이다.

**3의 증명.** (2)에 의해 자기켤레 분할 $\lambda$에서 $\operatorname{dh}(\lambda)$는 항이 서로 다른 홀수인 $n$의 분할이다.

*전사와 영 그림.* $\mu = (2a_1 + 1, \dots, 2a_d + 1)$이 항이 서로 다른 홀수인 $n$의 분할이라 하자. $n \ge 1$이므로 $d \ge 1$이고, $a_1 > a_2 > \cdots > a_d \ge 0$이다. 진술의 집합을 $D$라 하자. $1 \le m < d$이면 $a_m \ge a_{m+1} + 1$이므로 $m + a_m \ge (m + 1) + a_{m+1}$이다. 곧 $1 \le m \le m^* \le d$이면 $m + a_m \ge m^* + a_{m^*}$이다. $D$의 칸의 두 좌표는 $1 + a_1$ 이하이므로 $D$는 유한집합이다. $(a, b) \in D$이고 $a^* \le a$, $b^* \le b$인 자연수 $a^*$, $b^*$를 잡자. $m = \min(a, b)$, $m^* = \min(a^*, b^*)$라 하면 $m^* \le m \le d$이고
$$
\begin{aligned}
\max(a^*, b^*) &\le \max(a, b) \\
&\le m + a_m \le m^* + a_{m^*}
\end{aligned}
$$
이므로 $(a^*, b^*) \in D$이다. 영 그림과 켤레 분할의 (2)에 의해 $D = [\lambda]$인 수의 분할 $\lambda$가 있다. $D$의 조건은 $a$와 $b$를 맞바꾸어도 그대로이므로 같은 항목의 (3)의 (i)에 의해 $[\lambda'] = [\lambda]$이고 $\lambda = \lambda'$이다.

$1 \le i \le d$라 하자. $b \ge i$이면 $(i, b) \in D$인 것은 정확히 $b \le i + a_i$일 때이다. $(i, i) \in D$이므로 $\lambda_i \ge i$이고 $\lambda_i = i + a_i$이다. $(d + 1, d + 1) \notin D$이므로 $\lambda_{d+1} < d + 1$이다. 따라서 $\lambda$에서 $\lambda_i \ge i$인 $i$는 정확히 $1, \dots, d$이고, (2)의 식에 의해 $\operatorname{h}_\lambda(i, i) = 2a_i + 1$이다. ((2)의 증명에서 $n$을 $|\lambda|$로 읽는다.) 그 합은 $|\lambda|$이고 $\mu$의 합 $n$이므로 $\lambda$는 $n$의 분할이고, $\operatorname{dh}(\lambda) = \mu$이다.

*단사.* $\lambda$가 자기켤레인 $n$의 분할이고 $\operatorname{dh}(\lambda) = \mu$라 하자. (2)에 의해 $1 \le i \le d$에서 $\lambda_i = i + a_i$이다. $a, b$가 자연수이고 $m = \min(a, b)$라 하자. $m > d$이면 (2)의 증명에 의해 $(a, b) \notin [\lambda]$이다. $m \le d$라 하자. $a = m$이면 $(a, b) \in [\lambda]$인 것은 정확히 $b \le \lambda_m = m + a_m$일 때이다. $b = m$이면 $[\lambda] = [\lambda']$이므로 $(a, b) \in [\lambda]$인 것은 정확히 $(b, a) \in [\lambda]$, 곧 $a \le m + a_m$일 때이다. 어느 경우나 $(a, b) \in [\lambda]$인 것은 정확히 $(a, b) \in D$일 때이다. 따라서 $[\lambda] = D$이고, 영 그림과 켤레 분할의 (2)에 의해 $\lambda$는 $\mu$로 정해진다.

**4의 증명.** 항이 모두 홀수인 순환형의 분할을 갖는 치환은, 순환형의 분할의 (4)에 의해 짝치환이다. 그러므로 (1)과 순환형의 분할의 (3)에 의해, 둘로 갈라지는 $S_n$의 켤레류는 항이 서로 다른 홀수인 $n$의 분할과 하나씩 대응하고, 그 개수는 (3)에 의해 $s$이다. 슈페히트 표현의 교대군으로의 제한의 (1), (2)에 의해, 제한이 기약이 아닌 것은 정확히 $\lambda = \lambda'$일 때이므로 그 개수도 $s$이다.

**5의 증명.** 짝치환인 $S_n$의 켤레류 $p_0$개 가운데 $s$개는 $A_n$의 켤레류 둘로 갈라지고 나머지는 그대로 $A_n$의 켤레류이다. 왼쪽 잉여류가 둘인 부분군의 켤레류의 (5)에 의해 $A_n$의 켤레류는 이것이 전부이므로 $p_0 + s$개이다. [[characters-span-class-functions|기약 지표는 류함수 공간을 펼친다]]의 (3)에 의해 이 수는 $|\operatorname{Irr}(A_n)|$과 같다. 순환형의 분할의 (3)에 의해 $n$의 분할은 $p_0 + p_1$개이므로, 슈페히트 표현의 교대군으로의 제한의 (5)에 의해
$$
p_0 + s = \frac{p_0 + p_1 - s}{2} + 2s
$$
이다. 양쪽에 $2$를 곱해 정리하면 $p_0 - p_1 = s$이다.
:::

## 예시와 반례

:::example[작은 $n$에서의 짝]
자기켤레 분할과 그 대각선 훅 길이의 열은 다음과 같습니다.
$$
\begin{array}{c|c|c}
n & \lambda & \operatorname{dh}(\lambda) \\ \hline
3 & (2, 1) & (3) \\
4 & (2^2) & (3, 1) \\
5 & (3, 1^2) & (5) \\
6 & (3, 2, 1) & (5, 1) \\
7 & (4, 1^3) & (7) \\
8 & (4, 2, 1^2) & (7, 1) \\
8 & (3^2, 2) & (5, 3)
\end{array}
$$
$n = 2$에는 자기켤레 분할도, 서로 다른 홀수로의 분할도 없습니다. $n = 5$에서 (1)은 길이 $5$인 순환치환의 켤레류 하나만 갈라진다는 것이고, [[conjugacy-classes-of-s5-and-a5|S₅ 와 A₅ 의 켤레류]]의 (3)에 있는 $\mathcal{C}_7 = \mathcal{D}_4 \cup \mathcal{D}_5$와 맞습니다.
:::

:::example[$(7, 3, 1)$에서 자기켤레 분할 만들기]
$7 = 2 \cdot 3 + 1$, $3 = 2 \cdot 1 + 1$, $1 = 2 \cdot 0 + 1$이므로 $a_1 = 3$, $a_2 = 1$, $a_3 = 0$입니다. 칸마다 $\min(a, b)$의 값을 적으면 그림은 다음과 같습니다.
$$
\begin{array}{cccc}
1 & 1 & 1 & 1 \\
1 & 2 & 2 & \\
1 & 2 & 3 & \\
1 & & &
\end{array}
$$
$1$이 $7$개, $2$가 $3$개, $3$이 $1$개입니다. 분할은 $(4, 3, 3, 1)$이고 켤레 분할도 같습니다.
:::

:::counterexample[항이 모두 홀수이지만 갈라지지 않는 $(3^2)$]
$\sigma = (1\ 2\ 3)(4\ 5\ 6) \in A_6$의 순환형의 분할은 $(3^2)$으로 항이 모두 홀수이지만 같은 항이 둘입니다. $h = (1\ 4)(2\ 5)(3\ 6)$은 두 궤도를 맞바꾸므로 $h\sigma = \sigma h$이고, 호환 셋의 곱이라 홀치환입니다. 따라서 $\operatorname{cl}_{S_6}(\sigma)$는 $A_6$에서 갈라지지 않습니다.
:::

:::counterexample[항이 서로 다르지만 갈라지지 않는 $(4, 2)$]
$\sigma = (1\ 2\ 3\ 4)(5\ 6) \in A_6$은 항이 서로 다르지만 짝수입니다. $(5\ 6)$이 $\sigma$와 교환되는 홀치환이므로 $\operatorname{cl}_{S_6}(\sigma)$는 갈라지지 않습니다.
:::

## 확인 질문

:::check[$n = 6$에서 (5)를 직접 확인해 보세요.]
$6$의 분할 $11$개 가운데 짝수인 항의 개수가 짝수인 것은 $(5, 1)$, $(4, 2)$, $(3^2)$, $(3, 1^3)$, $(2^2, 1^2)$, $(1^6)$의 여섯이고 나머지 $(6)$, $(4, 1^2)$, $(3, 2, 1)$, $(2^3)$, $(2, 1^4)$은 다섯입니다. $6 - 5 = 1$이고, 자기켤레인 것은 $(3, 2, 1)$ 하나입니다.
:::

:::check[자기켤레가 아닌 $\lambda$에서도 $\operatorname{dh}(\lambda)$의 항이 모두 홀수일 수 있나요?]
있습니다. $\lambda = (3)$이면 $d = 1$이고 $\operatorname{h}_\lambda(1, 1) = 3$입니다. $\operatorname{dh}((3)) = (3) = \operatorname{dh}((2, 1))$이므로, 자기켤레라는 조건을 빼면 (3)의 대응은 단사가 아닙니다.
:::

:::check[$\lambda = (3^2, 2)$이고 $\sigma \in S_8$의 순환형의 분할이 $\operatorname{dh}(\lambda) = (5, 3)$이면 $\chi^\lambda(\sigma)$는 얼마인가요?]
$-1$입니다. [[rim-hooks|테두리 띠]]의 (6)을 $r = 5$로 씁니다. $\operatorname{h}_\lambda(1, 1) = 5$이고 다른 칸의 훅 길이는 이보다 작으므로 뗄 띠는 하나입니다. 다리 길이는 $3 - 1 = 2$이고 떼고 남은 분할은 $(2, 1)$입니다. 따라서 값은 $\chi^{(2, 1)}(\pi)$이고, $\pi$는 길이 $3$인 순환치환이므로 $-1$입니다.
:::
