---
title: 여부분군의 켤레성
title_en: Conjugacy of Complements
aliases: [슈어–차센하우스 켤레 정리, 여부분군은 모두 켤레, Schur–Zassenhaus conjugacy theorem, conjugacy part of the Schur–Zassenhaus theorem]
kind: theorem
field: group-theory
msc: ["20D40", "20D10"]
level: undergrad
summary: 유한군 G 의 정규부분군 N 의 원소의 개수와 지표가 서로소이고 N 이나 G/N 가운데 하나가 가해군이면, N 의 여부분군은 모두 N 의 원소로 서로 켤레이다. 이때 원소의 개수가 지표를 나누는 부분군은 N 의 원소로 옮겨 정해진 여부분군 안에 넣을 수 있다.
requires: [group, normal-subgroup, internal-semidirect-product, solvable-group, lagrange-theorem, schur-zassenhaus-theorem, complements-of-an-abelian-normal-subgroup, strong-induction, derived-series, commutator-subgroup, characteristic-subgroup, canonical-homomorphism, solvable-subgroups-and-images, product-of-subsets-of-a-group, minimal-normal-subgroup, subgroups-of-a-quotient-group, sylow-subgroup, second-sylow-theorem, centralizer-and-normalizer, conjugate-of-a-cycle]
proof: full
sources:
  - ref: vendramin-blurbs
    loc: "The Schur–Zassenhaus theorem 의 The Schur--Zassenhaus theorem 절, Theorem [Schur--Zassenhaus conjugacy theorem] (thm:SchurZassenhaus:conjugation), schur_zassenhaus.tex:531–676, 이어지는 언급 679–681; Hall's theorems on solvable groups 의 Hall's theory for solvable groups 절, Theorem (thm:SchurZassenhaus:conjugation), hall.tex:277–283, Corollary (cor:Hall), hall.tex:317–341"
    checked: original
    note: "(1)과 (2)가 출처의 정리이고, 출처는 두 경우를 한 정리로 진술한다. 출처는 가장 작은 반례를 잡아 N 이 극소 정규부분군이고 G/N 이 가해군임을 보인 다음 어긋남을 얻는다. 이 항목은 두 경우를 나누어 귀납으로 쓰고, (2)에서는 출처가 쓰는 G/N 의 극소 정규부분군과 실로우 제2 정리의 길을 따른다. (3)은 출처의 따름정리와 같은 내용이고 증명도 같은 길이다. '역사와 맥락'의 홀수 위수 이야기는 679–681줄의 언급이다."
  - ref: mathcomp-solvable
    loc: "SchurZassenhaus_trans_sol, hall.v:100–147, SchurZassenhaus_trans_actsol, hall.v:149–214"
    checked: original
    note: "앞의 것이 (1), 뒤의 것이 (2)에 해당한다. 앞의 증명은 N 에 든 극소 정규부분군으로 나누고 아벨 정규부분군의 경우를 쓴다. (1)은 극소 정규부분군 대신 N 의 유도열의 마지막 항으로 나눈다. 뒤의 증명은 여부분군의 극소 정규부분군의 정규화 부분군으로 내려간다."
  - ref: judson-abstract-algebra
    loc: "15.4절 Exercises, 연습문제 2 (p.187)"
    checked: original
    note: "출처의 연습문제는 S₄ 의 실로우 3-부분군을 모두 찾아 켤레임을 보이라고 한다. S₄ 의 원소가 3개인 부분군은 모두 A₄ 에 들어 있으므로 확인 질문 '$A_4$에서 원소가 $3$개인 부분군이 모두 켤레라는 것을 이 정리로 얻는 방법은 무엇인가?'와 같은 부분군들이다."
  - ref: macdonald-modern-algebra
    loc: "Semidirect Products 절의 소절 Internal Semidirect Products (subsec-internal-sdps), Sₙ 과 Aₙ 의 두 예, source/main.ptx:9479–9489, 9497–9527"
    checked: original
    note: "출처는 (1 2) 가 만드는 부분군과 (1 3) 이 만드는 부분군이 모두 Aₙ 의 여부분군이고 서로 켤레라고 적는다. 반례 '서로소가 아니면 $G/N$이 가해군이어도 켤레가 아닐 수 있다'는 n = 6 에서 같은 여부분군 하나와, 호환이 아닌 홀치환이 만드는 여부분군을 견준다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 유한 [[group|군]]이고 $e$가 그 항등원이며, $N$이 $G$의 [[normal-subgroup|정규부분군]]이고 $m = [G : N]$이라 하자. $\gcd(|N|, m) = 1$이라 하자. 여부분군은 [[internal-semidirect-product|여부분군과 내부 반직곱]], 가해군은 [[solvable-group|가해군]], 지표는 [[lagrange-theorem|라그랑주 정리]]의 것이다. $H$와 $K$가 $N$의 여부분군이라 하자. $N$의 여부분군은 원소가 $m$개인 $G$의 부분군과 같은 것이고, [[schur-zassenhaus-theorem|슈어–차센하우스 정리]]에 의해 적어도 하나 있다. 다음이 성립한다.

