---
title: 가군과 벡터공간·아벨군
title_en: Modules, Vector Spaces and Abelian Groups
aliases: [체 위의 가군, ℤ-가군, Z-가군, 아벨군은 ℤ-가군, ℤ_n-가군, modules over a field, Z-module, abelian groups are Z-modules]
kind: theorem
field: ring-theory
msc: ["13C05", "20K99"]
level: undergrad
summary: 체 F 위의 가군은 정확히 F 위의 벡터공간이고, 실수 체 위의 가군은 선형대수 강의의 벡터공간이다. 아벨군 위에는 ℤ-가군 구조가 정확히 하나 있고 그 스칼라배는 정수배 n · a 이다. n ≥ 2 이면 아벨군 위에 ℤₙ-가군 구조가 있는 것은 정확히 모든 원소의 n배가 0 일 때이고, 그 구조는 하나뿐이다.
requires: [function, recursion-theorem, group, number-groups, power-in-a-group, laws-of-exponents, finite-sums-in-a-ring, ring, ring-examples, field, vector-space, vector-space-over-a-field, matrix-over-a-ring, congruence-modulo-n, equivalence-classes-equal-iff-related, operation-on-equivalence-classes, integers-modulo-n, polynomial-ring, evaluation-homomorphism, module]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Intro to Modules 장, Modules and Algebras 절의 Modules 소절: 'Module'(def-module) 뒤의 문단, source/main.ptx:13323–13327; 'Vector Space'(def-vector-space), 13329–13337; 'Abelian Groups are ℤ-modules'(thm-abelian-groups-are-z-modules), 13518–13541; 'ℤ/n Modules'(exe-zn-modules), 13543–13563. Restriction of Scalars and Algebras 소절: 'Restriction of Scalars'(thm-restriction-of-scalars), 13668–13717. Canonical Forms 장, Rational Canonical Form 절의 Making Transformations into Modules 소절: 'F[x]-Module V_g'(def-fx-module-vg), 17751–17764"
    checked: original
    note: "출처는 체 F 위의 벡터공간을 '(왼쪽) F-가군'으로 정의한다(def-vector-space, 13333). (1)은 이 정의를 이 사이트의 체 위의 벡터공간 항목의 정의와 잇는 것이고, 두 정의의 조건이 글자 그대로 같다는 것이 증명이다. 출처는 그 앞 문단(13324)에서 선형대수의 벡터공간이 체 위의 가군이라고 말한다. (2)의 (i)은 'Abelian Groups are ℤ-modules' 의 진술과 같은 내용이다. 그 블록의 증명은 'Coming soon!'(13538)뿐이어서 비어 있고, 이 항목의 증명은 지수법칙 항목으로 직접 썼다. 출처의 정의식에서 n < 0 인 경우는 원문(13529–13531)에 '(m + ⋯ + m) (|n| 번)' 으로 적혀 있어 앞의 빼기 부호가 빠져 있다. 이 항목은 군의 거듭제곱 항목의 n · a, 곧 n < 0 이면 (−n) · (−a) 를 쓴다. (2)의 (ii)의 유일성은 출처 그 블록의 진술에 없고, 출처 'Rings Have Unique Structure as ℤ-algebra'(ex-rings-have-unique-structure-as-z-algebra, 13763)가 환 준동형 ℤ → R 이 n ↦ n · 1_R 하나뿐이라고 말하는 것과 같은 발상이다(검색어 'unique', 'Z-module', 'abelian group' 로 원본 전체를 찾았다). 출처 예 'ℤ-modules and Quotients'(exe-z-modules-and-quotients, 14203–14208)는 'Abelian Groups are ℤ-modules' 를 들어 'ℤ-modules are the same as abelian groups' 라고 적고(14205), 14535 도 같은 말을 괄호 안에 적는다. (3)은 'ℤ/n Modules' 의 (1)(2)와 같다. 출처는 (1)에서 쌍 (j̄, m) ↦ jm 이 잘 정의되는지 확인하라고 하고(13551), 이 항목은 그것을 동치류 위의 함수 항목의 (1)로 보인다. 출처는 n 을 양의 정수로 두고, 이 항목은 ℤₙ 이 단위원을 갖는 환인 n ≥ 2 로 둔다. 반례 '덧셈군 $\\mathbb{R}$ 위의 두 $\\mathbb{R}[X]$-가군 구조' 의 스칼라배 f ⋆ v = f(0)v 는 출처 'Restriction of Scalars'(13668–13684)의 φ(r)m 꼴에서 φ 를 0 에서의 대입 준동형 ℝ[X] → ℝ 로, M 을 ℝ-가군 ℝ 로 둔 것이고, 조건의 확인은 그 증명(13695–13714)의 계산과 같다. 그 증명은 1 · m = φ(1)m = m 에 'φ preserves multiplicative identities'(13709)를 쓴다. 출처의 F[x]-가군 V_g('F[x]-Module V_g'(def-fx-module-vg), 17751–17764)에서 V = ℝ 이고 g 가 영사상이면 ⋆, 항등사상이면 두 번째 구조가 된다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
