---
title: 1차 코호몰로지의 계산
title_en: Computations of First Cohomology
aliases: [1차 코호몰로지의 계산, 부호 작용의 1차 코호몰로지, 이면체군의 여부분군, examples of first cohomology, complements in dihedral groups]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 부호를 바꾸는 작용, 자명한 작용, 자리를 돌리는 작용의 1차 코호몰로지를 계산한다. 이면체군에서 회전 부분군의 여부분군의 켤레류가 하나인지 둘인지가 n 의 홀짝으로 갈린다는 것을 얻는다.
requires: [cohomology-groups-of-a-group, g-module, internal-semidirect-product, crossed-homomorphisms-and-complements, group, dihedral-group, semidirect-product, commutator-subgroup, first-cohomology-of-a-cyclic-group, index-two-subgroup-is-normal, low-degree-cocycles, homomorphism-through-a-quotient, order-divides-group-order, sum-over-a-finite-set-in-an-abelian-group, semidirect-product-examples]
sources:
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.4절, Proposition 2.14 의 증명 p.21"
    checked: original
    note: "출처는 유한군 G 가 ℤ 에 자명하게 작용하면 1-코사이클이 군 준동형이고 G 의 원소의 위수가 유한하므로 H¹(G, ℤ) = 0 이라고 적는다. (4)의 마지막 문장의 특별한 경우이다. 같은 증명의 앞부분은 유한군이 ℚ 에 자명하게 작용할 때 테이트 코호몰로지가 모두 0 이라는 것을 보이는데, 마지막 확인 질문은 그 1차의 경우와 같다."
  - ref: mathlib4-group-cohomology
    loc: "RepresentationTheory/Homological/GroupCohomology/LowDegree.lean:999–1004 (H1IsoOfIsTrivial)"
    checked: original
    note: "출처는 작용이 자명한 표현에서 H¹ 이 군 준동형 G → A 의 군과 동형임을 적는다. (4)의 첫 주장이다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "1.1절, Definition 1.1 p.6; 2.4절, Corollary 2.1 p.20"
    checked: original
    note: "출처는 원소가 하나인 부분군에서 쌍대유도한 가군의 코호몰로지가 0 이라고 적는다. (5)의 M 은 ℤ_n 에서 A 로의 함수의 가군이므로, (5)는 그것의 유한 순환군과 1차의 경우와 같은 발상이다."
proof: full
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
코호몰로지 군 $H^1(G, A)$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이고, $G$-가군과 자명한 $G$-가군은 [[g-module|G-가군]]의 것이다. 여부분군은 [[internal-semidirect-product|여부분군과 내부 반직곱]]의 것이고, 두 여부분군이 켤레라는 것은 [[crossed-homomorphisms-and-complements|교차 준동형과 여부분군]]의 (3)의 뜻이다. 다음이 성립한다.