1. ($N$이 가해군인 경우) $N$이 가해군이면 $xHx^{-1} = K$인 $x \in N$이 있다.
2. ($G/N$이 가해군인 경우) $G/N$이 가해군이면 $xHx^{-1} = K$인 $x \in N$이 있다.
3. (여부분군 안으로 옮기기) $N$이나 $G/N$이 가해군이고, $L$이 $G$의 부분군이며 $|L|$이 $m$을 나누면, $xLx^{-1} \subseteq H$인 $x \in N$이 있다.
4. (원소의 개수로 말하기) $N$이나 $G/N$이 가해군이라 하자. 원소가 $m$개인 $G$의 부분군은 어느 둘도 $G$에서 켤레이다. $N$의 여부분군이 하나뿐인 것은 정확히 $H$가 $G$의 정규부분군일 때이다.
:::

:::english
Let $G$ be a finite group with identity $e$, let $N$ be a normal subgroup of $G$ and put $m = [G : N]$. Assume $\gcd(|N|, m) = 1$. Let $H$ and $K$ be complements of $N$. The complements of $N$ are the same as the subgroups of $G$ with $m$ elements, and there is at least one by the Schur–Zassenhaus theorem. The following hold.

1. ($N$ solvable) If $N$ is solvable, then $xHx^{-1} = K$ for some $x \in N$.
2. ($G/N$ solvable) If $G/N$ is solvable, then $xHx^{-1} = K$ for some $x \in N$.
3. (Moving into a complement) If $N$ or $G/N$ is solvable and $L$ is a subgroup of $G$ such that $|L|$ divides $m$, then $xLx^{-1} \subseteq H$ for some $x \in N$.
4. (In terms of the number of elements) Let $N$ or $G/N$ be solvable. Any two subgroups of $G$ with $m$ elements are conjugate in $G$. There is only one complement of $N$ precisely when $H$ is a normal subgroup of $G$.
:::

## 직관

$N$이 아벨군이면 여부분군이 모두 켤레라는 것을 [[complements-of-an-abelian-normal-subgroup|아벨 정규부분군의 여부분군]]의 (4)에서 보였습니다. $N$이 가해군이면 $N$ 안에는 $G$의 정규부분군이면서 아벨군인 $A \ne \{e\}$가 있습니다. $A$로 나눈 몫에서 두 여부분군을 먼저 맞추면 남는 차이는 $A$ 안에 있고, 그것은 아벨인 경우로 없앱니다.

$G/N$이 가해군인 경우에는 $N$ 쪽에 아벨군이 있다는 보장이 없습니다. 대신 $G/N$ 쪽에서 원소가 $p^k$개인 정규부분군 $M/N$을 잡습니다. $H$와 $K$를 $M$으로 자른 조각은 둘 다 $M$의 실로우 $p$-부분군이라 켤레입니다. 그래서 조각이 똑같아지도록 $K$를 옮겨 놓을 수 있고, 공통 조각 $Q$로 나누면 문제가 작아집니다. 다만 $Q$가 $G$에서 정규라는 보장이 없으므로 나누기 전에 $Q$의 정규화 부분군으로 내려갑니다.

