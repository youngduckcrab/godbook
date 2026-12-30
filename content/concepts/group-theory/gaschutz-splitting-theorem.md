---
title: 가쉬츠의 정리
title_en: "Gaschütz's Theorem"
aliases: [가쉬츠의 갈라짐 정리, 가슈츠의 정리, "Gaschütz splitting theorem", 정규 아벨 p-부분군의 여부분군]
kind: theorem
field: group-theory
msc: ["20J06", "20D20"]
level: undergrad
summary: 유한군의 아벨군인 정규 p-부분군이 여부분군을 갖는 것은 정확히 실로우 p-부분군 안에서 여부분군을 가질 때이다. 확대의 류를 실로우 부분군으로 제한해도 잃는 것이 없다는 사실로 증명하고, 두 여부분군이 켤레인지도 실로우 부분군 안에서 알 수 있음을 보인다.
requires: [prime-number, group, normal-subgroup, p-group, sylow-subgroup, second-sylow-theorem, internal-semidirect-product, extension-with-abelian-kernel, restriction-and-inflation, coprime-cohomology-and-splitting, subgroups-of-a-quotient-group, restriction-to-sylow-subgroups, second-cohomology-classifies-extensions, split-extension, crossed-homomorphisms-and-complements, prime-power-divisors, alternating-group, normal-subgroups-of-symmetric-group, semidirect-product-examples, subgroups-of-finite-cyclic-group, cohomology-of-s3-example, small-projective-special-linear-groups, special-linear-group-of-degree-two, a4-has-no-subgroup-of-order-6]
proof: full
sources:
  - ref: mathcomp-finmodule
    loc: "Gaschutz_split, finmodule.v:262, Gaschutz_transitive, finmodule.v:348, 가정, finmodule.v:251–252"
    checked: original
    note: "출처의 가정은 아벨군인 정규부분군 H 와 H ⊆ P ⊆ G 인 부분군 P 에서 |H| 와 [G : P] 가 서로소라는 것이다. 이 항목은 H 가 p-부분군이고 P 가 실로우 p-부분군인 경우만 다룬다. (2)의 동치가 Gaschutz_split 이고, (3)의 마지막 문장이 Gaschutz_transitive 이다. 출처는 군 안에서 잉여류의 대표에 대한 곱으로 직접 증명하고, 이 항목은 제한 사상이 H² 와 H¹ 에서 단사라는 것으로 증명한다. 형식 증명을 옮기지 않았다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---
:::statement
$p$가 [[prime-number|소수]]이고 $E$가 유한 [[group|군]]이며 $e$가 그 항등원이라 하자. $A$가 $E$의 [[normal-subgroup|정규부분군]]이고 아벨군이며 [[p-group|p-부분군]]이라 하고, $P$가 $E$의 [[sylow-subgroup|실로우 p-부분군]]이라 하자. $A$도 곱 표기로 쓴다. [[second-sylow-theorem|실로우 제2 정리]]의 (5)에 의해 $A \subseteq P$이고, $A$는 $P$의 정규부분군이다. $p$가 $|E|$를 나누지 않아도 된다.

여부분군은 [[internal-semidirect-product|여부분군과 내부 반직곱]]의 것이다. [[extension-with-abelian-kernel|아벨군을 핵으로 갖는 확대]]의 (6)에 의해 $E$는 $E/A$의 $A$에 의한 확대이고, $A$는 $(xA)(a) = xax^{-1}$인 작용으로 $E/A$-가군이다. 같은 방식으로 $P$는 $P/A$의 $A$에 의한 확대이고, $P/A$는 $E/A$의 부분군이다. 두 확대의 류를 $[E] \in H^2(E/A, A)$, $[P] \in H^2(P/A, A)$로 쓴다. 다음이 성립한다.

1. (류의 제한) $P/A$는 $E/A$의 실로우 $p$-부분군이고
   $$
   \operatorname{res}_{P/A}^{E/A}[E] = [P]
   $$
   이다. $\operatorname{res}$는 [[restriction-and-inflation|제한 사상]]이고, 이 제한 사상 $H^2(E/A, A) \to H^2(P/A, A)$는 단사이다.
