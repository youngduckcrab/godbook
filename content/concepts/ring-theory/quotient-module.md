---
title: 몫가군
title_en: Quotient Module
aliases: [R-몫가군, 몫가군의 표준 준동형, quotient module, factor module, canonical homomorphism of a quotient module]
kind: definition
field: ring-theory
msc: ["13C05"]
level: undergrad
summary: R-가군 M 의 부분가군 N 에 대하여 몫군 M/N 위에 r(x + N) = rx + N 인 스칼라배가 하나로 정해져 M/N 이 R-가군이 된다. 표준 준동형은 전사이고 핵이 N 이다. 생성원과 유한생성이 몫으로 내려가고, N 과 M/N 이 유한생성이면 M 도 유한생성이다. R/I 는 몫환과 같은 덧셈을 갖는 순환 가군이고, 진아이디얼이 죽이는 몫은 몫환 위의 가군이 된다.
requires: [function, cartesian-product, left-coset, quotient-group, canonical-homomorphism, number-groups, ring, ideal, quotient-ring, field, module, modules-vector-spaces-and-abelian-groups, submodule, sum-and-intersection-of-submodules, generated-submodule, restriction-of-scalars, module-homomorphism, kernel-and-image-of-module-homomorphism]
sources:
  - ref: macdonald-modern-algebra
    loc: "Intro to Modules 장, Module Homomorphisms 절의 Quotient Modules 소절: 'Quotient Module'(def-quotient-module), source/main.ptx:14104–14125; 주의 14127–14132; 'Quotient Modules are Well Defined'(thm-quotient-module-well-defined), 14134–14141; 'Module Quotient Map'(def-module-quotient-map), 14143–14151; 'Quotient Map is an R-map'(prop-quotient-map-is-r-module-homomorphism), 14153–14201; 예 'ℤ-modules and Quotients'(exe-z-modules-and-quotients), 14203–14208; 같은 절 끝의 요약(outcomes), 14383–14417. Bases, Free Modules, Vector Spaces 장, Generated Modules and Linear Independence 절의 Generated Modules 소절: 예 'Standard Free Module Finitely Generated'(ex-standard-free-module-finitely-generated), 14593–14604; 'Finite Generation and Quotient Modules'(lem-fg-quotient-mod), 14606–14643. Intro to Modules 장, Modules and Algebras 절의 Modules 소절: '\\Z/n Modules'(exe-zn-modules), 13543–13563. Bases, Free Modules, Vector Spaces 장, Free Modules 절의 Rank 소절: 'Rⁿ/IRⁿ ≅ (R/I)ⁿ'(lem-ri-mod-isos), 15143–15156"
    checked: original
    note: "출처는 R-가군 M 의 부분가군 N 에 대하여 몫군 M/N 에 r · (m + N) = rm + N 으로 스칼라배를 주어 몫가군을 정의하고(14104–14125), 덧셈군이 아벨군이므로 정규부분군 조건이 따로 필요 없다고 주의한다(14127–14132). 이 스칼라배가 잘 정의되고 R-가군이 된다는 것을 정리로 진술한다(14134–14141). 이 항목의 (1)이다. 출처는 몫 사상 π(m) = m + N 을 정의하고(14143–14151) 그것이 R-가군 준동형이고 핵이 N 이라는 것을 증명한다(14153–14201). 이 항목의 (3)이고, 이름은 군과 환의 같은 함수를 따라 표준 준동형 π_N 으로 쓴다. 예 'ℤ-modules and Quotients' 는 ℤ-가군의 부분가군과 몫이 아벨군의 부분군과 몫군과 같다고 적는다(14206). 이 항목의 (7)의 (ii)이다. 예 'Standard Free Module Finitely Generated' 는 아이디얼 I 에 대해 R/I 가 1̄ 로 생성되는 순환 가군이라고 적는다(14602). 이 항목의 (6)의 (iv)이다. 출처는 보조정리로 M 이 유한생성이면 M/N 도 유한생성이고(14613), N 과 M/N 이 유한생성이면 M 도 유한생성이라고(14619) 진술한다. 첫째의 증명은 'M = RA 이면 M/N = RĀ' 한 줄이고(14631), 둘째의 증명 자리에는 'Coming soon!' 만 있다(14637). 이 항목의 (4)이고 (4)의 (ii)의 증명은 이 항목이 쓴다. 출처 Module Homomorphisms 절 끝의 요약은 몫가군이 몫군의 구조에서 얻어진다고 적는다(14401). (8)의 (ii)의 k = 1 꼴, 곧 M/sM 을 R/sR-가군으로 보는 것은 출처 'Rⁿ/IRⁿ ≅ (R/I)ⁿ' 가 Rⁿ/IRⁿ 를 R/I-가군으로 보는 것(15146)과 같은 꼴이고, 확인 질문 '$\\mathbb{Z}$-가군 $M$이 $\\mathbb{Z}^2$이고 $N = 2\\mathbb{Z}^2$일 때 $M/N$의 원소는 몇 개이고, (8)로 어떤 환 위의 가군이 되는가?' 는 그 보조정리를 R = ℤ, I = 2ℤ, n = 2 에 쓴 경우와 같은 대상이다. 출처의 연습 '\\Z/n Modules'(13543–13563)는 모든 원소에서 nx = 0 인 아벨군이 ℤ/n-가군이 된다고 보이라고 한다. (8)의 (i)을 R = ℤ, I = nℤ 에 쓴 것과 같은 결론이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$R$가 단위원을 갖는 가환환이고 $M$이 [[module|가군]]의 뜻에서 $R$-가군이며, $N$이 [[submodule|부분가군]]의 뜻에서 $M$의 부분가군이라 하자. $0_M$, $-x$, 스칼라배, 정수배 $q \cdot x$, 합 $\sum$은 가군의 것이고, $R$-준동형은 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$는 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것, $\operatorname{span}_R$, 유한생성 가군, 순환 가군은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다.