가정이 쓰이는 곳은 다음과 같습니다. $N$이나 $G/N$이 가해군이라는 것은 $A$가 아벨군이라는 데와 $[M : N]$이 한 소수의 거듭제곱이라는 데에 쓰입니다. 서로소라는 것은 아벨인 경우를 쓸 때와, 원소의 개수만으로 여부분군과 실로우 부분군을 알아볼 때 쓰입니다.

## 증명

:::idea
(1)은 $N$의 유도열의 마지막 항 $A$로, (2)는 두 여부분군이 공통으로 갖는 $p$-부분군 $Q$로 나누어 $|G|$에 대한 귀납을 쓴다.
:::

:::hint
$G$의 원소 $g$로 $gHg^{-1} = K$가 되면 $N$의 원소로도 할 수 있습니다. $g$를 $N$의 원소와 $H$의 원소의 곱으로 쓰십시오.
:::

:::hint
(2)에서 $H$와 $K$가 공통으로 $Q$를 품고 $Q$가 두 군에서 모두 정규이면, 두 군은 $N_G(Q)$ 안에 있습니다. 그 안에서 $N \cap N_G(Q)$의 여부분군이 되는지 확인하십시오.
:::

:::proof
먼저 다음을 확인한다. ($*$) $gHg^{-1} = K$인 $g \in G$가 있으면 $xHx^{-1} = K$인 $x \in N$이 있다. $NH = G$이므로 $g = xh$($x \in N$, $h \in H$)로 쓸 수 있고, 여부분군과 내부 반직곱의 (6)에 의해 $gHg^{-1} = xHx^{-1}$이다. 따라서 (1)과 (2)에서는 $H$와 $K$가 $G$에서 켤레임을 보이면 된다. 두 경우 모두 $|G|$에 대한 [[strong-induction|강한 귀납법]]을 쓴다. 귀납 가정은 원소가 $|G|$개보다 적은 군에 대한 같은 번호의 진술이다.

**(1)** $N = \{e\}$이면 $H = G = K$이다. $N \ne \{e\}$라 하자. [[derived-series|유도열]]의 (5)에 의해 $N^{(r)} = \{e\}$인 $0$ 이상의 정수 $r$이 있고, 그 가운데 가장 작은 것을 $r$이라 하면 $N^{(0)} = N \ne \{e\}$이므로 $r \ge 1$이다. $A = N^{(r-1)}$로 두자. $A \ne \{e\}$이고, $A$의 교환자 부분군이 $N^{(r)} = \{e\}$이므로 [[commutator-subgroup|교환자 부분군]]의 (4)에 의해 $A$는 아벨군이다. [[characteristic-subgroup|특성부분군]]의 (4)의 (iii)과 (3)의 (i)에 의해 $A$는 $G$의 정규부분군이다.

$\pi : G \to G/A$를 [[canonical-homomorphism|표준 준동형]]이라 하자. $A \subseteq N$이므로 여부분군과 내부 반직곱의 (8)의 (ii)에 의해 $\pi(H)$와 $\pi(K)$는 $G/A$에서 정규부분군 $\pi(N)$의 여부분군이다. $|\pi(N)| = |N|/|A|$는 $|N|$의 약수이고 지표는 $(|G|/|A|)/(|N|/|A|) = m$이므로 둘은 서로소이다. [[solvable-subgroups-and-images|가해군의 부분군과 준동형상]]의 (3)에 의해 $\pi(N)$은 가해군이고, $|G/A| < |G|$이다. 귀납 가정에 의해 $\pi(g)\pi(H)\pi(g)^{-1} = \pi(K)$인 $g \in G$가 있다. $H_1 = gHg^{-1}$로 두면 $\pi(H_1) = \pi(K)$이므로 $H_1A = KA$이다.

