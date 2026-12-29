---
title: 자기준동형의 모닉 관계식
title_en: Monic Relation Satisfied by an Endomorphism
aliases: [아이디얼과 가군의 곱, 가군의 케일리–해밀턴 정리, 자기준동형이 만족하는 모닉 다항식, product of an ideal and a module, Cayley–Hamilton theorem for modules]
kind: theorem
field: ring-theory
msc: ["13C10", "15A24"]
level: undergrad
summary: "아이디얼 I 와 가군 M 의 곱 IM 을 정하고, M 이 유한생성이면 상이 IM 에 드는 자기준동형이 모닉 다항식 관계식을 만족하며 그 계수를 I 의 거듭제곱에서 잡을 수 있음을 보인다. 행렬식을 쓰지 않고 소거법으로 증명한다."
requires: [set, function, function-composition, inverse-function, mathematical-induction, recursion-theorem, finite-sums-in-a-ring, ring, ring-homomorphism, ideal, product-of-ideals, product-of-finitely-many-ideals, polynomial-ring, degree-of-a-polynomial, module, submodule, sum-and-intersection-of-submodules, generated-submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, quotient-module, first-isomorphism-theorem-for-modules, cyclic-module-and-annihilator, restriction-of-scalars]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Cayley-Hamilton 절, lemma-charpoly-module(태그 05BT), algebra.tex:2841–2865; lemma-charpoly-module-ideal(태그 05G7), algebra.tex:2867–2894"
    checked: original
    note: "(2)는 lemma-charpoly-module-ideal 이고, I = R 인 경우가 lemma-charpoly-module 이다. 출처는 M 의 생성원 n 개로 φ 를 n × n 행렬 A 로 적고 A 의 특성다항식 det(t·id − A) 가 원하는 식이라고 한다. 그 차수는 n 이다. 이 항목은 행렬식을 쓰지 않고 생성원을 하나씩 없애는 소거법으로 증명하며, 이 증명이 주는 식의 차수는 n 보다 클 수 있다. 그래서 진술은 차수가 n 이라고 말하지 않는다. 출처의 식은 t^n 의 계수부터 a_1, …, a_n 으로 번호를 매기고(a_j ∈ I^j), 이 항목은 φ^e 의 계수를 a_e 로 쓴다(a_e ∈ I^{D−e})."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 계산과 출처 위치를 다시 확인하고 빠진 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|가환환]], $M$이 $R$-[[module|가군]], $I$가 $R$의 [[ideal|아이디얼]]이라 하자($I = R$이어도 된다). 부분가군은 [[submodule|부분가군]]의 뜻이고, 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다. 아이디얼의 거듭제곱 $I^k$($I^0 = R$)는 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 것이다.

**아이디얼과 가군의 곱.** $0$ 이상인 정수 $n$과, 모든 항이 $I$에 속하는 열 $a_1, \dots, a_n$과, $M$의 원소의 열 $x_1, \dots, x_n$마다 정해지는 원소 $\sum_{k=1}^{n} a_k x_k$ 전체의 집합을 $IM$으로 쓰고, $I$와 $M$의 **곱**이라 한다. $n = 0$인 빈 합 $0_M$도 $IM$에 속한다. $N$이 $M$의 부분가군이면 $IN$은 $R$-가군 $N$에 대한 같은 것이고 $M$의 부분집합이다.

**자기준동형의 거듭제곱.** $\varphi : M \to M$이 $R$-[[module-homomorphism|준동형]]일 때 $\varphi^0$은 $M$의 항등함수이고, $0$ 이상인 정수 $e$마다 $\varphi^{e+1} = \varphi \circ \varphi^e$이다([[recursion-theorem|재귀 정리]]). 모든 $\varphi^e$는 $R$-준동형이고 $\varphi^{i+j} = \varphi^i \circ \varphi^j$이다.