**몫군.** $N$은 덧셈군 $(M, +)$의 부분군이고 $(M, +)$는 아벨군이므로, [[quotient-group|몫군]]의 (6)의 덧셈 표기로 잉여류 $x + N = \{x + y : y \in N\}$($x \in M$)과 몫군 $M/N = \{x + N : x \in M\}$이 있고, 그 덧셈은 $(x + N) + (y + N) = (x + y) + N$이다.

**몫가군.** 함수 $R \times M/N \to M/N$으로서 모든 $r \in R$와 $x \in M$에서 $(r, x + N)$에서의 값이 $rx + N$인 것이 정확히 하나 있다((1)). 그 값을 $r(x + N)$으로 쓴다. 곧
$$r(x + N) = rx + N$$
이다. 몫군 $M/N$의 덧셈과 이 스칼라배로 $M/N$은 $R$-가군이고((1)), 이 $R$-가군을 $N$에 대한 $M$의 **몫가군**(quotient module)이라 하며 "$R$-가군 $M/N$"이라 부른다.

**표준 준동형.** 모든 $x \in M$에서 값이 $x + N$인 함수 $\pi_N : M \to M/N$을 $N$에 대한 몫가군의 **표준 준동형**이라 한다. 이것은 [[canonical-homomorphism|표준 준동형]]의 $\pi$를 덧셈군 $(M, +)$의 부분군 $N$에 대해 쓰고 첨자로 $N$을 밝힌 것과 같은 함수이다. $X \subseteq M$이면 $\pi_N(X) = \{x + N : x \in X\}$이다.

다음이 성립한다. 아래에서 $x, y \in M$, $r \in R$이다.

1. (잘 정해짐과 가군) $x + N = y + N$이면 $rx + N = ry + N$이다. 따라서 위의 스칼라배는 정확히 하나 있고, 그것과 몫군의 덧셈으로 $M/N$은 $R$-가군이다.
2. (계산) $x + N = y + N$인 것은 정확히 $x - y \in N$일 때이고, 특히 $x + N = N$인 것은 정확히 $x \in N$일 때이다. $M/N$의 영원은 $0_M + N = N$이고, $-(x + N) = (-x) + N$, 모든 정수 $q$에서 $q \cdot (x + N) = (q \cdot x) + N$이다. $m - 1 \le n$인 정수 $m$, $n$과 $m \le k \le n$인 번호 $k$마다 $r_k \in R$와 $x_k \in M$이 정해져 있으면
   $$
   \begin{aligned}
   &\sum_{k=m}^{n} r_k (x_k + N) \\
   &\quad = \Bigl(\sum_{k=m}^{n} r_k x_k\Bigr) + N
   \end{aligned}
   $$
   이다.
3. (표준 준동형) $\pi_N : M \to M/N$은 전사인 $R$-준동형이고 $\operatorname{Ker} \pi_N = N$이다.
4. (유한생성)
   - (i) $x_1, \dots, x_n$이 $M$을 생성하면 $x_1 + N, \dots, x_n + N$은 $M/N$을 생성한다. 따라서 $M$이 유한생성 가군(순환 가군)이면 $M/N$도 유한생성 가군(순환 가군)이다.
   - (ii) $y_1, \dots, y_p$가 $N$을 생성하고 $x_1 + N, \dots, x_n + N$이 $M/N$을 생성하면, 두 열을 이어 붙인 열 $x_1, \dots, x_n, y_1, \dots, y_p$는 $M$을 생성한다. 따라서 $N$과 $M/N$이 유한생성 가군이면 $M$도 유한생성 가군이다.
