---
title: 원소가 4p개인 군
title_en: Groups with 4p Elements
aliases: [위수 4p인 군의 분류, 원소가 20개인 군, 원소가 28개인 군, groups of order 4p, groups of order 20, groups of order 28]
kind: theorem
field: group-theory
msc: ["20D20", "20E22"]
level: undergrad
summary: p 가 5 이상인 소수이면 원소가 4p 개인 군은 원소가 p 개인 정규부분군을 갖고, 동형인 것끼리 묶으면 p 를 4 로 나눈 나머지가 1 일 때 다섯 가지, 3 일 때 네 가지이다. 다섯째 군은 제곱해서 -1 이 되는 수를 곱하는 작용으로 만든 반직곱이고, 그런 수가 있을 때만 생긴다. 다섯 군은 아벨군인지와 위수가 2인 원소의 개수로 가려진다.
requires: [prime-number, group, group-isomorphism, group-homomorphism, automorphism-group-of-a-group, automorphism-group-of-cyclic-groups, semidirect-product, internal-semidirect-product, isomorphism-of-semidirect-products, semidirect-product-examples, nonabelian-groups-of-order-pq, groups-of-order-12, dihedral-group, normal-subgroup, sylow-subgroup, first-sylow-theorem, third-sylow-theorem, order-divides-group-order, order-of-an-element, cyclic-subgroup, subgroups-of-finite-cyclic-group, group-of-units-modulo-n, congruence-modulo-n, groups-of-order-p-squared-classification, groups-of-small-order, number-groups, external-direct-product, direct-product-of-cyclic-groups]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "15.5절 A Project, Table 15.21 (p.189); 15.2절 Examples and Applications, Example 15.15 (p.185); 9.4절 Exercises, 연습문제 22 (p.123)"
    checked: original
    note: "출처의 표에서 20의 칸이 5, 44의 칸이 4이고 28과 52의 칸은 물음표이다((3), (4)에서 p = 5, 11). Example 15.15 는 원소가 20개인 군에서 원소가 5개인 부분군이 하나뿐이고 정규임을 보인다((1)). 연습문제 22는 원소가 20개인 군이 원소가 4개와 5개인 두 부분군의 내부 직곱이 되는 조건을 다룬다."
  - ref: macdonald-modern-algebra
    loc: "Semidirect Products 절의 소절 Groups of Order pq (subsec-order-pq), Theorem 'Classification for Groups of Order pq' (thm-order-pq)의 증명, source/main.ptx:9595–9659"
    checked: original
    note: "출처의 증명이 원소가 pq개인 군에 쓰는 길, 곧 정규부분군의 자기동형군이 순환군이어서 원소의 개수가 같은 상은 하나뿐이라는 것을 (4)는 원소가 4개인 순환군이 작용하는 경우에 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$p$가 $5$ 이상인 [[prime-number|소수]]라 하자. 반직곱은 [[semidirect-product|반직곱]], $\operatorname{Aut}$는 [[automorphism-group-of-a-group|군의 자기동형군]], $\mathbb{Z}_n$은 [[number-groups|덧셈군]], $\mathbb{Z}_n \rtimes_r \mathbb{Z}_m$은 [[semidirect-product-examples|반직곱의 예]]의 (1)의 군이다. $D_n$은 [[dihedral-group|이면체군]], $\mathbb{Z}_a \times \mathbb{Z}_b$는 [[external-direct-product|두 군의 직곱]], $n_p$는 [[sylow-subgroup|실로우 p-부분군]]의 것이다. 합동은 [[congruence-modulo-n|합동]]의 것이고, 위수가 $2$인 원소의 개수는 [[groups-of-small-order|위수가 작은 군의 분류]]의 뜻이다.