[[module|가군]]의 정의, 스칼라배, 영원 $0_M$, $-x$, 정수배 $q \cdot x$, 합 $\sum$을 쓴다. $\mathbb{Z}$는 [[ring-examples|환의 예]]의 (1)의 단위원을 갖는 가환환이고, $n \ge 2$이면 $\mathbb{Z}_n$은 같은 항목의 (3)의 단위원 $[1]$을 갖는 가환환이다. [[field|체]]는 단위원을 갖는 가환환이다.

1. (체 위의 가군과 벡터공간) $F$가 체이고, $M$이 집합이며 $+$가 $M$ 위의 이항연산이며, 함수 $F \times M \to M$이 스칼라배로 주어졌다고 하자. $M$이 이 두 연산에 관하여 $F$-가군인 것은 정확히 $M$이 이 두 연산에 관하여 [[vector-space-over-a-field|체 위의 벡터공간]]의 뜻에서 $F$ 위의 벡터공간일 때이다. 이때 두 쪽의 영원과 영벡터 $0_M$, $-x$, $x - y$, 정수배 $q \cdot x$, 합 $\sum_{k=m}^{n} r_k x_k$는 같은 것이다.
   - (i) [[module|가군]]의 (3)의 (i)의 $F$-가군 $F$와 (3)의 (ii)의 $F$-가군 $F^n$($n$은 자연수)은, 체 위의 벡터공간의 (3)의 (iv)의 $F$ 위의 벡터공간 $F$와 (3)의 (i)의 $F^n$과 같은 연산을 갖는다.
   - (ii) ($\mathbb{R}$) $F = \mathbb{R}$([[field|체]]의 (4))이면, $M$이 $\mathbb{R}$-가군인 것은 정확히 $M$이 이 두 연산에 관하여 [[vector-space|벡터공간]]일 때, 곧 (V1)–(V8)을 만족할 때이다. 따라서 선형대수 강의의 벡터공간은 정확히 $\mathbb{R}$-가군이다.