5. (두 극단) $M/M = \{M\}$은 원소가 하나인 $R$-가군, 곧 영가군이다. $M/\{0_M\} = \{\{x\} : x \in M\}$이고, $\pi_{\{0_M\}} : M \to M/\{0_M\}$은 동형사상이다.
6. ($R/I$) $I$가 $R$의 [[ideal|아이디얼]]이라 하자. $R$를 가군의 (3)의 (i)로 $R$-가군으로 보면 부분가군의 (6)에 의해 $I$는 $R$의 부분가군이다.
   - (i) $R$-가군 $R/I$는 [[quotient-ring|몫환]] $R/I$와 같은 집합과 같은 덧셈을 갖고, 모든 $r, a \in R$에서 스칼라배는 $r(a + I) = ra + I = (r + I)(a + I)$이다. 오른쪽은 몫환의 곱이다. $\pi_I$는 몫환의 (5)의 환의 표준 준동형과 같은 함수이다.
   - (ii) $I$가 진아이디얼이면, $R$-가군 $R/I$는 [[restriction-of-scalars|스칼라의 제한]]의 (4)의 (iv)의 $R$-가군 $R/I$와 같은 $R$-가군이다.
   - (iii) $I = R$이면 $R$-가군 $R/R = \{R\}$은 영가군이다. 몫환 $R/R$은 영환이고 단위원을 갖는 환이 아니지만([[quotient-ring|몫환]]의 (4)의 (ii), (iii)), 몫가군 $R/R$은 언제나 있다.
   - (iv) 모든 아이디얼 $I$에서 $R/I = R(1 + I)$이다. 곧 $R$-가군 $R/I$는 $1 + I$로 생성되는 순환 가군이다.