2. (가쉬츠의 정리) $E$에서 $A$의 여부분군이 있는 것은 정확히 $P$에서 $A$의 여부분군이 있을 때이다. 더 자세히, $K$가 $E$에서 $A$의 여부분군이면 $K \cap P$는 $P$에서 $A$의 여부분군이다.
3. (켤레) $K$, $K'$이 $E$에서 $A$의 여부분군이라 하자. $K' = xKx^{-1}$인 $x \in E$가 있는 것은 정확히 $K' \cap P = y(K \cap P)y^{-1}$인 $y \in P$가 있을 때이다. 이때 $x$와 $y$를 $A$에서 잡을 수 있다. 특히 $K \cap P = K' \cap P$이면 $K$와 $K'$은 $E$에서 켤레이다.
4. ($P = A$인 경우) $P = A$인 것은 정확히 $p \nmid [E : A]$일 때이다. 이때 $\gcd(|A|, [E : A]) = 1$이고, $E$에서 $A$의 여부분군이 있으며 모두 서로 켤레이다.
:::

:::english
Let $p$ be a prime number and $E$ a finite group with identity $e$. Let $A$ be a normal subgroup of $E$ that is abelian and a $p$-subgroup, and let $P$ be a Sylow $p$-subgroup of $E$. We write $A$ multiplicatively as well. By (5) of the entry on the second Sylow theorem $A \subseteq P$, and $A$ is a normal subgroup of $P$. $p$ need not divide $|E|$.

Complements are those of the entry on internal semidirect products. By (6) of the entry on extensions with abelian kernel, $E$ is an extension of $E/A$ by $A$, and $A$ is an $E/A$-module by the action $(xA)(a) = xax^{-1}$. In the same way $P$ is an extension of $P/A$ by $A$, and $P/A$ is a subgroup of $E/A$. We write $[E] \in H^2(E/A, A)$ and $[P] \in H^2(P/A, A)$ for the classes of the two extensions. The following hold.

1. (Restricting the class) $P/A$ is a Sylow $p$-subgroup of $E/A$ and
   $$
   \operatorname{res}_{P/A}^{E/A}[E] = [P].
   $$
   Here $\operatorname{res}$ is the restriction map, and this restriction map $H^2(E/A, A) \to H^2(P/A, A)$ is injective.