2. (아벨군과 $\mathbb{Z}$-가군) $(G, +)$가 [[number-groups|수로 이루어진 군]]의 덧셈 표기로 쓰는 [[group|아벨군]]이고, $n \cdot a$는 [[power-in-a-group|군의 거듭제곱]]의 (4)의 $n$배라 하자.
   - (i) (존재) 각 $(n, a) \in \mathbb{Z} \times G$에서 값이 $n \cdot a$인 함수 $\mathbb{Z} \times G \to G$는 $(G, +)$ 위의 $\mathbb{Z}$-가군 구조이다.
   - (ii) (유일성) 함수 $\star : \mathbb{Z} \times G \to G$가 $(G, +)$ 위의 $\mathbb{Z}$-가군 구조이면, 모든 정수 $n$과 모든 $a \in G$에서 $n \star a = n \cdot a$이다. 따라서 $(G, +)$ 위의 $\mathbb{Z}$-가군 구조는 (i)의 것 하나뿐이다. 앞으로 아벨군은 언제나 이 구조로 $\mathbb{Z}$-가군으로 보고, $\mathbb{Z}$-가군 $M$에서 스칼라배 $nx$와 정수배 $n \cdot x$는 같은 원소이다.
   - (iii) 따라서 집합 $M$과 그 위의 이항연산 $+$에 대하여, $M$을 $\mathbb{Z}$-가군으로 만드는 스칼라배가 있는 것은 정확히 $(M, +)$가 아벨군일 때이다.
   - (iv) [[module|가군]]의 (3)의 (i)로 본 $\mathbb{Z}$-가군 $\mathbb{Z}$의 스칼라배는 정수의 곱이고, 이것은 군 $(\mathbb{Z}, +)$에서의 $n \cdot a$와 같다. 자연수 $m$에 대하여 아벨군 $(\mathbb{Z}_m, +)$를 $\mathbb{Z}$-가군으로 보면 그 스칼라배는 $n[a] = n \cdot [a] = [na]$이다.
   - (v) $R$가 단위원을 갖는 가환환이고 $M$이 $R$-가군이면, 덧셈군 $(M, +)$를 $\mathbb{Z}$-가군으로 본 스칼라배 $q \cdot x$는 $R$의 스칼라배로 $(q \cdot 1)x$이다. 여기서 $q \cdot 1$은 환 $R$에서의 정수배이다.
3. ($\mathbb{Z}_n$-가군) $n \ge 2$인 정수 $n$을 고정한다.
   - (i) $M$이 $\mathbb{Z}_n$-가군이면 모든 정수 $q$와 모든 $x \in M$에서 $[q]x = q \cdot x$이고, $n \cdot x = 0_M$이다.
   - (ii) $(G, +)$가 아벨군이고 모든 $a \in G$에서 $n \cdot a = 0$이면, 모든 정수 $q$와 모든 $a \in G$에서 값 $[q]a$가 $q \cdot a$인 함수 $\mathbb{Z}_n \times G \to G$가 정확히 하나 있고, 그것은 $(G, +)$ 위의 $\mathbb{Z}_n$-가군 구조이다. $(G, +)$ 위의 $\mathbb{Z}_n$-가군 구조는 이것 하나뿐이다.
   - (iii) 따라서 아벨군 $(G, +)$ 위에 $\mathbb{Z}_n$-가군 구조가 있는 것은 정확히 모든 $a \in G$에서 $n \cdot a = 0$일 때이고, 그 구조는 하나뿐이다.
:::

:::english
We use the definition of a module, scalar multiplication, the zero $0_M$, $-x$, integer multiples $q \cdot x$ and sums $\sum$ from the entry on modules. $\mathbb{Z}$ is the commutative ring with unity of (1) of the entry on examples of rings, and for $n \ge 2$, $\mathbb{Z}_n$ is the commutative ring with unity $[1]$ of (3) of the same entry. A field is a commutative ring with unity.

1. (Modules over a field and vector spaces) Let $F$ be a field, $M$ a set, $+$ a binary operation on $M$, and suppose a function $F \times M \to M$ is given as scalar multiplication. $M$ is an $F$-module with respect to these two operations exactly when $M$ is a vector space over $F$, in the sense of the entry on vector spaces over a field, with respect to the same two operations. In that case the zero and the zero vector $0_M$, $-x$, $x - y$, integer multiples $q \cdot x$ and sums $\sum_{k=m}^{n} r_k x_k$ are the same on both sides.
   - (i) The $F$-module $F$ of (3)(i) of the entry on modules and the $F$-module $F^n$ ($n$ a natural number) of (3)(ii) there have the same operations as the vector space $F$ over $F$ of (3)(iv) and $F^n$ of (3)(i) of the entry on vector spaces over a field.
   - (ii) ($\mathbb{R}$) If $F = \mathbb{R}$ ((4) of the entry on fields), then $M$ is an $\mathbb{R}$-module exactly when $M$ is a vector space with respect to these two operations, that is, satisfies (V1)–(V8). Hence the vector spaces of the linear algebra course are exactly the $\mathbb{R}$-modules.