7. (체와 $\mathbb{Z}$)
   - (i) $R$가 [[field|체]] $F$이면 $M/N$은 ([[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)에 의해) $F$ 위의 벡터공간이다.
   - (ii) $R = \mathbb{Z}$이면 $\mathbb{Z}$-가군 $M/N$은 몫군 $M/N$을 가군과 벡터공간·아벨군의 (2)로 본 $\mathbb{Z}$-가군과 같다. 특히 $n$이 자연수이면 $\mathbb{Z}$-가군 $\mathbb{Z}/n\mathbb{Z}$는 $\mathbb{Z}$-가군 $\mathbb{Z}_n$과 같다.
8. (아이디얼이 죽이는 몫) $P$가 $N \subseteq P$인 $M$의 부분가군이라 하자. 부분가군의 (5)에 의해 $N$은 $R$-가군 $P$의 부분가군이고, 몫가군 $P/N$의 원소 $x + N$($x \in P$)은 $M$ 안에서 만든 잉여류와 같은 집합이다.
   - (i) $I$가 $R$의 아이디얼이고 모든 $a \in I$와 $x \in P$에서 $ax \in N$이면, 모든 $a \in I$와 $z \in P/N$에서 $az = N$이다. 따라서 $I$가 진아이디얼이면 [[restriction-of-scalars|스칼라의 제한]]의 (4)의 (ii)에 의해 $P/N$은 $(r + I)(x + N) = rx + N$인 $R/I$-가군이다.
   - (ii) (거듭제곱) $s \in R$이고 $k$가 자연수이면 $s^kM \subseteq s^{k-1}M$이고, 모든 $a \in sR$와 $x \in s^{k-1}M$에서 $ax \in s^kM$이다. 따라서 $sR \ne R$이면 $s^{k-1}M/s^kM$은 (i)의 $R/sR$-가군이다. 특히 $k = 1$로 두면 $sR \ne R$일 때 $M/sM$은 $R/sR$-가군이다.
:::

:::english
Let $R$ be a commutative ring with unity, $M$ an $R$-module in the sense of the entry on modules, and $N$ a submodule of $M$ in the sense of the entry on submodules. $0_M$, $-x$, scalar multiplication, integer multiples $q \cdot x$ and sums $\sum$ are those of the entry on modules; $R$-homomorphisms are those of the entry on module homomorphisms, $\operatorname{Ker}$ that of the entry on kernels and images of module homomorphisms, and $\operatorname{span}_R$, finitely generated modules and cyclic modules those of the entry on generated submodules.

**Quotient group.** $N$ is a subgroup of the additive group $(M, +)$ and $(M, +)$ is abelian, so in the additive notation of (6) of the entry on quotient groups we have the cosets $x + N = \{x + y : y \in N\}$ ($x \in M$) and the quotient group $M/N = \{x + N : x \in M\}$, whose addition is $(x + N) + (y + N) = (x + y) + N$.

**Quotient module.** There is exactly one function $R \times M/N \to M/N$ whose value at $(r, x + N)$ is $rx + N$ for all $r \in R$ and $x \in M$ ((1)). We write that value as $r(x + N)$, that is,
$$r(x + N) = rx + N.$$
With the addition of the quotient group $M/N$ and this scalar multiplication, $M/N$ is an $R$-module ((1)); this $R$-module is called the **quotient module** of $M$ by $N$, and we call it "the $R$-module $M/N$".

**Canonical homomorphism.** The function $\pi_N : M \to M/N$ whose value at every $x \in M$ is $x + N$ is called the **canonical homomorphism** of the quotient module by $N$. It is the same function as the $\pi$ of the entry on canonical homomorphisms for the subgroup $N$ of the additive group $(M, +)$, with $N$ shown as a subscript. For $X \subseteq M$, $\pi_N(X) = \{x + N : x \in X\}$.

The following hold. Below, $x, y \in M$ and $r \in R$.

1. (Well-definedness and module structure) If $x + N = y + N$ then $rx + N = ry + N$. Hence the scalar multiplication above exists and is unique, and with it and the addition of the quotient group, $M/N$ is an $R$-module.
2. (Computation) $x + N = y + N$ exactly when $x - y \in N$; in particular $x + N = N$ exactly when $x \in N$. The zero of $M/N$ is $0_M + N = N$, $-(x + N) = (-x) + N$, and $q \cdot (x + N) = (q \cdot x) + N$ for every integer $q$. If $m$, $n$ are integers with $m - 1 \le n$ and for each index $k$ with $m \le k \le n$ we are given $r_k \in R$ and $x_k \in M$, then
   $$
   \begin{aligned}
   &\sum_{k=m}^{n} r_k (x_k + N) \\
   &\quad = \Bigl(\sum_{k=m}^{n} r_k x_k\Bigr) + N.
   \end{aligned}
   $$
3. (Canonical homomorphism) $\pi_N : M \to M/N$ is a surjective $R$-homomorphism and $\operatorname{Ker} \pi_N = N$.
4. (Finite generation)
   - (i) If $x_1, \dots, x_n$ generate $M$, then $x_1 + N, \dots, x_n + N$ generate $M/N$. Hence if $M$ is finitely generated (cyclic), so is $M/N$.
   - (ii) If $y_1, \dots, y_p$ generate $N$ and $x_1 + N, \dots, x_n + N$ generate $M/N$, then the concatenated sequence $x_1, \dots, x_n, y_1, \dots, y_p$ generates $M$. Hence if $N$ and $M/N$ are finitely generated, so is $M$.
5. (Two extremes) $M/M = \{M\}$ is an $R$-module with one element, that is, a zero module. $M/\{0_M\} = \{\{x\} : x \in M\}$, and $\pi_{\{0_M\}} : M \to M/\{0_M\}$ is an isomorphism.
6. ($R/I$) Let $I$ be an ideal of $R$. Regarding $R$ as an $R$-module by (3)(i) of the entry on modules, $I$ is a submodule of $R$ by (6) of the entry on submodules.
   - (i) The $R$-module $R/I$ has the same set and the same addition as the quotient ring $R/I$, and its scalar multiplication is $r(a + I) = ra + I = (r + I)(a + I)$ for all $r, a \in R$, where the right side is the product in the quotient ring. $\pi_I$ is the same function as the canonical ring homomorphism of (5) of the entry on quotient rings.
   - (ii) If $I$ is a proper ideal, the $R$-module $R/I$ is the same $R$-module as the $R$-module $R/I$ of (4)(iv) of the entry on restriction of scalars.
   - (iii) If $I = R$, the $R$-module $R/R = \{R\}$ is a zero module. The quotient ring $R/R$ is the zero ring and is not a ring with unity ((4)(ii), (iii) of the entry on quotient rings), but the quotient module $R/R$ always exists.
   - (iv) For every ideal $I$, $R/I = R(1 + I)$; that is, the $R$-module $R/I$ is a cyclic module generated by $1 + I$.
7. (Fields and $\mathbb{Z}$)
   - (i) If $R$ is a field $F$, then $M/N$ is a vector space over $F$ (by (1) of the entry on modules, vector spaces and abelian groups).
   - (ii) If $R = \mathbb{Z}$, the $\mathbb{Z}$-module $M/N$ is the same as the quotient group $M/N$ regarded as a $\mathbb{Z}$-module by (2) of that entry. In particular, for a natural number $n$ the $\mathbb{Z}$-module $\mathbb{Z}/n\mathbb{Z}$ is the same as the $\mathbb{Z}$-module $\mathbb{Z}_n$.
8. (Quotients killed by an ideal) Let $P$ be a submodule of $M$ with $N \subseteq P$. By (5) of the entry on submodules, $N$ is a submodule of the $R$-module $P$, and the elements $x + N$ ($x \in P$) of the quotient module $P/N$ are the same sets as the cosets formed in $M$.
   - (i) If $I$ is an ideal of $R$ with $ax \in N$ for all $a \in I$ and $x \in P$, then $az = N$ for all $a \in I$ and $z \in P/N$. Hence if $I$ is a proper ideal, $P/N$ is an $R/I$-module with $(r + I)(x + N) = rx + N$ by (4)(ii) of the entry on restriction of scalars.
   - (ii) (Powers) If $s \in R$ and $k$ is a natural number, then $s^kM \subseteq s^{k-1}M$, and $ax \in s^kM$ for all $a \in sR$ and $x \in s^{k-1}M$. Hence if $sR \ne R$, $s^{k-1}M/s^kM$ is an $R/sR$-module as in (i). In particular, taking $k = 1$, if $sR \ne R$ then $M/sM$ is an $R/sR$-module.
:::

## 직관

몫가군은 "$N$의 원소를 $0$으로 여기고 셈하는 가군"입니다. 두 원소의 차가 $N$에 들면 같은 것으로 보고, 더하기와 스칼라배는 대표를 골라 $M$에서 한 뒤 다시 잉여류로 돌아갑니다. 시계가 12시간마다 같은 눈금으로 돌아오는 것처럼, $\mathbb{Z}/12\mathbb{Z}$에서는 $12$의 배수를 $0$으로 여깁니다. 스칼라배가 대표에 따라 달라지지 않는 까닭은 $N$이 스칼라배에 닫혀 있기 때문입니다. 차 $x - y$가 $N$에 들면 $r$배한 차 $r(x - y)$도 $N$에 듭니다(1). 덧셈군의 부분군이기만 하고 부분가군이 아니면 이 단계가 깨집니다(아래 반례).

몫환과 비교하면, 몫환 $R/R$은 영환이어서 단위원을 갖는 환에서 빠지지만, 몫가군에는 단위원 같은 조건이 없으므로 $M/M$도 영가군으로 늘 있습니다(5, 6).

## 증명

:::idea
덧셈은 몫군에서 이미 있다. 스칼라배는 "차가 $N$에 들면 $r$배한 차도 $N$에 든다"로 대표에 무관하고, 가군의 네 조건은 대표에서 성립하는 등식을 잉여류로 옮긴 것이다. 유한생성의 둘째 문장은, $M$의 원소에서 $M/N$의 생성원으로 만든 일차결합을 빼면 $N$에 남는다는 것을 쓴다.
:::

:::hint
(4)의 (ii)에서 $z \in M$을 잡고 $z + N = \sum_{k=1}^{n} r_k(x_k + N)$인 $r_k$를 쓰면, (2)에 의해 $z - \sum_{k=1}^{n} r_k x_k \in N$이다.
:::

:::proof
몫군의 덧셈과 잉여류는 [[quotient-group|몫군]]의 (6)의 것이고, [[left-coset|잉여류]]의 (8)에 의해 $x + N = y + N$인 것은 정확히 $-x + y \in N$일 때이다.

**2의 첫 문장.** $N$은 부분군이므로 $-x + y \in N$인 것은 정확히 그 역원 $x - y = -(-x + y)$가 $N$에 들 때이다. $y = 0_M$으로 두면 $x + N = 0_M + N = N$인 것은 정확히 $x \in N$일 때이다.

**1의 증명.** $x + N = y + N$이면 $x - y \in N$이고, 부분가군의 정의의 조건 (ii)와 [[module|가군]]의 (1)의 (iii)에 의해 $rx - ry = r(x - y) \in N$이므로 $rx + N = ry + N$이다. $(R \times M/N) \times M/N$의 원소 $((r, P), Q)$ 가운데 "어떤 $x \in M$에서 $P = x + N$이고 $Q = rx + N$"인 것 전체를 $\mu$라 하자. $M/N$의 모든 원소는 어떤 $x$의 $x + N$이므로 모든 $(r, P)$에 그런 $Q$가 있고, 방금 본 것에 의해 그런 $Q$는 하나뿐이다. 따라서 $\mu$는 [[function|함수]] $R \times M/N \to M/N$이고 $(r, x + N)$에서의 값은 $rx + N$이다. 이런 함수는 모든 $(r, x + N)$에서의 값이 정해져 있으므로 하나뿐이다.

몫군 $M/N$은 아벨군이다(몫군의 (6)). $r, s \in R$, $x, y \in M$이면 가군의 정의의 네 조건을 $M$에서 쓰고 스칼라배와 덧셈의 정의로 옮겨
$$
\begin{aligned}
&r(s(x + N)) = r(sx) + N \\
&\quad = (rs)x + N = (rs)(x + N), \\
&(r + s)(x + N) = (rx + sx) + N \\
&\quad = r(x + N) + s(x + N), \\
&r((x + N) + (y + N)) \\
&\quad = (rx + ry) + N \\
&\quad = r(x + N) + r(y + N), \\
&1(x + N) = 1x + N = x + N
\end{aligned}
$$
이다. $M/N$의 모든 원소는 $x + N$ 꼴이므로 $M/N$은 $R$-가군이다.

**2의 나머지.** 몫군의 (6)에 의해 몫군의 항등원은 $0_M + N = N$이고, $-(x + N) = (-x) + N$, $q \cdot (x + N) = (q \cdot x) + N$이다. 합의 식은 $n$에 대한 귀납이다. $n = m - 1$이면 두 쪽이 빈 합으로 각각 $M/N$의 영원 $N$과 $0_M + N = N$이다. $n \ge m$이고 $n - 1$에서 성립한다고 하자. $y = \sum_{k=m}^{n-1} r_k x_k$로 두면 귀납 가정에 의해 $\sum_{k=m}^{n-1} r_k (x_k + N) = y + N$이다. 합의 정의와 스칼라배·덧셈의 정의에 의해 $\sum_{k=m}^{n} r_k (x_k + N) = (y + N) + (r_n x_n + N) = (y + r_n x_n) + N$이고, 다시 합의 정의에 의해 $y + r_n x_n = \sum_{k=m}^{n} r_k x_k$이다.

**3의 증명.** $\pi_N(rx + y) = (rx + y) + N = r(x + N) + (y + N) = r\pi_N(x) + \pi_N(y)$이므로 [[module-homomorphism|가군 준동형]]의 (2)에 의해 $\pi_N$은 $R$-준동형이다. $M/N$의 원소는 모두 $x + N = \pi_N(x)$ 꼴이므로 전사이다. $x \in \operatorname{Ker} \pi_N$인 것은 정확히 $x + N$이 영원 $N$일 때이고, (2)에 의해 정확히 $x \in N$일 때이다.

**4의 증명.** (i) $\pi_N$은 전사인 $R$-준동형이므로 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (4)에 의해 $\pi_N(x_1), \dots, \pi_N(x_n)$, 곧 $x_1 + N, \dots, x_n + N$은 $M/N$을 생성하고, 유한생성(순환)도 같은 곳에서 따른다.

(ii) $z \in M$이라 하자. $z + N \in M/N = \operatorname{span}_R(x_1 + N, \dots, x_n + N)$이므로 $z + N = \sum_{k=1}^{n} r_k (x_k + N)$인 $r_1, \dots, r_n \in R$가 있다. (2)에 의해 이것은 $\bigl(\sum_{k=1}^{n} r_k x_k\bigr) + N$이므로 $w = z - \sum_{k=1}^{n} r_k x_k \in N$이다. $N = \operatorname{span}_R(y_1, \dots, y_p)$이므로 $w = \sum_{j=1}^{p} s_j y_j$인 $s_1, \dots, s_p \in R$가 있다. 따라서 $z = \sum_{k=1}^{n} r_k x_k + \sum_{j=1}^{p} s_j y_j$는 $\operatorname{span}_R(x_1, \dots, x_n) + \operatorname{span}_R(y_1, \dots, y_p)$에 들고, 이것은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (3)의 (ii)에 의해 이어 붙인 열이 생성한 부분가군이다. 그 부분가군은 $M$에 포함되므로 $M$과 같다. $N$과 $M/N$이 유한생성이면 $N$을 생성하는 열 $y_1, \dots, y_p$와 $M/N$을 생성하는 열 $P_1, \dots, P_n$이 있다. "모든 $k$에서 $P_k = x_k + N$인 $M$의 원소의 열 $x_1, \dots, x_n$이 있다"는 것은 $n$에 대한 귀납으로 보인다. $n = 0$이면 빈 열이 그런 열이다. 처음 $n - 1$개에 그런 열 $x_1, \dots, x_{n-1}$이 있으면, $P_n$은 어떤 $x \in M$의 $x + N$이므로 그 $x$를 덧붙인 열이 그런 열이다. 이 두 열에 앞 문단을 쓰면 $M$은 유한생성 가군이다.

**5의 증명.** $M$의 모든 원소 $x$에서 $x \in M$이므로 (2)에 의해 $x + M = M$이고, $M/M = \{M\}$이다. 원소가 하나인 $R$-가군은 [[module|가군]]의 (4)의 영가군이다. $N = \{0_M\}$이면 $x + \{0_M\} = \{x\}$이고, $\pi_{\{0_M\}}$은 (3)에 의해 전사인 $R$-준동형이며 핵이 $\{0_M\}$이므로 가군 준동형의 핵과 상의 (3)에 의해 단사이다. 따라서 동형사상이다.

**6의 증명.** (i) 몫환 $R/I$의 집합과 덧셈은 덧셈군 $(R, +)$의 몫군의 것이므로([[quotient-ring|몫환]]의 첫 문단) 몫가군 $R/I$와 같다. $R$-가군 $R$의 스칼라배는 곱이므로 몫가군의 스칼라배는 $r(a + I) = ra + I$이고, 몫환의 (2)에 의해 이것은 $(r + I)(a + I)$이다. 두 표준 준동형은 모두 $a$를 $a + I$로 보낸다.

(ii) [[restriction-of-scalars|스칼라의 제한]]의 (4)의 (iv)의 $R$-가군 $R/I$의 덧셈은 몫환의 덧셈이고 스칼라배는 $r(a + I) = ra + I$이다. (i)에 의해 둘은 같다.

(iii) $R/R = \{R\}$은 (5)를 $M = R$에 쓴 것이다.

(iv) $R(1 + I) = \{r(1 + I) : r \in R\} = \{r + I : r \in R\} = R/I$이다.

**7의 증명.** (i)은 가군과 벡터공간·아벨군의 (1)이다. (ii) 가군과 벡터공간·아벨군의 (2)의 (ii)에 의해 아벨군 $(M/N, +)$ 위의 $\mathbb{Z}$-가군 구조는 하나뿐이고, 몫가군 $M/N$의 스칼라배도 그런 구조이므로 둘은 같다. $\mathbb{Z}/n\mathbb{Z}$와 $\mathbb{Z}_n$은 몫군의 (6)에 의해 같은 덧셈군이므로, 같은 까닭으로 같은 $\mathbb{Z}$-가군이다.

**8의 증명.** $x \in P$이면 $P$ 안의 잉여류 $\{x + y : y \in N\}$은 $M$ 안에서 만든 것과 같은 집합이다. (i) $a \in I$, $z = x + N$($x \in P$)이면 $ax \in N$이므로 $az = ax + N = N$이고, 이것은 $P/N$의 영원이다. 그러면 스칼라의 제한의 (4)의 (ii)의 가정이 $R$-가군 $P/N$에 대해 성립한다.

(ii) [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (3)의 (iv)에 의해 $s^kM \subseteq s^{k-1}M$이다. $a \in sR$이면 $a = sc$인 $c \in R$가 있고, $s^{k-1}M$의 원소는 $x \in M$에 대한 $s^{k-1}x$이다. 가군의 정의의 조건 (i)과 $R$의 가환성에 의해 $(sc)(s^{k-1}x) = (s^k c)x = s^k(cx) \in s^kM$이다. $sR$는 $R$의 아이디얼이므로([[ideal|아이디얼]]의 (6)) $I = sR$, $P = s^{k-1}M$, $N = s^kM$으로 (i)을 쓰면 된다. $k = 1$이면 $s^0 = 1$이므로 $s^0M = M$이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}$-가군 $\mathbb{Z}^2$를 대각선으로 나눈 몫]
$\mathbb{Z}$-가군 $\mathbb{Z}^2$와 그 부분가군 $N = \mathbb{Z}(1, 1) = \{(c, c) : c \in \mathbb{Z}\}$를 보자. (2)에 의해 $(a, b) + N = (a', b') + N$인 것은 정확히 $(a - a', b - b') \in N$, 곧 $a - b = a' - b'$일 때이다. 따라서 잉여류는 차 $a - b$로 구별되고, 예컨대 $(3, 1) + N = (2, 0) + N$이다. $(1, 0) + N$은 $M/N$을 생성한다. $(a, b) = (a - b)(1, 0) + b(1, 1)$이므로 $(a, b) + N = (a - b)((1, 0) + N)$이기 때문이다. 두 생성원 $(1, 0)$, $(0, 1)$로 생성되는 $\mathbb{Z}^2$의 몫이 생성원 하나로 생성된다. 이것은 (4)의 (i)대로 $(1, 0) + N$, $(0, 1) + N$이 몫을 생성하고, 그 가운데 $(0, 1) + N = -((1, 0) + N)$이어서 하나로 충분하다는 뜻이다.
:::

