---
title: 분할로 적은 S₅ 의 지표표
title_en: The Character Table of S₅ Indexed by Partitions
aliases: [S5 의 기약 지표와 분할, S₅ 의 슈페히트 표현의 지표, character table of S5 indexed by partitions, Specht characters of S5]
kind: theorem
field: group-theory
msc: ["20C30", "05E10"]
level: undergrad
summary: S₅ 의 일곱 기약 지표를 대칭 제곱과 교대 제곱으로 구한 표가 이미 있다. 이 항목은 그 일곱이 5의 분할 일곱 개의 슈페히트 표현의 지표와 어떻게 짝지어지는지를 정하고, 행과 열을 모두 분할로 적은 표를 준다. A₅ 로 제한한 모습도 분할로 다시 적는다.
requires: [symmetric-group, conjugacy-classes-of-s5-and-a5, character-table-of-s5, integer-partition, specht-representation, character-of-a-representation, linear-characters, partitions-and-cycle-types, character-table-of-a5, restriction-of-characters, specht-representation-examples, irreducible-representations-of-symmetric-group, standard-basis-theorem, two-row-specht-representations, young-diagram, sign-twist-of-specht-representation, murnaghan-nakayama-rule, regular-representation-decomposition]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "Chapter 13. Character Table of S5 (pp.63–64); 14.1. Character Table of A5 (pp.66–68)"
    checked: original
    note: "출처는 분할을 쓰지 않고 S₅ 의 지표표를 χ₁, …, χ₇ 로 적는다(p.64). 이 항목의 이름으로는 차례로 χ^{(5)}, χ^{(1⁵)}, χ^{(4,1)}, χ^{(2,1³)}, χ^{(3,1²)}, χ^{(3,2)}, χ^{(2²,1)} 이고 값이 같다. 출처의 열은 1, (12), (123), (12)(34), (1234), (12)(345), (12345) 의 차례여서 이 항목의 열과는 셋째와 넷째가 바뀌어 있다. (3)의 A₅ 로의 제한은 출처 14.1절의 'Resχ₁ = Resχ₂, Resχ₃ = Resχ₄ and Resχ₆ = Resχ₇' 과 Resχ₅ = ψ₄ + ψ₅ 이다."
  - ref: grinberg-symmetric-group-algebra
    loc: "5.17.8. Characters of small symmetric groups (pp.537–538); 5.17.9. An explicit formula for the character of S^λ, Corollary 5.17.35 (p.542)"
    checked: original
    note: "출처는 행을 슈페히트 표현의 분할로, 열을 순환형의 분할로 적은 지표표를 n ≤ 4 에서 싣고, 이 항목은 같은 방식의 표를 n = 5 에서 적는다. 출처는 S₅ 부터의 표는 다른 책에 있고 컴퓨터로도 계산할 수 있다고 적는다. Corollary 5.17.35 는 호환에서의 값을 표준 타블로의 개수와 분할로 적은 식이고, 표의 (2, 1³) 열이 그 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$S_5$는 [[symmetric-group|대칭군]], $S_5$의 켤레류 $\mathcal{C}_1, \dots, \mathcal{C}_7$은 [[conjugacy-classes-of-s5-and-a5|S₅ 와 A₅ 의 켤레류]]의 것이고, 기약 지표 $\chi$, $\eta$, $\psi$는 [[character-table-of-s5|S₅ 의 지표표]]의 것이다. $\chi^\lambda$는 $5$의 [[integer-partition|분할]] $\lambda$의 [[specht-representation|슈페히트 표현]] $S^\lambda$의 지표이다. $u_{S_5}$는 [[character-of-a-representation|표현의 지표]], $\operatorname{sgn}$과 점마다의 곱은 [[linear-characters|1차원 지표]]의 것이다.