2. (Abelian groups and $\mathbb{Z}$-modules) Let $(G, +)$ be an abelian group written additively as in the entry on groups of numbers, and let $n \cdot a$ be the $n$-th multiple of (4) of the entry on powers in a group.
   - (i) (Existence) The function $\mathbb{Z} \times G \to G$ whose value at each $(n, a) \in \mathbb{Z} \times G$ is $n \cdot a$ is a $\mathbb{Z}$-module structure on $(G, +)$.
   - (ii) (Uniqueness) If a function $\star : \mathbb{Z} \times G \to G$ is a $\mathbb{Z}$-module structure on $(G, +)$, then $n \star a = n \cdot a$ for every integer $n$ and every $a \in G$. Hence the structure of (i) is the only $\mathbb{Z}$-module structure on $(G, +)$. From now on an abelian group is always regarded as a $\mathbb{Z}$-module with this structure, and in a $\mathbb{Z}$-module $M$ the scalar multiple $nx$ and the integer multiple $n \cdot x$ are the same element.
   - (iii) Hence, for a set $M$ and a binary operation $+$ on it, there is a scalar multiplication making $M$ a $\mathbb{Z}$-module exactly when $(M, +)$ is an abelian group.
   - (iv) The scalar multiplication of the $\mathbb{Z}$-module $\mathbb{Z}$ of (3)(i) of the entry on modules is the product of integers, and it equals $n \cdot a$ in the group $(\mathbb{Z}, +)$. For a natural number $m$, if the abelian group $(\mathbb{Z}_m, +)$ is regarded as a $\mathbb{Z}$-module, its scalar multiplication is $n[a] = n \cdot [a] = [na]$.
   - (v) If $R$ is a commutative ring with unity and $M$ is an $R$-module, then the scalar multiple $q \cdot x$ of $(M, +)$ regarded as a $\mathbb{Z}$-module is $(q \cdot 1)x$ for the scalar multiplication of $R$, where $q \cdot 1$ is the integer multiple in the ring $R$.
3. ($\mathbb{Z}_n$-modules) Fix an integer $n \ge 2$.
   - (i) If $M$ is a $\mathbb{Z}_n$-module, then $[q]x = q \cdot x$ for every integer $q$ and every $x \in M$, and $n \cdot x = 0_M$.
   - (ii) If $(G, +)$ is an abelian group with $n \cdot a = 0$ for every $a \in G$, then there is exactly one function $\mathbb{Z}_n \times G \to G$ whose value $[q]a$ is $q \cdot a$ for every integer $q$ and every $a \in G$, and it is a $\mathbb{Z}_n$-module structure on $(G, +)$. It is the only $\mathbb{Z}_n$-module structure on $(G, +)$.
   - (iii) Hence an abelian group $(G, +)$ has a $\mathbb{Z}_n$-module structure exactly when $n \cdot a = 0$ for every $a \in G$, and that structure is unique.
:::

## 직관

(1)은 이름을 정리하는 문장입니다. 체 위의 벡터공간의 정의와 가군의 정의는 스칼라가 체의 원소인지 가환환의 원소인지만 다르고 조건은 글자 그대로 같습니다. 그래서 "체 $F$ 위의 가군"과 "$F$ 위의 벡터공간"은 같은 것을 부르는 두 이름이고, 체 $\mathbb{R}$에서는 선형대수 강의의 벡터공간까지 같은 것이 됩니다.

(2)는 반대쪽 끝입니다. 환 $\mathbb{Z}$의 원소는 모두 $1$을 몇 번 더하거나 빼서 얻습니다. 스칼라배의 조건 (ii)와 (iv)가 $(1 + 1)x = 1x + 1x = x + x$를 강요하므로, $\mathbb{Z}$의 스칼라배는 "$x$를 $n$번 더하거나 빼는 것", 곧 정수배 말고는 될 수 없습니다. 그래서 $\mathbb{Z}$-가군이라는 것은 아벨군에 아무것도 더하지 않습니다. 아벨군을 공부한 것이 곧 $\mathbb{Z}$-가군을 공부한 것입니다.

