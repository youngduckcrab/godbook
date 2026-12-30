---
title: 군의 코호몰로지 군
title_en: Cohomology Groups of a Group
aliases: [군 코호몰로지, 코호몰로지 군, 코호몰로지류, 코사이클, 코경계, n-코사이클, n-코경계, group cohomology, cohomology group, cocycle, coboundary, cohomology class]
kind: definition
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 코경계 사상의 핵의 원소를 n-코사이클, 바로 앞 코경계 사상의 값을 n-코경계라 하고, 코사이클의 군을 코경계의 부분군으로 나눈 몫을 n차 코호몰로지 군이라 한다. 0차는 불변원의 군이다. 원소가 하나인 군에서는 1차부터 모두 사라지고, G 와 A 가 유한하면 유한하며, A 를 0 으로 만드는 정수는 코호몰로지도 0 으로 만든다. 직합의 코호몰로지는 직합이다.
requires: [group, g-module, group-cochain-complex, chain-complex, invariants-and-norm-map, quotient-module, subset-of-finite-set, image-of-finite-set, chain-map-and-induced-map]
sources:
  - ref: mathlib4-group-cohomology
    loc: "RepresentationTheory/Homological/GroupCohomology/Basic.lean:181–182 (groupCohomology), 213–224 (원소가 하나인 군)"
    checked: original
    note: "출처는 군 코호몰로지를 비동차 코사슬 복합체의 호몰로지로 정의한다. 이 항목의 정의와 같다. (3)의 앞부분에 해당하는 것을 출처는 Ext 와의 동형과 사영성으로 얻고, 이 항목은 코경계 사상을 직접 계산한다."
  - ref: mathlib4-group-cohomology
    loc: "RepresentationTheory/Homological/GroupCohomology/LowDegree.lean:102–105 (d₀₁_ker_eq_invariants)"
    checked: original
    note: "출처의 보조정리는 0차 코경계 사상의 핵이 불변원 전체라는 것이다. (2)의 첫 등식이다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.1절 p.11–12"
    checked: original
    note: "출처는 H^n(G, M) 을 Ext 로 보고, 사영 분해로 계산한다. 이 항목과 출발점이 다르다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.4절, Proposition 2.14 와 그 증명 p.21"
    checked: original
    note: "출처는 유한군이 ℤ 에 자명하게 작용하면 H¹(G, ℤ) = 0 임을 1-코사이클이 군 준동형이라는 것에서 얻는다. 예시 '원소가 둘인 군과 정수'의 자명한 작용의 계산과 같은 발상이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이며 $A$가 [[g-module|G-가군]]이라 하자. $C^n(G, A)$, $d^n$과 사슬 복합체 $C(G, A)$는 [[group-cochain-complex|군의 코사슬 복합체]]의 것이고, 사슬 복합체의 $Z_p$, $B_p$, $H_p$는 [[chain-complex|R-가군의 사슬 복합체와 그 호몰로지]]의 것이다. 불변원의 군 $A^G$는 [[invariants-and-norm-map|불변원과 노름 사상]]의 것이다.

**코사이클, 코경계, 코호몰로지 군.** 정수 $n$에 대하여
$$
\begin{aligned}
Z^n(G, A) &= \operatorname{Ker} d^n, \\
B^n(G, A) &= \{d^{n-1}h : \\
&\qquad h \in C^{n-1}(G, A)\}
\end{aligned}
$$
로 정하고, 앞의 것의 원소를 **$n$-코사이클**($n$-cocycle), 뒤의 것의 원소를 **$n$-코경계**($n$-coboundary)라 한다. 아래 (1)에 의해 $B^n(G, A)$는 $Z^n(G, A)$의 부분군이다. 몫군
$$
H^n(G, A) = Z^n(G, A) / B^n(G, A)
$$
을 $G$의 $A$ 계수 **$n$차 코호몰로지 군**($n$th cohomology group)이라 한다. $f \in Z^n(G, A)$의 잉여류 $f + B^n(G, A)$를 $[f]$로 쓰고 $f$의 **코호몰로지류**(cohomology class)라 한다.

다음이 성립한다. 아래에서 $n$은 정수이다.

