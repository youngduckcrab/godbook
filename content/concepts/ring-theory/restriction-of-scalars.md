---
title: 스칼라의 제한
title_en: Restriction of Scalars
aliases: [스칼라 제한, R/I-가군, restriction of scalars, change of rings]
kind: theorem
field: ring-theory
msc: ["13C05"]
level: undergrad
summary: 단위원을 단위원으로 보내는 환 준동형 φ 가 S 에서 R 로 가면 모든 R-가군은 φ(s)x 를 스칼라배로 하여 S-가군이 된다. 아이디얼 I 의 원소가 모두 영원을 만드는 R-가군이 바로 R/I-가군이라는 것, R[X]-가군은 상수배로 R-가군이라는 것, 정수배의 ℤ-가군 구조도 이렇게 얻어진다는 것을 보인다.
requires: [function, inverse-function, divisibility, congruence-modulo-n, equivalence-classes-equal-iff-related, power-in-a-group, finite-sums-in-a-ring, evaluation-homomorphism, ring, ring-basic-properties, ring-homomorphism, ideal, quotient-ring, polynomial-ring, laws-of-exponents, integers-modulo-n, ring-examples, field, vector-space-over-a-field, module, modules-vector-spaces-and-abelian-groups, module-examples, submodule, generated-submodule]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Intro to Modules 장, Modules and Algebras 절의 Restriction of Scalars and Algebras 소절: 'Restriction of Scalars'(thm-restriction-of-scalars), source/main.ptx:13668–13717와 그 뒤 문단, 13719–13723; 'Rings Have Unique Structure as ℤ-algebra'(ex-rings-have-unique-structure-as-z-algebra), 13760–13766; 번호 없는 예 'Restrictions of Scalars', 13768–13800; Intro to Rings 장, Homomorphisms, Polynomial Rings 절의 Homomorphisms 소절: 'Ring Homomorphism'(def-ring-homomorphism), 11146–11169; 'Properties of Ring Maps'(lem-ring-homomorphism-properties), 11249–11292의 11262"
    checked: original
    note: "출처 'Restriction of Scalars'(13668–13717)는 환 준동형 φ : R → S 와 왼쪽 S-가군 M 에서 M 을 r · m := φ(r)m 으로 왼쪽 R-가군으로 본다. 이 항목은 이 사이트의 강의에서 R 를 늘 가군의 스칼라 환으로 쓰므로 방향을 바꿔 φ : S → R 와 R-가군 M 으로 적는다. 출처의 진술은 φ(1) = 1 을 가정하지 않지만, 증명은 1 · m = φ(1)m = 1_S m = m 을 'φ preserves multiplicative identities' 로 정당화한다(13709). 출처의 환 준동형의 정의(11146–11169)는 덧셈과 곱셈을 보존하는 두 조건뿐이고, 보조정리 'Properties of Ring Maps' 의 목록(11262)은 단위원을 갖는 두 환 사이에서 φ(1_R) 가 0_S, 1_S 또는 영인자일 수 있다고 적는다. 따라서 출처의 진술에는 φ(1) = 1 이라는 가정이 빠져 있고, 이 항목은 그것을 가정으로 둔다. 반례 '$\\varphi(1)$이 $1$이 아닌 환 준동형' 이 그 가정이 필요하다는 것을 보인다. 그 반례의 φ([1]) = [3] 은 ℤ_6 의 영인자이므로 출처 목록(11262)의 영인자인 경우이다. 출처 증명이 확인하는 네 조건이 (1)의 증명이다. 그 뒤 문단(13719–13723)은 R 가 S 의 부분환일 때 포함 함수를 따라 제한하는 것이 이 이름의 유래라고 적는다. (4)의 (i)은 번호 없는 예 'Restrictions of Scalars' 의 넷째 항목 'R/I is an R-module'(exe-ri-module-is-an-r-module, 13791–13796)과 같은 내용이고, 출처는 스칼라배를 r · (r' + I) = rr' + I 로 적는다. (4)의 (ii) 'I 의 원소가 모두 영원을 만드는 R-가군에 R/I-가군 구조가 하나뿐으로 있다' 는 출처에 명제로 없다(검색어 'R/I-module', 'module over R/I', 'annihilat', 'IM = 0', 'IM = \\{0' 으로 원본 전체를 찾았다. 마지막 둘은 0건이다. 'R/I-module' 은 위의 넷째 항목(13793)과, 'Rⁿ/IRⁿ ≅ (R/I)ⁿ'(lem-ri-mod-isos, 15144–15150)과 그 뒤 증명(15184–15206)에 나오고, 증명은 사상이 R/I-선형이라는 것을 'easy to see' 로 넘긴다(15202). 몫 M/IM 이 R/I-벡터공간이라는 것은 'Lemma 1.58 tells us' 로 쓰인다(15876, 그 반복 25948, 32494). 'annihilat' 는 최소다항식에 관한 18209–18292 와 자격시험 문제 32718 에 나온다). 같은 예의 둘째 항목 'Polynomial Rings are Modules'(13779–13783)는 다항식환 R[x_1, …, x_n] 이 포함 준동형을 따라 R-가군이라고 적고, 이것이 (5)의 (iv)의 n = 1 경우이다. 첫째 항목 'Complex Vector Spaces are Real'(13772–13777)은 ℝ ⊆ ℂ 을 따라 복소 벡터공간을 실 벡터공간으로 보는 것이고, 이 항목의 (1)을 포함 함수에 쓴 경우이다. 'Rings Have Unique Structure as ℤ-algebra'(13760–13766)는 n ↦ n · 1_R 가 ℤ 에서 R 로 가는 유일한 환 준동형이라고 적는다. (6)이 그 준동형이 단위원을 보존하는 환 준동형이라는 것과, 그것을 따라 제한한 ℤ-가군 구조가 정수배라는 것이다. 이 항목은 그런 준동형이 하나뿐이라는 것을 1 을 1 로 보내는 것에 대해서만 진술한다. 예시 '$\\mathbb{Z}_3$을 $\\mathbb{Z}_6$-가군으로' 는 가군의 예 항목(module-examples)의 (1)을 다시 얻는 것이다. 예시 '$0$에서의 대입을 따라' 의 구조 f(0)v 는 출처 Canonical Forms 장의 'F[x]-Module V_g'(def-fx-module-vg, 17751–17764)에서 V = ℝ, g 를 영사상으로 둔 것과 같다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$R$와 $S$가 단위원을 갖는 가환환이고, $M$이 [[module|가군]]의 뜻에서 $R$-가군이라 하자. 스칼라배, $0_M$, $-x$, 정수배 $q \cdot x$, 합 $\sum$은 그 항목의 것이고, 부분가군, 생성한 부분가군 $\operatorname{span}_R$, 유한생성은 [[submodule|부분가군]]과 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다. 환 준동형은 [[ring-homomorphism|환 준동형]]의 뜻이다(단위원을 보존할 것을 요구하지 않는다). 아래에서 $\varphi : S \to R$는 $\varphi(1) = 1$인 환 준동형이다.