(3)도 같은 생각입니다. $\mathbb{Z}_n$의 원소도 $[1]$을 몇 번 더해 얻으므로 스칼라배가 정수배로 정해지고, $[n] = [0]$이라는 관계가 "$n$번 더하면 $0$"이라는 조건으로 아벨군에 옮겨 갑니다.

가환환의 원소가 $\mathbb{Z}$나 $\mathbb{Z}_n$에서처럼 $1$을 더하고 빼서 다 얻어지지 않으면, 이 논법으로는 스칼라배가 하나로 정해지지 않습니다. 아래 반례는 다항식환 $\mathbb{R}[X]$에서 같은 아벨군 위에 서로 다른 두 가군 구조가 실제로 있는 예입니다.

## 증명

:::idea
(1)은 두 정의를 나란히 놓고 대조한다. (2)의 존재는 지수법칙을 덧셈으로 읽은 것이고, 유일성은 가군의 기본 성질 $(q \cdot 1)x = q \cdot x$에서 $\mathbb{Z}$의 $q \cdot 1$이 $q$라는 것이다. (3)은 같은 성질을 $\mathbb{Z}_n$에서 쓰고, 거꾸로는 $q \cdot a$가 $q$의 동치류에만 기대는지를 확인한다.
:::

:::hint
(2)의 (ii): 가군의 (1)의 (iv)를 $\star$의 가군 구조에 쓴다. 정수 $q$에 대하여 환 $\mathbb{Z}$에서 $q \cdot 1$은 무엇인가?
:::

:::hint
(3)의 (ii): $q \equiv q' \pmod n$이면 $q - q' = nk$인 정수 $k$가 있다. $(nk) \cdot a$를 $k \cdot (n \cdot a)$로 바꾸어 본다.
:::

:::proof
**1의 증명.** $F$는 체이므로 단위원을 갖는 가환환이다([[field|체]]의 정의). [[module|가군]]의 정의에서 $R = F$로 둔 조건은 "$(M, +)$가 아벨군"이고 모든 $r, s \in F$와 $x, y \in M$에서 (i) $r(sx) = (rs)x$, (ii) $(r + s)x = rx + sx$, (iii) $r(x + y) = rx + ry$, (iv) $1x = x$라는 것이다. [[vector-space-over-a-field|체 위의 벡터공간]]의 정의의 조건은 "$(V, +)$가 아벨군"이고 모든 $\alpha, \beta \in F$와 $u, v \in V$에서 (i) $\alpha(\beta v) = (\alpha\beta)v$, (ii) $(\alpha + \beta)v = \alpha v + \beta v$, (iii) $\alpha(u + v) = \alpha u + \alpha v$, (iv) $1v = v$라는 것이다. 글자 이름만 다를 뿐 같은 집합 $M = V$, 같은 두 연산에 대한 같은 조건이다. 따라서 두 조건은 동치이다.

두 항목 모두 아벨군 $(M, +)$에 [[number-groups|수로 이루어진 군]]의 덧셈 표기를 쓰므로 $0_M$과 $-x$는 같은 군의 항등원과 역원이고, $x - y = x + (-y)$도 같다. 두 항목 모두 $q \cdot x$를 군 $(M, +)$에서의 [[power-in-a-group|군의 거듭제곱]]의 (4)로, $\sum$을 군 $(M, +)$와 $(F, +)$에서의 [[finite-sums-in-a-ring|환의 유한 합]]으로 정하므로 이것들도 같다.

(i) 가군의 (3)의 (i)과 체 위의 벡터공간의 (3)의 (iv)는 둘 다 $F$의 덧셈을 덧셈으로, $F$의 곱셈을 스칼라배로 쓴다. [[matrix-over-a-ring|가환환 위의 행렬]]의 (1)의 (v)에 의해 $R = F$일 때 $R^n$과 그 두 연산은 체 위의 벡터공간의 (3)의 $F^n$과 그 두 연산과 같다.