:::example[$\mathbb{Z}_{12}$의 $4\mathbb{Z}_{12}$에 대한 몫]
$\mathbb{Z}$-가군 $\mathbb{Z}_{12}$에서 $4\mathbb{Z}_{12} = \{[0], [4], [8]\}$은 부분가군이다([[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (3)의 (iv)). 몫 $\mathbb{Z}_{12}/4\mathbb{Z}_{12}$의 잉여류는 $[0] + 4\mathbb{Z}_{12}$, $[1] + 4\mathbb{Z}_{12}$, $[2] + 4\mathbb{Z}_{12}$, $[3] + 4\mathbb{Z}_{12}$의 넷이다. $[k] + 4\mathbb{Z}_{12}$는 $k$를 $4$로 나눈 나머지로 정해지기 때문이다. (8)의 (ii)에서 $s = 4$, $k = 1$로 두면 $4\mathbb{Z} \ne \mathbb{Z}$이므로 이 몫은 $\mathbb{Z}/4\mathbb{Z}$-가군이고, 실제로 $4([1] + 4\mathbb{Z}_{12}) = [4] + 4\mathbb{Z}_{12} = 4\mathbb{Z}_{12}$가 영원이다.
:::

:::counterexample[$\mathbb{R}$-가군 $\mathbb{R}$를 덧셈군 $\mathbb{Z}$로 나누려는 시도]
$\mathbb{R}$를 [[module|가군]]의 (3)의 (i)로 $\mathbb{R}$-가군으로 보자. $\mathbb{Z}$는 덧셈군 $(\mathbb{R}, +)$의 부분군이므로 몫군 $\mathbb{R}/\mathbb{Z}$는 있다. 그러나 스칼라배 $r(x + \mathbb{Z}) = rx + \mathbb{Z}$는 잘 정해지지 않는다. $0 + \mathbb{Z} = 1 + \mathbb{Z}$인데 스칼라 $\tfrac12$을 곱하면 $0 + \mathbb{Z} = \mathbb{Z}$와 $\tfrac12 + \mathbb{Z}$가 되고, $\tfrac12 - 0 \notin \mathbb{Z}$이므로 둘은 다르다. $\mathbb{Z}$는 덧셈군의 부분군이지만 $\tfrac12$배에 닫혀 있지 않아 $\mathbb{R}$의 부분가군이 아니고, (1)의 증명에서 쓴 "$r(x - y) \in N$"이 깨진다.
:::

## 확인 질문

:::check[$R$-가군 $M$의 부분가군 $N$과 $x \in N$, $r \in R$에 대하여 $r(x + N)$은 무엇인가?]
영원 $N$이다. $x \in N$이므로 (2)에 의해 $x + N = N$이고, $r(x + N) = rx + N$에서 $rx \in N$이므로 다시 (2)에 의해 $rx + N = N$이다. 가군의 (1)의 (i)의 $r0 = 0$을 몫가군에 쓴 것과 같다.
:::

:::check[$\mathbb{Z}$-가군 $M$이 $\mathbb{Z}^2$이고 $N = 2\mathbb{Z}^2$일 때 $M/N$의 원소는 몇 개이고, (8)로 어떤 환 위의 가군이 되는가?]
원소는 넷이고, $\mathbb{Z}/2\mathbb{Z}$-가군이 된다. $(a, b) + N = (a', b') + N$인 것은 (2)에 의해 정확히 $a - a'$와 $b - b'$가 모두 짝수일 때이므로, 잉여류는 $a$, $b$의 짝홀로 정해지는 넷 $(0, 0) + N$, $(1, 0) + N$, $(0, 1) + N$, $(1, 1) + N$이다. $N = 2M$이고 $2\mathbb{Z} \ne \mathbb{Z}$이므로 (8)의 (ii)에서 $s = 2$, $k = 1$로 두면 $M/2M$은 $\mathbb{Z}/2\mathbb{Z}$-가군이다.
:::