1. (기본)
   - (i) $Z^n(G, A)$, $B^n(G, A)$, $H^n(G, A)$는 차례로 $Z_{-n}(C(G, A))$, $B_{-n}(C(G, A))$, $H_{-n}(C(G, A))$이고, $B^n(G, A) \subseteq Z^n(G, A)$이다. $n < 0$이면 $H^n(G, A)$는 원소가 하나이다.
   - (ii) $f, f' \in Z^n(G, A)$에 대하여 $[f] = [f']$인 것은 정확히 $f - f' = d^{n-1}h$인 $h \in C^{n-1}(G, A)$가 있을 때이다. 특히 $[f] = 0$인 것은 정확히 $f \in B^n(G, A)$일 때이다. 정수 $q$에 대하여 $[f] + [f'] = [f + f']$이고 $q \cdot [f] = [q \cdot f]$이다.
2. (0차) $Z^0(G, A) = A^G$이고 $B^0(G, A) = \{0\}$이다. 각 $a \in A^G$를 $[a]$로 보내는 함수 $A^G \to H^0(G, A)$는 군의 동형사상이다.
3. (원소가 하나인 군, 원소가 하나인 가군) $G = \{e\}$이면 $n \ge 1$인 모든 $n$에서 $H^n(G, A) = \{0\}$이다. $A = \{0\}$이면 모든 $n$에서 $H^n(G, A) = \{0\}$이다.
4. (유한성) $G$와 $A$가 유한집합이면 $H^n(G, A)$는 유한군이다.
5. (계수를 없애는 정수) $m$이 정수이고 모든 $a \in A$에서 $m \cdot a = 0$이면, 모든 $\xi \in H^n(G, A)$에서 $m \cdot \xi = 0$이다.
6. (직합) $A'$이 $G$-가군이라 하고 $n \ge 0$이라 하자. 직합 $A \oplus A'$ 값의 $n$-코사슬 $f$의 두 성분을 $f_1 \in C^n(G, A)$, $f_2 \in C^n(G, A')$이라 하자. 각 $[f]$를 $([f_1], [f_2])$로 보내는 함수
   $$
   \begin{aligned}
   &H^n(G, A \oplus A') \\
   &\quad \to H^n(G, A) \oplus H^n(G, A')
   \end{aligned}
   $$
   가 있고, 그것은 군의 동형사상이다.
:::

:::english
Let $G$ be a group with identity $e$ and let $A$ be a $G$-module. $C^n(G, A)$, $d^n$ and the chain complex $C(G, A)$ are those of the entry on the cochain complex of a group, and $Z_p$, $B_p$, $H_p$ of a chain complex are those of the entry on chain complexes. The group of invariants $A^G$ is that of the entry on invariants and the norm map.

**Cocycles, coboundaries, cohomology groups.** For an integer $n$ put
$$
\begin{aligned}
Z^n(G, A) &= \operatorname{Ker} d^n, \\
B^n(G, A) &= \{d^{n-1}h : \\
&\qquad h \in C^{n-1}(G, A)\}.
\end{aligned}
$$
Elements of the former are called **$n$-cocycles** and elements of the latter **$n$-coboundaries**. By (1) below, $B^n(G, A)$ is a subgroup of $Z^n(G, A)$. The quotient group
$$
H^n(G, A) = Z^n(G, A) / B^n(G, A)
$$
is called the **$n$th cohomology group** of $G$ with coefficients in $A$. For $f \in Z^n(G, A)$ the coset $f + B^n(G, A)$ is written $[f]$ and called the **cohomology class** of $f$.

The following hold, where $n$ is an integer.

1. (Basics)
   - (i) $Z^n(G, A)$, $B^n(G, A)$, $H^n(G, A)$ are $Z_{-n}(C(G, A))$, $B_{-n}(C(G, A))$, $H_{-n}(C(G, A))$ respectively, and $B^n(G, A) \subseteq Z^n(G, A)$. If $n < 0$, then $H^n(G, A)$ has one element.
   - (ii) For $f, f' \in Z^n(G, A)$ we have $[f] = [f']$ exactly when there is $h \in C^{n-1}(G, A)$ with $f - f' = d^{n-1}h$. In particular $[f] = 0$ exactly when $f \in B^n(G, A)$. For an integer $q$ we have $[f] + [f'] = [f + f']$ and $q \cdot [f] = [q \cdot f]$.
2. (Degree 0) $Z^0(G, A) = A^G$ and $B^0(G, A) = \{0\}$. The function $A^G \to H^0(G, A)$ sending each $a \in A^G$ to $[a]$ is an isomorphism of groups.
3. (The group with one element, the module with one element) If $G = \{e\}$, then $H^n(G, A) = \{0\}$ for all $n \ge 1$. If $A = \{0\}$, then $H^n(G, A) = \{0\}$ for all $n$.
4. (Finiteness) If $G$ and $A$ are finite sets, then $H^n(G, A)$ is a finite group.
5. (Integers killing the coefficients) If $m$ is an integer with $m \cdot a = 0$ for all $a \in A$, then $m \cdot \xi = 0$ for all $\xi \in H^n(G, A)$.
6. (Direct sums) Let $A'$ be a $G$-module and $n \ge 0$. For an $n$-cochain $f$ with values in the direct sum $A \oplus A'$ let $f_1 \in C^n(G, A)$ and $f_2 \in C^n(G, A')$ be its two components. There is a function
   $$
   \begin{aligned}
   &H^n(G, A \oplus A') \\
   &\quad \to H^n(G, A) \oplus H^n(G, A')
   \end{aligned}
   $$
   sending each $[f]$ to $([f_1], [f_2])$, and it is an isomorphism of groups.
:::

## 직관

$d^n \circ d^{n-1}$이 $0$이므로 $n$-코경계는 언제나 $n$-코사이클입니다. 코호몰로지 군은 그 거꾸로가 얼마나 어긋나는지를 잽니다. "$d^nf = 0$이라는 조건을 만족하는 함수가 모두 뻔한 까닭, 곧 $d^{n-1}h$ 꼴이라는 까닭으로 그런가?"라는 물음의 답이 "그렇다"이면 $H^n(G, A) = \{0\}$이고, 아니면 뻔하지 않은 것들이 $H^n(G, A)$의 $0$이 아닌 원소로 남습니다.

$0$차는 불변원입니다. $1$차에서 뻔한 것은 $g$를 $ga - a$로 보내는 함수입니다. 아래 첫째 예에서는 $f(\sigma)$가 홀수인 코사이클이 그런 꼴이 되지 못하고 남습니다.

(3)–(5)는 계산하기 전에 알 수 있는 것들입니다. 군과 계수가 모두 유한하면 코호몰로지도 유한하고, 계수를 없애는 정수는 코호몰로지도 없앱니다. 원소가 하나인 군에서는 $1$차부터 남는 것이 없습니다. $0$차는 이때 $A$ 전체이므로 사라지지 않을 수 있습니다.

## 증명

:::idea
거의 모두 사슬 복합체의 일반론을 번호만 바꾸어 읽은 것이다. 새로 계산하는 것은 원소가 하나인 군뿐이고, 이때 코경계 사상은 항등 사상과 영 사상이 번갈아 나온다.
:::

:::hint
(3)에서 $G^n$의 원소는 $(e, \dots, e)$ 하나이므로 $n$-코사슬은 값 하나이다. $d^nf$의 값은 그 값에 $+$, $-$를 번갈아 붙인 $n + 2$개의 항의 합이다.
:::

:::proof
$C = C(G, A)$라 하자. 군의 코사슬 복합체의 (3)에 의해 $C_p = C^{-p}(G, A)$이고 $\partial_p = d^{-p}$이다.

**(1)** (i) $\partial_{-n} = d^n$이고 $\partial_{-n+1} = d^{n-1}$이므로 $Z_{-n}(C) = \operatorname{Ker} d^n$이고 $B_{-n}(C)$는 $d^{n-1}$의 값 전체이다. 사슬 복합체의 (1)에 의해 뒤의 것은 앞의 것에 포함되는 부분가군, 곧 부분군이다. [[quotient-module|몫가군]]의 (7)의 (ii)에 의해 $H_{-n}(C)$의 덧셈군은 몫군 $Z^n(G, A)/B^n(G, A)$이다. $n < 0$이면 $C_{-n}$이 영가군이므로 사슬 복합체의 (3)의 (iii)에 의해 $H_{-n}(C)$는 영가군이다.

(ii) 사슬 복합체의 (2)를 $p = -n$에 쓴 것이다.

**(2)** $a \in A$에 대하여 $d^0a = 0$이라는 것은 모든 $g \in G$에서 $ga - a = 0$이라는 것이다. 곧 $Z^0(G, A) = A^G$이다. $C_1 = C^{-1}(G, A)$가 영가군이므로 사슬 복합체의 (3)의 (ii)에 의해 $B^0(G, A) = \{0\}$이고 $a$를 $[a]$로 보내는 함수는 동형사상이다.

**(3)** $G = \{e\}$이고 $n \ge 0$이라 하자. $G^n$의 원소는 모든 항이 $e$인 열 하나이므로, $f \in C^n(G, A)$를 그 열에서의 값 $a$로 적을 수 있다. $d^n$의 식에 나오는 열은 모두 항이 $e$뿐인 열이고 $ea = a$이므로 $d^nf$의 값은
$$
\sum_{i=0}^{n+1} (-1)^i a
$$
이다. 항이 $n + 2$개이므로 이 합은 $n$이 홀수이면 $a$, 짝수이면 $0$이다. $n \ge 1$이라 하자. $n$이 홀수이면 $d^nf = 0$일 때 $a = 0$이므로 $Z^n(G, A) = \{0\}$이다. $n$이 짝수이면 $n - 1$은 $1$ 이상인 홀수이므로, 값이 $a$인 $n$-코사슬은 값이 $a$인 $(n-1)$-코사슬의 $d^{n-1}$에 의한 값이다. 따라서 $B^n(G, A) = C^n(G, A)$이고 $Z^n(G, A) = B^n(G, A)$이다. 어느 경우에나 $H^n(G, A) = \{0\}$이다.

$A = \{0\}$이면 모든 $C^n(G, A)$의 원소가 하나이므로 사슬 복합체의 (3)의 (iii)에 의해 $H^n(G, A) = \{0\}$이다.

**(4)** 군의 코사슬 복합체의 (1)에 의해 $C^n(G, A)$는 유한집합이다. [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $Z^n(G, A)$도 유한집합이고, 각 $f$를 $[f]$로 보내는 함수 $Z^n(G, A) \to H^n(G, A)$는 전사이므로 [[image-of-finite-set|유한집합의 상]]의 4에 의해 $H^n(G, A)$도 유한집합이다.

**(5)** $f \in Z^n(G, A)$이면 $n \ge 0$일 때 $m \cdot f$의 각 값은 $f$의 값의 $m$배이므로 $0$이고, $n < 0$일 때는 $f = 0$이다. 따라서 (1)의 (ii)에 의해 $m \cdot [f] = [m \cdot f] = 0$이다.

**(6)** $A'' = A \oplus A'$이라 하자. $n \ge 0$이면 $f \in C^n(G, A'')$을 $(f_1, f_2)$로 보내는 함수 $\kappa^n : C^n(G, A'') \to C^n(G, A) \oplus C^n(G, A')$은 전단사이고, 직합의 덧셈이 성분마다의 것이므로 군 준동형이다. $n < 0$이면 $\kappa^n$을 두 영가군 사이의 하나뿐인 함수로 정한다. $A''$에서 $g(a, a') = (ga, ga')$이고 합과 부호도 성분마다 계산하므로, $d^nf$의 두 성분은 $d^nf_1$, $d^nf_2$이다. 따라서 정수 $p$마다 $\kappa^{-p}$를 놓은 것은 사슬 복합체 $C(G, A'')$에서 직합 $C(G, A) \oplus C(G, A')$으로의 [[chain-map-and-induced-map|사슬 동형사상]]이다. 사슬 사상과 유도 사상의 (5)에 의해 이것은 호몰로지의 동형사상을 유도하고, 그 값은 $[f]$에서 $(f_1, f_2)$의 호몰로지류이다. 여기에 사슬 복합체의 (5)의 (ii)의 동형사상 $\theta_{-n}$을 이어서 하면 $[f]$를 $([f_1], [f_2])$로 보내는 동형사상을 얻는다.
:::

## 예시와 반례

:::example[원소가 둘인 군과 정수]
$G = \{e, \sigma\}$가 원소가 둘인 군이라 합시다. [[group-cochain-complex|군의 코사슬 복합체]]의 예 '원소가 둘인 군의 1-코사슬'에서 본 대로 $f \in Z^1(G, \mathbb{Z})$인 것은 정확히 $f(e) = 0$이고 $\sigma f(\sigma) = -f(\sigma)$일 때입니다.

작용이 자명하면 $f(\sigma) = 0$이므로 $Z^1(G, \mathbb{Z}) = \{0\}$이고 $H^1(G, \mathbb{Z}) = \{0\}$입니다. 작용이 $\sigma a = -a$이면 $f(\sigma)$는 아무 정수나 될 수 있고, $d^0a$는 $\sigma$에서 값이 $-2a$입니다. 그래서 $[f]$를 $f(\sigma) + 2\mathbb{Z}$로 보내는 함수는 $H^1(G, \mathbb{Z})$에서 $\mathbb{Z}/2\mathbb{Z}$로의 동형사상입니다. 같은 군과 같은 아벨군이라도 작용이 다르면 코호몰로지가 다릅니다.
:::

:::example[직합으로 나누어 계산하기]
같은 $G$가 $\mathbb{Z} \oplus \mathbb{Z}$에 $\sigma(a, b) = (a, -b)$로 작용한다고 합시다. 이것은 자명한 $G$-가군 $\mathbb{Z}$와 부호를 바꾸는 $G$-가군 $\mathbb{Z}$의 직합이므로, (6)과 앞의 예에 의해 $H^1(G, \mathbb{Z} \oplus \mathbb{Z})$는 원소가 하나인 군과 $\mathbb{Z}/2\mathbb{Z}$의 직합이고, 원소는 $2$개입니다.
:::

:::counterexample[원소가 하나인 군의 0차]
(3)의 앞부분은 $n = 0$에서 성립하지 않습니다. $G = \{e\}$이고 $A = \mathbb{Z}$이면 (2)에 의해 $H^0(G, \mathbb{Z}) \cong \mathbb{Z}^G = \mathbb{Z}$입니다.
:::

:::counterexample[유한군의 무한한 1차 코호몰로지]
(4)에서 $A$가 유한집합이라는 가정을 뺄 수 없습니다. $G = \{e, \sigma\}$이고 $A$가 자연수의 집합 $\mathbb{N}$에서 $\mathbb{Z}_2$로의 함수 전체에 값마다의 덧셈을 준 군이며 작용이 자명하다고 합시다. 모든 $a \in A$에서 $a + a = 0$, 곧 $\sigma a = a = -a$이므로 $1$-코사이클은 $f(e) = 0$이고 $f(\sigma)$가 아무 원소나인 함수입니다. 자명한 작용에서 $d^0a = 0$이므로 $B^1(G, A) = \{0\}$이고, $H^1(G, A) \cong A$입니다. 자연수 $k$마다 $k$에서만 값이 $[1]$인 함수가 있으므로 $A$는 무한집합입니다.
:::

## 확인 질문

:::check[$n \ge 0$이고 $\mathbb{Z}_m$이 $G$-가군일 때 $H^n(G, \mathbb{Z}_m)$의 원소에 $m$을 곱하면?]
$0$입니다. 모든 $a \in \mathbb{Z}_m$에서 $m \cdot a = 0$이므로 (5)에 의해 $G$가 무엇이든, 작용이 무엇이든 그렇습니다.
:::

:::check[$a, b \in A^G$이고 $H^0(G, A)$에서 $[a] = [b]$이면 $a = b$인가?]
같습니다. $B^0(G, A) = \{0\}$이므로 $[a] = [b]$이면 $a - b \in \{0\}$입니다. (2)의 함수가 단사라는 것입니다.
:::