1. (정규부분군) $G$가 원소가 $4p$개인 [[group|군]]이면 $n_p = 1$이고, 원소가 $p$개인 부분군은 $G$의 [[normal-subgroup|정규부분군]]이다.
2. (제곱해서 $-1$이 되는 수) $i^2 \equiv -1 \pmod p$인 정수 $i$가 있는 것은 정확히 $p \equiv 1 \pmod 4$일 때이다. 이런 $i$에 대하여 $i^4 \equiv 1 \pmod p$이고, $i$와 $i'$이 둘 다 이런 정수이면 $\mathbb{Z}_p \rtimes_i \mathbb{Z}_4 \cong \mathbb{Z}_p \rtimes_{i'} \mathbb{Z}_4$이다.
3. (서로 다른 군들) 아래 표의 군은 원소가 $4p$개이고, 아벨군인지와 위수가 $2$인 원소의 개수가 표와 같으며, 어느 둘도 서로 [[group-isomorphism|동형]]이 아니다. 마지막 줄은 $p \equiv 1 \pmod 4$일 때만 있고 $i$는 (2)의 정수이다.

   | 군 | 아벨 | 위수 $2$ |
   |---|---|---|
   | $\mathbb{Z}_{4p}$ | 예 | $1$ |
   | $\mathbb{Z}_2 \times \mathbb{Z}_{2p}$ | 예 | $3$ |
   | $D_{2p}$ | 아님 | $2p + 1$ |
   | $\mathbb{Z}_p \rtimes_{-1} \mathbb{Z}_4$ | 아님 | $1$ |
   | $\mathbb{Z}_p \rtimes_i \mathbb{Z}_4$ | 아님 | $p$ |

4. (분류) 원소가 $4p$개인 군은 모두 (3)의 표의 군 가운데 하나와 동형이고, 따라서 정확히 하나와 동형이다. 곧 원소가 $4p$개인 군을 동형인 것끼리 묶으면 $p \equiv 1 \pmod 4$이면 다섯 가지, $p \equiv 3 \pmod 4$이면 네 가지이다.
:::

:::english
Let $p \ge 5$ be a prime. Semidirect products, $\operatorname{Aut}$, the additive groups $\mathbb{Z}_n$, the groups $\mathbb{Z}_n \rtimes_r \mathbb{Z}_m$ of (1) of the examples of semidirect products, dihedral groups $D_n$, direct products $\mathbb{Z}_a \times \mathbb{Z}_b$, the number $n_p$ and congruences are those of the corresponding entries. The number of elements of order $2$ is as in the classification of groups of small order.

1. (A normal subgroup) If $G$ is a group with $4p$ elements, then $n_p = 1$, and the subgroup with $p$ elements is a normal subgroup of $G$.
2. (Integers whose square is $-1$) There is an integer $i$ with $i^2 \equiv -1 \pmod p$ if and only if $p \equiv 1 \pmod 4$. For such $i$ we have $i^4 \equiv 1 \pmod p$, and if $i$ and $i'$ are both such integers, then $\mathbb{Z}_p \rtimes_i \mathbb{Z}_4 \cong \mathbb{Z}_p \rtimes_{i'} \mathbb{Z}_4$.
3. (Different groups) The groups in the table have $4p$ elements. Whether they are abelian and the number of their elements of order $2$ are as in the table, and no two of them are isomorphic. The last row is present only if $p \equiv 1 \pmod 4$, and $i$ is an integer as in (2).

   | group | abelian | order $2$ |
   |---|---|---|
   | $\mathbb{Z}_{4p}$ | yes | $1$ |
   | $\mathbb{Z}_2 \times \mathbb{Z}_{2p}$ | yes | $3$ |
   | $D_{2p}$ | no | $2p + 1$ |
   | $\mathbb{Z}_p \rtimes_{-1} \mathbb{Z}_4$ | no | $1$ |
   | $\mathbb{Z}_p \rtimes_i \mathbb{Z}_4$ | no | $p$ |

4. (Classification) Every group with $4p$ elements is isomorphic to one of the groups in the table of (3), and hence to exactly one of them. So up to isomorphism there are five groups with $4p$ elements if $p \equiv 1 \pmod 4$, and four if $p \equiv 3 \pmod 4$.
:::

## 직관

원소가 $12$개인 군과 같은 길을 가지만 두 가지가 다릅니다. 하나는 쉬워집니다. $p \ge 5$이면 원소가 $p$개인 부분군은 언제나 정규이므로 $A_4$ 같은 예외가 없습니다. 다른 하나는 새로 생기는 군입니다. $\mathbb{Z}_3$의 자기동형은 그대로 두기와 뒤집기뿐이었지만, $\mathbb{Z}_p$에는 두 번 하면 뒤집기가 되는 자기동형이 있을 수 있습니다. 제곱해서 $-1$이 되는 수 $i$를 곱하는 것입니다. 법 $5$에서 $2$를 곱하면 $1 \to 2 \to 4 \to 3 \to 1$로 돌고, 두 번 곱하면 $4 = -1$을 곱한 것이 됩니다.