1. (스칼라의 제한) 각 $(s, x) \in S \times M$에서 값이 $\varphi(s)x$인 함수 $S \times M \to M$은 덧셈군 $(M, +)$ 위의 $S$-가군 구조이다. 이 $S$-가군을 **$\varphi$를 따라 본 $S$-가군 $M$**이라 하고, 이렇게 $S$-가군을 얻는 것을 **스칼라의 제한**(restriction of scalars)이라 한다. 이 $S$-가군에서 $s$와 $x$의 스칼라배는 늘 $\varphi(s)x$로 쓴다. 덧셈군이 같으므로 $0_M$, $-x$, 정수배 $q \cdot x$, $M$의 원소의 합은 두 가군에서 같다.
2. (부분가군과 생성)
   - (i) $M$의 $R$-부분가군은 $\varphi$를 따라 본 $S$-가군 $M$의 부분가군이다. $\varphi$가 전사이면 거꾸로도 성립하여, 두 쪽의 부분가군은 같다.
   - (ii) $M$의 원소의 열 $x_1, \dots, x_n$에 대하여, $S$-가군 $M$에서 생성한 부분가군 $\operatorname{span}_S(x_1, \dots, x_n) = \bigl\{\sum_{k=1}^{n} \varphi(s_k)x_k : s_1, \dots, s_n \in S\bigr\}$은 $\operatorname{span}_R(x_1, \dots, x_n)$에 포함된다. $\varphi$가 전사이면 둘은 같다.
   - (iii) $S$-가군 $M$이 유한생성이면 $R$-가군 $M$도 유한생성이다. $\varphi$가 전사이면 거꾸로도 성립한다.