1. ($IM$의 성질) $J$가 $R$의 아이디얼이고 $N$, $P$가 $M$의 부분가군이라 하자.
   - (i) $IM$은 $M$의 부분가군이고 모든 $a \in I$와 $x \in M$에서 $ax \in IM$이다. $M$의 부분가군 $L$에 대하여, $IM \subseteq L$인 것은 정확히 모든 $a \in I$와 $x \in M$에서 $ax \in L$일 때이다.
   - (ii) $x_1, \dots, x_n$($n \ge 0$)이 $M$을 생성하면
     $$
     \begin{aligned}
     &IM = \Bigl\{\sum_{j=1}^{n} c_j x_j : \\
     &\qquad c_1, \dots, c_n \in I\Bigr\}
     \end{aligned}
     $$
     이다.
   - (iii) $M'$이 $R$-가군이고 $\varphi : M \to M'$이 $R$-준동형이면 $\varphi(IM) = I\varphi(M)$이다. 특히 $I(M/N) = \pi_N(IM) = (IM + N)/N$이다.
   - (iv) $RM = M$, $\{0\}M = \{0_M\}$이고 $J(IM) = (JI)M$이다. $I \subseteq J$이면 $IM \subseteq JM$이고, $IN \subseteq IM$이다. $IM = \{0_M\}$인 것은 정확히 $I \subseteq \operatorname{Ann}_R(M)$일 때이다. $J$를 $R$-가군으로 보면 $IJ$는 [[product-of-ideals|아이디얼의 곱]]의 $IJ$와 같다.
   - (v) $I(N + P) = IN + IP$이다.
2. (모닉 관계식) $M$이 유한생성이고 $\varphi : M \to M$이 $\varphi(M) \subseteq IM$인 $R$-준동형이라 하자. 그러면 정수 $D \ge 1$과, $0 \le e \le D - 1$인 정수 $e$마다 $a_e \in I^{D-e}$가 있어 모든 $x \in M$에서
   $$
   \varphi^D(x) + \sum_{e=0}^{D-1} a_e\, \varphi^e(x) = 0_M
   $$
   이다. $I = R$이면 $\varphi(M) \subseteq IM$이라는 조건은 늘 성립하므로, 유한생성 가군의 모든 자기준동형은 이런 모닉 관계식을 만족한다.
3. (자기준동형이 정하는 $R[X]$-가군) $\varphi : M \to M$이 $R$-준동형이라 하자. $p \in R[X]$, $x \in M$에 대하여, $n > N$이면 $\operatorname{coef}_n(p) = 0$인 정수 $N \ge 0$을 잡아
   $$
   p \cdot x = \sum_{e=0}^{N} \operatorname{coef}_e(p)\, \varphi^e(x)
   $$
   로 두면, 이 값은 $N$에 상관없고 $M$의 덧셈군은 이 스칼라배로 $R[X]$-가군이 된다. 이때 $X \cdot x = \varphi(x)$이고, 상수 다항식 $c$에서 $c \cdot x = cx$이다. $M$이 $R$-가군으로 유한생성이면 $R[X]$-가군으로도 유한생성이다.
:::

:::english
Let $R$ be a commutative ring with identity, $M$ an $R$-module and $I$ an ideal of $R$ (possibly $I = R$). Powers $I^k$ (with $I^0 = R$) are those of the entry on finite products and powers of ideals.

**Product of an ideal and a module.** Let $IM$ be the set of all elements $\sum_{k=1}^{n} a_k x_k$ given by an integer $n \ge 0$, a sequence $a_1, \dots, a_n$ with all terms in $I$ and a sequence $x_1, \dots, x_n$ of elements of $M$; it is called the **product** of $I$ and $M$. The empty sum $0_M$ (the case $n = 0$) belongs to $IM$. For a submodule $N$ of $M$, $IN$ is the same construction for the $R$-module $N$, a subset of $M$.

**Powers of an endomorphism.** For an $R$-homomorphism $\varphi : M \to M$, $\varphi^0$ is the identity function of $M$ and $\varphi^{e+1} = \varphi \circ \varphi^e$ for every integer $e \ge 0$. All $\varphi^e$ are $R$-homomorphisms and $\varphi^{i+j} = \varphi^i \circ \varphi^j$.

