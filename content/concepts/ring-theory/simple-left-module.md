---
title: 단순가군
title_en: Simple Modules
aliases: [기약 가군, 단순 왼쪽 가군, 가군의 슈어 보조정리, 극대 왼쪽 아이디얼, simple module, irreducible module, "Schur's lemma for modules", maximal left ideal]
kind: theorem
field: ring-theory
msc: ["16D60"]
level: undergrad
summary: 단순가군은 0 이 아닌 원소 하나가 언제나 전체를 생성하는 가군이고, 환을 극대 왼쪽 아이디얼로 나눈 몫과 동형이다. 단순가군 사이의 0 이 아닌 준동형은 동형사상이고 자기준동형환은 나눗셈환이라는 슈어 보조정리를 증명한다. 대수적으로 닫힌 체 위의 유한차원 단순가군의 자기준동형은 스칼라배뿐이다.
requires: [ring, left-module, homomorphism-of-left-modules, direct-sum-of-left-modules, endomorphism-ring-of-a-left-module, composition-series-of-a-left-module, center-and-opposite-ring, division-ring, minimal-polynomial-in-a-finite-dimensional-algebra, matrix-ring-over-a-ring, algebraically-closed-field, maximal-and-prime-ideals, direct-product-of-rings, dimension-over-a-field, schur-lemma, field]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "Definition 1.12, p.8; Proposition 1.16, p.8–9; Corollary 1.17 과 그 아래의 Remark, Corollary 1.18, Example 1.19 의 2, p.9; Problem 1.25 (a), (b), p.11"
    checked: original
    note: "출처는 아무 체 위의 대수의 기약 표현에서 슈어 보조정리를 증명하고, 대수적으로 닫힌 체 위의 유한차원 기약 표현에서 자기준동형이 스칼라배라는 것과 가환 대수의 유한차원 기약 표현이 1차원이라는 것을 이끌어 낸다. 스칼라배라는 것은 고윳값이 있다는 것으로 증명하고, (4)의 (iii)은 자기준동형환이 유한차원 나눗셈대수라는 것으로 증명한다. Problem 1.25 의 (a)는 기약 표현이라는 것이 0 이 아닌 모든 벡터가 표현을 생성한다는 것과 같다는 것이고 (1)이다. Remark 의 실수체 위의 복소수는 예시 '자기준동형환이 바탕 체보다 클 때'와 같은 대상이다. Example 1.19 의 2 는 k[x] 의 1차원 표현들이 서로 동형이 아니라는 것이며, 확인 질문 '$k[X]$-가군으로서 $k[X]/(X - a)k[X]$와 $k[X]/(X - b)k[X]$는 언제 동형인가?'의 답과 같다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Theorem 2.6 과 그 아래 Exercise, p.24–25; Theorem 2.12 의 증명, p.26"
    checked: original
    note: "출처의 연습문제는 대수의 직합의 기약 표현이 한 인자의 기약 표현에서 나온다는 것을 묻는다. (6)은 이것을 단위원을 갖는 환의 직곱에서 적은 것이다. Theorem 2.12 의 증명은 유한차원 대수의 기약 표현이 유한차원이라는 것을 V = Av 로 보이며, (4)의 (i)과 같은 논법이다. 기약 표현의 종류가 유한 개라는 것도 이 정리에 있고 (2)의 (iii)에 해당한다."
  - ref: stacks-project-brauer
    loc: "Tag 0746, lemma-simple-module, brauer.tex:119–138"
    checked: original
    note: "출처는 체 위의 유한차원 대수에서 단순가군이 있다는 것, 0 이 아닌 가군이 단순 부분가군을 갖는다는 것, 단순가군이 유한차원이라는 것, 그 자기준동형환이 나눗셈환이라는 것을 적는다. 뒤의 둘이 (4)의 (i)과 (3)의 (iii)에 해당한다. 출처의 가군은 오른쪽 가군이다."
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/RingTheory/SimpleModule/Basic.lean:167, :502, :522"
    checked: original
    note: "단순가군이 극대 왼쪽 아이디얼에 대한 몫과 동형이라는 것, 단순가군 사이의 준동형이 0 이거나 전단사라는 것, 자기준동형환이 나눗셈환이라는 것이다. (2)와 (3)에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|환]]이라 하자. [[left-module|왼쪽 가군]]과 $Rx$, $\operatorname{Ann}_R$, [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]과 $\operatorname{ModHom}_R$, [[endomorphism-ring-of-a-left-module|자기준동형환]] $\operatorname{End}_R(M)$을 쓴다. 단순가군, 유한 길이, 길이 $\operatorname{len}_R$, 중복도 $[M : S]$는 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것이고, 왼쪽 아이디얼과 $k$-대수에 관한 약속은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다. $R$은 자신의 곱셈으로 왼쪽 $R$-가군으로 본다.

