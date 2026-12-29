---
title: 원소가 2p²개인 군
title_en: Groups with 2p² Elements
aliases: [위수 2p²인 군의 분류, 원소가 18개인 군, 원소가 50개인 군, 지표가 2인 아벨 정규부분군, 뒤집는 작용의 반직곱, groups of order 2p^2, groups of order 18, generalized dihedral group]
kind: theorem
field: group-theory
msc: ["20D20", "20E22", "20K01"]
level: undergrad
summary: 원소의 개수가 홀수인 유한 아벨군에서 두 번 하면 제자리인 자기동형은 군을 고정되는 부분과 뒤집히는 부분의 직곱으로 나눈다. 이것으로 원소가 홀수 개이고 지표가 2 인 아벨 정규부분군을 갖는 군의 꼴을 모두 적고, p 가 홀수인 소수일 때 원소가 2p² 개인 군이 정확히 다섯 가지임을 보인다.
requires: [prime-number, group, subgroup, normal-subgroup, group-isomorphism, group-homomorphism, automorphism-group-of-a-group, semidirect-product, internal-semidirect-product, isomorphism-of-semidirect-products, semidirect-product-examples, internal-direct-product, external-direct-product, direct-product-of-cyclic-groups, dihedral-group, index-two-subgroup-is-normal, first-sylow-theorem, cauchy-theorem, group-of-order-p-squared, groups-of-order-p-squared-classification, order-divides-group-order, order-of-an-element, order-of-a-power, cyclic-subgroup, subgroups-of-finite-cyclic-group, classification-of-cyclic-groups, lagrange-theorem, laws-of-exponents, groups-of-small-order, number-groups, prime-power-divisors, symmetric-group, alternating-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "15.5절 A Project, Table 15.21 (p.189); 9.4절 Exercises, 연습문제 55 (p.124)"
    checked: original
    note: "출처의 표에서 50의 칸이 5이고 18의 칸은 물음표이다((5)에서 p = 5, 3). 연습문제 55는 원소가 2p개인 군을 위수 p 와 2인 원소의 관계로 분류한다. (3)을 원소가 p개인 순환군에 쓰면 그 두 경우가 나온다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
반직곱은 [[semidirect-product|반직곱]], $\operatorname{Aut}$는 [[automorphism-group-of-a-group|군의 자기동형군]], $\mathbb{Z}_n$은 [[number-groups|덧셈군]], $D_n$은 [[dihedral-group|이면체군]], $G \times H$는 [[external-direct-product|두 군의 직곱]], 내부 직곱은 [[internal-direct-product|내부 직곱]]의 것이다. 위수가 $2$인 원소의 개수는 [[groups-of-small-order|위수가 작은 군의 분류]]의 뜻이다.

1. (두 번 하면 제자리인 자기동형) $A$가 유한 아벨군이고 $|A|$가 홀수이며, $T \in \operatorname{Aut}(A)$이고 $T \circ T$가 항등함수라 하자. 그러면
   $$\begin{aligned} A_+ &= \{x \in A : T(x) = x\}, \\ A_- &= \{x \in A : T(x) = x^{-1}\} \end{aligned}$$
   은 $A$의 [[subgroup|부분군]]이고, $A$는 $A_+$와 $A_-$의 내부 직곱이다.
2. (뒤집는 작용) $B$가 아벨군이면, $[1]$에서의 값이 각 $x \in B$에 $x^{-1}$을 대응시키는 함수인 [[group-homomorphism|준동형]] $\mathbb{Z}_2 \to \operatorname{Aut}(B)$가 정확히 하나 있다. 이것으로 정한 반직곱을 $B \rtimes_{-1} \mathbb{Z}_2$로 쓴다. $B = \mathbb{Z}_n$이면 이것은 [[semidirect-product-examples|반직곱의 예]]의 (1)의 $\mathbb{Z}_n \rtimes_{-1} \mathbb{Z}_2$이다.
   - (i) $B'$도 아벨군이고 $B \cong B'$이면 $B \rtimes_{-1} \mathbb{Z}_2 \cong B' \rtimes_{-1} \mathbb{Z}_2$이다.
   - (ii) $B$가 유한군이고 $|B|$가 홀수이면 $B \rtimes_{-1} \mathbb{Z}_2$에서 위수가 $2$인 원소는 정확히 $|B|$개이다.
3. (지표가 $2$인 아벨 부분군) $G$가 유한 [[group|군]]이고 $A$가 $G$의 아벨 부분군이며 $[G : A] = 2$이고 $|A|$가 홀수라 하자. 그러면 $A$의 부분군 $A_+$, $A_-$가 있어 $A$는 이 둘의 내부 직곱이고
   $$G \cong A_+ \times (A_- \rtimes_{-1} \mathbb{Z}_2)$$
   이며, $G$에서 위수가 $2$인 원소는 정확히 $|A_-|$개이다.

아래에서 $p$는 홀수인 [[prime-number|소수]]이다.

4. (서로 다른 다섯 군) 아래 표의 다섯 군은 원소가 $2p^2$개이고, 아벨군인지, 위수가 $2$인 원소의 개수, 위수가 $p^2$인 원소가 있는지가 표와 같으며, 어느 둘도 서로 [[group-isomorphism|동형]]이 아니다.

   | 군 | 아벨 | 위수 $2$ | 위수 $p^2$ |
   |---|---|---|---|
   | $\mathbb{Z}_{2p^2}$ | 예 | $1$ | 있다 |
   | $\mathbb{Z}_p \times \mathbb{Z}_{2p}$ | 예 | $1$ | 없다 |
   | $D_{p^2}$ | 아님 | $p^2$ | 있다 |
   | $\mathbb{Z}_p \times D_p$ | 아님 | $p$ | 없다 |
   | $(\mathbb{Z}_p \times \mathbb{Z}_p) \rtimes_{-1} \mathbb{Z}_2$ | 아님 | $p^2$ | 없다 |

5. (분류) 원소가 $2p^2$개인 군은 모두 (4)의 다섯 군 가운데 하나와 동형이고, 따라서 정확히 하나와 동형이다.
:::

:::english
Semidirect products, $\operatorname{Aut}$, the additive groups $\mathbb{Z}_n$, dihedral groups $D_n$, direct products $G \times H$ and internal direct products are those of the corresponding entries. The number of elements of order $2$ is as in the classification of groups of small order.

1. (Automorphisms that are their own inverse) Let $A$ be a finite abelian group with $|A|$ odd, and let $T \in \operatorname{Aut}(A)$ be such that $T \circ T$ is the identity function. Then $A_+ = \{x \in A : T(x) = x\}$ and $A_- = \{x \in A : T(x) = x^{-1}\}$ are subgroups of $A$, and $A$ is the internal direct product of $A_+$ and $A_-$.
2. (The inverting action) If $B$ is an abelian group, there is exactly one homomorphism $\mathbb{Z}_2 \to \operatorname{Aut}(B)$ whose value at $[1]$ is the function sending each $x \in B$ to $x^{-1}$. The semidirect product it determines is written $B \rtimes_{-1} \mathbb{Z}_2$. For $B = \mathbb{Z}_n$ it is the group $\mathbb{Z}_n \rtimes_{-1} \mathbb{Z}_2$ of (1) of the examples of semidirect products.
   - (i) If $B'$ is also an abelian group and $B \cong B'$, then $B \rtimes_{-1} \mathbb{Z}_2 \cong B' \rtimes_{-1} \mathbb{Z}_2$.
   - (ii) If $B$ is finite and $|B|$ is odd, then $B \rtimes_{-1} \mathbb{Z}_2$ has exactly $|B|$ elements of order $2$.
3. (Abelian subgroups of index $2$) Let $G$ be a finite group and $A$ an abelian subgroup of $G$ with $[G : A] = 2$ and $|A|$ odd. Then there are subgroups $A_+$, $A_-$ of $A$ such that $A$ is their internal direct product and $G \cong A_+ \times (A_- \rtimes_{-1} \mathbb{Z}_2)$, and $G$ has exactly $|A_-|$ elements of order $2$.

Below, $p$ is an odd prime.

4. (Five different groups) The five groups in the table have $2p^2$ elements. Whether they are abelian, the number of their elements of order $2$, and whether they have an element of order $p^2$ are as in the table, and no two of them are isomorphic.

   | group | abelian | order $2$ | order $p^2$ |
   |---|---|---|---|
   | $\mathbb{Z}_{2p^2}$ | yes | $1$ | yes |
   | $\mathbb{Z}_p \times \mathbb{Z}_{2p}$ | yes | $1$ | no |
   | $D_{p^2}$ | no | $p^2$ | yes |
   | $\mathbb{Z}_p \times D_p$ | no | $p$ | no |
   | $(\mathbb{Z}_p \times \mathbb{Z}_p) \rtimes_{-1} \mathbb{Z}_2$ | no | $p^2$ | no |

5. (Classification) Every group with $2p^2$ elements is isomorphic to one of the five groups in (4), and hence to exactly one of them.
:::

## 직관

원소가 $2p^2$개인 군에는 원소가 $p^2$개인 부분군 $A$가 있고, 지표가 $2$이므로 정규입니다. $A$ 밖에서 위수가 $2$인 원소 $t$를 하나 잡으면 군 전체는 $t$가 $A$를 켤레로 어떻게 움직이는지로 정해집니다. $t$를 두 번 적용하면 제자리이므로 이 움직임 $T$는 두 번 하면 항등함수입니다.

그런 $T$는 생각보다 단순합니다. 함수를 짝함수와 홀함수의 합으로 쪼개는 것처럼, $A$의 원소를 $T$가 그대로 두는 부분과 뒤집는 부분의 곱으로 쪼갤 수 있습니다. 쪼개려면 "절반", 곧 제곱해서 주어진 원소가 되는 원소가 필요한데, $|A|$가 홀수이면 그런 원소가 늘 하나씩 있습니다. 그래서 군은 "그대로 두는 부분"과 "뒤집는 부분에 $t$를 붙인 것"의 직곱이 됩니다.

남은 것은 뒤집는 부분의 크기를 $1$, $p$, $p^2$ 가운데 무엇으로 할지입니다. $A$가 순환군이면 쪼개지지 않으므로 $1$과 $p^2$만 되고, 아니면 셋이 다 됩니다. 합쳐서 다섯입니다.

## 증명

:::idea
(1)은 $x = y^2$으로 쓰고 $y^2 = (yT(y))(yT(y)^{-1})$로 나눈다. (3)은 위수가 $2$인 원소로 만든 켤레에 (1)을 쓴다. (5)는 (3)의 $|A_-|$가 될 수 있는 값을 따진다.
:::

:::hint
$|A|$가 홀수이면 각 $x$에 $x^2$을 대응시키는 함수 $A \to A$는 단사인가?
:::

:::hint
$yT(y)$에 $T$를 적용하면 무엇이 되는가? $yT(y)^{-1}$은 어떤가?
:::

:::proof
$|A|$가 홀수인 유한군 $A$에서 $x^2 = e$이면 $\operatorname{ord}(x)$는 $2$와 $|A|$를 나누므로([[order-of-an-element|원소의 위수]]의 (2), [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)) $1$이고 $x = e$이다. 이것을 (★)이라 하자.

**(1)** $A$가 아벨군이므로 $x, y \in A_-$이면 $T(xy) = x^{-1}y^{-1} = (xy)^{-1}$이다. $A_+$와 $A_-$는 $e$를 품고 곱과 역원에 닫혀 있으므로 부분군이다. $x \in A_+ \cap A_-$이면 $x = x^{-1}$, 곧 $x^2 = e$이므로 (★)에 의해 $x = e$이다.

각 $y$에 $y^2$을 대응시키는 함수 $A \to A$는 준동형이고([[laws-of-exponents|지수법칙]]의 (4)) (★)에 의해 핵이 $\{e\}$이므로 단사이고, $A$가 유한집합이므로 전사이다. $x \in A$에 대하여 $x = y^2$인 $y$를 잡으면
$$x = \bigl(y\,T(y)\bigr)\bigl(y\,T(y)^{-1}\bigr)$$
이고, $T(y\,T(y)) = T(y)\,y$이므로 앞의 인수는 $A_+$에, $T(y\,T(y)^{-1}) = T(y)\,y^{-1} = (y\,T(y)^{-1})^{-1}$이므로 뒤의 인수는 $A_-$에 속한다. 따라서 $A_+A_- = A$이고, 내부 직곱의 (6)에 의해 $A$는 둘의 내부 직곱이다.

**(2)** 각 $x \in B$에 $x^{-1}$을 대응시키는 함수를 $\lambda$라 하면 군의 자기동형군의 (8)에 의해 $\lambda \in \operatorname{Aut}(B)$이고 $\lambda \circ \lambda$는 항등함수이다. 따라서 $[0]$에서 항등함수, $[1]$에서 $\lambda$를 값으로 하는 함수는 준동형이고, 준동형은 $[0]$에서 항등함수를 값으로 하므로 이것 하나뿐이다. $B = \mathbb{Z}_n$이면 $\alpha_{-1}([1])$이 이 $\lambda$이다.

*(i).* $\varphi : B \to B'$이 동형사상이면 $\varphi(\varphi^{-1}(x)^{-1}) = x^{-1}$이므로, $\varphi$와 $\mathbb{Z}_2$의 항등함수에 [[isomorphism-of-semidirect-products|반직곱의 동형 판정]]의 (1)을 쓴다.

*(ii).* $(x, [0])^2 = (x^2, [0])$이 항등원이면 (★)에 의해 $x = e$이다. $(x, [1])^2 = (x x^{-1}, [0])$은 늘 항등원이다. 위수가 작은 군의 분류의 (1)에 의해 위수가 $2$인 원소는 정확히 $(x, [1])$ 꼴의 $|B|$개이다.

**(3)** [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (3)에 의해 $A$는 $G$의 [[normal-subgroup|정규부분군]]이다. $|G| = 2|A|$이므로 [[cauchy-theorem|코시 정리]]의 (1)에 의해 위수가 $2$인 $t \in G$가 있고, $|A|$가 홀수이므로 $t \notin A$이다. $T(x) = txt^{-1}$로 두면 $T \in \operatorname{Aut}(A)$이고($A$는 정규이다) $T \circ T$는 $t^2 = e$로 만든 켤레이므로 항등함수이다. $A_+$, $A_-$를 (1)의 부분군이라 하자.

$K = A_-\{e, t\}$라 하자. $x \in A_-$이면 $tx = x^{-1}t$이므로 $K$는 곱에 닫혀 있고, $xt$의 역원은 $tx^{-1} = xt$이므로 $K$는 $G$의 부분군이다. 또 $A_-$는 $K$의 정규부분군이다. $A_- \cap \{e, t\} = \{e\}$이므로 $\{e, t\}$는 군 $K$에서 $A_-$의 여부분군이다. [[internal-semidirect-product|여부분군과 내부 반직곱]]의 (1)의 (i)과 $e$, $t$를 $[0]$, $[1]$로 보내는 동형사상에 의해 $K \cong A_- \rtimes_{-1} \mathbb{Z}_2$이다(반직곱의 동형 판정의 (1)).

$A_+$의 원소는 $A$의 모든 원소와 교환되고 $t$와도 교환되므로 $K$의 모든 원소와 교환된다. $A_+K = A_+A_-\{e, t\} = A\{e, t\}$이고, $t \notin A$이며 $[G : A] = 2$이므로 이것은 $G$이다. $A_+ \cap K$의 원소는 $A$에 속하므로 $xt$($x \in A_-$) 꼴이 아니고 $A_-$에 속한다. 따라서 $A_+ \cap K \subseteq A_+ \cap A_- = \{e\}$이다. 그러므로 $G$는 $A_+$와 $K$의 내부 직곱이고, 내부 직곱의 (2)와 직곱의 (6)에 의해 $G \cong A_+ \times (A_- \rtimes_{-1} \mathbb{Z}_2)$이다.

직곱의 원소 $(a, k)$에 대하여 $(a, k)^2$이 항등원인 것은 $a^2 = e$이고 $k^2$이 항등원일 때이고, (★)에 의해 $a = e$이다. 따라서 위수가 $2$인 원소의 개수는 $A_- \rtimes_{-1} \mathbb{Z}_2$의 것과 같고 (2)의 (ii)에 의해 $|A_-|$이다.

**(4)** 원소의 개수는 직곱의 (3), 이면체군의 (4), 반직곱의 (4)에서 나온다. 앞의 둘은 아벨군이고, 이면체군의 (7)과 직곱의 (7)에 의해 $D_{p^2}$과 $\mathbb{Z}_p \times D_p$는 아벨군이 아니다. $\mathbb{Z}_p \times \mathbb{Z}_p$에서 뒤집는 함수는 (★)에 의해 항등함수가 아니므로 마지막 군도 반직곱의 (6)에 의해 아벨군이 아니다.

*위수가 $2$인 원소.* $\mathbb{Z}_{2p^2}$과 $\mathbb{Z}_{2p}$에서 $x + x = 0$인 원소는 [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (4)에 의해 $2$개씩이고 $\mathbb{Z}_p$에서는 (★)에 의해 $1$개이다. 따라서 앞의 두 줄은 $1$이다. $D_{p^2}$과 $D_p$에는 이면체군의 (6)에 의해 $p^2$개와 $p$개 있고, $\mathbb{Z}_p \times D_p$에서는 첫째 성분이 $[0]$이어야 하므로 $p$개이다. 마지막 줄은 (2)의 (ii)이다.

*위수가 $p^2$인 원소.* $\mathbb{Z}_{2p^2}$의 $[2]$와 $D_{p^2}$의 $r$의 위수는 $p^2$이다([[order-of-a-power|거듭제곱의 위수]]의 (4), 이면체군의 (5)). $\mathbb{Z}_p \times \mathbb{Z}_{2p}$의 모든 원소의 $2p$배는 $0$이다. $D_p$의 원소의 위수는 $1$, $2$, $p$ 가운데 하나이므로(이면체군의 (5)) $\mathbb{Z}_p \times D_p$의 모든 원소의 $2p$제곱은 항등원이다. 마지막 군에서 $(x, [0])$의 $p$제곱과 $(x, [1])$의 제곱은 항등원이다. $p^2 \nmid 2p$이므로 이 세 군에는 위수가 $p^2$인 원소가 없다.

세 칸이 모두 같은 두 줄은 없고, 군의 동형의 (3)의 (i)과 (v), 위수가 작은 군의 분류의 (1)에 의해 세 칸은 동형인 군에서 같다. 따라서 어느 둘도 동형이 아니다.

**(5)** $|G| = 2p^2$이라 하자. [[first-sylow-theorem|실로우 제1 정리]]의 (3)에 의해 원소가 $p^2$개인 부분군 $A$가 있고, [[group-of-order-p-squared|위수 p²인 군]]의 (1)에 의해 아벨군이다. $[G : A] = 2$이므로([[lagrange-theorem|라그랑주 정리]]의 (1)) (3)을 쓸 수 있다. $|A_+| \cdot |A_-| = p^2$이고 $|A_-|$는 $1$, $p$, $p^2$ 가운데 하나이다([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)). [[groups-of-order-p-squared-classification|위수 p²인 군의 분류]]의 (1)에 의해 $A$는 $\mathbb{Z}_{p^2}$이나 $\mathbb{Z}_p \times \mathbb{Z}_p$와 동형이다.

- *$|A_-| = 1$.* $A_+ = A$이고 반직곱의 (8)에 의해 $G \cong A \times \mathbb{Z}_2$이다. $A \cong \mathbb{Z}_{p^2}$이면 [[direct-product-of-cyclic-groups|순환군의 직곱]]의 (3)에 의해 $G \cong \mathbb{Z}_{2p^2}$이고, $A \cong \mathbb{Z}_p \times \mathbb{Z}_p$이면 직곱의 (9)와 순환군의 직곱의 (3)에 의해 $G \cong \mathbb{Z}_p \times \mathbb{Z}_{2p}$이다.
- *$|A_-| = p^2$.* $|A_+| = 1$이므로 $G \cong A \rtimes_{-1} \mathbb{Z}_2$이다. (2)의 (i)과 반직곱의 예의 (2)에 의해 $A \cong \mathbb{Z}_{p^2}$이면 $G \cong D_{p^2}$이고, $A \cong \mathbb{Z}_p \times \mathbb{Z}_p$이면 $G \cong (\mathbb{Z}_p \times \mathbb{Z}_p) \rtimes_{-1} \mathbb{Z}_2$이다.
- *$|A_-| = p$.* $|A_+| = p$이다. $A_+ \cap A_- = \{e\}$이므로 $A_+ \ne A_-$이고, 유한 순환군의 부분군의 (2)에 의해 $A$는 [[cyclic-subgroup|순환군]]이 아니다. $A_+$와 $A_-$는 $\mathbb{Z}_p$와 동형이므로(원소의 위수와 군의 위수의 (3), [[classification-of-cyclic-groups|순환군의 분류]]의 (2)) (2)의 (i)과 반직곱의 예의 (2)에 의해 $G \cong \mathbb{Z}_p \times (\mathbb{Z}_p \rtimes_{-1} \mathbb{Z}_2) \cong \mathbb{Z}_p \times D_p$이다.
:::

## 예시와 반례

:::example[원소가 $18$개인 군]
$p = 3$이면 다섯 군은 $\mathbb{Z}_{18}$, $\mathbb{Z}_3 \times \mathbb{Z}_6$, $D_9$, $\mathbb{Z}_3 \times D_3$, $(\mathbb{Z}_3 \times \mathbb{Z}_3) \rtimes_{-1} \mathbb{Z}_2$이고, 위수가 $2$인 원소는 차례로 $1$, $1$, $9$, $3$, $9$개입니다.
:::

:::example[두 치환의 홀짝이 같은 쌍]
[[symmetric-group|대칭군]]의 직곱 $S_3 \times S_3$에서 $\sigma$와 $\tau$의 홀짝이 같은 $(\sigma, \tau)$ 전체는 원소가 $18$개인 부분군입니다. [[alternating-group|짝치환]]의 쌍 $A = A_3 \times A_3$은 원소가 $9$개인 아벨 부분군이고, $t = ((1\ 2), (1\ 2))$로 만든 켤레는 $(1\ 2\ 3)$을 $(1\ 3\ 2)$로 보내므로 $A$의 모든 원소를 뒤집습니다. 따라서 $A_- = A$이고 이 군은 $(\mathbb{Z}_3 \times \mathbb{Z}_3) \rtimes_{-1} \mathbb{Z}_2$와 동형입니다. 위수가 $2$인 원소는 호환 둘의 쌍 $9$개입니다.
:::

:::counterexample[원소의 개수가 짝수인 $A$]
(1)에서 $|A|$가 홀수라는 가정을 빼면 결론이 깨질 수 있습니다. $A = \mathbb{Z}_2 \times \mathbb{Z}_2$이고 $T(x, y) = (y, x)$라 합시다. $T \circ T$는 항등함수입니다. 모든 원소가 자기 자신의 역원이므로 $A_+$와 $A_-$는 둘 다 $\{([0], [0]), ([1], [1])\}$이고, $A_+A_-$는 $A$ 전체가 아닙니다.
:::

## 확인 질문

:::check[$(\mathbb{Z}_3 \times \mathbb{Z}_3) \rtimes_{-1} \mathbb{Z}_2$에 원소가 $3$개인 정규부분군이 있는가?]
넷 있습니다. $\mathbb{Z}_3 \times \mathbb{Z}_3$의 $0$이 아닌 원소 $8$개가 둘씩 짝지어 원소가 $3$개인 부분군 넷을 이룹니다. 이 부분군들은 아벨군 $\mathbb{Z}_3 \times \mathbb{Z}_3$의 원소로 만든 켤레에 움직이지 않고, $[1]$로 만든 켤레는 원소를 뒤집을 뿐이므로 부분군을 자기 자신으로 보냅니다.
:::

:::check[원소가 $50$개인 군에서 위수가 $2$인 원소가 $5$개이면 어떤 군인가?]
$\mathbb{Z}_5 \times D_5$입니다. (4)의 표에서 $p = 5$로 두면 위수가 $2$인 원소의 개수는 $1$, $1$, $25$, $5$, $25$이고, (5)에 의해 군은 이 다섯 가운데 하나입니다.
:::