3. (항등과 합성) $\varphi$가 [[inverse-function|항등함수]] $i_R : R \to R$이면 $\varphi$를 따라 본 $R$-가군 $M$은 처음의 $R$-가군 $M$이다. $T$가 단위원을 갖는 가환환이고 $\psi : T \to S$가 $\psi(1) = 1$인 환 준동형이면, $\varphi \circ \psi : T \to R$는 $(\varphi \circ \psi)(1) = 1$인 환 준동형이고, $\varphi$를 따라 본 $S$-가군 $M$을 다시 $\psi$를 따라 본 $T$-가군은 $\varphi \circ \psi$를 따라 본 $T$-가군 $M$과 같은 스칼라배를 갖는다.
4. (몫환 위의 가군) $I$가 $R$의 진아이디얼이라 하자. [[quotient-ring|몫환]]의 (4)에 의해 $R/I$는 단위원 $1 + I$를 갖는 가환환이고, 그 (5)의 표준 준동형 $\pi : R \to R/I$는 $\pi(1) = 1 + I$인 전사 환 준동형이다.
   - (i) $M'$이 $R/I$-가군이면 $\pi$를 따라 본 $R$-가군 $M'$의 스칼라배는 $(r + I)x$이고, 모든 $a \in I$와 $x \in M'$에서 그 스칼라배로 $ax = 0_{M'}$이다.
   - (ii) $R$-가군 $M$이 "모든 $a \in I$와 모든 $x \in M$에서 $ax = 0_M$"을 만족한다고 하자. 그러면 함수 $R/I \times M \to M$으로서 모든 $r \in R$와 $x \in M$에서 $(r + I, x)$에서의 값이 $rx$인 것이 정확히 하나 있고, 그 값을 $(r + I)x$로 쓰면 이것은 $(M, +)$ 위의 $R/I$-가군 구조이다. 이 $R/I$-가군을 $\pi$를 따라 보면 처음의 $R$-가군 $M$이 된다. 또 $(M, +)$ 위의 $R/I$-가군 구조로서 $\pi$를 따라 보아 처음의 $R$-가군 $M$이 되는 것은 이것 하나뿐이다.
   - (iii) (ii)의 상황에서 $M$의 부분집합이 $R$-부분가군인 것은 정확히 $R/I$-가군 $M$의 부분가군일 때이다. $M$의 원소의 열 $x_1, \dots, x_n$에 대하여 $\operatorname{span}_{R/I}(x_1, \dots, x_n) = \operatorname{span}_R(x_1, \dots, x_n)$이고, $M$이 $R$-가군으로 유한생성인 것은 정확히 $R/I$-가군으로 유한생성일 때이다.
   - (iv) (순환 가군 $R/I$) [[module|가군]]의 (3)의 (i)로 본 $R/I$-가군 $R/I$를 $\pi$를 따라 본 $R$-가군 $R/I$의 스칼라배는 $r(a + I) = ra + I$이고, 이 $R$-가군은 $1 + I$로 생성되는 순환 가군이다. 곧 $R/I = R(1 + I)$이다.
   - (v) ($\mathbb{Z}$와 $n\mathbb{Z}$) $n \ge 2$이고 $(G, +)$가 모든 $a \in G$에서 $n \cdot a = 0$인 아벨군이면, $\mathbb{Z}$-가군 $G$([[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2))는 $I = n\mathbb{Z}$에 대하여 (ii)의 조건을 만족하고, (ii)로 얻은 $\mathbb{Z}/n\mathbb{Z}$-가군 구조는 [[quotient-ring|몫환]]의 (6)에 의해 $\mathbb{Z}_n$-가군 구조이며, 가군과 벡터공간·아벨군의 (3)의 (ii)의 구조와 같다.
5. (다항식환 위의 가군) [[polynomial-ring|다항식환]]의 (3)의 상수 다항식 $\kappa : R \to R[X]$는 $\kappa(1) = 1$인 환 준동형이다. $M$이 $R[X]$-가군이라 하자.
   - (i) $\kappa$를 따라 본 $R$-가군 $M$에서 $c \in R$와 $x$의 스칼라배는 $\kappa(c)x$이다. 다항식환의 (3)의 (iv)의 읽는 약속으로 이것을 $cx$로 써도 된다.
   - (ii) $M$의 $R[X]$-부분가군은 $\kappa$를 따라 본 $R$-가군 $M$의 부분가군이다.
   - (iii) $R$가 [[field|체]] $F$이면 $\kappa$를 따라 본 $F$-가군 $M$은 ([[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)에 의해) [[vector-space-over-a-field|체 위의 벡터공간]]이다.
   - (iv) [[module|가군]]의 (3)의 (i)로 본 $R[X]$-가군 $R[X]$를 $\kappa$를 따라 보면, $c \in R$와 $f \in R[X]$의 스칼라배 $\kappa(c)f$는 $0$ 이상인 모든 정수 $j$에서 $\operatorname{coef}_j(\kappa(c)f) = c\operatorname{coef}_j(f)$인 다항식이다.
6. (정수배) 각 정수 $q$에서 값이 $q \cdot 1$(환 $R$에서의 정수배)인 함수 $\eta : \mathbb{Z} \to R$는 $\eta(1) = 1$인 환 준동형이고, $\mathbb{Z}$에서 $R$로 가는 환 준동형으로서 $1$을 $1$로 보내는 것은 $\eta$ 하나뿐이다. $\eta$를 따라 본 $\mathbb{Z}$-가군 $M$의 스칼라배는 $(q \cdot 1)x = q \cdot x$이고, 따라서 이것은 덧셈군 $(M, +)$를 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 본 $\mathbb{Z}$-가군이다.
:::

:::english
Let $R$ and $S$ be commutative rings with unity and $M$ an $R$-module in the sense of the entry on modules. Scalar multiplication, $0_M$, $-x$, integer multiples $q \cdot x$ and sums $\sum$ are those of that entry; submodules, generated submodules $\operatorname{span}_R$ and finite generation are those of the entries on submodules and on generated submodules and finitely generated modules. Ring homomorphisms are in the sense of the entry on ring homomorphisms (they are not required to preserve the unity). Below, $\varphi : S \to R$ is a ring homomorphism with $\varphi(1) = 1$.

1. (Restriction of scalars) The function $S \times M \to M$ whose value at each $(s, x) \in S \times M$ is $\varphi(s)x$ is an $S$-module structure on the additive group $(M, +)$. This $S$-module is called **the $S$-module $M$ along $\varphi$**, and obtaining an $S$-module this way is called **restriction of scalars**. In this $S$-module the scalar multiple of $s$ and $x$ is always written $\varphi(s)x$. Since the additive group is the same, $0_M$, $-x$, integer multiples $q \cdot x$ and sums of elements of $M$ are the same in both modules.
2. (Submodules and generation)
   - (i) Every $R$-submodule of $M$ is a submodule of the $S$-module $M$ along $\varphi$. If $\varphi$ is surjective, the converse holds as well, so the submodules on both sides coincide.
   - (ii) For a sequence $x_1, \dots, x_n$ of elements of $M$, the submodule generated in the $S$-module $M$, $\operatorname{span}_S(x_1, \dots, x_n) = \bigl\{\sum_{k=1}^{n} \varphi(s_k)x_k : s_1, \dots, s_n \in S\bigr\}$, is contained in $\operatorname{span}_R(x_1, \dots, x_n)$. If $\varphi$ is surjective, they are equal.
   - (iii) If the $S$-module $M$ is finitely generated, so is the $R$-module $M$. If $\varphi$ is surjective, the converse holds as well.
3. (Identity and composition) If $\varphi$ is the identity $i_R : R \to R$, the $R$-module $M$ along $\varphi$ is the original $R$-module $M$. If $T$ is a commutative ring with unity and $\psi : T \to S$ is a ring homomorphism with $\psi(1) = 1$, then $\varphi \circ \psi : T \to R$ is a ring homomorphism with $(\varphi \circ \psi)(1) = 1$, and the $T$-module obtained from the $S$-module $M$ along $\varphi$ by going along $\psi$ has the same scalar multiplication as the $T$-module $M$ along $\varphi \circ \psi$.
4. (Modules over a quotient ring) Let $I$ be a proper ideal of $R$. By (4) of the entry on quotient rings, $R/I$ is a commutative ring with unity $1 + I$, and the canonical homomorphism $\pi : R \to R/I$ of (5) there is a surjective ring homomorphism with $\pi(1) = 1 + I$.
   - (i) If $M'$ is an $R/I$-module, the scalar multiplication of the $R$-module $M'$ along $\pi$ is $(r + I)x$, and with it $ax = 0_{M'}$ for all $a \in I$ and $x \in M'$.
   - (ii) Suppose the $R$-module $M$ satisfies "$ax = 0_M$ for all $a \in I$ and all $x \in M$". Then there is exactly one function $R/I \times M \to M$ whose value at $(r + I, x)$ is $rx$ for all $r \in R$ and $x \in M$; writing that value as $(r + I)x$, it is an $R/I$-module structure on $(M, +)$. This $R/I$-module, taken along $\pi$, is the original $R$-module $M$. Moreover it is the only $R/I$-module structure on $(M, +)$ which, taken along $\pi$, gives the original $R$-module $M$.
   - (iii) In the situation of (ii), a subset of $M$ is an $R$-submodule exactly when it is a submodule of the $R/I$-module $M$. For a sequence $x_1, \dots, x_n$ of elements of $M$, $\operatorname{span}_{R/I}(x_1, \dots, x_n) = \operatorname{span}_R(x_1, \dots, x_n)$, and $M$ is finitely generated as an $R$-module exactly when it is finitely generated as an $R/I$-module.
   - (iv) (The cyclic module $R/I$) If the $R/I$-module $R/I$ of (3)(i) of the entry on modules is taken along $\pi$, the scalar multiplication of the resulting $R$-module $R/I$ is $r(a + I) = ra + I$, and this $R$-module is cyclic, generated by $1 + I$. That is, $R/I = R(1 + I)$.
   - (v) ($\mathbb{Z}$ and $n\mathbb{Z}$) If $n \ge 2$ and $(G, +)$ is an abelian group with $n \cdot a = 0$ for all $a \in G$, then the $\mathbb{Z}$-module $G$ ((2) of the entry on modules, vector spaces and abelian groups) satisfies the condition of (ii) for $I = n\mathbb{Z}$, and the $\mathbb{Z}/n\mathbb{Z}$-module structure obtained by (ii) is, by (6) of the entry on quotient rings, a $\mathbb{Z}_n$-module structure, equal to the structure of (3)(ii) of that entry.
5. (Modules over a polynomial ring) The constant polynomial map $\kappa : R \to R[X]$ of (3) of the entry on polynomial rings is a ring homomorphism with $\kappa(1) = 1$. Let $M$ be an $R[X]$-module.
   - (i) In the $R$-module $M$ along $\kappa$, the scalar multiple of $c \in R$ and $x$ is $\kappa(c)x$. By the reading convention of (3)(iv) of the entry on polynomial rings it may be written $cx$.
   - (ii) Every $R[X]$-submodule of $M$ is a submodule of the $R$-module $M$ along $\kappa$.
   - (iii) If $R$ is a field $F$, the $F$-module $M$ along $\kappa$ is (by (1) of the entry on modules, vector spaces and abelian groups) a vector space over the field $F$.
   - (iv) If the $R[X]$-module $R[X]$ of (3)(i) of the entry on modules is taken along $\kappa$, the scalar multiple $\kappa(c)f$ of $c \in R$ and $f \in R[X]$ is the polynomial with $\operatorname{coef}_j(\kappa(c)f) = c\operatorname{coef}_j(f)$ for all integers $j \ge 0$.
6. (Integer multiples) The function $\eta : \mathbb{Z} \to R$ whose value at each integer $q$ is $q \cdot 1$ (the integer multiple in the ring $R$) is a ring homomorphism with $\eta(1) = 1$, and it is the only ring homomorphism from $\mathbb{Z}$ to $R$ sending $1$ to $1$. The scalar multiplication of the $\mathbb{Z}$-module $M$ along $\eta$ is $(q \cdot 1)x = q \cdot x$, so this is the $\mathbb{Z}$-module obtained from the additive group $(M, +)$ by (2) of the entry on modules, vector spaces and abelian groups.
:::

## 직관

$R$-가군은 $R$의 원소를 곱할 줄 아는 아벨군입니다. 다른 환 $S$의 원소를 곱하고 싶으면, $S$의 원소를 $\varphi$로 $R$에 옮긴 뒤 곱하면 됩니다. 덧셈은 그대로이고 곱하는 법만 $S$의 말로 바꾼 것이어서, 가군의 조건 (i)–(iii)은 $\varphi$가 합과 곱을 지킨다는 것에서 그대로 넘어옵니다. 조건 (iv) $1x = x$는 $\varphi(1) = 1$이라는 가정에서 넘어오고, 그 가정이 없으면 아래 반례처럼 깨질 수 있습니다.

(4)는 거꾸로 가는 길입니다. $R/I$-가군은 $\pi$를 따라 $R$-가군이 되는데, 그때 $I$의 원소는 아무것도 남기지 않습니다. 거꾸로 $I$의 원소가 모든 원소를 영원으로 보내는 $R$-가군이면, $r$와 $r'$가 $I$의 원소만큼 다를 때 $rx$와 $r'x$가 같으므로 류 $r + I$로 곱하는 것이 잘 정해집니다. 그래서 "$I$의 모든 원소가 모든 원소를 영원으로 보내는 $R$-가군"과 "$R/I$-가군"은 (ii)의 방법으로 서로 오가고, 부분가군과 생성도 같습니다.

## 증명

:::idea
(1)은 가군의 네 조건을 $\varphi$의 두 등식과 $\varphi(1) = 1$로 하나씩 옮긴다. (4)의 (ii)는 류의 대표가 달라도 값이 같다는 것만 보이면 되고, 그것이 정확히 "$I$의 원소가 영원을 만든다"는 조건이다. (6)의 유일성은 환 준동형이 정수배를 지킨다는 데서 나온다.
:::

:::hint
(4)의 (ii)에서 $r + I = r' + I$이면 [[quotient-ring|몫환]]의 (3)에 의해 $r - r' \in I$이다. $rx - r'x$를 $(r - r')x$로 묶는다.
:::

:::proof
**1의 증명.** $s, t \in S$, $x, y \in M$이라 하자. [[module|가군]]의 조건 (i)–(iv)를 $R$-가군 $M$에서 쓰면
$$
\begin{aligned}
\varphi(s)(\varphi(t)x) &= (\varphi(s)\varphi(t))x \\
&= \varphi(st)x, \\
\varphi(s + t)x &= (\varphi(s) + \varphi(t))x \\
&= \varphi(s)x + \varphi(t)x, \\
\varphi(s)(x + y) &= \varphi(s)x + \varphi(s)y, \\
\varphi(1)x &= 1x = x
\end{aligned}
$$
이다. 첫째와 둘째 줄은 $\varphi$가 곱과 합을 지킨다는 [[ring-homomorphism|환 준동형]]의 정의를, 넷째 줄은 $\varphi(1) = 1$을 쓴 것이다. $(M, +)$는 아벨군이므로 이 함수는 $S$-가군 구조이다. 덧셈군이 같으므로 영원, 역원, 정수배([[power-in-a-group|군의 거듭제곱]]의 (4)), 원소의 합([[finite-sums-in-a-ring|환의 유한 합]])은 덧셈군만으로 정해져 두 가군에서 같다.

**2의 증명.** (i) $N$이 $R$-부분가군이면 덧셈군의 부분군이고, $s \in S$, $x \in N$에서 $\varphi(s) \in R$이므로 $\varphi(s)x \in N$이다. [[submodule|부분가군]]의 정의에 의해 $N$은 $S$-가군 $M$의 부분가군이다. $\varphi$가 전사이고 $N$이 $S$-부분가군이면, $r \in R$, $x \in N$에서 $r = \varphi(s)$인 $s \in S$가 있으므로 $rx = \varphi(s)x \in N$이다. 따라서 $N$은 $R$-부분가군이다.

(ii) $S$-가군 $M$의 일차결합은 정의에 의해 $\sum \varphi(s_k)x_k$이고, $\varphi(s_k) \in R$이므로 $R$-일차결합이다. 따라서 $\operatorname{span}_S \subseteq \operatorname{span}_R$이다. $\varphi$가 전사이면 $\operatorname{span}_R(x_1, \dots, x_n)$이 $S$-부분가군((i))이고 모든 $x_k$를 품으므로, [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (1)을 $S$-가군 $M$에 쓰면 $\operatorname{span}_R \subseteq \operatorname{span}_S$이다. 앞의 부분가군을 뒤의 부분가군에 넣는 이 논법은 일차결합의 계수를 하나씩 옮기지 않는다.

(iii) $\operatorname{span}_S(x_1, \dots, x_n) = M$이면 (ii)에 의해 $M \subseteq \operatorname{span}_R(x_1, \dots, x_n) \subseteq M$이다. $\varphi$가 전사이면 (ii)의 등식에 의해 거꾸로도 같은 열이 $S$-가군 $M$을 생성한다.

**3의 증명.** $i_R(r)x = rx$이다. $\varphi \circ \psi$가 환 준동형이라는 것은 환 준동형의 (6)의 (i)이고, $(\varphi \circ \psi)(1) = \varphi(\psi(1)) = \varphi(1) = 1$이다. $\varphi$를 따라 본 $S$-가군 $M$에서 $s$의 스칼라배는 $\varphi(s)x$이므로, 그것을 $\psi$를 따라 본 $T$-가군에서 $t \in T$의 스칼라배는 $\varphi(\psi(t))x = (\varphi \circ \psi)(t)x$이다.

**4의 증명.** $\pi(1) = 1 + I$는 $\pi$의 정의이다.

(i) $\pi$를 따라 본 스칼라배는 $\pi(r)x = (r + I)x$이다. $a \in I$이면 [[quotient-ring|몫환]]의 (3)에 의해 $a + I = 0 + I$이고 이것은 $R/I$의 $0$이므로, [[module|가군]]의 (1)의 (i)에 의해 $\pi(a)x = 0_{M'}$이다.

(ii) **값이 잘 정해짐.** $r, r' \in R$이고 $r + I = r' + I$이면 몫환의 (3)에 의해 $r - r' \in I$이므로, 가군의 (1)의 (iii)과 가정에 의해 $rx - r'x = (r - r')x = 0_M$이고 $rx = r'x$이다. 이제 $R/I \times M$의 원소 $(P, x)$와 $y \in M$의 쌍 $((P, x), y)$ 가운데 "어떤 $r \in R$에서 $P = r + I$이고 $y = rx$"인 것 전체를 $\mu$라 하자. $R/I$의 모든 원소는 어떤 $r$의 $r + I$이므로 모든 $(P, x)$에 그런 $y$가 있고, 방금 본 것에 의해 그런 $y$는 하나뿐이다. 따라서 $\mu$는 [[function|함수]] $R/I \times M \to M$이고 $(r + I, x)$에서의 값은 $rx$이다. 이런 함수는 모든 $(r + I, x)$에서의 값이 정해져 있으므로 하나뿐이다.

**가군 구조.** $r, t \in R$, $x, y \in M$이면 몫환의 정의에서 $(r + I)(t + I) = rt + I$, $(r + I) + (t + I) = (r + t) + I$이므로
$$
\begin{aligned}
&(r + I)((t + I)x) = r(tx) \\
&\quad = (rt)x \\
&\quad = ((r + I)(t + I))x, \\
&((r + I) + (t + I))x = (r + t)x \\
&\quad = rx + tx, \\
&(r + I)(x + y) = r(x + y) \\
&\quad = rx + ry, \\
&(1 + I)x = 1x = x
\end{aligned}
$$
이다. 따라서 $\mu$는 $(M, +)$ 위의 $R/I$-가군 구조이다. 이것을 $\pi$를 따라 보면 스칼라배는 $\pi(r)x = (r + I)x = rx$이므로 처음의 $R$-가군이다. 마지막으로 $\nu$가 $(M, +)$ 위의 $R/I$-가군 구조이고 $\pi$를 따라 보아 처음의 $R$-가군이 되면, 모든 $r$, $x$에서 $\nu$의 $(r + I, x)$에서의 값은 $rx$이므로, 앞의 유일성에 의해 $\nu = \mu$이다.

(iii) (ii)에 의해 처음의 $R$-가군 $M$은 $R/I$-가군 $M$을 $\pi$를 따라 본 것이고 $\pi$는 전사이므로, (2)의 (i), (ii), (iii)을 $\varphi = \pi$로 쓴 것이다.

(iv) $\pi$를 따라 본 스칼라배는 $\pi(r)(a + I) = (r + I)(a + I) = ra + I$이다(몫환의 곱). [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (4)의 (ii)에 의해 $R/I$-가군 $R/I$는 $1 + I$로 생성되고, $\pi$는 전사이므로 (2)의 (ii)에 의해 $\operatorname{span}_R(1 + I) = \operatorname{span}_{R/I}(1 + I) = R/I$이다. 생성한 부분가군과 유한생성 가군의 (2)의 (ii)에 의해 $\operatorname{span}_R(1 + I) = R(1 + I)$이다.

(v) $a = nk \in n\mathbb{Z}$이고 $x \in G$이면 가군과 벡터공간·아벨군의 (2)의 (ii)와 [[laws-of-exponents|지수법칙]]의 (6)에 의해 $ax = (kn) \cdot x = k \cdot (n \cdot x) = k \cdot 0 = 0$이다. [[quotient-ring|몫환]]의 (6)에 의해 환 $\mathbb{Z}/n\mathbb{Z}$는 환 $\mathbb{Z}_n$이고 $q + n\mathbb{Z}$는 $[q]$이므로, (ii)의 구조는 $[q]a = qa = q \cdot a$인 $\mathbb{Z}_n$-가군 구조이다. 가군과 벡터공간·아벨군의 (3)의 (ii)에 의해 그런 구조는 하나뿐이다.

**5의 증명.** 첫 문장은 [[polynomial-ring|다항식환]]의 (3)의 (i)이다. (i)은 (1)을 $\varphi = \kappa$로 쓴 것이고 읽는 약속은 다항식환의 (3)의 (iv)이다. (ii)는 (2)의 (i)이다. (iii)은 (1)로 얻은 $F$-가군에 가군과 벡터공간·아벨군의 (1)을 쓴 것이다. (iv)는 $R[X]$-가군 $R[X]$의 스칼라배가 환 $R[X]$의 곱이므로 $\kappa(c)f$가 다항식의 곱이고, 그 계수는 다항식환의 (3)의 (iii)에 의해 $c\operatorname{coef}_j(f)$이다.

**6의 증명.** $p$, $q$가 정수이면 [[laws-of-exponents|지수법칙]]의 (6)을 덧셈군 $(R, +)$와 원소 $1$에 써서 $(p + q) \cdot 1 = p \cdot 1 + q \cdot 1$이고, [[ring-basic-properties|환의 기본 성질]]의 (6)에 의해 $(p \cdot 1)(q \cdot 1) = (pq) \cdot 1$이다. [[ring-examples|환의 예]]의 (1)의 환 $\mathbb{Z}$에서 합과 곱은 정수의 합과 곱이므로 $\eta$는 환 준동형이고, [[power-in-a-group|군의 거듭제곱]]의 (4)에 의해 $\eta(1) = 1 \cdot 1 = 1$이다. $\lambda : \mathbb{Z} \to R$가 $\lambda(1) = 1$인 환 준동형이면, [[ring-homomorphism|환 준동형]]의 (1)에 의해 $\lambda$는 정수배를 지키므로 정수 $q$에서 $\lambda(q) = \lambda(q \cdot 1) = q \cdot \lambda(1) = q \cdot 1 = \eta(q)$이다. 여기서 $q = q \cdot 1$은 군 $(\mathbb{Z}, +)$에서의 $q$배이다(군의 거듭제곱의 (6)). $\eta$를 따라 본 스칼라배는 $\eta(q)x = (q \cdot 1)x$이고, [[module|가군]]의 (1)의 (iv)에 의해 이것은 $q \cdot x$이다. 가군과 벡터공간·아벨군의 (2)의 (i), (ii)에 의해 이것은 $(M, +)$의 $\mathbb{Z}$-가군 구조이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_3$을 $\mathbb{Z}_6$-가군으로]
$3$이 $6$을 나누므로, 각 정수 $a$에서 $\mathbb{Z}_6$의 원소 $[a]_6$에 $\mathbb{Z}_3$의 원소 $[a]_3$을 대응시키는 함수 $\varphi : \mathbb{Z}_6 \to \mathbb{Z}_3$이 잘 정해집니다. $[a]_6 = [b]_6$이면 [[equivalence-classes-equal-iff-related|동치류가 같을 조건]]과 [[congruence-modulo-n|법 n 합동]]의 정의에 의해 $6 \mid a - b$이고, $3 \mid 6$이므로 $3 \mid a - b$, 곧 $[a]_3 = [b]_3$이기 때문입니다. $\varphi([a]_6 + [b]_6) = [a + b]_3$, $\varphi([a]_6[b]_6) = [ab]_3$이므로 $\varphi$는 환 준동형이고 $\varphi([1]_6) = [1]_3$입니다. [[module|가군]]의 (3)의 (i)의 $\mathbb{Z}_3$-가군 $\mathbb{Z}_3$을 $\varphi$를 따라 보면, (1)에 의해 스칼라배
$$
[q]_6\,[a]_3 = [q]_3[a]_3 = [qa]_3
$$
을 갖는 $\mathbb{Z}_6$-가군이 됩니다. 이것은 [[module-examples|가군의 예]]의 (1)에서 $m = 3$, $n = 6$으로 둔 구조이고, 그 항목에 의해 이런 구조는 하나뿐입니다. 예컨대 $[4]_6\,[2]_3 = [8]_3 = [2]_3$입니다.
:::

:::example[$0$에서의 대입을 따라]
$\mathbb{R}$를 $\mathbb{R}$-가군으로 보고([[module|가군]]의 (3)의 (i)), $\varphi : \mathbb{R}[X] \to \mathbb{R}$를 [[evaluation-homomorphism|대입 준동형]]의 (2)의 $0$에서의 대입 준동형이라 합시다. $\varphi(1) = 1$이므로 (1)에 의해 덧셈군 $\mathbb{R}$ 위에 $\mathbb{R}[X]$-가군 구조가 생기고, 그 스칼라배는 $f$와 $v$에서 $f(0)v$입니다. 이것은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 반례 '덧셈군 $\mathbb{R}$ 위의 두 $\mathbb{R}[X]$-가군 구조'의 $\star$입니다. 이 $\mathbb{R}[X]$-가군을 다시 (5)의 $\kappa$를 따라 보면, (3)에 의해 $\varphi \circ \kappa$를 따라 본 것과 같고, $\varphi(\kappa(c)) = c$이므로 처음의 $\mathbb{R}$-가군 $\mathbb{R}$로 돌아옵니다.
:::

:::counterexample[$\varphi(1)$이 $1$이 아닌 환 준동형]
$\mathbb{Z}_6$에서 각 정수 $a$의 $[a]$에 $[3a]$를 대응시키는 함수 $\varphi : \mathbb{Z}_6 \to \mathbb{Z}_6$을 봅시다. $[a] = [b]$이면 같은 이유로 $6 \mid a - b$이므로 $6 \mid 3a - 3b$이고 $[3a] = [3b]$여서 잘 정해지고, $\varphi([a] + [b]) = [3a + 3b] = \varphi([a]) + \varphi([b])$입니다. 곱에서는 $9ab - 3ab = 6ab$이므로 $[9ab] = [3ab]$이고
$$
\begin{aligned}
\varphi([a])\varphi([b]) &= [9ab] \\
&= [3ab] = \varphi([a][b])
\end{aligned}
$$
입니다. 따라서 $\varphi$는 [[ring-homomorphism|환 준동형]]이지만 $\varphi([1]) = [3] \ne [1]$입니다. $\mathbb{Z}_6$-가군 $\mathbb{Z}_6$에 대하여 $(s, x)$에서 값이 $\varphi(s)x$인 함수를 스칼라배로 삼으면, $s = [1]$, $x = [1]$에서 $\varphi([1])[1] = [3] \ne [1]$이므로 가군의 조건 (iv) $1x = x$가 깨집니다. 나머지 세 조건은 (1)의 증명의 첫 세 줄 그대로 성립합니다. (1)의 가정 $\varphi(1) = 1$은 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}$-가군 $\mathbb{Z}_4$에서 $I = 2\mathbb{Z}$에 대하여 (4)의 (ii)의 조건이 성립하는가?]
성립하지 않습니다. $2 \in 2\mathbb{Z}$이고 $2[1] = [2] \ne [0]$이기 때문입니다. 실제로 $\mathbb{Z}_2$-가군 구조는 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (3)의 (iii)에 의해 모든 원소를 두 번 더해 $0$이 되는 아벨군에만 있고, $\mathbb{Z}_4$는 그렇지 않습니다. $I = 4\mathbb{Z}$이면 조건이 성립하고 (4)의 (v)에 의해 $\mathbb{Z}_4$-가군 $\mathbb{Z}_4$를 얻습니다.
:::

:::check[$F$가 체이고 $M$이 $F[X]$-가군이면 $M$의 $F[X]$-부분가군은 $F$ 위의 부분공간인가?]
그렇습니다. (5)의 (ii)에 의해 $F[X]$-부분가군은 $\kappa$를 따라 본 $F$-가군의 부분가군이고, [[submodule|부분가군]]의 (7)에 의해 체 위의 가군의 부분가군은 부분공간입니다. 거꾸로는 아닙니다. $F[X]$-가군 $F[X]$에서 상수 다항식 전체 $\{\kappa(c) : c \in F\}$는 $\kappa(c) + \kappa(d) = \kappa(c + d)$, $\kappa(c)\kappa(d) = \kappa(cd)$이므로 $\kappa$를 따라 본 $F$-가군의 부분공간이지만, $X\kappa(1) = X$는 [[polynomial-ring|다항식환]]의 (4)의 (iii)에 의해 $\operatorname{coef}_1(X) = 1 \ne 0$이어서 같은 항목의 (3)의 (ii)에 의해 상수 다항식이 아닙니다. 따라서 $F[X]$-부분가군이 아닙니다.
:::