**극대 왼쪽 아이디얼.** $R$의 왼쪽 아이디얼 $L$이 **극대 왼쪽 아이디얼**(maximal left ideal)인 것은 정확히 $L \ne R$이고, $L \subseteq L' \subseteq R$인 왼쪽 아이디얼 $L'$이 $L$과 $R$뿐일 때이다. $R$이 가환환이면 이것은 [[maximal-and-prime-ideals|극대 아이디얼]]이다.

다음이 성립한다.

1. (원소로 본 판정) $M$이 영가군이 아닌 왼쪽 $R$-가군이라 하자. $M$이 단순가군인 것은 정확히 $0$이 아닌 모든 $x \in M$에서 $Rx = M$일 때이다.
2. (단순가군의 모양)
   - (i) $R$의 왼쪽 아이디얼 $L$에 대하여, $R/L$이 단순가군인 것은 정확히 $L$이 극대 왼쪽 아이디얼일 때이다.
   - (ii) $S$가 단순가군이고 $x \in S$가 $0$이 아니면 $\operatorname{Ann}_R(x)$는 극대 왼쪽 아이디얼이고 $S \cong R/\operatorname{Ann}_R(x)$이다. 따라서 왼쪽 $R$-가군이 단순가군인 것은 정확히 $R$의 극대 왼쪽 아이디얼 $L$에 대한 $R/L$과 동형일 때이다.
   - (iii) (종류의 유한성) 왼쪽 $R$-가군 $R$이 유한 길이이면, 모든 단순가군 $S$에서 $[R : S] \ge 1$이다. 이때 $1 \le r \le \operatorname{len}_R R$인 정수 $r$과, 어느 둘도 동형이 아닌 단순가군 $S_1, \dots, S_r$이 있어 모든 단순가군이 이 가운데 정확히 하나와 동형이다.
3. (슈어 보조정리) $S$, $T$가 단순가군이고 $M$이 왼쪽 $R$-가군이라 하자.
   - (i) $\varphi : S \to M$이 영 준동형이 아닌 $R$-준동형이면 $\varphi$는 단사이고 $\operatorname{Ran} \varphi \cong S$이다. $\psi : M \to T$가 영 준동형이 아닌 $R$-준동형이면 $\psi$는 전사이다.
   - (ii) 영 준동형이 아닌 $R$-준동형 $S \to T$는 동형사상이다. 따라서 $S$와 $T$가 동형이 아니면 $\operatorname{ModHom}_R(S, T)$의 원소는 영 준동형뿐이다.
   - (iii) $\operatorname{End}_R(S)$는 [[division-ring|나눗셈환]]이다.
4. (체 위의 대수) $k$가 [[field|체]]이고 $R$이 $k$-대수이며 $S$가 단순 왼쪽 $R$-가군이라 하자.
   - (i) $R$이 $k$ 위에서 유한차원이면 $S$도 유한차원이고 $\dim_k S \le \dim_k R$이다.
   - (ii) $S$가 $k$ 위에서 유한차원이면 $\operatorname{End}_R(S)$는 $k$ 위의 유한차원 나눗셈대수이다.
   - (iii) $S$가 $k$ 위에서 유한차원이고 $k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이면, $\operatorname{End}_R(S)$의 원소는 $c\,i_S$($c \in k$)뿐이다. 곧 $\operatorname{End}_R(S) = k$이다.
   - (iv) (iii)에서 $R$이 가환환이면 $\dim_k S = 1$이다.