1. (부호를 바꾸는 작용) $G = \{e, \sigma\}$가 원소가 둘인 [[group|군]]이고 $A$가 모든 $a \in A$에서 $\sigma a = -a$인 $G$-가군이면, $[f]$를 $f(\sigma) + 2A$로 보내는 함수는 동형사상 $H^1(G, A) \to A/2A$이다. 여기서 $2A = \{a + a : a \in A\}$이다. 특히 $H^1(G, \mathbb{Z})$의 원소는 $2$개이고, 자연수 $n$에 대하여 $H^1(G, \mathbb{Z}_n)$의 원소는 $n$이 홀수이면 $1$개, 짝수이면 $2$개이다.
2. (이면체군의 여부분군) $n \ge 3$이고 $D_n$, $r$, $s$가 [[dihedral-group|이면체군]]의 것이라 하자. $D_n$에서 $\langle r \rangle$의 여부분군은 정확히 $0 \le k \le n - 1$인 정수 $k$에 대한 $\{e, r^ks\}$이고, 모두 $n$개이다. $\{e, r^ks\}$와 $\{e, r^ls\}$가 $D_n$에서 켤레인 것은, $n$이 홀수이면 언제나이고 $n$이 짝수이면 정확히 $k - l$이 짝수일 때이다.
3. (무한한 경우) $\beta : \mathbb{Z}_2 \to \operatorname{Aut}(\mathbb{Z})$가 $\beta([1])(x) = -x$인 준동형이고 $E = \mathbb{Z} \rtimes_\beta \mathbb{Z}_2$가 [[semidirect-product|반직곱]]이라 하자. $E$에서 $\mathbb{Z} \times \{[0]\}$의 여부분군은 정확히 정수 $k$에 대한 $\{(0, [0]), (k, [1])\}$이고, $k$와 $l$에 대응하는 두 여부분군이 켤레인 것은 정확히 $k - l$이 짝수일 때이다.
4. (자명한 작용) $G$가 군이고 $A$가 자명한 $G$-가군이라 하자. $f$를 $[f]$로 보내는 함수는 군 준동형 $G \to A$ 전체에 값마다의 덧셈을 준 군에서 $H^1(G, A)$로의 동형사상이고, 그런 $f$는 모두 [[commutator-subgroup|교환자 부분군]] 위에서 값이 $0$이다. 따라서 $H^1(G, A)$는 준동형 $G/\langle \operatorname{Comm}(G) \rangle \to A$ 전체의 군과 동형이다. $G$가 유한군이고 위수가 유한한 $A$의 원소가 $0$뿐이면 $H^1(G, A) = \{0\}$이다.
5. (자리를 돌리는 작용) $n$이 자연수이고 $A$가 덧셈 표기로 쓰는 아벨군이며, $M$이 함수 $\mathbb{Z}_n \to A$ 전체에 값마다의 덧셈을 준 아벨군이라 하자. $x, y \in \mathbb{Z}_n$, $m \in M$에 대하여 $x$가 $m$을 보내는 값 $xm$을 $(xm)(y) = m(y - x)$로 정하면 $M$은 $\mathbb{Z}_n$-가군이고 $H^1(\mathbb{Z}_n, M) = \{0\}$이다.
:::

:::english
The cohomology group $H^1(G, A)$ is that of the entry on cohomology groups, and $G$-modules and trivial $G$-modules are those of the entry on $G$-modules. Complements are those of the entry on complements and internal semidirect products, and conjugacy of complements is in the sense of (3) of the entry on crossed homomorphisms and complements. The following hold.

1. (Change of sign) Let $G = \{e, \sigma\}$ be a group with two elements and let $A$ be a $G$-module with $\sigma a = -a$ for all $a \in A$. The function sending $[f]$ to $f(\sigma) + 2A$ is an isomorphism $H^1(G, A) \to A/2A$, where $2A = \{a + a : a \in A\}$. In particular $H^1(G, \mathbb{Z})$ has $2$ elements, and for a natural number $n$ the group $H^1(G, \mathbb{Z}_n)$ has $1$ element if $n$ is odd and $2$ elements if $n$ is even.
2. (Complements in dihedral groups) Let $n \ge 3$ and let $D_n$, $r$, $s$ be those of the entry on dihedral groups. The complements of $\langle r \rangle$ in $D_n$ are exactly the $\{e, r^ks\}$ for integers $k$ with $0 \le k \le n - 1$, and there are $n$ of them. The complements $\{e, r^ks\}$ and $\{e, r^ls\}$ are always conjugate in $D_n$ if $n$ is odd, and are conjugate exactly when $k - l$ is even if $n$ is even.
3. (An infinite case) Let $\beta : \mathbb{Z}_2 \to \operatorname{Aut}(\mathbb{Z})$ be the homomorphism with $\beta([1])(x) = -x$ and let $E = \mathbb{Z} \rtimes_\beta \mathbb{Z}_2$ be the semidirect product. The complements of $\mathbb{Z} \times \{[0]\}$ in $E$ are exactly the $\{(0, [0]), (k, [1])\}$ for integers $k$, and the complements corresponding to $k$ and $l$ are conjugate exactly when $k - l$ is even.
4. (Trivial action) Let $G$ be a group and let $A$ be a trivial $G$-module. Sending $f$ to $[f]$ is an isomorphism to $H^1(G, A)$ from the group of all group homomorphisms $G \to A$ with pointwise addition, and every such $f$ has value $0$ on the commutator subgroup. Hence $H^1(G, A)$ is isomorphic to the group of all homomorphisms $G/\langle \operatorname{Comm}(G) \rangle \to A$. If $G$ is finite and $0$ is the only element of $A$ of finite order, then $H^1(G, A) = \{0\}$.
5. (Rotating positions) Let $n$ be a natural number, let $A$ be an abelian group written additively, and let $M$ be the abelian group of all functions $\mathbb{Z}_n \to A$ with pointwise addition. For $x, y \in \mathbb{Z}_n$ and $m \in M$ let $xm$, the element to which $x$ sends $m$, be given by $(xm)(y) = m(y - x)$. Then $M$ is a $\mathbb{Z}_n$-module and $H^1(\mathbb{Z}_n, M) = \{0\}$.
:::

