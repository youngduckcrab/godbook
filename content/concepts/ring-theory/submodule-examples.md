---
title: 부분가군과 유한생성의 예
title_en: Examples of Submodules and Finite Generation
aliases: ["ℚ 는 유한생성이 아니다", "R[X] 는 R-가군으로 유한생성이 아니다", examples of finitely generated modules]
kind: proposition
field: ring-theory
msc: ["13C05"]
level: undergrad
summary: ℤ-가군 ℤ 의 부분가군이 모두 순환이라는 것, ℤ-가군 ℚ 와 R-가군 R[X] 는 유한생성이 아니지만 ℚ-가군 ℚ 와 R[X]-가군 R[X] 는 순환이라는 것, ℤ² 의 짝수 합 부분가군을 생성하는 두 원소, ℤ 와 ℤ₁₂ 에서 2ᵏ 배가 줄어드는 모양을 셈한다.
requires: [even-and-odd, divisibility, field, greatest-common-divisor, ring-examples, integral-domain, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, ideal, rational-numbers-field, polynomial-ring, integers-modulo-n, module, modules-vector-spaces-and-abelian-groups, submodule, sum-and-intersection-of-submodules, generated-submodule, restriction-of-scalars]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Bases, Free Modules, Vector Spaces 장, Generated Modules and Linear Independence 절의 Generated Modules 소절: 'Cyclic Modules'(ex-cyclic-modules), source/main.ptx:14529–14547; 'Standard Free Module Finitely Generated'(ex-standard-free-module-finitely-generated), 14593–14604; 같은 장 Free Modules 절의 Rank 소절: 'Module with Infinite Basis'(ex-module-with-infinite-basis), 15087–15094"
    checked: original
    note: "출처 'Module with Infinite Basis'(15087–15094)는 R[x] 를 '분명한 환 준동형 R → R[x]' 를 따라 R-가군으로 보고 1, x, x², … 이 그 기저라고 적는다. (3)의 (ii)의 span_R(X⁰, …, X^N) 이 차수가 N 이하인 다항식 전체라는 것은 그 기저의 처음 N + 1 개가 생성하는 부분가군을 계수로 적은 것이다. (3)의 (i)의 'R-가군 R[X] 는 유한생성이 아니다' 는 출처가 이 예에서 기저가 무한하다고 하는 것과 같은 대상에 대한 것이고, 그 예는 유한생성이 아니라는 문장을 적지 않는다. 같은 (3)의 (i)의 'R[X]-가군 R[X] 는 순환' 은 'Cyclic Modules'(14529–14547)의 둘째 예와 'Standard Free Module Finitely Generated'(14593–14604)의 R = R·1 을 환 R[X] 에 쓴 것이다. (1)의 'ℤ 의 부분가군은 모두 순환' 은 출처 Ideals and Quotient Rings 장 Ideals 절의 예(11604)의 'The ideals of ℤ are nℤ' 와 같은 결론이고, 'Cyclic Modules' 의 첫째 예(순환 ℤ-가군은 정확히 순환군, 14535)와 이어진다. (1)의 span_ℤ(m, n) = gcd(m, n)ℤ 와 확인 질문 '$\\mathbb{Z}$-가군 $\\mathbb{Z}$에서 $\\operatorname{span}_{\\mathbb{Z}}(12, 18, 27)$은?' 은 출처 'Generated Ideals and ℤ'(exe-generated-ideals-and-z, 11829–11849)가 ℤ 에서 ⟨2, 3⟩ = ℤ, ⟨2, 4⟩ = 2ℤ 를 gcd 로 적는 것과 같은 발상이다."
  - ref: judson-abstract-algebra
    loc: "4.5절 연습문제 1(c) (p.55); 9.4절 연습문제 8 (p.122)과 그 힌트 (p.325); 13.1절 Finite Abelian Groups, Example 13.1, 13.2 (p.158–159)"
    checked: original
    note: "(2)의 'ℤ-가군 ℚ 는 유한생성이 아니다' 는 출처 Example 13.2(p.159)가 덧셈군 ℚ 가 유한생성이 아님을 보이는 것과 같은 진술이다. 출처는 생성원 p₁/q₁, …, p_n/q_n 의 분모 어느 것도 나누지 않는 소수 p 를 잡아 1/p 가 생성한 부분군에 들지 않는다고 한다. 이 항목은 유리수체 항목의 공분모 d 를 잡아 1/(2d) 가 들지 않는다는 것으로 보인다. 같은 대상의 '순환이 아니다' 는 출처 연습문제 4.5.1(c)(p.55)의 'Q is cyclic' 을 참인지 거짓인지 가리는 물음과 같고, 9.4절 연습문제 8(p.122)의 'Q 는 Z 와 동형이 아니다' 의 힌트(p.325, 'Assume that Q is cyclic and try to find a generator')와 같은 발상이다. 출처 Example 13.1(p.158)은 ℤ × ℤ_n 이 {(1, 0), (0, 1)} 로 생성된다고 적는다. (4)의 ℤ² 의 부분가군을 두 원소로 생성하는 것은 같은 종류의 계산이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