5. (몫환) $I$가 $R$의 진아이디얼(양쪽)이라 하자. 단순 왼쪽 $R/I$-가군은 정확히 $I \subseteq \operatorname{Ann}_R(S)$인 단순 왼쪽 $R$-가군 $S$를 $R/I$-가군으로 본 것이다. 이런 두 가군이 $R$-가군으로 동형인 것은 정확히 $R/I$-가군으로 동형일 때이다.
6. (직곱) $h$가 자연수이고 $R_1, \dots, R_h$가 단위원을 갖는 환의 열이며 $R = \prod_{i=1}^{h} R_i$([[direct-product-of-rings|환의 직곱]]의 (8))라 하자. $p_i : R \to R_i$를 $i$번째 성분을 읽는 환 준동형이라 하자.
   - (i) $T$가 단순 왼쪽 $R_i$-가군이면, $p_i$로 스칼라를 제한한 왼쪽 $R$-가군 $T$는 단순가군이다.
   - (ii) 모든 단순 왼쪽 $R$-가군은 정확히 하나의 $i$에 대하여 (i)의 꼴이다.
   - (iii) $T$가 단순 왼쪽 $R_i$-가군, $T'$이 단순 왼쪽 $R_j$-가군일 때, 둘이 왼쪽 $R$-가군으로 동형인 것은 정확히 $i = j$이고 왼쪽 $R_i$-가군으로 동형일 때이다.
:::

:::english
Let $R$ be a ring with identity. We use left modules, $Rx$ and $\operatorname{Ann}_R$, homomorphisms of left modules and $\operatorname{ModHom}_R$, and endomorphism rings $\operatorname{End}_R(M)$. Simple modules, finite length, the length $\operatorname{len}_R$ and the multiplicity $[M : S]$ are those of the entry on composition series of a left module, and left ideals and the conventions on $k$-algebras are those of the entry on the center and the opposite ring. $R$ is regarded as a left $R$-module by its own multiplication.

**Maximal left ideals.** A left ideal $L$ of $R$ is a **maximal left ideal** exactly when $L \ne R$ and the only left ideals $L'$ with $L \subseteq L' \subseteq R$ are $L$ and $R$. If $R$ is commutative, this is a maximal ideal.

The following hold.

1. (Criterion by elements) Let $M$ be a nonzero left $R$-module. $M$ is simple exactly when $Rx = M$ for all nonzero $x \in M$.
2. (The form of simple modules)
   - (i) For a left ideal $L$ of $R$, $R/L$ is simple exactly when $L$ is a maximal left ideal.
   - (ii) If $S$ is simple and $x \in S$ is nonzero, then $\operatorname{Ann}_R(x)$ is a maximal left ideal and $S \cong R/\operatorname{Ann}_R(x)$. Hence a left $R$-module is simple exactly when it is isomorphic to $R/L$ for a maximal left ideal $L$ of $R$.
   - (iii) (Finitely many types) If the left $R$-module $R$ has finite length, then $[R : S] \ge 1$ for every simple module $S$. In that case there are an integer $r$ with $1 \le r \le \operatorname{len}_R R$ and simple modules $S_1, \dots, S_r$, no two of them isomorphic, such that every simple module is isomorphic to exactly one of them.