## 직관

앞의 세 도구로 실제 값을 구해 봅니다. 순환군에서는 노름 사상의 핵을 $\sigma a - a$ 꼴의 원소로 나누면 되고, 작용이 자명하면 준동형을 세면 되고, 여부분군과의 대응을 쓰면 답을 군 안에서 눈으로 볼 수 있습니다.

이면체군이 좋은 예입니다. $\langle r \rangle$의 여부분군은 반사 하나가 생성하는 부분군입니다. 정$n$각형에서 $n$이 홀수이면 반사의 축이 모두 꼭짓점과 맞은편 변의 가운데를 지나므로 한 종류이고, $n$이 짝수이면 꼭짓점 둘을 지나는 축과 변의 가운데 둘을 지나는 축의 두 종류입니다. 이 종류의 수가 $H^1$의 원소의 개수입니다.

(5)는 코호몰로지가 사라지는 전형적인 모양입니다. 값의 자리를 군이 빙 돌리기만 하면, 합이 $0$인 함수는 언제나 이웃한 값의 차로 적힙니다.

## 증명

:::idea
(1)과 (5)는 순환군의 1차 코호몰로지로, (2)와 (3)은 교차 준동형과 여부분군의 대응으로, (4)는 낮은 차수의 코사이클의 (4)로 구한다.
:::

:::hint
(5)에서는 합이 $0$인 $m$에 대하여 $b([i]) = -\sum_{j=1}^{i} m([j])$로 둔다.
:::

:::proof
**(1)** $G$는 $\sigma$가 생성원인 순환군이고 $\operatorname{Nm}_G(a) = a + (-a) = 0$이며 $\sigma a - a = -(a + a)$이다. $(\sigma - 1)(A) = 2A$이므로 [[first-cohomology-of-a-cyclic-group|순환군의 1차 코호몰로지]]의 (1)에서 나온다. $\mathbb{Z}/2\mathbb{Z}$의 원소는 $2$개이다. $2\mathbb{Z}_n$은 $[2]$가 생성하는 $\mathbb{Z}_n$의 부분군이다. $n$이 홀수이면 $[1] = [n + 1]$이고 $n + 1$이 짝수이므로 $2\mathbb{Z}_n = \mathbb{Z}_n$이다. $n = 2q$이면 $[1] \in 2\mathbb{Z}_n$이라 할 때 $1 - 2x$가 $n$의 배수, 곧 짝수인 정수 $x$가 있어야 하므로 $[1] \notin 2\mathbb{Z}_n$이고, $[x]$가 $2\mathbb{Z}_n$이나 $[1] + 2\mathbb{Z}_n$에 속하므로 몫의 원소는 $2$개이다.