(ii) [[field|체]]의 (4)에 의해 $\mathbb{R}$은 체이다. 앞에서 본 것에 의해 $M$이 $\mathbb{R}$-가군인 것은 정확히 $M$이 $\mathbb{R}$ 위의 벡터공간일 때이고, 체 위의 벡터공간의 (2)에 의해 이것은 정확히 $M$이 [[vector-space|벡터공간]]일 때이다.

**2의 증명.** (i) 각 $(n, a)$에 $G$의 원소 $n \cdot a$가 하나 정해지므로([[power-in-a-group|군의 거듭제곱]]의 (1)) [[recursion-theorem|재귀 정리]]의 (1)에 의해 값이 $n \cdot a$인 함수 $\mathbb{Z} \times G \to G$가 있다. 이 함수를 스칼라배로 삼은 조건을 확인한다. $(G, +)$는 가정에 의해 아벨군이다. $r, s \in \mathbb{Z}$, $a, b \in G$라 하자. [[laws-of-exponents|지수법칙]]의 (6)에 의해 $r \cdot (s \cdot a) = (rs) \cdot a$(조건 (i)), $(r + s) \cdot a = r \cdot a + s \cdot a$(조건 (ii)), $r \cdot (a + b) = r \cdot a + r \cdot b$(조건 (iii))이고, 군의 거듭제곱의 (4)에 의해 $1 \cdot a = a$(조건 (iv))이다. 조건 (i)의 오른쪽의 $rs$는 환 $\mathbb{Z}$의 곱, 곧 정수의 곱이다.

(ii) $\star$를 스칼라배로 하여 $G$가 $\mathbb{Z}$-가군이라 하자. [[module|가군]]의 (1)의 (iv)를 이 가군에 쓰면, 모든 정수 $q$와 $a \in G$에서 $(q \cdot 1) \star a = q \cdot a$이다. 여기서 $q \cdot 1$은 환 $\mathbb{Z}$, 곧 군 $(\mathbb{Z}, +)$에서 $1$의 $q$배이고, 군의 거듭제곱의 (6)에 의해 정수의 곱 $q1 = q$이다. 따라서 $q \star a = q \cdot a$이다. 정의역이 같은 두 함수 $\star$와 (i)의 함수는 모든 점에서 값이 같으므로 같은 함수이다([[function|함수]]). 마지막 문장은 $\star$를 $M$의 스칼라배로 둔 것이다.

(iii) $M$이 어떤 스칼라배로 $\mathbb{Z}$-가군이면 가군의 정의에 의해 $(M, +)$는 아벨군이다. 거꾸로 $(M, +)$가 아벨군이면 (i)의 스칼라배로 $M$은 $\mathbb{Z}$-가군이다.

(iv) 가군의 (3)의 (i)에 의해 $\mathbb{Z}$-가군 $\mathbb{Z}$의 스칼라배는 환 $\mathbb{Z}$의 곱셈, 곧 정수의 곱이고, 군의 거듭제곱의 (6)에 의해 그것은 $(\mathbb{Z}, +)$에서의 $n \cdot a$이다. (ii)에 의해 $\mathbb{Z}$-가군 $\mathbb{Z}_m$의 스칼라배는 $n[a] = n \cdot [a]$이고, 군의 거듭제곱의 (7)에 의해 이것은 $[na]$이다.

(v) 가군의 (1)의 (iv)이다.

**3의 증명.** (i) 군 $(\mathbb{Z}_n, +)$에서 $q \cdot [1] = [q \cdot 1] = [q]$이다(군의 거듭제곱의 (7)). 따라서 가군의 (1)의 (iv)에 의해 $[q]x = (q \cdot [1])x = q \cdot x$이다. 특히 $q = n$이면 $n \equiv 0 \pmod n$이므로 [[equivalence-classes-equal-iff-related|동치류가 같을 조건]]에 의해 $[n] = [0]$이고, 가군의 (1)의 (i)에 의해 $n \cdot x = [n]x = [0]x = 0_M$이다.