$L = KA$로 두자. [[product-of-subsets-of-a-group|부분집합의 곱]]의 (6)에 의해 $L = AK = AH_1$은 $G$의 부분군이고, $A$는 $L$의 아벨 정규부분군이다. $H_1$도 $N$의 여부분군이므로 $A \cap H_1 = \{e\}$이고 $A \cap K = \{e\}$이다. 따라서 $H_1$과 $K$는 군 $L$에서 $A$의 여부분군이고 $[L : A] = |K| = m$이다. $|A|$는 $|N|$을 나누므로 $m$과 서로소이다. [[complements-of-an-abelian-normal-subgroup|아벨 정규부분군의 여부분군]]의 (4)에 의해 $H_1$과 $K$는 $L$에서 켤레이고, 따라서 $H$와 $K$는 $G$에서 켤레이다.

**(2)** $m = 1$이면 $H = \{e\} = K$이다. $m \ge 2$라 하자. 네 단계로 나눈다.

*$p$-부분군 맞추기.* $G/N$은 원소가 둘 이상인 유한 가해군이므로, [[minimal-normal-subgroup|극소 정규부분군]]의 (1)과 (2)에 의해 $G/N$의 극소 정규부분군이 있고 그 원소의 개수는 $p^k$($p$는 소수, $k \ge 1$)이다. [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (2), (4), (5)에 의해 그것은 $N \subseteq M$인 $G$의 정규부분군 $M$의 상 $M/N$이고 $|M| = p^k|N|$이다. $p$는 $p^k = |M/N|$을 나누고 $p^k$는 $|G/N| = m$을 나누므로 $p \mid m$이고, $\gcd(|N|, m) = 1$이므로 $p \nmid |N|$이다.

여부분군과 내부 반직곱의 (8)의 (i)에 의해 $H \cap M$과 $K \cap M$은 군 $M$에서 $N$의 여부분군이므로 원소가 $[M : N] = p^k$개이다. $|M| = p^k|N|$이고 $p \nmid |N|$이므로 둘은 $M$의 [[sylow-subgroup|실로우 p-부분군]]이다. [[second-sylow-theorem|실로우 제2 정리]]의 (2)에 의해 $g(K \cap M)g^{-1} = H \cap M$인 $g \in M$이 있다. $K_1 = gKg^{-1}$은 $N$의 여부분군이고, $M$이 정규이므로
$$
\begin{aligned}
K_1 \cap M &= gKg^{-1} \cap gMg^{-1} \\
&= g(K \cap M)g^{-1} = H \cap M
\end{aligned}
$$
이다. $K$와 $K_1$이 켤레이므로 $H$와 $K_1$이 켤레임을 보이면 된다. $Q = H \cap M = K_1 \cap M$으로 두자. $|Q| = p^k \ge 2$이다.

*정규화 부분군으로 내려가기.* $M$이 $G$의 정규부분군이므로 정규부분군의 (6)에 의해 $Q$는 $H$의 정규부분군이고 $K_1$의 정규부분군이다. 따라서 $L = N_G(Q)$로 두면 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 (3)에 의해 $H \subseteq L$이고 $K_1 \subseteq L$이며, $Q$는 $L$의 정규부분군이다. $N_1 = N \cap L$로 두면 $N_1$은 $L$의 정규부분군이다. $N_1 \cap H \subseteq N \cap H = \{e\}$이고, $H \subseteq L$이므로 여부분군과 내부 반직곱의 (7)에 의해
$$H N_1 = H(N \cap L) = HN \cap L = L$$
이다. 따라서 $H$는 $L$에서 $N_1$의 여부분군이고, $K_1$도 마찬가지이다. 특히 $|L| = |N_1|\,m$이다.

*$Q$로 나누기.* $\pi : L \to L/Q$를 표준 준동형이라 하자. $Q \subseteq H$이므로 $|\pi(H)| = m/|Q|$이고, 같은 까닭으로 $|\pi(K_1)| = m/|Q|$이다. $\pi(N_1)$은 $L/Q$의 정규부분군이다. $N_1 \cap Q \subseteq N \cap H = \{e\}$이므로 $\pi$를 $N_1$로 제한한 것은 단사이고 $|\pi(N_1)| = |N_1|$이다. 따라서
$$
\begin{aligned}
|\pi(N_1)| \cdot |\pi(H)| &= \frac{|N_1|\,m}{|Q|} \\
&= |L/Q|
\end{aligned}
$$
이다. $|N_1|$은 $|N|$을 나누고 $m/|Q|$는 $m$을 나누므로 $|\pi(N_1)|$과 $|\pi(H)|$는 서로소이다. 여부분군과 내부 반직곱의 (4)의 (ii)에 의해 $\pi(H)$와 $\pi(K_1)$은 $L/Q$에서 $\pi(N_1)$의 여부분군이고, $\pi(N_1)$의 지표는 $m/|Q|$이다.

*귀납 가정 쓰기.* $|L/Q| \le |G|/|Q| < |G|$이다. 여부분군과 내부 반직곱의 (3)에 의해 $H \cong G/N$이므로 $H$는 가해군이고, $\pi(H)$는 그 준동형의 상이므로 가해군이다. $\pi(N_1)$로 나눈 $L/Q$의 몫군은 $\pi(H)$와 동형이므로 가해군이다(가해군의 부분군과 준동형상의 (3)). 귀납 가정에 의해 $\pi(\ell)\pi(H)\pi(\ell)^{-1} = \pi(K_1)$인 $\ell \in L$이 있다. 곧 $\pi(\ell H\ell^{-1}) = \pi(K_1)$이다. $Q$는 $L$의 정규부분군이므로 $Q = \ell Q\ell^{-1} \subseteq \ell H\ell^{-1}$이고 $Q \subseteq K_1$이다. $Q$를 품는 $L$의 부분군은 $\pi$에 의한 상으로 정해지므로(몫군의 부분군의 (3)) $\ell H\ell^{-1} = K_1$이다.

**(3)** $E = LN$으로 두면 $E$는 $N \subseteq E$인 $G$의 부분군이고 $E = NL$이다. $|N \cap L|$은 $|N|$과 $|L|$을 나누고 $|L|$은 $m$을 나누므로 $N \cap L = \{e\}$이다. 따라서 $L$은 $E$에서 $N$의 여부분군이고 $[E : N] = |L|$이며, 이것은 $|N|$과 서로소이다. 여부분군과 내부 반직곱의 (8)의 (i)에 의해 $E \cap H$도 $E$에서 $N$의 여부분군이다. $G/N$이 가해군이면 그 부분군 $E/N$도 가해군이다(가해군의 부분군과 준동형상의 (1)). 따라서 (1)이나 (2)를 군 $E$에 쓰면 $xLx^{-1} = E \cap H \subseteq H$인 $x \in N$이 있다.

**(4)** 여부분군과 내부 반직곱의 (4)의 (ii)에 의해 원소가 $m$개인 $G$의 부분군은 $N$의 여부분군이므로, 앞 문장은 (1)과 (2)이다. $H$가 정규부분군이면 모든 여부분군은 $xHx^{-1} = H$이므로 여부분군은 하나뿐이다. 거꾸로 여부분군이 $H$ 하나뿐이면, 같은 항목의 (6)에 의해 모든 $g \in G$에서 $gHg^{-1}$도 여부분군이므로 $gHg^{-1} = H$이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_7$ 위의 일차식으로 된 치환의 군]
$[a] \ne [0]$이고 $[b] \in \mathbb{Z}_7$일 때 $x \in \mathbb{Z}_7$을 $[a]x + [b]$로 보내는 치환을 $f_{a,b}$라 하고, 이런 치환 전체로 된 $S_{\mathbb{Z}_7}$의 부분군을 $G$라 합니다. $|G| = 42$입니다. $N = \{f_{1,b}\}$는 원소가 $7$개인 정규부분군이고 $[G : N] = 6$이며, $N$은 아벨군입니다.