**(2)** $\{e, s\}$는 $\langle r \rangle$의 여부분군이다. $s \notin \langle r \rangle$이고 이면체군의 (2)에 의해 $D_n$의 원소는 $r^k$나 $r^ks$이기 때문이다. $\langle r \rangle$은 [[index-two-subgroup-is-normal|지표가 2인 부분군]]의 (3)에 의해 정규부분군이고 아벨군이다. 교차 준동형과 여부분군의 (4)를 $N = \langle r \rangle$, $K = \{e, s\}$에 쓴다. 이면체군의 (5)에 의해 $sr^ks^{-1} = r^{-k}$이므로 $N$은 $s$가 역원을 취하는 $K$-가군이고, (1)과 순환군의 1차 코호몰로지의 (1)에 의해 교차 준동형 $f$는 $f(s) = r^k$($0 \le k \le n - 1$)마다 하나씩 있다. 대응하는 여부분군은 $\{e, r^ks\}$이다. $k$와 $l$에 대응하는 두 여부분군이 켤레인 것은 정확히 $r^{k-l}$이 어떤 $r^{2j}$일 때이다. 이면체군의 (3)에 의해 이것은 $k - l - 2j$가 $n$의 배수인 정수 $j$가 있다는 것이다. $n$이 짝수이면 이것은 $k - l$이 짝수라는 것이다. $n$이 홀수이면 $k - l$과 $k - l - n$ 가운데 하나가 짝수이므로 언제나 성립한다.

**(3)** 교차 준동형과 여부분군의 $H$를 $\mathbb{Z}_2$, $A$를 $\beta$로 정한 $\mathbb{Z}_2$-가군 $\mathbb{Z}$로 둔다. (1)과 순환군의 1차 코호몰로지의 (1)에 의해 교차 준동형은 $f([0]) = 0$, $f([1]) = k$인 것이 정수 $k$마다 하나씩 있다. 그 항목의 (1)과 (2)에 의해 여부분군은 $\{(0, [0]), (k, [1])\}$이고, $k$와 $l$에 대응하는 둘이 켤레인 것은 정확히 $k - l \in 2\mathbb{Z}$일 때이다.

**(4)** 첫 주장은 [[low-degree-cocycles|낮은 차수의 코사이클]]의 (4)이다. $A$가 아벨군이므로 교환자 부분군의 (5)에 의해 준동형 $f : G \to A$의 핵은 $\langle \operatorname{Comm}(G) \rangle$을 포함하고, [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (1)에 의해 $f = \psi \circ \pi$인 준동형 $\psi : G/\langle \operatorname{Comm}(G) \rangle \to A$가 정확히 하나 있다. 여기서 $\pi$는 표준 준동형이다. $\psi$를 $\psi \circ \pi$로 보내는 함수는 덧셈을 보존하는 전단사이므로 동형사상이다. $G$가 유한군이면 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)에 의해 $|G| \cdot f(g) = f(g^{|G|}) = 0$이므로 $f(g)$의 위수는 유한하다. 그런 원소가 $0$뿐이면 $f = 0$이다.

**(5)** $x, x' \in \mathbb{Z}_n$이면 $(x(x'm))(y) = (x'm)(y - x) = m(y - x - x')$이므로 $x(x'm) = (x + x')m$이고, $[0]m = m$, $x(m + m') = xm + xm'$이다. 따라서 $M$은 $\mathbb{Z}_n$-가군이다. $\mathbb{Z}_n$은 $\sigma = [1]$이 생성원인 순환군이다. $m \in M$이면 모든 $y$에서
$$
\begin{aligned}
(\operatorname{Nm}(m))(y) &= \sum_{x \in \mathbb{Z}_n} m(y - x) \\
&= \sum_{z \in \mathbb{Z}_n} m(z)
\end{aligned}
$$
이다. 여기서 $\operatorname{Nm}$은 $\mathbb{Z}_n$의 노름 사상이고, 끝의 등호는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)이다. $\operatorname{Nm}(m) = 0$이라 하고 $0 \le i \le n - 1$인 $i$에서 $b([i]) = -\sum_{j=1}^{i} m([j])$인 $b \in M$을 두자. $1 \le i \le n - 1$이면
$$
\begin{aligned}
(\sigma b - b)([i]) &= b([i - 1]) - b([i]) \\
&= m([i])
\end{aligned}
$$
이고, $i = 0$이면
$$
\begin{aligned}
(\sigma b - b)([0]) &= b([n - 1]) - b([0]) \\
&= -\sum_{j=1}^{n-1} m([j]) \\
&= m([0])
\end{aligned}
$$
이다. 끝의 등호는 모든 값의 합이 $0$이라는 것이다. 따라서 $m = \sigma b - b$이다. 곧 $\operatorname{Ker} \operatorname{Nm} \subseteq (\sigma - 1)(M)$이고, 순환군의 1차 코호몰로지의 (1)에 의해 $H^1(\mathbb{Z}_n, M) = \{0\}$이다.
:::