$\mathbb{Z}_4$가 이렇게 작용하려면 $U(p)$에 위수가 $4$인 원소가 있어야 하고, 그것이 $4 \mid p - 1$이라는 조건입니다. $i$ 대신 $-i$를 써도 되지만 두 수는 같은 부분군을 생성하므로 같은 군을 줍니다.

위수가 $2$인 원소는 $\mathbb{Z}_4$의 원소 $[2]$가 $\mathbb{Z}_p$에 어떻게 작용하는지를 보여 줍니다. $-1$을 곱하는 작용에서 $[2]$는 아무 일도 하지 않고, $i$를 곱하는 작용에서 $[2]$는 뒤집습니다. 뒤집는 원소는 $\mathbb{Z}_p$의 원소 하나하나와 짝이 되어 위수가 $2$인 원소를 $p$개 만듭니다.

## 증명

:::idea
정규인 실로우 $p$-부분군과 원소가 $4$개인 여부분군으로 나누어 $\mathbb{Z}_p \rtimes_\beta Q$로 옮긴다. $Q = \mathbb{Z}_4$이면 $r^4 \equiv 1$인 $r$을 세고, $Q = \mathbb{Z}_2 \times \mathbb{Z}_2$이면 앞 항목의 결과를 쓴다. 구별은 위수가 $2$인 원소의 개수로 한다.
:::

:::hint
$r^4 \equiv 1 \pmod p$이면 $r^2$은 법 $p$로 무엇이 될 수 있는가?
:::

:::hint
$\mathbb{Z}_p \rtimes_r \mathbb{Z}_4$에서 $([x], [j])$의 제곱을 계산하라. 둘째 성분이 $[0]$이 되려면 $j$는 짝수여야 한다.
:::