1. (이름 맞추기)
   $$
   \begin{aligned}
   \chi^{(5)} &= u_{S_5}, & \chi^{(1^5)} &= \operatorname{sgn}, \\
   \chi^{(4, 1)} &= \chi, & \chi^{(2, 1^3)} &= \operatorname{sgn}\chi, \\
   \chi^{(3, 2)} &= \psi, & \chi^{(2^2, 1)} &= \operatorname{sgn}\psi, \\
   \chi^{(3, 1^2)} &= \eta
   \end{aligned}
   $$
   이다.
2. (분할로 적은 표) $\mathcal{C}_1, \dots, \mathcal{C}_7$의 원소의 [[partitions-and-cycle-types|순환형의 분할]]은 차례로 $(1^5)$, $(2, 1^3)$, $(2^2, 1)$, $(3, 1^2)$, $(4, 1)$, $(3, 2)$, $(5)$이다. $\chi^\lambda$의 값은 다음 세 표와 같다. 열의 머리는 치환의 순환형의 분할이다.

   |  | $(1^5)$ | $(2, 1^3)$ |
   |---|---|---|
   | $\chi^{(5)}$ | $1$ | $1$ |
   | $\chi^{(4, 1)}$ | $4$ | $2$ |
   | $\chi^{(3, 2)}$ | $5$ | $1$ |
   | $\chi^{(3, 1^2)}$ | $6$ | $0$ |
   | $\chi^{(2^2, 1)}$ | $5$ | $-1$ |
   | $\chi^{(2, 1^3)}$ | $4$ | $-2$ |
   | $\chi^{(1^5)}$ | $1$ | $-1$ |

   |  | $(2^2, 1)$ | $(3, 1^2)$ |
   |---|---|---|
   | $\chi^{(5)}$ | $1$ | $1$ |
   | $\chi^{(4, 1)}$ | $0$ | $1$ |
   | $\chi^{(3, 2)}$ | $1$ | $-1$ |
   | $\chi^{(3, 1^2)}$ | $-2$ | $0$ |
   | $\chi^{(2^2, 1)}$ | $1$ | $-1$ |
   | $\chi^{(2, 1^3)}$ | $0$ | $1$ |
   | $\chi^{(1^5)}$ | $1$ | $1$ |

   |  | $(4, 1)$ | $(3, 2)$ | $(5)$ |
   |---|---|---|---|
   | $\chi^{(5)}$ | $1$ | $1$ | $1$ |
   | $\chi^{(4, 1)}$ | $0$ | $-1$ | $-1$ |
   | $\chi^{(3, 2)}$ | $-1$ | $1$ | $0$ |
   | $\chi^{(3, 1^2)}$ | $0$ | $0$ | $1$ |
   | $\chi^{(2^2, 1)}$ | $1$ | $-1$ | $0$ |
   | $\chi^{(2, 1^3)}$ | $0$ | $1$ | $-1$ |
   | $\chi^{(1^5)}$ | $-1$ | $-1$ | $1$ |
3. ($A_5$로의 제한) $A_5$의 기약 지표 $\eta_1$, $\eta_2$는 [[character-table-of-a5|A₅ 의 지표표]]의 것이고, $f|_{A_5}$는 [[restriction-of-characters|제한한 지표]]의 것이다.
   $$
   \begin{aligned}
   \chi^{(5)}|_{A_5} &= \chi^{(1^5)}|_{A_5} = u_{A_5}, \\
   \chi^{(4, 1)}|_{A_5} &= \chi^{(2, 1^3)}|_{A_5}, \\
   \chi^{(3, 2)}|_{A_5} &= \chi^{(2^2, 1)}|_{A_5}, \\
   \chi^{(3, 1^2)}|_{A_5} &= \eta_1 + \eta_2
   \end{aligned}
   $$
   이고, $u_{A_5}$, $\chi^{(4, 1)}|_{A_5}$, $\chi^{(3, 2)}|_{A_5}$, $\eta_1$, $\eta_2$가 $A_5$의 기약 지표 전부이다.
:::

