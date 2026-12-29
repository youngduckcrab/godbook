---
title: 원소가 12개인 군
title_en: Groups with 12 Elements
aliases: [위수 12인 군의 분류, 원소가 12개인 군의 분류, groups of order 12, classification of groups of order 12]
kind: theorem
field: group-theory
msc: ["20D20", "20E22"]
level: undergrad
summary: 원소가 12개인 군은 동형인 것끼리 묶으면 정확히 다섯 가지이다. 아벨군이 둘이고, 아벨군이 아닌 것은 이면체군, 교대군, 원소가 3개인 순환군과 4개인 순환군의 반직곱 셋이다. 원소가 3개인 부분군이 정규가 아니면 군은 교대군과 동형이다. 아벨군인지와 위수가 2인 원소의 개수로 다섯을 가려낸다.
requires: [prime-number, group, group-isomorphism, group-homomorphism, homomorphism-kernel-and-image, first-isomorphism-theorem, automorphism-group-of-a-group, automorphism-group-of-cyclic-groups, semidirect-product, internal-semidirect-product, isomorphism-of-semidirect-products, semidirect-product-examples, nonabelian-groups-of-order-pq, elementary-abelian-group, characteristic-subgroup, index-two-subgroup-is-normal, dihedral-group, alternating-group, a4-has-no-subgroup-of-order-6, cycle-type-of-a-permutation, core-of-a-subgroup, normal-subgroup, subgroup-examples, sylow-subgroup, first-sylow-theorem, third-sylow-theorem, lagrange-theorem, order-divides-group-order, order-of-an-element, cyclic-subgroup, subgroups-of-finite-cyclic-group, groups-of-order-p-squared-classification, groups-of-small-order, number-groups, external-direct-product, direct-product-of-cyclic-groups, direct-product-examples, group-of-units-modulo-n, field, matrix-product-over-a-ring, invertible-matrix-over-a-domain]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "15.5절 A Project, Table 15.21 (p.189); 9.4절 Exercises, 연습문제 19 (p.122), 21 (p.123); 6.2절 Lagrange's Theorem, Proposition 6.15 (p.76–77)"
    checked: original
    note: "출처의 표에서 12의 칸이 5이고, 다섯 군을 찾는 일은 과제로 남긴다((4)). 연습문제 19는 S₃ × Z₂ 와 D₆ 이 동형임을 보이는 문제이고, 21은 원소의 개수가 6의 배수인 비아벨군에 원소가 6개인 부분군이 늘 있는지를 묻는다(확인 질문 '원소가 $12$개이고 원소가 $6$개인 부분군이 없는 군은 무엇인가?'). Proposition 6.15 는 A₄ 에 원소가 6개인 부분군이 없다는 것으로, 같은 확인 질문의 답에 쓰는 사실이다."
  - ref: macdonald-modern-algebra
    loc: "Simple Groups 절의 소절 Keeping it Simple (subsec-simple), 예 'No Simple Groups of Order 12 (Counting Elements)' (ex-no-order-12-simple), source/main.ptx:8226–8258"
    checked: original
    note: "출처의 예는 원소가 12개인 군에 원소가 3개나 4개인 정규부분군이 있음을 원소를 세어 보인다. (2)는 원소가 3개인 부분군이 정규가 아닌 경우에 군이 A₄ 와 동형임을 잉여류 위의 작용으로 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
반직곱은 [[semidirect-product|반직곱]], $\operatorname{Aut}$는 [[automorphism-group-of-a-group|군의 자기동형군]], $\mathbb{Z}_n$은 [[number-groups|덧셈군]], $\mathbb{Z}_n \rtimes_r \mathbb{Z}_m$은 [[semidirect-product-examples|반직곱의 예]]의 (1)의 군이다. $D_n$은 [[dihedral-group|이면체군]], $A_4$는 [[alternating-group|교대군]], $\operatorname{Syl}_p(G)$와 $n_p$는 [[sylow-subgroup|실로우 p-부분군]], $\mathbb{Z}_a \times \mathbb{Z}_b$는 [[external-direct-product|두 군의 직곱]]의 것이다. 위수가 $2$인 원소의 개수는 [[groups-of-small-order|위수가 작은 군의 분류]]의 뜻이다.