1. (Properties of $IM$) Let $J$ be an ideal of $R$ and let $N$, $P$ be submodules of $M$.
   - (i) $IM$ is a submodule of $M$, and $ax \in IM$ for all $a \in I$ and $x \in M$. For a submodule $L$ of $M$, $IM \subseteq L$ if and only if $ax \in L$ for all $a \in I$ and $x \in M$.
   - (ii) If $x_1, \dots, x_n$ ($n \ge 0$) generate $M$, then $IM = \bigl\{\sum_{j=1}^{n} c_j x_j : c_1, \dots, c_n \in I\bigr\}$.
   - (iii) If $M'$ is an $R$-module and $\varphi : M \to M'$ an $R$-homomorphism, then $\varphi(IM) = I\varphi(M)$. In particular $I(M/N) = \pi_N(IM) = (IM + N)/N$.
   - (iv) $RM = M$, $\{0\}M = \{0_M\}$ and $J(IM) = (JI)M$. If $I \subseteq J$ then $IM \subseteq JM$; also $IN \subseteq IM$. $IM = \{0_M\}$ if and only if $I \subseteq \operatorname{Ann}_R(M)$. For $J$ regarded as an $R$-module, $IJ$ is the product of ideals $IJ$.
   - (v) $I(N + P) = IN + IP$.
2. (Monic relation) Suppose $M$ is finitely generated and $\varphi : M \to M$ is an $R$-homomorphism with $\varphi(M) \subseteq IM$. Then there are an integer $D \ge 1$ and, for each integer $e$ with $0 \le e \le D - 1$, an element $a_e \in I^{D-e}$ such that $\varphi^D(x) + \sum_{e=0}^{D-1} a_e\, \varphi^e(x) = 0_M$ for all $x \in M$. If $I = R$, the condition $\varphi(M) \subseteq IM$ always holds, so every endomorphism of a finitely generated module satisfies such a monic relation.
3. (The $R[X]$-module given by an endomorphism) Let $\varphi : M \to M$ be an $R$-homomorphism. For $p \in R[X]$ and $x \in M$ choose an integer $N \ge 0$ with $\operatorname{coef}_n(p) = 0$ for $n > N$ and put $p \cdot x = \sum_{e=0}^{N} \operatorname{coef}_e(p)\, \varphi^e(x)$. This does not depend on $N$, and the additive group of $M$ becomes an $R[X]$-module with this scalar multiplication. Here $X \cdot x = \varphi(x)$, and $c \cdot x = cx$ for a constant polynomial $c$. If $M$ is finitely generated as an $R$-module, it is finitely generated as an $R[X]$-module.
:::

## 직관

$IM$은 $M$의 원소에 $I$의 원소를 곱해 섞은 것 전체입니다. $M$이 유한 개의 원소로 생성되면 섞는 재료를 그 생성원만으로 줄일 수 있고, 계수를 모두 $I$에서 잡을 수 있습니다((1)의 (ii)). 그래서 $\varphi(M) \subseteq IM$이라는 가정은 연립방정식으로 바뀝니다. 생성원 $x_1, \dots, x_n$마다
$$
\varphi(x_i) = \sum_{j=1}^{n} c_{ij} x_j, \quad c_{ij} \in I
$$
이라는 식이 하나씩 생깁니다.

여기서 $\varphi$를 부정원 $X$처럼 다룹니다. $X$를 곱하는 것을 $\varphi$를 적용하는 것으로 읽으면((3)) 위의 식들은 "다항식을 계수로 하는 일차 연립방정식 $\sum_j B_{ij} x_j = 0$"이 됩니다. 대각선의 계수 $X - c_{ii}$는 모닉이고 나머지는 차수가 낮은 상수입니다. 일차 연립방정식에서 미지수를 하나씩 없애듯이 마지막 생성원을 없애면 생성원이 하나 적은 연립방정식이 되고, 대각선의 계수는 여전히 모닉입니다. 끝까지 없애면 모닉 다항식 하나가 모든 생성원을 $0$으로 보냅니다. 소거에서는 나눗셈을 쓰지 않으므로 $R$이 체일 필요가 없습니다.

계수가 $I$의 거듭제곱에 드는 것은 무게를 세어 보면 보입니다. $X$에도 무게 $1$, $I$의 원소에도 무게 $1$을 주면 처음 계수 $X - c_{ii}$, $-c_{ij}$의 무게가 모두 $1$이고, 소거하는 동안 무게가 고르게 유지됩니다. 무게가 $D$인 다항식에서 $X^e$의 계수는 무게 $D - e$를 가져야 하므로 $I^{D-e}$에 듭니다.