:::english
$S_5$ is the symmetric group, the conjugacy classes $\mathcal{C}_1, \dots, \mathcal{C}_7$ of $S_5$ are those of the entry on the conjugacy classes of $S_5$ and $A_5$, and the irreducible characters $\chi$, $\eta$, $\psi$ are those of the entry on the character table of $S_5$. $\chi^\lambda$ is the character of the Specht representation $S^\lambda$ of a partition $\lambda$ of $5$. $u_{S_5}$ is the trivial character, and $\operatorname{sgn}$ and pointwise products are as in the entry on one-dimensional characters.

1. (Matching the names) $\chi^{(5)} = u_{S_5}$, $\chi^{(1^5)} = \operatorname{sgn}$, $\chi^{(4, 1)} = \chi$, $\chi^{(2, 1^3)} = \operatorname{sgn}\chi$, $\chi^{(3, 2)} = \psi$, $\chi^{(2^2, 1)} = \operatorname{sgn}\psi$, and $\chi^{(3, 1^2)} = \eta$.
2. (The table indexed by partitions) The cycle types of the elements of $\mathcal{C}_1, \dots, \mathcal{C}_7$, written as partitions, are $(1^5)$, $(2, 1^3)$, $(2^2, 1)$, $(3, 1^2)$, $(4, 1)$, $(3, 2)$, $(5)$ in this order. The values of $\chi^\lambda$ are those in the three tables. The columns are headed by the cycle type of the permutation as a partition.
3. (Restriction to $A_5$) The irreducible characters $\eta_1$, $\eta_2$ of $A_5$ are those of the entry on the character table of $A_5$, and $f|_{A_5}$ is as in the entry on restricted characters. Then $\chi^{(5)}|_{A_5} = \chi^{(1^5)}|_{A_5} = u_{A_5}$, $\chi^{(4, 1)}|_{A_5} = \chi^{(2, 1^3)}|_{A_5}$, $\chi^{(3, 2)}|_{A_5} = \chi^{(2^2, 1)}|_{A_5}$ and $\chi^{(3, 1^2)}|_{A_5} = \eta_1 + \eta_2$, and $u_{A_5}$, $\chi^{(4, 1)}|_{A_5}$, $\chi^{(3, 2)}|_{A_5}$, $\eta_1$, $\eta_2$ are all the irreducible characters of $A_5$.
:::

## 직관

$S_5$의 지표표는 분할을 모르는 채로도 만들 수 있었습니다. 다섯 점 위의 순열 표현에서 $4$차원 지표를 얻고, 그 교대 제곱과 대칭 제곱에서 $6$차원과 $5$차원 지표를 얻고, 부호를 곱해 나머지를 채웠습니다. 한편 슈페히트 표현은 $5$의 분할마다 기약 지표를 하나씩 줍니다. 둘은 같은 일곱 지표를 두 방법으로 부른 것이므로, 할 일은 이름을 맞추는 것뿐입니다.

이름을 맞추는 데는 많은 값이 필요하지 않습니다. 차원으로 거의 정해지고, 차원이 같은 것끼리는 호환 하나에서의 값이 가릅니다. 분할로 이름을 붙이면 표에 있던 규칙성이 눈에 들어옵니다. 부호를 곱하는 것은 그림의 행과 열을 맞바꾸는 것이고, 홀치환에서 모두 $0$인 $\eta$는 맞바꾸어도 그대로인 그림 $(3, 1^2)$의 지표입니다.

## 증명

:::idea
이미 증명한 $S_5$의 지표표에 일곱 지표가 다 있으므로, 분할마다 어느 것인지 가리기만 하면 된다. 한 행, 한 열, $(4, 1)$은 앞에서 안다. $(3, 1^2)$은 차원으로, $(3, 2)$는 차원과 호환에서의 값으로 가리고, 남은 둘은 켤레 분할에 부호를 곱해 얻는다.
:::