[[module|가군]], [[submodule|부분가군]], [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 표기를 쓴다. 아벨군은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 $\mathbb{Z}$-가군으로 보고, 환 $A$는 가군의 (3)의 (i)로 $A$-가군으로 본다. $\mathbb{Q}$는 [[rational-numbers-field|유리수체]]이고, $R[X]$는 [[polynomial-ring|다항식환]]이며, $rN$은 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 것이다.

1. ($\mathbb{Z}$) $\mathbb{Z}$-가군 $\mathbb{Z}$에서 $0$ 이상인 정수 $n$마다 $n\mathbb{Z} = \mathbb{Z}n = \operatorname{span}_{\mathbb{Z}}(n)$이다. 따라서 $\mathbb{Z}$의 부분가군은 모두 순환이다. 둘 다 $0$은 아닌 정수 $m$, $n$에 대하여 $\operatorname{span}_{\mathbb{Z}}(m, n) = \gcd(m, n)\mathbb{Z}$이다.
2. ($\mathbb{Q}$)
   - (i) $\mathbb{Z}$-가군 $\mathbb{Q}$는 유한생성이 아니다. 특히 순환이 아니다.
   - (ii) $\mathbb{Q}$-가군 $\mathbb{Q}$는 순환이다($\mathbb{Q} = \mathbb{Q}1$). $\mathbb{Z}$-가군 $\mathbb{Q}$는 이 $\mathbb{Q}$-가군을 [[restriction-of-scalars|스칼라의 제한]]의 (6)의 $\eta : \mathbb{Z} \to \mathbb{Q}$를 따라 본 것과 같다. 따라서 같은 항목의 (2)의 (iii)의 "$S$-가군으로 유한생성이면 $R$-가군으로 유한생성"의 역은 $\varphi$가 전사가 아니면 성립하지 않을 수 있다.
   - (iii) $\mathbb{Z}$는 $\mathbb{Z}$-가군 $\mathbb{Q}$의 부분가군이고 $\mathbb{Z} = \operatorname{span}_{\mathbb{Z}}(1)$이다. 곧 유한생성이 아닌 가군에도 순환인 부분가군이 있다.
3. ($R[X]$) $R$가 단위원을 갖는 가환환이라 하자.
   - (i) $R[X]$-가군 $R[X]$는 순환이다($R[X] = R[X]1$). 그러나 스칼라의 제한의 (5)의 $\kappa$를 따라 본 $R$-가군 $R[X]$는 유한생성이 아니다.
   - (ii) $N$이 $0$ 이상인 정수이고 $k$번째 항이 $X^{k-1}$인 길이 $N + 1$인 열 $X^0, X^1, \dots, X^N$을 생각하면, $R$-가군 $R[X]$에서
     $$
     \begin{aligned}
     &\operatorname{span}_R(X^0, \dots, X^N) \\
     &\quad = \{f \in R[X] : \\
     &\qquad n > N \text{인 모든 } n \text{에서} \\
     &\qquad \operatorname{coef}_n(f) = 0\}
     \end{aligned}
     $$
     이다. 이것은 유한생성인 $R$-부분가군이다.
4. ($\mathbb{Z}^2$의 짝수 합 부분가군) $\mathbb{Z}$-가군 $\mathbb{Z}^2$에서 $N = \{(a, b) \in \mathbb{Z}^2 : a + b \text{는 짝수}\}$라 하면 $N = \operatorname{span}_{\mathbb{Z}}((1, 1), (0, 2))$이다. $N$은 순환이 아니다.
5. ($2^k$배)
   - (i) $\mathbb{Z}$-가군 $\mathbb{Z}$에서 $0$ 이상인 모든 정수 $k$에 대하여 $2^{k+1}\mathbb{Z} \subseteq 2^k\mathbb{Z}$이고 $2^{k+1}\mathbb{Z} \ne 2^k\mathbb{Z}$이다.
   - (ii) $\mathbb{Z}$-가군 $\mathbb{Z}_{12}$에서 $2^0\mathbb{Z}_{12} = \mathbb{Z}_{12}$, $2\mathbb{Z}_{12} = \{[0], [2], [4], [6], [8], [10]\}$이고, $k \ge 2$인 모든 정수 $k$에서 $2^k\mathbb{Z}_{12} = \{[0], [4], [8]\}$이다.
:::

:::english
We use the notation of the entries on modules, submodules, and generated submodules and finitely generated modules. Abelian groups are regarded as $\mathbb{Z}$-modules by (2) of the entry on modules, vector spaces and abelian groups, and a ring $A$ is regarded as an $A$-module by (3)(i) of the entry on modules. $\mathbb{Q}$ is the field of rational numbers, $R[X]$ is the polynomial ring, and $rN$ is that of the entry on sums and intersections of submodules.

1. ($\mathbb{Z}$) In the $\mathbb{Z}$-module $\mathbb{Z}$, $n\mathbb{Z} = \mathbb{Z}n = \operatorname{span}_{\mathbb{Z}}(n)$ for every integer $n \ge 0$. Hence every submodule of $\mathbb{Z}$ is cyclic. For integers $m$, $n$ not both $0$, $\operatorname{span}_{\mathbb{Z}}(m, n) = \gcd(m, n)\mathbb{Z}$.
2. ($\mathbb{Q}$)
   - (i) The $\mathbb{Z}$-module $\mathbb{Q}$ is not finitely generated. In particular it is not cyclic.
   - (ii) The $\mathbb{Q}$-module $\mathbb{Q}$ is cyclic ($\mathbb{Q} = \mathbb{Q}1$). The $\mathbb{Z}$-module $\mathbb{Q}$ is the same as this $\mathbb{Q}$-module taken along $\eta : \mathbb{Z} \to \mathbb{Q}$ of (6) of the entry on restriction of scalars. Hence the converse of "finitely generated as an $S$-module implies finitely generated as an $R$-module" in (2)(iii) of that entry can fail when $\varphi$ is not surjective.
   - (iii) $\mathbb{Z}$ is a submodule of the $\mathbb{Z}$-module $\mathbb{Q}$ and $\mathbb{Z} = \operatorname{span}_{\mathbb{Z}}(1)$. So a module that is not finitely generated can have a cyclic submodule.
3. ($R[X]$) Let $R$ be a commutative ring with unity.
   - (i) The $R[X]$-module $R[X]$ is cyclic ($R[X] = R[X]1$). But the $R$-module $R[X]$ along $\kappa$ of (5) of the entry on restriction of scalars is not finitely generated.
   - (ii) For an integer $N \ge 0$ and the sequence $X^0, X^1, \dots, X^N$ of length $N + 1$ whose $k$th term is $X^{k-1}$, in the $R$-module $R[X]$
     $$
     \begin{aligned}
     &\operatorname{span}_R(X^0, \dots, X^N) \\
     &\quad = \{f \in R[X] : \\
     &\qquad \operatorname{coef}_n(f) = 0 \\
     &\qquad \text{for all } n > N\}.
     \end{aligned}
     $$
     This is a finitely generated $R$-submodule.
4. (The even-sum submodule of $\mathbb{Z}^2$) In the $\mathbb{Z}$-module $\mathbb{Z}^2$, let $N = \{(a, b) \in \mathbb{Z}^2 : a + b \text{ is even}\}$. Then $N = \operatorname{span}_{\mathbb{Z}}((1, 1), (0, 2))$, and $N$ is not cyclic.
5. ($2^k$-multiples)
   - (i) In the $\mathbb{Z}$-module $\mathbb{Z}$, $2^{k+1}\mathbb{Z} \subseteq 2^k\mathbb{Z}$ and $2^{k+1}\mathbb{Z} \ne 2^k\mathbb{Z}$ for every integer $k \ge 0$.
   - (ii) In the $\mathbb{Z}$-module $\mathbb{Z}_{12}$, $2^0\mathbb{Z}_{12} = \mathbb{Z}_{12}$, $2\mathbb{Z}_{12} = \{[0], [2], [4], [6], [8], [10]\}$, and $2^k\mathbb{Z}_{12} = \{[0], [4], [8]\}$ for every integer $k \ge 2$.
:::

## 직관

벡터공간에서는 "부분공간이 유한차원인가"를 차원으로 가늠했습니다. 가군에서는 차원 대신 "생성원 몇 개로 다 만들어지는가"를 묻습니다. (2)와 (3)이 보여 주듯 답은 스칼라를 무엇으로 보느냐에 달려 있습니다. $\mathbb{Q}$는 스칼라가 $\mathbb{Q}$이면 $1$ 하나로 다 만들어지지만, 스칼라가 정수뿐이면 유한 개의 분수로는 분모가 큰 분수를 만들 수 없습니다. $R[X]$도 다항식을 스칼라로 쓰면 $1$ 하나로 충분하지만, 상수만 쓰면 유한 개의 다항식의 차수보다 높은 $X$의 거듭제곱이 남습니다.

(5)는 같은 스칼라 $2$를 거듭 곱하는 사슬이 가군에 따라 다르게 생긴다는 것을 보입니다. $\mathbb{Z}$에서는 끝없이 줄어들고, $\mathbb{Z}_{12}$에서는 두 번 줄어든 뒤 $\{[0], [4], [8]\}$에서 멈춥니다. 멈춘 자리 $\{[0], [4], [8]\}$에서는 $2[4] = [8]$, $2[8] = [4]$처럼 $2$배가 원소의 자리를 바꿀 뿐 집합을 줄이지 않습니다.

## 증명

:::idea
"생성한다"는 두 포함으로 보인다. 생성원이 부분가군에 들어 있으면 생성한 것 전체가 들어 있다는 것([[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (1))과, 원소를 생성원의 일차결합으로 직접 쓰는 것이다. "유한생성이 아니다"는 유한 개의 생성원이 공통으로 갖는 한계(공분모, 차수의 상한)를 찾아 그 한계를 넘는 원소를 보인다.
:::

:::hint
(2)의 (i)에서 생성원의 열 $x_1, \dots, x_n$에 [[rational-numbers-field|유리수체]]의 (3)을 쓰면, 생성한 부분가군의 모든 원소 $y$에서 $dy$가 정수이다.
:::

:::proof
**1의 증명.** [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (5)의 (i)에 의해 $\mathbb{Z}n = n\mathbb{Z}$이고, 같은 항목의 (2)의 (ii)에 의해 $\mathbb{Z}n = \operatorname{span}_{\mathbb{Z}}(n)$이다. [[submodule|부분가군]]의 (8)에 의해 $\mathbb{Z}$의 부분가군은 $0$ 이상인 정수 $n$에 대한 $n\mathbb{Z}$이므로 모두 순환이다. 마지막 문장은 생성한 부분가군의 (5)의 (i)에 의해 $\operatorname{span}_{\mathbb{Z}}(m, n) = m\mathbb{Z} + n\mathbb{Z}$이고, [[ideal|아이디얼]]의 (8)의 (iii)에 의해 이것은 $\gcd(m, n)\mathbb{Z}$이다.

**2의 증명.** [[rational-numbers-field|유리수체]]의 (5)에 의해 $\mathbb{Z}$-가군 $\mathbb{Q}$에서 정수 $q$와 $x \in \mathbb{Q}$의 스칼라배 $q \cdot x$는 곱 $qx$이다.

(i) $\mathbb{Q} = \operatorname{span}_{\mathbb{Z}}(x_1, \dots, x_n)$인 열이 있다고 하자. $n = 0$이면 생성한 부분가군의 (2)의 (i)에 의해 $\mathbb{Q} = \{0\}$인데 $1 \ne 0$이므로 그럴 수 없다. $n \ge 1$이면 유리수체의 (3)에 의해 모든 $k$에서 $dx_k$가 정수인 자연수 $d$가 있다. $y = \sum_{k=1}^{n} q_k x_k$($q_k \in \mathbb{Z}$)이면 [[finite-sums-in-a-ring|환의 유한 합]]의 (9)와 곱의 교환·결합법칙에 의해
$$
dy = \sum_{k=1}^{n} q_k (d x_k)
$$
이고, 각 항은 정수의 곱이므로 정수이며, 유리수체의 (1)에 의해 $\mathbb{Z}$는 $\mathbb{Q}$의 부분환이므로 환의 유한 합의 (8)에 의해 $dy \in \mathbb{Z}$이다. 이제 $y = 1/(2d) \in \mathbb{Q}$이면 $dy = 1/2$이다. $1/2$이 정수 $a$이면 $1 = 2a$이므로 $1$은 짝수이고, $1 = 2 \cdot 0 + 1$이므로 홀수이기도 하다. 이것은 [[even-and-odd|짝수와 홀수]]의 사실과 어긋난다. 따라서 $1/(2d) \notin \operatorname{span}_{\mathbb{Z}}(x_1, \dots, x_n)$이고, 처음 가정과 어긋난다. 순환인 부분가군은 유한생성이므로(생성한 부분가군의 (4)의 (i)) $\mathbb{Q}$는 순환이 아니다.

(ii) 생성한 부분가군의 (4)의 (ii)에 의해 $\mathbb{Q} = \mathbb{Q}1$이다. [[restriction-of-scalars|스칼라의 제한]]의 (6)에 의해 $\eta$를 따라 본 $\mathbb{Z}$-가군 $\mathbb{Q}$는 덧셈군 $(\mathbb{Q}, +)$를 정수배로 본 $\mathbb{Z}$-가군이다. 순환인 $\mathbb{Q}$-가군이 $\eta$를 따라 보아 (i)에 의해 유한생성이 아니므로 마지막 문장이 나온다.

(iii) $\mathbb{Z}$는 덧셈군 $(\mathbb{Q}, +)$의 부분군이므로(유리수체의 (1)) 부분가군의 (8)에 의해 부분가군이다. 생성한 부분가군의 (4)의 (iii)에 의해 $\mathbb{Z}$-가군 $\mathbb{Z}$ 안에서 계산해도 되고, (1)에 의해 $\mathbb{Z} = 1\mathbb{Z} = \operatorname{span}_{\mathbb{Z}}(1)$이다.

**3의 증명.** (i) 앞 문장은 생성한 부분가군의 (4)의 (ii)를 환 $R[X]$에 쓴 것이다. $R$-가군 $R[X]$의 스칼라배는 스칼라의 제한의 (5)의 (iv)에 의해 $\operatorname{coef}_j(\kappa(c)f) = c\operatorname{coef}_j(f)$를 만족한다. $f_1, \dots, f_n$이 $R[X]$의 원소의 열이라 하자. 먼저 $0 \le l \le n$인 $l$에 대한 귀납으로 다음을 보인다: $0$ 이상인 정수 $N$이 있어, $1 \le j \le l$인 모든 $j$와 $m > N$인 모든 $m$에서 $\operatorname{coef}_m(f_j) = 0$이다. $l = 0$이면 $N = 0$이 된다. $l$에서 그런 $N$이 있고 $l < n$이면, [[polynomial-ring|다항식환]]의 다항식의 정의에 의해 $m > N'$에서 $\operatorname{coef}_m(f_{l+1}) = 0$인 $0$ 이상의 정수 $N'$이 있고, $N + N'$은 $N$과 $N'$보다 작지 않으므로 $l + 1$에서 조건을 만족한다. $l = n$에서 얻은 $N$을 쓰면, $g = \sum_{k=1}^{n} \kappa(c_k) f_k$이고 $m > N$이면 다항식환의 (2)와 (3)의 (iii)에 의해
$$
\operatorname{coef}_m(g) = \sum_{k=1}^{n} c_k \operatorname{coef}_m(f_k) = 0
$$
이다(환의 유한 합의 (6)의 (iv)). 그런데 다항식환의 (4)의 (iii)에 의해 $\operatorname{coef}_{N+1}(X^{N+1}) = 1 \ne 0$이므로 $X^{N+1} \notin \operatorname{span}_R(f_1, \dots, f_n)$이다. 따라서 어떤 열도 $R[X]$를 생성하지 않는다.

(ii) 오른쪽을 $P$라 하자. $f = \sum_{k=1}^{N+1} \kappa(c_k) X^{k-1}$이면 다항식환의 (5)의 (i)에 의해(첨자를 하나 옮겨 [[finite-sums-in-a-ring|환의 유한 합]]의 (5)) $n > N$에서 $\operatorname{coef}_n(f) = 0$이므로 $f \in P$이다. 거꾸로 $f \in P$이면 다항식환의 (5)의 (ii)에 의해 $f = \sum_{k=0}^{N} \operatorname{coef}_k(f) X^k$이고, 같은 첨자 옮기기로 이것은 계수가 $\operatorname{coef}_{k-1}(f)$인 열 $X^0, \dots, X^N$의 $R$-일차결합이다. 따라서 둘은 같고, 유한생성이라는 것은 생성한 부분가군의 (4)의 (i)의 정의이다.

**4의 증명.** 정수 $s$, $c$에 대하여 $s(1, 1) + c(0, 2) = (s, s + 2c)$이고 두 성분의 합 $2(s + c)$는 짝수이므로, 열 $(1, 1), (0, 2)$의 모든 $\mathbb{Z}$-일차결합은 $N$에 속한다. 거꾸로 $(a, b) \in N$이면 $a + b = 2e$인 정수 $e$가 있고 $b - a = 2(e - a)$이다. $c = e - a$로 두면
$$
\begin{aligned}
a(1, 1) + c(0, 2) &= (a, a + 2c) \\
&= (a, b)
\end{aligned}
$$
이므로 $(a, b)$는 생성한 부분가군에 속한다.

$N = \mathbb{Z}(p, q)$인 $(p, q) \in \mathbb{Z}^2$가 있다고 하자. $1 + 1$과 $0 + 2$는 짝수이므로 $(1, 1), (0, 2) \in N$이다. $(1, 1) \in N$이므로 $(1, 1) = s(p, q)$인 정수 $s$가 있고, $sp = 1 = sq$이다. 정수 $s$, $p$의 곱이 $1$이면 $p = 1$이거나 $p = -1$이고([[field|체]]의 (2)의 (i)), 같은 $s$로 $sq = 1$이므로 $q = p$이다. 또 $(0, 2) \in N$이므로 $(0, 2) = t(p, p)$인 정수 $t$가 있어 $tp = 0$이고 $tp = 2$이다. $0 \ne 2$이므로 모순이다. 따라서 $N$은 순환이 아니다.

**5의 증명.** (i) 포함은 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (3)의 (iii)이다. $2^k \in 2^k\mathbb{Z}$이다. $2^k \in 2^{k+1}\mathbb{Z}$라면 $2^k = 2^{k+1}x$인 정수 $x$가 있고, [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i)에 의해 $2^{k+1} = 2^k \cdot 2$이므로 $2^k(1 - 2x) = 0$이다. [[integral-domain|정역]]의 (2)에 의해 환 $\mathbb{Z}$는 정역이고, 가환환의 유한 곱과 거듭제곱의 (7)에 의해 $2^k \ne 0$이므로 $1 - 2x = 0$, 곧 $1 = 2x$이다. (2)의 (i)의 증명에서처럼 이것은 짝수와 홀수의 사실과 어긋난다. 따라서 $2^k \notin 2^{k+1}\mathbb{Z}$이고 두 집합은 다르다.

(ii) [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 (iv)에 의해 $q[a] = [qa]$이다. $2^0 = 1$이므로 $2^0\mathbb{Z}_{12} = \mathbb{Z}_{12}$이다([[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (3)의 (ii)). [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $\mathbb{Z}_{12} = \{[0], [1], \dots, [11]\}$이고, $2[a] = [2a]$를 $a = 0, \dots, 11$에서 셈하면 $[0], [2], \dots, [10], [12] = [0], \dots, [22] = [10]$이므로 $2\mathbb{Z}_{12} = \{[0], [2], [4], [6], [8], [10]\}$이다. 부분가군의 합과 교집합의 (3)의 (iii)에 의해 $4\mathbb{Z}_{12} = 2(2\mathbb{Z}_{12})$이고, 이것은 $\{[0], [4], [8], [12], [16], [20]\} = \{[0], [4], [8]\}$이다. 다시 $2\{[0], [4], [8]\} = \{[0], [8], [16]\} = \{[0], [8], [4]\}$이므로 $2^3\mathbb{Z}_{12} = 2^2\mathbb{Z}_{12}$이다. $k \ge 2$에 대한 귀납으로, $2^k\mathbb{Z}_{12} = \{[0], [4], [8]\}$이면 $2^{k+1}\mathbb{Z}_{12} = 2(2^k\mathbb{Z}_{12}) = \{[0], [4], [8]\}$이다.
:::

## 예시와 반례

:::example[$(3, 5)$를 $(1, 1)$과 $(0, 2)$로 쓰기]
(4)의 증명을 따라 $(a, b) = (3, 5)$이면 $a + b = 8 = 2 \cdot 4$이므로 $e = 4$, $c = e - a = 1$이고
$$
3(1, 1) + 1(0, 2) = (3, 5)
$$
입니다. $(-2, 4)$이면 $e = 1$, $c = 3$이고 $-2(1, 1) + 3(0, 2) = (-2, 4)$입니다.
:::

:::counterexample[생성원의 개수가 가군의 "크기"를 따르지 않는다]
"부분가군은 전체보다 적은 생성원으로 생성된다"는 성립하지 않습니다. (4)에서 $\mathbb{Z}^2$는 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (4)의 (ii)에 의해 $e_1, e_2$ 두 개로 생성되고, 그 부분가군 $N$도 두 개가 필요합니다(하나로는 안 된다). 더 극단적으로 (1)의 $\mathbb{Z}$는 생성원 하나로 생성되고 그 부분가군도 모두 하나로 생성되지만, (2)의 $\mathbb{Z}$-가군 $\mathbb{Q}$는 순환인 부분가군 $\mathbb{Z}$를 품으면서 유한 개로는 생성되지 않습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}$-가군 $\mathbb{Z}$에서 $\operatorname{span}_{\mathbb{Z}}(12, 18, 27)$은?]
생성한 부분가군의 (3)의 (ii)에 의해 $\operatorname{span}_{\mathbb{Z}}(12, 18) + \operatorname{span}_{\mathbb{Z}}(27)$이고, (1)에 의해 $\operatorname{span}_{\mathbb{Z}}(12, 18) = 6\mathbb{Z}$이므로 이것은 $6\mathbb{Z} + 27\mathbb{Z} = \operatorname{span}_{\mathbb{Z}}(6, 27) = \gcd(6, 27)\mathbb{Z} = 3\mathbb{Z}$입니다.
:::

:::check[$\mathbb{Z}$-가군 $\mathbb{Z}_{12}$에서 $3^k\mathbb{Z}_{12}$는 어떻게 줄어드는가?]
$3\mathbb{Z}_{12} = \{[0], [3], [6], [9]\}$이고 $9\mathbb{Z}_{12} = 3\{[0], [3], [6], [9]\} = \{[0], [9], [18], [27]\} = \{[0], [9], [6], [3]\}$이므로 $k \ge 1$이면 모두 $\{[0], [3], [6], [9]\}$입니다. 한 번 줄어든 뒤 멈춥니다.
:::