1. ($\mathbb{Z}_2 \times \mathbb{Z}_2$가 작용하는 반직곱) $p$가 홀수인 [[prime-number|소수]]이고 $\beta : \mathbb{Z}_2 \times \mathbb{Z}_2 \to \operatorname{Aut}(\mathbb{Z}_p)$가 자명하지 않은 [[group-homomorphism|준동형]]이면 $\mathbb{Z}_p \rtimes_\beta (\mathbb{Z}_2 \times \mathbb{Z}_2) \cong D_{2p}$이다.
2. (원소가 $3$개인 부분군) $G$가 원소가 $12$개인 [[group|군]]이면 $n_3$은 $1$이나 $4$이다. $n_3 = 4$이면 $G \cong A_4$이다.
3. (서로 다른 다섯 군) 아래 표의 다섯 군은 원소가 $12$개이고, 아벨군인지와 위수가 $2$인 원소의 개수가 표와 같으며, 어느 둘도 서로 [[group-isomorphism|동형]]이 아니다.

   | 군 | 아벨 | 위수 $2$ |
   |---|---|---|
   | $\mathbb{Z}_{12}$ | 예 | $1$ |
   | $\mathbb{Z}_2 \times \mathbb{Z}_6$ | 예 | $3$ |
   | $D_6$ | 아님 | $7$ |
   | $A_4$ | 아님 | $3$ |
   | $\mathbb{Z}_3 \rtimes_{-1} \mathbb{Z}_4$ | 아님 | $1$ |

4. (분류) 원소가 $12$개인 군은 모두 (3)의 다섯 군 가운데 하나와 동형이다. 따라서 (3)에 의해 정확히 하나와 동형이다.
:::

:::english
Semidirect products, $\operatorname{Aut}$, the additive groups $\mathbb{Z}_n$, the groups $\mathbb{Z}_n \rtimes_r \mathbb{Z}_m$ of (1) of the examples of semidirect products, the dihedral groups $D_n$, the alternating group $A_4$, $\operatorname{Syl}_p(G)$ and $n_p$, and direct products $\mathbb{Z}_a \times \mathbb{Z}_b$ are those of the corresponding entries. The number of elements of order $2$ is as in the classification of groups of small order.

1. (Semidirect products with $\mathbb{Z}_2 \times \mathbb{Z}_2$ acting) If $p$ is an odd prime and $\beta : \mathbb{Z}_2 \times \mathbb{Z}_2 \to \operatorname{Aut}(\mathbb{Z}_p)$ is a nontrivial homomorphism, then $\mathbb{Z}_p \rtimes_\beta (\mathbb{Z}_2 \times \mathbb{Z}_2) \cong D_{2p}$.
2. (Subgroups with $3$ elements) If $G$ is a group with $12$ elements, then $n_3$ is $1$ or $4$. If $n_3 = 4$, then $G \cong A_4$.
3. (Five different groups) The five groups in the table have $12$ elements. Whether they are abelian and the number of their elements of order $2$ are as in the table, and no two of them are isomorphic.

   | group | abelian | order $2$ |
   |---|---|---|
   | $\mathbb{Z}_{12}$ | yes | $1$ |
   | $\mathbb{Z}_2 \times \mathbb{Z}_6$ | yes | $3$ |
   | $D_6$ | no | $7$ |
   | $A_4$ | no | $3$ |
   | $\mathbb{Z}_3 \rtimes_{-1} \mathbb{Z}_4$ | no | $1$ |

4. (Classification) Every group with $12$ elements is isomorphic to one of the five groups in (3). Hence by (3) it is isomorphic to exactly one of them.
:::

## 직관