## 예시와 반례

:::example[정사각형의 두 종류의 반사]
$D_4$에서 $\langle r \rangle$의 여부분군은 $\{e, s\}$, $\{e, rs\}$, $\{e, r^2s\}$, $\{e, r^3s\}$ 넷이고, 켤레류는 $\{e, s\}$와 $\{e, r^2s\}$의 것, $\{e, rs\}$와 $\{e, r^3s\}$의 것 둘입니다. 실제로 $rsr^{-1} = r^2s$입니다. $D_3$에서는 여부분군이 셋이고 모두 켤레입니다. $rsr^{-1} = r^2s$이고 $r^2sr^{-2} = r^4s = rs$입니다.
:::

:::example[무한 이면체군]
(3)의 $E$는 [[semidirect-product-examples|반직곱의 예]]의 (2)에 의해 무한 이면체군과 동형이고, 이 군은 정수를 정수로 보내는 $x + m$ 꼴과 $-x + m$ 꼴의 함수로 이루어집니다. 여부분군은 뒤집기 $-x + k$가 생성합니다. $k$가 짝수이면 정수 $k/2$를 중심으로 뒤집고, 홀수이면 두 정수의 한가운데를 중심으로 뒤집습니다. 두 켤레류는 이 두 종류입니다.
:::

:::example[대칭군에서 원소가 둘인 군으로]
$S_3$이 $\mathbb{Z}_2$에 자명하게 작용하면 (4)에 의해 $H^1(S_3, \mathbb{Z}_2)$는 준동형 $S_3 \to \mathbb{Z}_2$의 군입니다. 준동형은 길이가 $3$인 순환치환 $c$를 $[0]$으로 보냅니다. $3 \cdot f(c) = [0]$이고 $2 \cdot f(c) = [0]$이기 때문입니다. 호환 셋은 서로 켤레이므로 값이 같습니다. 그래서 준동형은 모든 값이 $[0]$인 것과 홀치환에서만 $[1]$인 것 둘입니다.
:::

:::counterexample[계수에 위수가 유한한 원소가 있을 때]
(4)의 마지막 문장에서 위수가 유한한 원소가 $0$뿐이라는 가정을 뺄 수 없습니다. $G = \mathbb{Z}_2$가 $\mathbb{Z}_2$에 자명하게 작용하면 항등함수가 $0$이 아닌 준동형이므로 $H^1(\mathbb{Z}_2, \mathbb{Z}_2) \ne \{0\}$입니다.
:::

:::counterexample[합이 0 인 함수만의 가군]
(5)의 $M$을 부분가군으로 바꾸면 코호몰로지가 생길 수 있습니다. $n = 2$, $A = \mathbb{Z}$이고 $M_0 \subseteq M$이 두 값의 합이 $0$인 함수 전체라 합시다. $M_0$의 원소는 $(a, -a)$이고 $[1]$은 두 자리를 맞바꾸므로 부호를 바꿉니다. (1)에 의해 $H^1(\mathbb{Z}_2, M_0)$은 원소가 $2$개입니다.
:::

## 확인 질문

:::check[$D_5$와 $D_6$에서 $\langle r \rangle$의 여부분군의 켤레류는 각각 몇 개인가?]
$D_5$에서는 하나, $D_6$에서는 둘입니다. 여부분군은 각각 $5$개와 $6$개이고, $D_6$에서는 $k$의 홀짝에 따라 $3$개씩 나뉩니다.
:::

:::check[$G$가 유한군이고 $\mathbb{Q}$에 자명하게 작용하면 $H^1(G, \mathbb{Q})$는?]
$\{0\}$입니다. $\mathbb{Q}$에서 $n \cdot a = 0$($n$은 자연수)이면 $a = 0$이므로 위수가 유한한 원소는 $0$뿐이고, (4)의 마지막 문장을 쓰면 됩니다.
:::