(ii) $a \in G$를 고정하고, 각 정수 $q$에 $q \cdot a$를 대응시키는 함수 $f_a : \mathbb{Z} \to G$를 생각하자(재귀 정리의 (1)). 이 함수가 법 $n$ 합동과 호환된다는 것을 보인다. $q \equiv q' \pmod n$이면 [[congruence-modulo-n|법 n 합동]]의 정의에 의해 $q - q' = nk$인 정수 $k$가 있다. 지수법칙의 (6)과 [[power-in-a-group|군의 거듭제곱]]의 (3)에 의해
$$
\begin{aligned}
q \cdot a - q' \cdot a &= (q - q') \cdot a \\
&= (kn) \cdot a \\
&= k \cdot (n \cdot a) \\
&= k \cdot 0 = 0
\end{aligned}
$$
이다. 첫 등식은 지수법칙의 (6)의 $-(q' \cdot a) = (-q') \cdot a$와 $q \cdot a + (-q') \cdot a = (q - q') \cdot a$이다. 따라서 군 $(G, +)$에서 $f_a(q) = f_a(q')$이다. [[operation-on-equivalence-classes|동치류 위의 연산]]의 (1)에 의해 함수 $\bar f_a : \mathbb{Z}_n \to G$로서 모든 정수 $q$에서 $\bar f_a([q]) = q \cdot a$인 것이 정확히 하나 있다. 각 $(P, a) \in \mathbb{Z}_n \times G$에 $\bar f_a(P)$를 대응시키는 함수 $\mathbb{Z}_n \times G \to G$(재귀 정리의 (1))는 값 $[q]a$가 $q \cdot a$이다. 그런 함수가 둘이면 [[integers-modulo-n|법 n의 정수]]에 의해 $\mathbb{Z}_n$의 모든 원소는 어떤 정수 $q$의 $[q]$이므로 모든 점에서 값이 같고, 따라서 하나뿐이다.

이 함수를 스칼라배로 삼은 조건을 확인한다. $(G, +)$는 아벨군이다. 정수 $r$, $s$와 $a, b \in G$에 대하여 $\mathbb{Z}_n$의 연산은 $[r][s] = [rs]$, $[r] + [s] = [r + s]$이므로([[integers-modulo-n|법 n의 정수]]의 (2)), 지수법칙의 (6)에 의해
- (i) $[r]([s]a) = r \cdot (s \cdot a) = (rs) \cdot a = [rs]a = ([r][s])a$,
- (ii) $([r] + [s])a = [r + s]a = (r + s) \cdot a = r \cdot a + s \cdot a = [r]a + [s]a$,
- (iii) $[r](a + b) = r \cdot (a + b) = r \cdot a + r \cdot b = [r]a + [r]b$

이고, 군의 거듭제곱의 (4)에 의해 (iv) $[1]a = 1 \cdot a = a$이다. $\mathbb{Z}_n$의 모든 원소가 $[r]$ 꼴이므로 조건 (i)–(iv)가 모든 스칼라에서 성립한다. 마지막 문장: $(G, +)$ 위의 $\mathbb{Z}_n$-가군 구조는 (3)의 (i)에 의해 모든 $q$, $a$에서 값 $[q]a$가 $q \cdot a$이므로, 위의 하나뿐인 함수와 같다.

(iii) (i)과 (ii)를 합친 것이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_6$의 두 스칼라배를 맞대어 보기]
$\mathbb{Z}_6$은 [[module|가군]]의 (3)의 (i)에 의해 자기 곱셈으로 $\mathbb{Z}_6$-가군이고, (2)에 의해 덧셈군 $(\mathbb{Z}_6, +)$로서 $\mathbb{Z}$-가군이다. (3)의 (i)은 두 스칼라배가 $[q][a] = q \cdot [a]$로 이어진다고 말한다. $q = 4$, $a = 5$로 두면 왼쪽은 $\mathbb{Z}_6$의 곱셈으로 $[4][5] = [20] = [2]$이고, 오른쪽은 $[5]$를 네 번 더한 $[5] + [5] + [5] + [5] = [20] = [2]$이다. 또 (3)의 (i)의 $6 \cdot x = 0$은 예컨대 $6 \cdot [5] = [30] = [0]$이다.
:::