$12 = 3 \cdot 4$이므로 원소가 $3$개인 부분군과 $4$개인 부분군이 있고, 둘은 항등원에서만 만납니다. 원소가 $3$개인 쪽이 정규이면 군은 $\mathbb{Z}_3$과 원소가 $4$개인 군의 반직곱입니다. $\mathbb{Z}_3$에는 자기동형이 둘뿐입니다. 그대로 두거나 뒤집는 것입니다. 원소가 $4$개인 군도 $\mathbb{Z}_4$와 $\mathbb{Z}_2 \times \mathbb{Z}_2$ 둘뿐이므로, 작용하지 않는 경우와 뒤집는 경우를 각각 따지면 네 가지가 나옵니다.

원소가 $3$개인 쪽이 정규가 아니면 켤레가 넷 생깁니다. 이때 군은 그 부분군의 잉여류 네 개를 섞고, 이 섞기만으로 군의 원소가 모두 구별됩니다. 곧 군이 $S_4$ 안에 들어가고, 그 안에서 원소가 $12$개인 자리는 $A_4$뿐입니다.

위수가 $2$인 원소의 개수만 보면 $\mathbb{Z}_2 \times \mathbb{Z}_6$과 $A_4$가 둘 다 $3$이고 $\mathbb{Z}_{12}$와 $\mathbb{Z}_3 \rtimes_{-1} \mathbb{Z}_4$가 둘 다 $1$입니다. 그래서 아벨군인지도 함께 봅니다.

## 증명

:::idea
실로우 $3$-부분군이 정규인지에 따라 나눈다. 정규이면 $\mathbb{Z}_3 \rtimes_\beta Q$로 옮겨 준동형 $\beta$를 모두 찾고, 아니면 $S_4$의 지표가 $2$인 부분군으로 옮긴다. 다섯 군을 구별하는 것은 위수가 $2$인 원소의 개수이다.
:::

:::hint
$\mathbb{Z}_2 \times \mathbb{Z}_2$에서 $\operatorname{Aut}(\mathbb{Z}_3)$으로 가는 자명하지 않은 준동형의 핵은 원소가 몇 개인가? 핵이 다른 두 준동형은 $\mathbb{Z}_2 \times \mathbb{Z}_2$의 자기동형으로 서로 옮겨지는가?
:::

:::hint
$S_4$의 지표가 $2$인 부분군은 모든 원소의 제곱을 품는다. 길이가 $3$인 순환치환은 어떤 원소의 제곱인가?
:::

:::proof
**(1)** $V = \mathbb{Z}_2 \times \mathbb{Z}_2$라 하자. [[automorphism-group-of-cyclic-groups|순환군의 자기동형군]]의 (4)의 (ii)에 의해 $\operatorname{Aut}(\mathbb{Z}_p)$에서 위수가 $2$인 원소는 각 $x$에 $-x$를 대응시키는 $\lambda$ 하나뿐이다. 모든 $h \in V$에서 $h + h = 0$이므로 $\beta(h) \circ \beta(h)$는 항등함수이고, $\beta(h)$는 항등함수이거나 $\lambda$이다. $\beta$는 자명하지 않으므로 그 상은 원소가 $2$개이고, [[first-isomorphism-theorem|제1 동형 정리]]의 (1)과 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 [[homomorphism-kernel-and-image|핵]] $\operatorname{Ker} \beta$는 원소가 $2$개이다.