체 위의 행렬에서는 케일리–해밀턴 정리가 차수 $n$인 관계식을 특성다항식으로 줍니다. 여기의 소거법은 그보다 차수가 큰 식을 줄 수 있습니다(예시 '생성원 둘을 없애는 계산'). 나카야마 보조정리와 정수적 원소의 판정에 쓰이는 것은 식이 모닉이라는 것과 계수가 어디에 드는지이고, 차수가 얼마인지는 쓰이지 않습니다.

## 증명

:::idea
$\varphi$를 곱셈으로 보아 $M$을 $R[X]$-가군으로 만든다. 생성원에 대한 식을 대각선이 모닉인 다항식 계수의 연립방정식으로 쓰고, 생성원을 하나씩 소거한다. 소거하는 동안 $X^e$의 계수가 $I$의 어느 거듭제곱에 드는지를 함께 따라간다.
:::

:::hint
식 $\sum_j B_{ij} \cdot y_j = 0$의 마지막 식에서 $B_{nn} \cdot y_n$을 다른 것으로 쓸 수 있다. $i$번째 식에 $B_{nn}$을 곱한 뒤 넣어 보라.
:::

:::hint
$B_{nn}B_{ii} - B_{in}B_{ni}$의 최고차항은 어디에서 오는가? 뒤의 곱의 차수는 앞의 곱의 차수보다 작다.
:::

:::proof
$\varphi^e$가 $R$-준동형이라는 것은 [[module-homomorphism|가군 준동형]]의 (3)과 $e$에 관한 [[mathematical-induction|귀납법]]으로, $\varphi^{i+j} = \varphi^i \circ \varphi^j$는 $i$에 관한 귀납법으로 나온다.

**1.** (i) $IM$은 $0_M$을 원소로 갖는다. $IM$의 두 원소의 합은 두 열을 이어 붙여 만든 $IM$의 원소이고, $r \in R$이면 $r\sum_{k=1}^{n} a_k x_k = \sum_{k=1}^{n} (ra_k)x_k$이고 $ra_k \in I$이다. [[submodule|부분가군]]의 (1)에 의해 $IM$은 부분가군이다. $n = 1$로 두면 $ax \in IM$이다. $L$이 부분가군이고 $a \in I$, $x \in M$인 모든 $ax$가 $L$에 들면, 부분가군의 (3)에 의해 이런 원소의 유한 합도 $L$에 들므로 $IM \subseteq L$이다. 거꾸로는 $ax \in IM$에서 나온다.

(ii) 오른쪽 집합을 $L$이라 하자. $L \subseteq IM$은 정의에서 나온다. $L$은 $0_M$을 품고 덧셈과 스칼라배에 닫혀 있으므로 부분가군이다. $a \in I$이고 $x = \sum_{j=1}^{n} r_j x_j \in M$이면 $ax = \sum_{j=1}^{n} (ar_j)x_j \in L$이다. (i)에 의해 $IM \subseteq L$이다.