:::proof
[[automorphism-group-of-cyclic-groups|순환군의 자기동형군]]의 (1)과 (4)의 (i)에 의해 [[group-of-units-modulo-n|법 p의 단원군]] $U(p)$는 원소가 $p - 1$개인 [[cyclic-subgroup|순환군]]이다. $p$는 홀수이므로 $2 \mid p - 1$이다. [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (4)에 의해 $U(p)$에서 제곱이 $[1]$인 원소는 정확히 $2$개이고, $[1] \ne [-1]$이므로 그것은 $[1]$과 $[-1]$이다. 이것을 (★)이라 하자.

**(1)** [[third-sylow-theorem|실로우 제3 정리]]에 의해 $n_p$는 $4$를 나누고 $n_p \equiv 1 \pmod p$이다. $n_p$가 $2$나 $4$이면 $p$가 $1$이나 $3$을 나누게 되어 $p \ge 5$와 어긋난다. 따라서 $n_p = 1$이고, 같은 정리의 (3)에 의해 그 부분군은 정규부분군이다.

**(2)** $i^2 \equiv -1 \pmod p$이면 $i^4 \equiv 1 \pmod p$이다. $p \nmid i$이므로 $[i] \in U(p)$이고, $[i]^4 = [1]$, $[i]^2 = [-1] \ne [1]$이므로 [[order-of-an-element|원소의 위수]]의 (2)에 의해 $\operatorname{ord}([i])$는 $4$를 나누고 $2$를 나누지 않아 $4$이다. [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)에 의해 $4 \mid p - 1$이다. 거꾸로 $4 \mid p - 1$이면 유한 순환군의 부분군의 (2)에 의해 원소가 $4$개인 $U(p)$의 부분군 $C$가 있고 $C$는 순환군이다. 그 생성원 $[i]$에 대하여 $[i]^2$은 $[1]$이 아니고 제곱이 $[1]$이므로 (★)에 의해 $[-1]$이다.

$i$와 $i'$이 둘 다 이런 정수이면 $\langle [i] \rangle$과 $\langle [i'] \rangle$은 원소가 $4$개이므로 유한 순환군의 부분군의 (2)에 의해 같다. 반직곱의 예의 (1)에 의해 $\alpha_i([j])$는 $[i]^j$을 곱하는 함수이므로 $\alpha_i(\mathbb{Z}_4) = \alpha_{i'}(\mathbb{Z}_4)$이고, [[isomorphism-of-semidirect-products|반직곱의 동형 판정]]의 (3)에 의해 두 반직곱은 동형이다.

**(3)** 원소의 개수는 직곱의 (3), 이면체군의 (4), 반직곱의 예의 (1)의 (i)에서 나온다. 앞의 둘은 아벨군이다. $D_{2p}$는 이면체군의 (7)에 의해, 뒤의 둘은 $-1 \not\equiv 1$, $i \not\equiv 1 \pmod p$이므로 반직곱의 예의 (1)의 (i)에 의해 아벨군이 아니다($i \equiv 1$이면 $i^2 \equiv 1 \not\equiv -1$이다).

위수가 $2$인 원소를 센다. 위수가 작은 군의 분류의 (1)에 의해 이것은 제곱이 항등원이고 항등원이 아닌 원소이다. $\mathbb{Z}_{4p}$와 $\mathbb{Z}_{2p}$에서 $x + x = 0$인 원소는 유한 순환군의 부분군의 (4)에 의해 $2$개씩이므로, 앞의 두 줄은 $2 - 1 = 1$과 $2 \cdot 2 - 1 = 3$이다. $D_{2p}$는 이면체군의 (6)에 의해 $2p + 1$이다. $\mathbb{Z}_p \rtimes_r \mathbb{Z}_4$($r = -1$이거나 $r = i$)에서 $0 \le j \le 3$이면
$$([x], [j])^2 = ([(1 + r^j)x], [2j])$$
이므로 제곱이 항등원이면 $j = 0$이거나 $j = 2$이다. $j = 0$이면 $p \mid 2x$이므로 $[x] = [0]$이고 항등원이다. $j = 2$이면 조건은 $(1 + r^2)x \equiv 0 \pmod p$이다. $r = -1$이면 $2x \equiv 0$이므로 $[x] = [0]$ 하나이고, $r = i$이면 $1 + i^2 \equiv 0$이므로 $p$개의 $[x]$가 모두 된다. 따라서 개수는 $1$과 $p$이다.

아벨군인 두 줄의 개수 $1$, $3$은 다르고, 아벨군이 아닌 줄의 개수 $2p + 1$, $1$, $p$도 서로 다르다. 군의 동형의 (3)의 (i)과 위수가 작은 군의 분류의 (1)에 의해 어느 둘도 동형이 아니다.

**(4)** $|G| = 4p$라 하자. (1)의 정규부분군을 $N$, [[first-sylow-theorem|실로우 제1 정리]]의 (3)에 의해 있는 원소가 $4$개인 부분군을 $Q$라 하자. $\gcd(p, 4) = 1$이므로 [[internal-semidirect-product|여부분군과 내부 반직곱]]의 (4)의 (ii)에 의해 $Q$는 $N$의 여부분군이다. $N \cong \mathbb{Z}_p$이고, [[groups-of-order-p-squared-classification|위수 p²인 군의 분류]]의 (1)에 의해 $Q$는 $\mathbb{Z}_4$나 $\mathbb{Z}_2 \times \mathbb{Z}_2$와 동형이다. [[nonabelian-groups-of-order-pq|위수 pq인 아벨군이 아닌 군]]의 (1)에 의해 [[group-homomorphism|준동형]] $\beta$가 있어 다음 두 경우 가운데 하나이다.

- *$G \cong \mathbb{Z}_p \rtimes_\beta \mathbb{Z}_4$.* 반직곱의 예의 (1)의 (ii)에 의해 $\beta = \alpha_r$이고 $r^4 \equiv 1 \pmod p$인 정수 $r$이 있다. $[r^2]$의 제곱이 $[1]$이므로 (★)에 의해 $r^2 \equiv 1$이거나 $r^2 \equiv -1$이다. $r^2 \equiv 1$이면 다시 (★)에 의해 $r \equiv 1$이거나 $r \equiv -1$이다. $r \equiv 1$이면 $G \cong \mathbb{Z}_p \times \mathbb{Z}_4 \cong \mathbb{Z}_{4p}$이고([[direct-product-of-cyclic-groups|순환군의 직곱]]의 (3)), $r \equiv -1$이면 $G \cong \mathbb{Z}_p \rtimes_{-1} \mathbb{Z}_4$이다. $r^2 \equiv -1$이면 (2)에 의해 $p \equiv 1 \pmod 4$이고 $G \cong \mathbb{Z}_p \rtimes_i \mathbb{Z}_4$이다.
- *$G \cong \mathbb{Z}_p \rtimes_\beta (\mathbb{Z}_2 \times \mathbb{Z}_2)$.* $\beta$가 자명하면 직곱의 (6), (9)와 순환군의 직곱의 (3)에 의해 $G \cong \mathbb{Z}_2 \times (\mathbb{Z}_2 \times \mathbb{Z}_p) \cong \mathbb{Z}_2 \times \mathbb{Z}_{2p}$이다. 자명하지 않으면 [[groups-of-order-12|원소가 12개인 군]]의 (1)에 의해 $G \cong D_{2p}$이다.

$p$는 $5$ 이상인 소수이므로 홀수이고 $p \equiv 1$이거나 $p \equiv 3 \pmod 4$이다. (3)의 표의 줄 수가 가짓수이다.
:::

## 예시와 반례

:::example[원소가 $20$개인 군]
$p = 5$이고 $2^2 = 4 \equiv -1 \pmod 5$이므로 $i = 2$로 잡을 수 있습니다. 다섯 군은 $\mathbb{Z}_{20}$, $\mathbb{Z}_2 \times \mathbb{Z}_{10}$, $D_{10}$, $\mathbb{Z}_5 \rtimes_{-1} \mathbb{Z}_4$, $\mathbb{Z}_5 \rtimes_2 \mathbb{Z}_4$이고 위수가 $2$인 원소는 차례로 $1$, $3$, $11$, $1$, $5$개입니다. 마지막 군은 반직곱의 예의 (6)에서 $n = 5$, $C = U(5)$로 둔 군, 곧 $\mathbb{Z}_5$ 위의 함수 가운데 각 $x$에 $Px + K$($P \ne [0]$)를 대응시키는 것 전체와 동형입니다. 그 군도 원소가 $20$개이고 비아벨군이며, 위수가 $2$인 원소는 $P = [-1]$인 다섯 함수입니다.
:::

:::example[원소가 $28$개인 군과 $52$개인 군]
$7 \equiv 3 \pmod 4$이므로 원소가 $28$개인 군은 $\mathbb{Z}_{28}$, $\mathbb{Z}_2 \times \mathbb{Z}_{14}$, $D_{14}$, $\mathbb{Z}_7 \rtimes_{-1} \mathbb{Z}_4$의 네 가지입니다. $13 \equiv 1 \pmod 4$이고 $5^2 = 25 \equiv -1 \pmod{13}$이므로 원소가 $52$개인 군은 다섯 가지이고 마지막 군은 $\mathbb{Z}_{13} \rtimes_5 \mathbb{Z}_4$입니다.
:::

:::counterexample[$p = 3$]
$p = 3$이면 (1)이 거짓입니다. $A_4$에는 원소가 $3$개인 부분군이 넷 있습니다. $n_3 = 4 \equiv 1 \pmod 3$이 허용되기 때문입니다. 원소가 $12$개인 군이 다섯 가지인 것은 $3 \equiv 3 \pmod 4$인 네 가지에 $A_4$가 더해진 결과입니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_5 \rtimes_2 \mathbb{Z}_4$에 위수가 $4$인 원소는 몇 개인가?]
$10$개입니다. $([x], [1])$과 $([x], [3])$의 꼴은 모두 $10$개이고, 제곱의 둘째 성분이 $[2]$이므로 위수가 $1$도 $2$도 아닙니다. 네제곱은 $([(1 + 2 + 4 + 8)x], [0])$이나 $([(1 + 3 + 9 + 27)x], [0])$이고($2^3 \equiv 3 \pmod 5$) $15$와 $40$은 $5$의 배수이므로 항등원입니다. 나머지 원소는 항등원, 위수가 $2$인 것 $5$개, 위수가 $5$인 것 $4$개이고 $1 + 5 + 4 + 10 = 20$입니다.
:::

:::check[원소가 $44$개인 군에서 원소가 $4$개인 부분군이 순환군이고 아벨군이 아니면 어떤 군인가?]
$\mathbb{Z}_{11} \rtimes_{-1} \mathbb{Z}_4$입니다. (4)의 증명에서 원소가 $4$개인 부분군이 순환군인 경우는 $\mathbb{Z}_{11} \rtimes_r \mathbb{Z}_4$이고, $11 \equiv 3 \pmod 4$이므로 $r^2 \equiv -1$인 $r$은 없습니다. 아벨군이 아니므로 $r \equiv 1$도 아닙니다.
:::