$c \in \mathbb{Z}_7$마다 $c$를 고정하는 $G$의 원소 전체 $H_c$는 원소가 $6$개인 부분군입니다. $f_{1,b}$는 $[0]$을 $[b]$로 옮기므로 $f_{1,b}H_{[0]}f_{1,b}^{-1} = H_{[b]}$입니다. (1)에 의해 원소가 $6$개인 $G$의 부분군은 모두 $H_{[0]}$을 $N$의 원소로 옮긴 것이므로 $H_c$ 일곱 개가 전부입니다.

(3)은 원소의 개수가 $6$을 나누는 부분군이 어떤 $H_c$에 들어 있다고, 곧 $\mathbb{Z}_7$의 어떤 원소를 고정한다고 말합니다. 예를 들어 $f_{-1,b}$는 $\{f_{1,0}, f_{-1,b}\}$라는 원소 $2$개인 부분군을 만들고, $[4][b]$를 고정합니다. $-[4][b] + [b] = -[3][b] = [4][b]$이기 때문입니다.
:::

:::counterexample[서로소가 아니면 $G/N$이 가해군이어도 켤레가 아닐 수 있다]
$G = S_6$, $N = A_6$으로 둡니다. $G/N$은 원소가 $2$개이므로 가해군이지만 $|A_6| = 360$과 $2$는 서로소가 아닙니다. $\tau = (1\ 2)$와 $\rho = (1\ 2)(3\ 4)(5\ 6)$은 호환을 홀수 개 곱한 것이므로 홀치환이고 위수가 $2$입니다. 그러므로 $\{i, \tau\}$와 $\{i, \rho\}$는 모두 $A_6$의 여부분군입니다. 그런데 [[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)에 의해 $\tau$의 켤레는 모두 호환이고 $\rho$는 호환이 아니므로, 두 여부분군은 켤레가 아닙니다.
:::

## 역사와 맥락

Leandro Vendramin 의 노트는 (1)과 (2)를 증명한 다음, 파이트–톰슨 정리를 쓰면 $N$이나 $G/N$이 가해군이라는 가정을 뺄 수 있다고 적습니다. 그 정리는 원소의 개수가 홀수인 유한군이 모두 가해군이라는 것입니다. $|N|$과 $[G : N]$이 서로소이면 적어도 하나는 홀수이므로 $N$이나 $G/N$ 가운데 하나는 저절로 가해군이 됩니다. 이 사이트는 파이트–톰슨 정리를 증명하지 않으므로 진술에 가정을 남겨 둡니다.

## 확인 질문

:::check[$A_4$에서 원소가 $3$개인 부분군이 모두 켤레라는 것을 이 정리로 얻는 방법은 무엇인가?]
$N = V$로 둡니다. $|V| = 4$와 $[A_4 : V] = 3$은 서로소이고 $V$는 아벨군이므로 가해군입니다. (4)에 의해 원소가 $3$개인 부분군은 어느 둘도 켤레입니다. 원소가 $3$개인 부분군은 $A_4$의 실로우 $3$-부분군이므로 실로우 제2 정리로도 같은 결론을 얻습니다. (1)은 여기에 더해 $V$의 원소만으로 옮길 수 있다는 것까지 말합니다.
:::

:::check[(2)의 증명에서 $K$를 $K_1$로 바꾸지 않고 바로 $Q = H \cap M$의 정규화 부분군으로 내려가면 무엇이 잘못되는가?]
$K$가 $N_G(Q)$에 들어 있다는 보장이 없습니다. $K$가 정규화하는 것은 $K \cap M$이고, 이것은 $H \cap M$과 다를 수 있습니다. 먼저 실로우 제2 정리로 두 조각을 같게 만들어야 두 여부분군이 한 정규화 부분군 안에 들어옵니다.
:::