(iii) 가군 준동형의 (1)에 의해 $\varphi\bigl(\sum_{k=1}^{n} a_kx_k\bigr) = \sum_{k=1}^{n} a_k\varphi(x_k)$이다. $x_1, \dots, x_n$이 $M$의 원소의 열을 모두 거치면 $\varphi(x_1), \dots, \varphi(x_n)$은 $\varphi(M)$의 원소의 열을 모두 거치므로 $\varphi(IM) = I\varphi(M)$이다. $\varphi = \pi_N$으로 두면 [[quotient-module|몫가군]]의 (3)에 의해 $\pi_N(M) = M/N$이고, [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (5)의 (ii)에 의해 $\pi_N(IM) = (IM + N)/N$이다.

(iv) $x = 1x \in RM$이므로 $RM = M$이고, $0x = 0_M$이므로 $\{0\}M = \{0_M\}$이다. $b \in J$이고 $y = \sum_{k=1}^{n} a_kx_k \in IM$이면 $by = \sum_{k=1}^{n} (ba_k)x_k \in (JI)M$이므로 (i)에 의해 $J(IM) \subseteq (JI)M$이다. 거꾸로 $c \in JI$는 $c = \sum_{k=1}^{n} b_ka_k$($b_k \in J$, $a_k \in I$) 꼴이고 $x \in M$이면 $cx = \sum_{k=1}^{n} b_k(a_kx) \in J(IM)$이므로 (i)에 의해 $(JI)M \subseteq J(IM)$이다. $I \subseteq J$일 때 $IM \subseteq JM$인 것과 $IN \subseteq IM$인 것은 정의에서 바로 나온다. (i)을 $L = \{0_M\}$에 쓰면 $IM = \{0_M\}$인 것은 정확히 모든 $a \in I$, $x \in M$에서 $ax = 0_M$일 때, 곧 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 (8)에 의해 $I \subseteq \operatorname{Ann}_R(M)$일 때이다. $J$를 $R$-가군으로 본 $IJ$의 정의는 [[product-of-ideals|아이디얼의 곱]]의 정의와 같은 식이다.

(v) (iv)에 의해 $IN$과 $IP$는 $I(N + P)$에 포함되므로 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (1)의 (ii)에 의해 $IN + IP \subseteq I(N + P)$이다. $a \in I$, $y \in N$, $z \in P$이면 $a(y + z) = ay + az \in IN + IP$이므로 (i)을 가군 $N + P$에 써서 $I(N + P) \subseteq IN + IP$이다.

**3.** $N$을 더 크게 잡으면 더해지는 항이 $0\varphi^e(x) = 0_M$이므로 값은 $N$에 상관없다. $p, q \in R[X]$, $x, y \in M$이라 하자. 두 다항식에 함께 통하는 $N$을 잡으면 $\operatorname{coef}_e(p + q) = \operatorname{coef}_e(p) + \operatorname{coef}_e(q)$와 $\varphi^e(x + y) = \varphi^e(x) + \varphi^e(y)$에서
$$
\begin{aligned}
(p + q) \cdot x &= p \cdot x + q \cdot x, \\
p \cdot (x + y) &= p \cdot x + p \cdot y
\end{aligned}
$$
이다. $a \in R$이고 $i \ge 0$이면 $aX^i$의 계수는 $i$차 계수 $a$를 빼고 모두 $0$이므로 $(aX^i) \cdot x = a\varphi^i(x)$이다. 특히 $1 \cdot x = x$, $X \cdot x = \varphi(x)$, $c \cdot x = cx$이다. $p = aX^i$, $q = bX^j$이면
$$
\begin{aligned}
p \cdot (q \cdot x) &= a\varphi^i(b\varphi^j(x)) \\
&= ab\,\varphi^{i+j}(x) \\
&= (abX^{i+j}) \cdot x = (pq) \cdot x
\end{aligned}
$$
이다. [[polynomial-ring|다항식환]]의 (5)의 (ii)에 의해 모든 다항식은 이런 단항식의 유한 합이고, 위의 두 등식에 의해 $p \cdot (q \cdot x)$와 $(pq) \cdot x$는 모두 $p$와 $q$ 각각에 대하여 합을 합으로 보내므로, 모든 $p$, $q$에서 $p \cdot (q \cdot x) = (pq) \cdot x$이다. 따라서 $M$은 $R[X]$-가군이다. $\kappa : R \to R[X]$를 따라 이 가군의 스칼라를 제한하면 $c \cdot x = cx$이므로 처음의 $R$-가군이 되고, [[restriction-of-scalars|스칼라의 제한]]의 (2)의 (iii)에 의해 마지막 문장이 나온다.

**2.** $M$을 (3)의 $R[X]$-가군으로 본다. $x_1, \dots, x_n$이 $R$-가군 $M$을 생성한다고 하자. $n = 0$이면 $M = \{0_M\}$이고 $D = 1$, $a_0 = 0$으로 충분하다. $n \ge 1$이라 하자.

*무게.* $d \ge 0$인 정수마다, $0$이거나 차수가 $d$ 이하이고 $0 \le e \le d$인 모든 $e$에서 $\operatorname{coef}_e(p) \in I^{d-e}$인 $p \in R[X]$ 전체의 집합을 $G_d$라 하자. $G_d$는 덧셈과 뺄셈에 닫혀 있다. $p \in G_d$, $q \in G_{d'}$이면 $pq \in G_{d+d'}$이다. [[degree-of-a-polynomial|다항식의 차수]]의 (4)에 의해 $pq$는 $0$이거나 차수가 $d + d'$ 이하이고, $0 \le e \le d + d'$이면
$$
\operatorname{coef}_e(pq) = \sum_{i=0}^{e} \operatorname{coef}_i(p) \operatorname{coef}_{e-i}(q)
$$
에서 $i > d$이거나 $e - i > d'$인 항은 $0$이고, 나머지 항은 [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (8)의 (ii)에 의해 $I^{d-i}I^{d'-e+i} = I^{d+d'-e}$에 들기 때문이다.

*소거.* 자연수 $n$에 대한 다음 명제를 귀납법으로 보인다.

> $E(n)$: $d \ge 1$이고 $y_1, \dots, y_n \in M$이며, $1 \le i, j \le n$인 $i$, $j$마다 $B_{ij} \in G_d$가 있어, 모든 $B_{ii}$는 차수가 $d$인 모닉 다항식이고, $i \ne j$이면 $B_{ij}$는 $0$이거나 차수가 $d$보다 작으며, 모든 $i$에서 $\sum_{j=1}^{n} B_{ij} \cdot y_j = 0_M$이라 하자. 그러면 정수 $D \ge 1$과 차수가 $D$인 모닉 다항식 $p \in G_D$가 있어 모든 $j$에서 $p \cdot y_j = 0_M$이다.

$n = 1$이면 $D = d$, $p = B_{11}$이다. $n \ge 2$이고 $E(n - 1)$이 참이라 하자. $E(n)$의 가정을 만족하는 것이 주어졌을 때 $u = B_{nn}$으로 두고, $1 \le i, j \le n - 1$에서
$$
B'_{ij} = uB_{ij} - B_{in}B_{nj}
$$
로 둔다. $B'_{ij} \in G_{2d}$이다. $i, j \le n - 1$이므로 $B_{in}$과 $B_{nj}$는 각각 $0$이거나 차수가 $d - 1$ 이하이고, 그 곱은 $0$이거나 차수가 $2d - 2$ 이하이다. $uB_{ii}$는 다항식의 차수의 (5)에 의해 차수가 $2d$인 모닉 다항식이므로 $B'_{ii}$도 그렇다. $i \ne j$이면 $uB_{ij}$는 $0$이거나 차수가 $2d$보다 작으므로 $B'_{ij}$도 그렇다. 또 $i \le n - 1$이면 $E(n)$의 $i$번째 식과 $n$번째 식에서
$$
\begin{aligned}
&\sum_{j=1}^{n-1} B'_{ij} \cdot y_j \\
&\quad = u \cdot \sum_{j=1}^{n-1} B_{ij} \cdot y_j \\
&\quad\quad - B_{in} \cdot \sum_{j=1}^{n-1} B_{nj} \cdot y_j \\
&\quad = u \cdot (-(B_{in} \cdot y_n)) \\
&\quad\quad - B_{in} \cdot (-(u \cdot y_n)) \\
&\quad = 0_M
\end{aligned}
$$
이다. $E(n - 1)$을 $2d$, $y_1, \dots, y_{n-1}$, $B'_{ij}$에 쓰면 $D' \ge 1$과 차수가 $D'$인 모닉 다항식 $p' \in G_{D'}$이 있어 $j \le n - 1$이면 $p' \cdot y_j = 0_M$이다. $p = p'u$, $D = D' + d$로 두면 $p \in G_D$는 차수가 $D$인 모닉 다항식이다. $j \le n - 1$이면 $p \cdot y_j = u \cdot (p' \cdot y_j) = 0_M$이고,
$$
\begin{aligned}
p \cdot y_n &= p' \cdot (u \cdot y_n) \\
&= -\sum_{j=1}^{n-1} (p'B_{nj}) \cdot y_j \\
&= -\sum_{j=1}^{n-1} B_{nj} \cdot (p' \cdot y_j) = 0_M
\end{aligned}
$$
이다. 이것이 $E(n)$이다.

*마무리.* $\varphi(x_i) \in IM$이므로 (1)의 (ii)에 의해 $1 \le i, j \le n$마다 $c_{ij} \in I$가 있어 모든 $i$에서 $\varphi(x_i) = \sum_{j=1}^{n} c_{ij} x_j$이다. $B_{ii} = X - c_{ii}$로, $i \ne j$이면 $B_{ij} = -c_{ij}$로 두면 $B_{ij} \in G_1$이고, $X \cdot x_i = \varphi(x_i)$이므로 $d = 1$, $y_j = x_j$에서 $E(n)$의 가정이 성립한다. 따라서 $D \ge 1$과 차수가 $D$인 모닉 다항식 $p \in G_D$가 있어 모든 $j$에서 $p \cdot x_j = 0_M$이다. $x \in M$이면 $x = \sum_{j=1}^{n} r_j x_j$이고, $p \cdot (r_jx_j) = r_j(p \cdot x_j) = 0_M$이므로 $p \cdot x = 0_M$이다. $0 \le e \le D - 1$에서 $a_e = \operatorname{coef}_e(p) \in I^{D-e}$로 두면 $\operatorname{coef}_D(p) = 1$이므로 $p \cdot x = 0_M$이 원하는 식이다. $I = R$이면 (1)의 (iv)에 의해 $IM = M$이다.
:::

## 예시와 반례

:::example[생성원 둘을 없애는 계산]
$M = \mathbb{Z}^2$, $I = \mathbb{Z}$이고 $\varphi(e_1) = e_2$, $\varphi(e_2) = e_1 + e_2$라 합시다. $B_{11} = X$, $B_{12} = -1$, $B_{21} = -1$, $B_{22} = X - 1$입니다. $e_2$를 없애면
$$
\begin{aligned}
B'_{11} &= (X - 1)X - (-1)(-1) \\
&= X^2 - X - 1
\end{aligned}
$$
이고 $p = (X^2 - X - 1)(X - 1) = X^3 - 2X^2 + 1$입니다. 실제로 $\varphi^2(e_1) = e_1 + e_2$, $\varphi^3(e_1) = e_1 + 2e_2$이므로 $\varphi^3(e_1) - 2\varphi^2(e_1) + e_1 = 0$입니다. $\varphi^2(e_2) = e_1 + 2e_2$, $\varphi^3(e_2) = 2e_1 + 3e_2$이므로 $e_2$에서도 $0$입니다. 이 경우에는 차수가 더 낮은 $X^2 - X - 1$로도 충분합니다. 증명이 주는 식이 가장 짧은 식은 아닙니다.
:::

:::example[계수가 아이디얼의 거듭제곱에 드는 것]
위의 $\varphi$ 대신 $\psi = 2\varphi$를 봅시다. $\psi(M) \subseteq 2\mathbb{Z}M$입니다. $\varphi^3 - 2\varphi^2 + 1 = 0$에 $8$을 곱하면 $\psi^3 - 4\psi^2 + 8 = 0$입니다. $D = 3$이고 $a_2 = -4 \in 2\mathbb{Z}$, $a_1 = 0 \in 4\mathbb{Z}$, $a_0 = 8 \in 8\mathbb{Z}$로 $a_e \in (2\mathbb{Z})^{3-e}$입니다.
:::

:::counterexample[유한생성이 아닌 가군에서 부정원을 곱하는 사상]
$\mathbb{Z}$-가군 $M = \mathbb{Z}[X]$와 $\varphi(f) = Xf$를 봅시다. (2)의 꼴의 관계식이 있다면 $x = 1$을 넣어 $X^D + a_{D-1}X^{D-1} + \cdots + a_0 = 0$을 얻는데, 왼쪽은 $D$차 계수가 $1$인 다항식이므로 $0$이 아닙니다. 따라서 $M$은 이런 관계식을 갖지 않습니다. 이것으로 $\mathbb{Z}[X]$가 유한생성 $\mathbb{Z}$-가군이 아니라는 것도 알 수 있습니다.
:::

## 확인 질문

:::check[곱 IM 을 원소끼리의 곱 ax 전체의 집합으로 정하지 않은 까닭은 무엇인가?]
그 집합은 덧셈에 닫혀 있지 않을 수 있기 때문입니다. $M = J$가 아이디얼이면 $IM$은 아이디얼의 곱 $IJ$이고, [[product-of-ideals|아이디얼의 곱]]의 (2)에 원소끼리의 곱의 집합이 $IJ$와 다른 예가 있습니다.
:::

:::check[생성원이 하나인 가군에서는 관계식이 어떻게 되는가?]
$M = Rx_1$이고 $\varphi(x_1) = cx_1$, $c \in I$이면 $p = X - c$이고 $D = 1$입니다. 곧 모든 $x$에서 $\varphi(x) - cx = 0$입니다. 순환 가군의 자기준동형은 스칼라를 곱하는 사상입니다.
:::