*자명하지 않은 두 준동형.* $\beta'$도 자명하지 않은 준동형 $V \to \operatorname{Aut}(\mathbb{Z}_p)$라 하고 $\operatorname{Ker} \beta = \{0, u\}$, $\operatorname{Ker} \beta' = \{0, u'\}$이라 하자. $V$는 아벨군이고 모든 원소 $h$에서 $h + h = 0$이므로 [[elementary-abelian-group|기본 아벨 2-군]]이고, 그 항목의 (7)에 의해 $\psi(u) = u'$인 $\psi \in \operatorname{Aut}(V)$가 있다. $\beta' \circ \psi$의 핵은 $\{0, u\}$이고 핵 밖에서 값은 $\lambda$이므로 $\beta' \circ \psi = \beta$이다. [[isomorphism-of-semidirect-products|반직곱의 동형 판정]]의 (2)의 (i)에 의해 $\mathbb{Z}_p \rtimes_\beta V \cong \mathbb{Z}_p \rtimes_{\beta'} V$이다.

*$D_{2p}$도 이 꼴이다.* 이면체군의 (4)와 [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (3)에 의해 $\langle r \rangle$은 $D_{2p}$의 정규부분군이다. 이면체군의 (5)에 의해 $N = \langle r^2 \rangle$은 원소가 $p$개이고, [[characteristic-subgroup|특성부분군]]의 (5)의 (ii)와 (3)의 (i)에 의해 $N$은 $D_{2p}$의 정규부분군이다. $r^{2p} = e$이므로 이면체군의 (3)에 의해 $Q = \{e, r^p, s, r^p s\}$는 곱에 닫혀 있고 모든 원소가 자기 자신의 역원이다. 따라서 $Q$는 원소가 $4$개인 부분군이고 [[order-of-an-element|위수]]가 $4$인 원소가 없으므로 [[groups-of-order-p-squared-classification|위수 p²인 군의 분류]]의 (1)에 의해 $Q \cong V$이다. $|N| \cdot |Q| = 4p = |D_{2p}|$이고 $\gcd(p, 4) = 1$이므로 [[internal-semidirect-product|여부분군과 내부 반직곱]]의 (4)의 (ii)에 의해 $Q$는 $N$의 여부분군이다. [[nonabelian-groups-of-order-pq|위수 pq인 아벨군이 아닌 군]]의 (1)에 의해 $D_{2p} \cong \mathbb{Z}_p \rtimes_\gamma V$인 준동형 $\gamma$가 있다. $D_{2p}$는 아벨군이 아니므로 반직곱의 (6)에 의해 $\gamma$는 자명하지 않다. 앞 문단에 의해 $\mathbb{Z}_p \rtimes_\beta V \cong \mathbb{Z}_p \rtimes_\gamma V \cong D_{2p}$이다.

**(2)** [[third-sylow-theorem|실로우 제3 정리]]에 의해 $n_3$은 $4$를 나누고 $n_3 \equiv 1 \pmod 3$이므로 $1$이나 $4$이다. $n_3 = 4$라 하고 $P \in \operatorname{Syl}_3(G)$를 잡자. $|P| = 3$이다. 같은 정리의 (3)에 의해 $P$는 $G$의 [[normal-subgroup|정규부분군]]이 아니다. $K$를 $P$에 들어 있는 $G$의 정규부분군 가운데 가장 큰 것이라 하자([[core-of-a-subgroup|부분군에 들어 있는 가장 큰 정규부분군]]의 (1)). $|K|$는 $3$을 나누고 $K \ne P$이므로 $K = \{e\}$이다. $[G : P] = 4$이므로 그 항목의 (2)에 의해 $G$는 원소가 $4$개인 집합 $G/P$ 위의 대칭군의 부분군과 동형이고, [[cycle-type-of-a-permutation|순환형]]의 (3)의 (i)에 의해 $S_4$의 원소가 $12$개인 부분군 $H$와 동형이다. $|S_4| = 24$이므로 $[S_4 : H] = 2$이다.

$\sigma \in S_4$가 길이 $3$인 순환치환이면 $\sigma^3$은 항등치환이므로 $\sigma = \sigma^4 = (\sigma^2)^2$이고, [[a4-has-no-subgroup-of-order-6|A₄ 에는 원소가 6개인 부분군이 없다]]의 (1)에 의해 $\sigma \in H$이다. 따라서 $H$는 교대군의 (5), (8)의 집합 $C$를 포함하고, $H \cap A_4$는 $C$와 항등치환을 포함하므로 원소가 $9$개 이상이다. $H \cap A_4$는 $A_4$의 부분군이므로([[subgroup-examples|부분군의 예와 교집합]]의 (4)) 그 원소의 개수는 $12$를 나누고, 따라서 $12$이다. 그러므로 $H = A_4$이다.

**(3)** 원소의 개수가 $12$라는 것은 직곱의 (3), 이면체군의 (4), 교대군의 (5), 반직곱의 예의 (5)이다. 앞의 둘은 아벨군이고, 뒤의 셋은 아벨군이 아니다(이면체군의 (7), 반직곱의 예의 (4)의 (ii)와 반직곱의 (6), 반직곱의 예의 (5)). 위수가 $2$인 원소의 개수는 뒤의 세 군에서는 반직곱의 예의 (5)이다. 앞의 둘에서는 위수가 작은 군의 분류의 (1)에 따라 $x + x = 0$이고 $x \ne 0$인 $x$를 센다. $\mathbb{Z}_{12}$에서 $x + x = 0$인 원소는 [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (4)에 의해 $2$개이고, $\mathbb{Z}_2 \times \mathbb{Z}_6$에서는 성분마다 $2$개이므로 $4$개이다. 따라서 개수는 $1$과 $3$이다. 표의 두 칸이 모두 같은 두 줄은 없으므로 군의 동형의 (3)의 (i)과 위수가 작은 군의 분류의 (1)에 의해 어느 둘도 동형이 아니다.

**(4)** $G$가 원소가 $12$개인 군이라 하자. $n_3 = 4$이면 (2)에 의해 $G \cong A_4$이다. $n_3 = 1$이라 하자. 원소가 $3$개인 부분군 $N$은 실로우 제3 정리의 (3)에 의해 정규부분군이고, [[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)에 의해 [[cyclic-subgroup|순환군]]이다. [[first-sylow-theorem|실로우 제1 정리]]의 (3)에 의해 원소가 $4$개인 부분군 $Q$가 있고, 여부분군과 내부 반직곱의 (4)의 (ii)에 의해 $Q$는 $N$의 여부분군이다. 위수 $p^2$인 군의 분류의 (1)에 의해 $Q$는 $\mathbb{Z}_4$나 $\mathbb{Z}_2 \times \mathbb{Z}_2$와 동형이다. 위수 $pq$인 아벨군이 아닌 군의 (1)에 의해 다음 두 경우로 나뉜다.

- *$G \cong \mathbb{Z}_3 \rtimes_\beta \mathbb{Z}_4$.* 반직곱의 예의 (1)에 의해 $\beta = \alpha_r$이고 $\gcd(r, 3) = 1$이므로 $r \equiv 1$이거나 $r \equiv -1 \pmod 3$이다. $r \equiv 1$이면 $G \cong \mathbb{Z}_3 \times \mathbb{Z}_4 \cong \mathbb{Z}_{12}$이고([[direct-product-of-cyclic-groups|순환군의 직곱]]의 (3)), $r \equiv -1$이면 $G \cong \mathbb{Z}_3 \rtimes_{-1} \mathbb{Z}_4$이다.
- *$G \cong \mathbb{Z}_3 \rtimes_\beta (\mathbb{Z}_2 \times \mathbb{Z}_2)$.* $\beta$가 자명하면 직곱의 (6), (9)와 순환군의 직곱의 (3)에 의해
  $$\begin{aligned} G &\cong \mathbb{Z}_3 \times (\mathbb{Z}_2 \times \mathbb{Z}_2) \\ &\cong \mathbb{Z}_2 \times (\mathbb{Z}_2 \times \mathbb{Z}_3) \\ &\cong \mathbb{Z}_2 \times \mathbb{Z}_6 \end{aligned}$$
  이다. 자명하지 않으면 $p = 3$인 (1)에 의해 $G \cong D_6$이다.
:::

## 예시와 반례

:::example[법 $3$의 위삼각행렬]
원소가 $3$개인 [[field|체]] $\mathbb{Z}_3$ 위의 행렬 $\begin{pmatrix} a & b \\ 0 & d \end{pmatrix}$ 가운데 $a, d \ne 0$인 것 전체는 [[invertible-matrix-over-a-domain|GLₙ]]의 $GL_2(\mathbb{Z}_3)$의 부분군이고 원소가 $2 \cdot 3 \cdot 2 = 12$개입니다. [[matrix-product-over-a-ring|행렬의 곱]]을 계산하면 제곱은 $\begin{pmatrix} a^2 & b(a + d) \\ 0 & d^2 \end{pmatrix}$이고 $a^2 = d^2 = 1$입니다. 따라서 제곱이 단위행렬인 것은 $b(a + d) = 0$일 때입니다. $a = d$이면 $a + d \ne 0$이므로 $b = 0$이고 단위행렬과 $-I_2$ 둘이 나옵니다. $a = -d$이면 $b$가 아무 값이어도 되므로 $2 \cdot 3 = 6$개입니다. 단위행렬을 빼면 위수가 $2$인 원소가 $7$개이므로 (3)과 (4)에 의해 이 군은 $D_6$과 동형입니다.
:::

:::example[$D_6$과 직곱]
$D_3 \times \mathbb{Z}_2$도 원소가 $12$개인 비아벨군입니다. [[direct-product-examples|직곱의 예]]의 (5)에 의해 이것은 $D_6$과 동형이므로 목록에 새 군을 더하지 않습니다.
:::

:::counterexample[위수가 $2$인 원소의 개수만으로 가리기]
$\mathbb{Z}_2 \times \mathbb{Z}_6$과 $A_4$는 둘 다 원소가 $12$개이고 위수가 $2$인 원소가 $3$개입니다. 하지만 하나는 아벨군이고 하나는 아니므로 동형이 아닙니다. $\mathbb{Z}_{12}$와 $\mathbb{Z}_3 \rtimes_{-1} \mathbb{Z}_4$도 위수가 $2$인 원소가 하나씩이지만 동형이 아닙니다.
:::

## 확인 질문

:::check[$U(13)$과 $U(21)$은 원소가 $12$개이다. 각각 다섯 군 가운데 어느 것과 동형인가?]
[[group-of-units-modulo-n|법 n의 단원군]]은 아벨군이므로 둘 다 $\mathbb{Z}_{12}$나 $\mathbb{Z}_2 \times \mathbb{Z}_6$입니다. 제곱해서 $1$이 되는 원소를 셉니다. 법 $13$에서는 $1$과 $12$뿐이므로 위수가 $2$인 원소가 하나이고 $U(13) \cong \mathbb{Z}_{12}$입니다. 법 $21$에서는 $1$, $8$, $13$, $20$의 네 개이므로($64 = 3 \cdot 21 + 1$, $169 = 8 \cdot 21 + 1$) 위수가 $2$인 원소가 셋이고 $U(21) \cong \mathbb{Z}_2 \times \mathbb{Z}_6$입니다.
:::

:::check[원소가 $12$개이고 원소가 $6$개인 부분군이 없는 군은 무엇인가?]
$A_4$뿐입니다. [[a4-has-no-subgroup-of-order-6|A₄ 에는 원소가 6개인 부분군이 없다]]의 (2)에 의해 $A_4$에는 그런 부분군이 없습니다. 나머지 넷에는 있습니다. $\mathbb{Z}_{12}$에서는 짝수의 류들, $\mathbb{Z}_2 \times \mathbb{Z}_6$에서는 $\{[0]\} \times \mathbb{Z}_6$, $D_6$에서는 $\langle r \rangle$, $\mathbb{Z}_3 \rtimes_{-1} \mathbb{Z}_4$에서는 둘째 성분이 $[0]$이나 $[2]$인 원소들입니다.
:::