:::hint
- $S_5$의 기약 지표 가운데 차원이 $6$인 것은 몇 개인가?
- $\psi$와 $\operatorname{sgn}\psi$는 $(1\ 2)$에서 값이 다르다. $\chi^{(3, 2)}((1\ 2))$는 $\{1, \dots, 5\}$의 원소가 둘인 부분집합 가운데 $(1\ 2)$가 그대로 두는 것을 세어 구할 수 있다.
:::

:::proof
**1의 증명.** [[specht-representation-examples|슈페히트 표현의 예]]의 (1), (2)에 의해 $\chi^{(5)} = u_{S_5}$, $\chi^{(1^5)} = \operatorname{sgn}$이다. 그 항목의 (3)에 의해 $\chi^{(4, 1)}(\sigma)$는 $\sigma$의 고정점의 개수에서 $1$을 뺀 수이고, [[character-table-of-s5|S₅ 의 지표표]]의 (1)에 의해 $\chi(\sigma)$도 그렇다. 따라서 $\chi^{(4, 1)} = \chi$이다.

[[irreducible-representations-of-symmetric-group|대칭군의 기약 표현의 분류]]의 (5)에 의해 $\chi^\lambda \in \operatorname{Irr}(S_5)$이다. [[standard-basis-theorem|표준 폴리타블로이드 기저]]의 (3)에 의해 $S^{(3, 1^2)}$은 $6$차원이고, S₅ 의 지표표의 (3)에 의해 $\operatorname{Irr}(S_5)$의 원소 가운데 $d = 6$인 것은 $\eta$뿐이다. 따라서 $\chi^{(3, 1^2)} = \eta$이다.

같은 항목의 (3)에 의해 $S^{(3, 2)}$는 $5$차원이고, $\operatorname{Irr}(S_5)$의 원소 가운데 $d = 5$인 것은 $\psi$와 $\operatorname{sgn}\psi$이다. $\tau = (1\ 2)$라 하자. [[two-row-specht-representations|부분집합 위의 순열 표현]]의 (4)를 $n = 5$, $k = 2$로 쓰면 $\chi^{(3, 2)}(\tau) = F_2(\tau) - F_1(\tau)$이다. $F_1(\tau)$는 $\tau$의 고정점의 개수 $3$이다. 원소가 둘인 부분집합 $U$에서 $\tau(U) = U$인 것은 $U = \{1, 2\}$이거나 $U \subseteq \{3, 4, 5\}$일 때이므로 $F_2(\tau) = 1 + 3 = 4$이다. 따라서 $\chi^{(3, 2)}(\tau) = 1$이다. S₅ 의 지표표의 (4)에 의해 $\psi(\tau) = 1$, $(\operatorname{sgn}\psi)(\tau) = -1$이므로 $\chi^{(3, 2)} = \psi$이다.

$(4, 1)' = (2, 1^3)$이고 $(3, 2)' = (2^2, 1)$이므로([[young-diagram|영 그림과 켤레 분할]]의 (3)), [[sign-twist-of-specht-representation|부호를 곱한 슈페히트 표현과 켤레 분할]]의 (1)에 의해 $\chi^{(2, 1^3)} = \operatorname{sgn}\chi$, $\chi^{(2^2, 1)} = \operatorname{sgn}\psi$이다.

**2의 증명.** 순환형의 분할의 (5)로 S₅ 와 A₅ 의 켤레류에 적힌 대표 $i$, $(1\ 2)$, $(1\ 2)(3\ 4)$, $(1\ 2\ 3)$, $(1\ 2\ 3\ 4)$, $(1\ 2\ 3)(4\ 5)$, $(1\ 2\ 3\ 4\ 5)$의 순환형의 분할을 읽으면 진술의 것과 같다. 표의 값은 (1)과 S₅ 의 지표표의 (3)의 표에서 읽은 것이다.

**3의 증명.** (1)의 이름으로 A₅ 의 지표표의 (1)과 (3)을 다시 적은 것이다.
:::

## 예시와 반례