3. (Schur's lemma) Let $S$, $T$ be simple modules and $M$ a left $R$-module.
   - (i) If $\varphi : S \to M$ is a nonzero $R$-homomorphism, then $\varphi$ is injective and $\operatorname{Ran} \varphi \cong S$. If $\psi : M \to T$ is a nonzero $R$-homomorphism, then $\psi$ is surjective.
   - (ii) A nonzero $R$-homomorphism $S \to T$ is an isomorphism. Hence if $S$ and $T$ are not isomorphic, the only element of $\operatorname{ModHom}_R(S, T)$ is the zero homomorphism.
   - (iii) $\operatorname{End}_R(S)$ is a division ring.
4. (Algebras over a field) Let $k$ be a field, $R$ a $k$-algebra and $S$ a simple left $R$-module.
   - (i) If $R$ is finite-dimensional over $k$, so is $S$, and $\dim_k S \le \dim_k R$.
   - (ii) If $S$ is finite-dimensional over $k$, then $\operatorname{End}_R(S)$ is a finite-dimensional division algebra over $k$.
   - (iii) If $S$ is finite-dimensional over $k$ and $k$ is algebraically closed, then the only elements of $\operatorname{End}_R(S)$ are $c\,i_S$ ($c \in k$). That is, $\operatorname{End}_R(S) = k$.
   - (iv) If $R$ is commutative in (iii), then $\dim_k S = 1$.
5. (Quotient rings) Let $I$ be a proper two-sided ideal of $R$. The simple left $R/I$-modules are exactly the simple left $R$-modules $S$ with $I \subseteq \operatorname{Ann}_R(S)$, regarded as $R/I$-modules. Two such modules are isomorphic as $R$-modules exactly when they are isomorphic as $R/I$-modules.
6. (Direct products) Let $h$ be a natural number, $R_1, \dots, R_h$ rings with identity, and $R = \prod_{i=1}^{h} R_i$ as in (8) of the entry on direct products of rings. Let $p_i : R \to R_i$ be the ring homomorphism reading off the $i$th component.
   - (i) If $T$ is a simple left $R_i$-module, then $T$ is simple as a left $R$-module by restriction of scalars along $p_i$.
   - (ii) Every simple left $R$-module is of the form in (i) for exactly one $i$.
   - (iii) If $T$ is a simple left $R_i$-module and $T'$ a simple left $R_j$-module, they are isomorphic as left $R$-modules exactly when $i = j$ and they are isomorphic as left $R_i$-modules.
:::

## 직관

단순가군에서는 $0$이 아닌 원소가 모두 대등합니다. 어느 하나에서 출발해도 스칼라를 곱해 모든 원소에 이릅니다. 그래서 단순가군은 원소 하나로 생성되고, $R$을 어떤 왼쪽 아이디얼로 나눈 것이 됩니다. 나누는 왼쪽 아이디얼이 클수록 몫은 작아지고, 더 키울 수 없을 때 몫이 단순가군입니다.

슈어 보조정리의 까닭은 준동형의 핵과 상이 부분가군이라는 것 하나입니다. 부분가군이 둘뿐이면 핵도 상도 갈 곳이 없으므로 준동형은 $0$이거나 전단사입니다. 그래서 자기준동형환에서는 $0$이 아닌 원소가 모두 가역원입니다. 이 나눗셈환은 단순가군을 다룰 때 체가 하던 일을 맡습니다.

바탕이 대수적으로 닫힌 체이고 가군이 유한차원이면 그 나눗셈환은 체 자신입니다. 유한군의 복소수 표현에서 [[schur-lemma|슈어 보조정리]]가 "교환하는 선형사상은 스칼라배뿐"이라고 말하는 것과 같은 모양입니다. 닫힌 체가 아니면 더 큰 나눗셈환이 나올 수 있고, 아래 예에서 $\mathbb{C}$가 나옵니다.

## 증명

:::idea
핵과 상, $Rx$는 부분가군이므로 단순가군에서는 $\{0\}$이거나 전체이다. (2)의 (iii)은 $R/L$이 $R$의 조성 인자로 나온다는 것이고, (4)는 유한차원 나눗셈대수에 관한 앞의 결과를 $\operatorname{End}_R(S)$에 쓰는 것이다.
:::

:::hint
(2)의 (iii)에서 $[R : S]$를 $L$과 $R/L$로 나누어 센다.
:::

:::hint
(6)에서는 가군이 $c_1S, \dots, c_hS$의 내부 직합이 된다는 것을 쓴다. $S$는 단순가군이다.
:::

:::proof
**1의 증명.** $M$이 단순가군이고 $x \ne 0$이면 $Rx$는 $x$를 원소로 갖는 부분가군이므로 $M$이다. 거꾸로 $N \ne \{0\}$이 부분가군이면 $0$이 아닌 $x \in N$에 대하여 $M = Rx \subseteq N$이다.

**2의 증명.** (i) [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 (1)의 (i)에서 $M = P = R$, $N = L$로 둔 것이다. $R$의 부분가군은 왼쪽 아이디얼이다.

(ii) (1)에 의해 $S = Rx$이고, [[homomorphism-of-left-modules|왼쪽 가군의 준동형]]의 (6)의 (ii)에 의해 $S \cong R/\operatorname{Ann}_R(x)$이다. 이것이 단순가군이므로 (i)에 의해 $\operatorname{Ann}_R(x)$는 극대 왼쪽 아이디얼이다. 거꾸로는 (i)과 왼쪽 가군의 조성열과 조르당–횔더 정리의 (1)의 (ii)이다.

(iii) (ii)에 의해 $S \cong R/L$이고, 같은 조성열 항목의 (3)의 (i)에 의해 $[R : S] = [L : S] + [R/L : S] \ge 1$이다. 따라서 $R$의 조성열 $M_0, \dots, M_n$($n = \operatorname{len}_R R$)을 하나 잡으면 모든 단순가군은 어떤 $M_i/M_{i-1}$과 동형이다. $M_i/M_{i-1}$이 $j < i$인 어느 $M_j/M_{j-1}$과도 동형이 아닌 $i$만 남긴 것이 $S_1, \dots, S_r$이다. $R \ne \{0\}$이므로 $n \ge 1$이고, $i = 1$이 남으므로 $r \ge 1$이다.

**3의 증명.** (i) $\operatorname{Ker} \varphi$는 $S$와 다른 부분가군이므로 $\{0\}$이고, $\varphi$는 $S$에서 $\operatorname{Ran} \varphi$로의 동형사상이다. $\operatorname{Ran} \psi$는 $\{0\}$이 아닌 $T$의 부분가군이므로 $T$이다. (ii)는 (i)의 두 문장을 함께 쓴 것이다.

(iii) $S \ne \{0\}$이므로 $\operatorname{End}_R(S)$는 단위원을 갖는 환이다. $0$이 아닌 원소는 (ii)에 의해 동형사상이고, [[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]]의 (1)의 (i)에 의해 가역원이다.

**4의 증명.** (i) $0$이 아닌 $x \in S$를 잡으면 $r$을 $rx$로 보내는 $k$-선형사상 $R \to S$는 (1)에 의해 전사이다. $R$의 기저의 상이 $S$를 생성하므로 [[dimension-over-a-field|체 위의 차원]]의 (5)의 (iv)에 의해 주장이 성립한다.

(ii) 자기준동형환의 (6)에 의해 $\operatorname{End}_R(S)$는 유한차원 $k$-대수이고, (3)의 (iii)에 의해 나눗셈환이다.

(iii) [[minimal-polynomial-in-a-finite-dimensional-algebra|유한차원 대수의 원소와 최소다항식]]의 (5)의 (ii)에 의해 대수적으로 닫힌 체 위의 유한차원 나눗셈대수는 $k$이다. $\operatorname{End}_R(S)$에서 $c \in k$는 $c\,i_S$이다.

(iv) $R$이 가환환이면 $a \in R$마다 $x$를 $ax$로 보내는 함수는 $R$-준동형이므로 (iii)에 의해 스칼라배이다. 그러면 $S$의 모든 부분공간이 부분가군이다. $0$이 아닌 $x \in S$에서 $kx$는 $\{0\}$이 아닌 부분가군이므로 $S = kx$이다.

**5의 증명.** [[left-module|왼쪽 가군]]의 (8)의 (ii)에 의해 왼쪽 $R/I$-가군은 정확히 $I$로 소멸되는 왼쪽 $R$-가군이고 부분가군이 같다. 준동형이 같다는 것은 왼쪽 가군의 준동형의 (7)이다.

**6의 증명.** (i) $p_i$는 전사이므로 조성열 항목의 (1)의 (iii)이다.

(ii) $c_i$를 $i$번째 성분이 $1$이고 나머지 성분이 $0$인 $R$의 원소라 하자. $S$가 단순 왼쪽 $R$-가군이면 [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (5)의 (i)에 의해 $S$는 부분가군 $c_1S, \dots, c_hS$의 내부 직합이다. 각 $c_iS$는 $\{0\}$이거나 $S$이다. $S \ne \{0\}$이므로 $c_iS = S$인 $i$가 있고, $i \ne j$이면 $c_jS = c_jc_iS = \{0\}$이므로 그런 $i$는 하나뿐이다. 같은 항목의 (5)의 (ii)에 의해 $S = c_iS$는 $R$-부분가군과 같은 부분가군을 갖는 왼쪽 $R_i$-가군이고 모든 $r \in R$, $x \in S$에서 $rx = p_i(r)x$이다. 곧 $S$는 단순 왼쪽 $R_i$-가군 $S$에서 (i)처럼 얻은 것이다. (i)의 꼴인 가군 $T$에서는 $c_iT = T$이므로 $i$는 하나로 정해진다.

(iii) 두 가군이 $R$-가군으로 동형이면, 같은 항목의 (5)의 (iii)에 의해 모든 $l$에서 $c_lT \cong c_lT'$이므로 $i = j$이다. $i = j$이면 $p_i$가 전사이므로 왼쪽 가군의 준동형의 (7)에 의해 $R$-준동형과 $R_i$-준동형이 같다.
:::

## 예시와 반례

:::example[행렬환 위의 $k^2$]
$k$가 체이고 $R = M_{2 \times 2}(k)$라 하겠습니다. $k^2$은 행렬과 열의 곱으로 왼쪽 $R$-가군입니다. $x \in k^2$의 $j$번째 성분 $x_j$가 $0$이 아니면 $x_j^{-1}(y_1E_{1,j} + y_2E_{2,j})x$는 성분이 $y_1$, $y_2$인 열입니다. 따라서 $Rx = k^2$이고 (1)에 의해 $k^2$은 단순가군입니다. $x = e_1$일 때 $\operatorname{Ann}_R(e_1)$은 첫째 열이 $0$인 행렬 전체이고, 이것이 (2)의 극대 왼쪽 아이디얼입니다. $R$의 양쪽 아이디얼은 [[matrix-ring-over-a-ring|환 위의 행렬환]]의 (4)의 (ii)에 의해 $\{O\}$과 $R$뿐이므로 이 극대 왼쪽 아이디얼은 양쪽 아이디얼이 아닙니다.
:::

:::example[자기준동형환이 바탕 체보다 클 때]
$A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이라 하고 $\mathbb{R}$-대수 $R = \{aI_2 + bA : a, b \in \mathbb{R}\}$가 $\mathbb{R}^2$에 행렬과 열의 곱으로 작용한다고 하겠습니다. $A$는 평면을 $90$도 돌리므로 불변인 직선이 없고, $\mathbb{R}^2$은 단순가군입니다. $R$은 가환환이므로 $R$의 원소로 곱하는 함수는 모두 자기준동형입니다. 따라서 $\operatorname{End}_R(\mathbb{R}^2)$은 $\mathbb{R}$보다 큽니다. $\mathbb{R}$은 대수적으로 닫혀 있지 않으므로 (4)의 (iii), (iv)와 어긋나지 않습니다.
:::

:::counterexample[자기준동형환이 나눗셈환이어도 단순가군이 아닐 수 있다]
$\mathbb{Z}$-가군 $\mathbb{Q}$의 자기준동형 $\varphi$는 $x$를 $\varphi(1)x$로 보내는 함수입니다. $x = \frac{m}{n}$이면 $n\varphi(x) = \varphi(m) = m\varphi(1)$이기 때문입니다. 따라서 $\operatorname{End}_{\mathbb{Z}}(\mathbb{Q}) \cong \mathbb{Q}$는 체입니다. 그러나 $\mathbb{Z}$는 $\mathbb{Q}$의 부분가군이므로 $\mathbb{Q}$는 단순가군이 아닙니다. (3)의 (iii)의 역은 성립하지 않습니다.
:::

## 확인 질문

:::check[나눗셈환 $D$를 왼쪽 $D$-가군으로 보면 단순가군인가?]
그렇습니다. $x \ne 0$이면 $Dx$는 $x^{-1}x = 1$을 원소로 가지므로 $Dx = D$이고, (1)을 씁니다. 극대 왼쪽 아이디얼은 $\{0\}$ 하나이므로 (2)의 (ii)에 의해 모든 단순 왼쪽 $D$-가군은 $D$와 동형입니다.
:::

:::check[$k[X]$-가군으로서 $k[X]/(X - a)k[X]$와 $k[X]/(X - b)k[X]$는 언제 동형인가?]
$k$가 체이고 $a, b \in k$이면 둘 다 $1$차원이므로 단순가군입니다. 앞의 것에서는 $X$가 $a$배로, 뒤의 것에서는 $b$배로 작용합니다. 동형인 가군은 소멸 아이디얼이 같으므로 $X - a$가 뒤의 가군도 소멸시켜야 하고, 따라서 $a = b$일 때만 동형입니다.
:::