2. (Gaschütz's theorem) $A$ has a complement in $E$ if and only if $A$ has a complement in $P$. More precisely, if $K$ is a complement of $A$ in $E$, then $K \cap P$ is a complement of $A$ in $P$.
3. (Conjugacy) Let $K$, $K'$ be complements of $A$ in $E$. There is $x \in E$ with $K' = xKx^{-1}$ if and only if there is $y \in P$ with $K' \cap P = y(K \cap P)y^{-1}$. In that case $x$ and $y$ can be taken in $A$. In particular, if $K \cap P = K' \cap P$, then $K$ and $K'$ are conjugate in $E$.
4. (The case $P = A$) $P = A$ if and only if $p \nmid [E : A]$. In that case $\gcd(|A|, [E : A]) = 1$, $A$ has a complement in $E$, and all its complements are conjugate to one another.
:::

## 직관

$E$ 전체에서 여부분군을 찾는 일을 $p$-군 $P$ 안에서 찾는 일로 줄여 주는 정리입니다. $A$의 원소의 개수가 $p$의 거듭제곱이므로, 확대가 갈라지지 못하게 막는 류도 $p$의 거듭제곱을 곱하면 없어집니다. 그런 류는 실로우 $p$-부분군에 제한해도 잃지 않습니다. 막는 것이 있다면 $P$에서 이미 보인다는 말입니다.

천의 올이 풀렸는지 보려고 천 전체를 펴지 않고, 풀릴 수 있는 솔기 하나만 들여다보는 것과 비슷합니다. 천이 $E$, 솔기가 $P$, 풀림이 류 $[E]$에 해당합니다. 솔기만 보아도 되는 근거는 제한 사상이 단사라는 (1)입니다.

(2)의 한쪽 방향은 쉽습니다. $E$의 여부분군을 $P$로 자르면 됩니다. 반대 방향에서는 $P$의 여부분군을 넓혀 $E$의 여부분군을 만드는 것이 아닙니다. $P$에 여부분군이 있으면 $[P]$가 항등원이고, 그래서 $[E]$가 항등원이며, 그래서 $E$에 여부분군이 있습니다. 그렇게 얻은 여부분군이 처음의 것을 포함한다는 말은 없고, 아래의 반례에서 보듯 포함하지 않을 수 있습니다.

[[coprime-cohomology-and-splitting|위수가 서로소인 확대의 갈라짐]]과 비교하면, 거기서는 $|A|$와 $[E : A]$가 서로소여서 막는 류가 처음부터 없었습니다. 여기서는 $p$가 $[E : A]$를 나누어도 되고, 대신 막는 류가 있는지를 $P$에서 확인합니다.

## 증명

:::idea
$P$는 $E/A$의 실로우 $p$-부분군 $P/A$ 위로 확대 $E$를 제한한 것이다. 제한 사상이 $H^2$에서 단사인 것이 (2)를, $H^1$에서 단사인 것이 (3)을 준다.
:::

:::hint
$[E]$가 항등원인 것과 여부분군이 있는 것이 같다는 것을 $E$와 $P$에 각각 쓴다.
:::

:::hint
(3)에서는 $K$가 $A$에 켤레로 작용한다. $K' = \{f(k)k : k \in K\}$로 쓸 때 $K' \cap P$는 어떤 $k$에 대한 $f(k)k$로 되어 있는가?
:::

:::proof
$A$가 $P$의 정규부분군이라는 것은 [[normal-subgroup|정규부분군]]의 (6)이다. 인용하는 항목 가운데 계수를 덧셈 표기로 적은 것은 $0$, $a + b$, $q \cdot a$를 $e$, $ab$, $a^q$으로 읽는다. $\pi : E \to E/A$를 표준 준동형이라 하자.

**(1)** [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (1)에 의해 $P/A = \pi(P)$는 $E/A$의 부분군이고 $|P| = |P/A| \cdot |A|$이다. $|E| = |E/A| \cdot |A|$이므로
$$
\begin{aligned}
[E/A : P/A] &= \frac{|E/A|}{|P/A|} \\
&= \frac{|E|}{|P|} = [E : P]
\end{aligned}
$$
이고, 실로우 p-부분군의 (2)에 의해 $p$는 이 수를 나누지 않는다. [[p-group|p-군]]의 (6)에 의해 $P/A$는 $p$-군이므로, 다시 실로우 p-부분군의 (2)에 의해 $P/A$는 $E/A$의 실로우 $p$-부분군이다.

$E/A$가 유한군이므로 확대 $E$는 단면을 갖는다. 제한 사상과 팽창 사상의 (6)의 (i)에 의해 $\operatorname{res}_{P/A}^{E/A}[E]$는 $P/A$의 $A$에 의한 확대 $\pi^{-1}(P/A)$의 류이다. $A \subseteq P$이므로 몫군의 부분군의 (3)에 의해 $\pi^{-1}(P/A) = P$이고, 이 확대의 두 준동형은 포함 함수 $A \to P$와 $\pi$를 제한한 $P \to P/A$이다. 뒤의 것은 $P$의 표준 준동형이므로 이 확대는 진술의 확대 $P$이다.

$A$는 유한집합이고 $|A|$는 $p$의 거듭제곱이므로, [[restriction-to-sylow-subgroups|실로우 부분군으로의 제한]]의 (3)을 군 $E/A$와 $n = 2$에 쓰면 제한 사상은 단사이다.

**(2)** [[second-cohomology-classifies-extensions|2차 코호몰로지와 확대의 분류]]의 (3)과 [[split-extension|군의 짧은 완전열과 갈라짐]]의 (2)에 의해, $E$에서 $A$의 여부분군이 있는 것은 정확히 $[E]$가 항등원일 때이다. 같은 까닭으로 $P$에서 $A$의 여부분군이 있는 것은 정확히 $[P]$가 항등원일 때이다. (1)의 제한 사상은 단사인 준동형이고 $[E]$를 $[P]$로 보내므로, $[E]$가 항등원인 것은 정확히 $[P]$가 항등원일 때이다.

$K$가 $E$에서 $A$의 여부분군이면, $A \subseteq P$이므로 여부분군과 내부 반직곱의 (8)의 (i)에 의해 $K \cap P$는 $P$에서 $A$의 여부분군이다.

**(3)** $R = K \cap P$라 하자. $A$를 $k \in K$, $a \in A$에서의 값이 $kak^{-1}$인 작용으로 $K$-가군으로 본다. 이 가군을 부분군 $R$의 가군으로 본 것은 $R$의 켤레 작용으로 만든 것과 같다.

*$R$는 $K$의 실로우 $p$-부분군이다.* $R$는 $p$-군 $P$의 부분군이므로 p-군의 (4)에 의해 $p$-군이다. 여부분군과 내부 반직곱의 (3)에 의해 $|K| = |E/A|$이고, (2)에 의해 $R$는 $P$에서 $A$의 여부분군이므로 $|R| = |P/A|$이다. 따라서 $[K : R] = [E/A : P/A]$이고, (1)에서 본 대로 $p$는 이것을 나누지 않는다.

*교차 준동형으로 옮기기.* [[crossed-homomorphisms-and-complements|교차 준동형과 여부분군]]의 (4)를 $E$, $A$, $K$에 쓰면 $K' = \{f(k)k : k \in K\}$인 $f \in Z^1(K, A)$가 정확히 하나 있다. $K$에는 값이 모두 $e$인 교차 준동형이 대응하므로, $K$와 $K'$이 $E$에서 켤레인 것은 정확히 $H^1(K, A)$에서 $[f]$가 항등원일 때이다. $k \in K$이면 $f(k) \in A \subseteq P$이므로 $f(k)k \in P$인 것은 정확히 $k \in P$일 때이다. 따라서
$$
K' \cap P = \{f(k)k : k \in R\}
$$
이다. 곧 같은 항목의 (4)를 $P$, $A$, $R$에 쓸 때 여부분군 $K' \cap P$에 대응하는 교차 준동형은 $f$를 $R$로 제한한 $f|_R$이다. 그러므로 $R$와 $K' \cap P$가 $P$에서 켤레인 것은 정확히 $H^1(R, A)$에서 $[f|_R] = \operatorname{res}_R^K[f]$가 항등원일 때이다.

실로우 부분군으로의 제한의 (3)을 군 $K$와 $n = 1$에 쓰면 $\operatorname{res}_R^K : H^1(K, A) \to H^1(R, A)$는 단사이므로 두 조건은 동치이다.

$x \in E$가 $K' = xKx^{-1}$을 만족하면, $x = ak$($a \in A$, $k \in K$)로 쓸 때 여부분군과 내부 반직곱의 (6)에 의해 $K' = aKa^{-1}$이다. $P$와 $R$에서도 같으므로 $x$와 $y$를 $A$에서 잡을 수 있다. 마지막 문장은 $y = e$인 경우이다.

**(4)** $A$는 $E$의 $p$-부분군이다. 실로우 p-부분군의 (2)에 의해 $p \nmid [E : A]$인 것은 정확히 $A$가 $E$의 실로우 $p$-부분군일 때이고, 이것은 $|A| = |P|$라는 말이다. $A \subseteq P$이므로 이것은 $A = P$와 같다.

이때 $|A|$는 $p$의 거듭제곱이고 $p \nmid [E : A]$이므로 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (4)에 의해 $\gcd(|A|, [E : A]) = 1$이다. 위수가 서로소인 확대의 갈라짐의 (2)와 (3)을 확대 $E$에 쓰면 $A$의 여부분군이 있고 모두 서로 켤레이다. 여부분군이 있다는 것은 $\{e\}$가 $P = A$에서 $A$의 여부분군이라는 것과 (2)에서도 나온다.
:::

## 예시와 반례

:::example[$S_4$의 부분군 $V$]
$E = S_4$, $p = 2$이고 $A = V$가 [[alternating-group|교대군]]의 (6)의 부분군이라 합시다. $V$는 $S_4$의 정규부분군이고([[normal-subgroups-of-symmetric-group|대칭군의 정규부분군]]의 (3)) 원소가 $4$개인 아벨군입니다. $|V| = 4$와 $[S_4 : V] = 6$은 서로소가 아니므로 앞 항목을 쓸 수 없습니다.

$R = \{i, (1\ 2)\}$라 하면 $V \cap R = \{i\}$이므로 $P = VR$는 원소가 $8$개인 부분군이고, $24 = 8 \cdot 3$이므로 $S_4$의 실로우 $2$-부분군입니다. $R$는 $P$에서 $V$의 여부분군입니다. (2)에 의해 $S_4$에도 $V$의 여부분군이 있습니다. 원소가 $8$개인 군만 보고 원소가 $6$개인 부분군이 있다는 것을 안 셈입니다. 실제로 $4$를 고정하는 치환 전체가 그런 부분군입니다([[semidirect-product-examples|반직곱의 예]]의 (4)의 (i)).
:::

:::example[여부분군이 없다는 것을 실로우 부분군에서 보기]
$E = \mathbb{Z}_3 \rtimes_{-1} \mathbb{Z}_4$라 합시다. 이 군은 반직곱의 예의 (1)의 것이고 원소가 $12$개입니다. $z = ([0], [2])$는 $([y], [l])$과 어느 순서로 곱해도 $([y], [l + 2])$이므로 중심에 속하고, $A = \{([0], [0]), z\}$는 원소가 $2$개인 정규부분군입니다. $P = \{[0]\} \times \mathbb{Z}_4$는 원소가 $4$개이므로 실로우 $2$-부분군입니다.

$P$는 순환군이므로 [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (2)에 의해 원소가 $2$개인 부분군은 $A$뿐입니다. $P$에서 $A$의 여부분군은 원소가 $2$개여야 하므로 없습니다. 따라서 (2)에 의해 $E$에도 $A$의 여부분군이 없습니다.
:::

:::counterexample[$P$의 여부분군이 $E$의 여부분군에서 오지 않는 경우]
$P$에서 $A$의 여부분군을 하나 잡았을 때 그것이 어떤 $K$에 대한 $K \cap P$라는 보장은 없습니다. $p = 3$, $E = S_3 \times \mathbb{Z}_3$, $A = \{i\} \times \mathbb{Z}_3$, $P = A_3 \times \mathbb{Z}_3$으로 둡시다. $\sigma = (1\ 2\ 3)$이라 하면
$$
R = \{(\sigma^k, [k]) : 0 \le k \le 2\}
$$
는 $P$에서 $A$의 여부분군입니다.

$K_0 = S_3 \times \{[0]\}$은 $E$에서 $A$의 여부분군이고 $A$에 자명하게 작용합니다. $H^1(S_3, \mathbb{Z}_3) = \{0\}$이고([[cohomology-of-s3-example|S₃의 낮은 차수의 코호몰로지]]의 (2)의 (ii)) 작용이 자명하면 $1$-코경계는 $0$뿐이므로 $Z^1(K_0, A)$의 원소는 하나입니다. 교차 준동형과 여부분군의 (4)에 의해 $E$에서 $A$의 여부분군은 $K_0$뿐이고, $K_0 \cap P = A_3 \times \{[0]\} \ne R$입니다.
:::

:::counterexample[$A$가 아벨군이 아니면 성립하지 않는 예]
$F$가 원소가 $3$개인 체이고 $L = SL_2(F)$라 합시다. [[small-projective-special-linear-groups|원소가 적은 체 위의 PSL₂와 SL₂]]의 (4)에 의해 $|L| = 24$이고 $L$의 교환자 부분군 $Q$는 $Q_8$과 동형입니다. $-I_2 \in Q$이고, $w^2 = -I_2$인 $w \in Q$가 있습니다([[special-linear-group-of-degree-two|체 위의 SL₂]]의 (2)와 (8)). $C = \langle c \rangle$가 원소가 $4$개인 순환군일 때 $Z = \{(I_2, e), (-I_2, c^2)\}$은 $L \times C$의 중심에 포함되는 부분군입니다. $E = (L \times C)/Z$로 두고 $(x, y)$의 잉여류를 $[x, y]$로 씁시다. $|E| = 48$입니다.

$A = \{[x, e] : x \in Q\}$는 $Q$와 동형이고 원소가 $8$개인 정규부분군이며 아벨군이 아닙니다. $P = \{[x, y] : x \in Q,\ y \in C\}$는 원소가 $16$개이므로 $E$의 실로우 $2$-부분군입니다. $t = [w, c]$는 $t^2 = [-I_2, c^2] = [I_2, e]$를 만족하고 $A$에 속하지 않으므로, $t$가 생성하는 원소 $2$개인 부분군은 $P$에서 $A$의 여부분군입니다.

그러나 $E$에는 $A$의 여부분군이 없습니다. $K$가 여부분군이면 $|K| = 6$입니다. $[x, y]$를 $x$의 잉여류로 보내는 준동형 $E \to L/\{I_2, -I_2\}$의 핵은 $D = \{[I_2, y] : y \in C\}$이고, 원소가 적은 체 위의 PSL₂와 SL₂의 (3)에 의해 $L/\{I_2, -I_2\} \cong A_4$입니다. $D$는 원소가 $4$개인 순환군이고 원소가 $2$개인 $D$의 부분군은 $[I_2, c^2] = [-I_2, e]$로 생성되므로 $A$에 포함됩니다. $K \cap D$의 원소의 개수는 $4$와 $6$을 나누므로 $1$이나 $2$이고, $2$이면 $K \cap A$에 항등원이 아닌 원소가 있어 모순입니다. $1$이면 $K$의 상이 $A_4$의 원소 $6$개인 부분군인데, [[a4-has-no-subgroup-of-order-6|A₄ 에는 원소가 6개인 부분군이 없다]]의 (2)에 의해 그런 부분군은 없습니다.
:::

## 확인 질문

:::check[$S_4$에서 $V$의 여부분군은 모두 서로 켤레인가?]
그렇습니다. 위의 $P = V\{i, (1\ 2)\}$에서 $V$에 속하지 않는 원소는 $(1\ 2)$, $(3\ 4)$와 위수가 $4$인 두 순환치환입니다. $P$에서 $V$의 여부분군은 원소가 $2$개이므로 $\{i, (1\ 2)\}$와 $\{i, (3\ 4)\}$뿐이고, 둘은 $(1\ 3)(2\ 4) \in V$로 켤레입니다. $K$, $K'$이 $S_4$에서 $V$의 여부분군이면 $K \cap P$와 $K' \cap P$는 이 둘 가운데 있으므로 $P$에서 켤레이고, (3)에 의해 $K$와 $K'$은 켤레입니다.
:::

:::check[$P$가 순환군이고 $A \ne \{e\}$이며 $A \ne P$이면 $E$에서 $A$의 여부분군이 있는가?]
없습니다. $P$에서 $A$의 여부분군 $R$가 있으면 $|R| = [P : A]$이므로 $R \ne \{e\}$입니다. $|A|$와 $|R|$는 둘 다 $p$로 나누어떨어지므로, 유한 순환군의 부분군의 (2)와 (3)에 의해 원소가 $p$개인 $P$의 부분군은 $A$와 $R$에 모두 포함됩니다. 이것은 $A \cap R = \{e\}$와 어긋납니다. (2)에 의해 $E$에도 여부분군이 없습니다.
:::

:::check[$p$가 $|E|$를 나누지 않으면 이 정리는 무엇을 말하는가?]
$E$의 $p$-부분군은 $\{e\}$뿐이므로 $A = P = \{e\}$입니다. $E$에서 $\{e\}$의 여부분군은 $E$이고 $P$에서 $\{e\}$의 여부분군은 $P$이므로 (2)의 두 조건이 모두 성립합니다.
:::