:::example[$\chi^{(3, 2)}$의 값을 무르나간–나카야마 규칙으로 다시 구하기]
$N = 2$이면 $(3, 2)$의 번호 집합은 $M = \{4, 2\}$입니다. [[murnaghan-nakayama-rule|무르나간–나카야마 규칙]]으로 원소가 $r$개인 궤도를 뗍니다. $\pi$는 그 궤도를 뺀 나머지 치환입니다.

- $r = 2$: $4$를 줄인 $2$는 이미 $M$에 있고, $2$를 줄이면 $\{4, 0\}$, 곧 분할 $(3)$입니다. 뛰어넘은 수가 없으므로 값은 $\chi^{(3)}(\pi) = 1$입니다. 순환형의 분할이 $(2, 1^3)$, $(2^2, 1)$, $(3, 2)$인 세 열이 모두 $1$입니다.
- $r = 3$: $4$를 줄이면 $\{2, 1\}$, 곧 분할 $(1^2)$이고 $2$ 하나를 뛰어넘습니다. 값은 $-\chi^{(1^2)}(\pi)$이고, $\pi$가 항등치환이면 $-1$, 호환이면 $1$입니다.
- $r = 4$: $4$를 줄이면 $\{2, 0\}$, 곧 분할 $(1)$이고 $2$를 뛰어넘습니다. 값은 $-1$입니다.
- $r = 5$: 줄일 수 있는 수가 없으므로 값은 $0$입니다.

표의 셋째 행과 같습니다. 순환형이 $(3, 2)$인 치환은 $r = 2$로도 $r = 3$으로도 뗄 수 있고, 두 계산이 같은 값 $1$을 줍니다.
:::

:::counterexample[차원만으로는 가려지지 않는 $(3, 2)$와 $(2^2, 1)$]
$S^{(3, 2)}$와 $S^{(2^2, 1)}$은 둘 다 $5$차원이고, 순환형의 분할이 $(2^2, 1)$, $(3, 1^2)$, $(5)$인 짝치환에서도 값이 같습니다. 두 지표는 홀치환에서 부호만 다릅니다. 그래서 증명은 호환에서의 값을 하나 더 계산합니다.
:::

:::counterexample[크기가 같은 두 켤레류 $\mathcal{C}_4$와 $\mathcal{C}_6$]
$\mathcal{C}_4$와 $\mathcal{C}_6$은 원소가 모두 $20$개이지만 순환형의 분할이 $(3, 1^2)$과 $(3, 2)$로 다릅니다. $\chi^{(4, 1)}$의 값은 $1$과 $-1$입니다. 켤레류의 크기만 보고 열을 옮겨 적으면 표가 틀어집니다.
:::

## 확인 질문

:::check[$S_5$의 기약 지표 가운데 모든 홀치환에서 $0$인 것은 어느 분할의 것인가요?]
$(3, 1^2)$뿐입니다. 모든 홀치환에서 $0$이라는 것은 $\lambda = \lambda'$이라는 것과 같고([[sign-twist-of-specht-representation|부호를 곱한 슈페히트 표현과 켤레 분할]]의 (2)), $5$의 분할 가운데 자기켤레인 것은 $(3, 1^2)$ 하나입니다. 표에서도 $(2, 1^3)$, $(4, 1)$, $(3, 2)$의 세 열이 모두 $0$인 행은 이것뿐입니다.
:::

:::check[$\sum_\lambda f^\lambda \chi^\lambda(\sigma)$를 순환형의 분할이 $(4, 1)$인 $\sigma$에서 계산하면 얼마인가요?]
표의 첫 열과 $(4, 1)$ 열을 곱해 더하면 $1 + 0 - 5 + 0 + 5 + 0 - 1 = 0$입니다. 항등치환이 아닌 원소에서 이 합이 $0$이라는 [[regular-representation-decomposition|정칙 표현의 분해]]의 (2)와 맞습니다.
:::