:::counterexample[덧셈군 $\mathbb{R}$ 위의 두 $\mathbb{R}[X]$-가군 구조]
[[ring-examples|환의 예]]의 (2)의 환 $\mathbb{R}$ 위의 [[polynomial-ring|다항식환]] $\mathbb{R}[X]$는 단위원을 갖는 가환환이다. 덧셈군 $(\mathbb{R}, +)$에 두 스칼라배
$$
\begin{aligned}
f \star v &= f(0)\,v, \\
f \diamond v &= f(1)\,v
\end{aligned}
$$
를 주자($f \in \mathbb{R}[X]$, $v \in \mathbb{R}$, $f(0)$과 $f(1)$은 [[evaluation-homomorphism|대입 준동형]]의 대입한 값, 오른쪽의 곱은 실수의 곱). 같은 항목의 (2)에 의해 $(f + g)(0) = f(0) + g(0)$, $(fg)(0) = f(0)g(0)$, $1(0) = 1$이므로
- (i) $f \star (g \star v) = f(0)(g(0)v) = (fg)(0)v = (fg) \star v$,
- (ii) $(f + g) \star v = (f(0) + g(0))v = f \star v + g \star v$,
- (iii) $f \star (v + w) = f(0)v + f(0)w = f \star v + f \star w$,
- (iv) $1 \star v = 1(0)v = v$

이고, $\star$는 $(\mathbb{R}, +)$ 위의 $\mathbb{R}[X]$-가군 구조이다. $0$ 대신 $1$에서 대입한 $\diamond$도 같은 계산으로 $\mathbb{R}[X]$-가군 구조이다. 그런데 대입한 값의 (1)에 의해 $X(0) = 0$, $X(1) = 1$이므로 $X \star 1 = 0$이고 $X \diamond 1 = 1$이다. 따라서 두 구조는 다르다. 상수 다항식 $c$는 두 구조에서 모두 $c \star v = c \diamond v = cv$로 작용하고, 두 구조는 $X$가 무엇을 하는지에서만 갈린다. (2)의 (ii)의 유일성은 $\mathbb{Z}$에 대한 것이고, 아무 가환환에서나 성립하는 것은 아니다.
:::

## 확인 질문

:::check[덧셈군 $(\mathbb{Z}_2, +)$에 $n \star a = n^2 \cdot a$로 스칼라배를 주면 $\mathbb{Z}$-가군이 되는가?]
된다. 그리고 그것은 본래의 $n \cdot a$와 같은 구조이다. 정수 $n$과 $a \in \mathbb{Z}_2$에 대하여 $a = [b]$인 정수 $b$를 잡으면 [[power-in-a-group|군의 거듭제곱]]의 (7)과 [[integers-modulo-n|법 n의 정수]]의 (2)에 의해 $n^2 \cdot a = [n^2 b] = [n][n][b]$이고 $n \cdot a = [nb] = [n][b]$이다. 법 n의 정수의 (1)에 의해 $[n]$은 $[0]$이거나 $[1]$이고, $[0][0] = [0]$, $[1][1] = [1]$이므로 $[n][n] = [n]$이다. 따라서 $n \star a = n \cdot a$이고, 이 함수는 (2)의 (i)의 함수와 같아 $\mathbb{Z}$-가군 구조이다. (2)의 (ii)가 말하듯 다른 $\mathbb{Z}$-가군 구조는 없다.
:::

:::check[$\mathbb{Z}$-가군 $M$의 원소 $x$에 대하여 스칼라배 $(-3)x$를 덧셈과 역원으로 쓰면?]
$-(x + x + x)$이다. (2)의 (ii)에 의해 $(-3)x = (-3) \cdot x$이고, [[power-in-a-group|군의 거듭제곱]]의 (4)에 의해 $(-3) \cdot x = 3 \cdot (-x) = (-x) + (-x) + (-x)$이며, [[laws-of-exponents|지수법칙]]의 (6)에 의해 이것은 $-(3 \cdot x) = -(x + x + x)$와 같다.
:::
