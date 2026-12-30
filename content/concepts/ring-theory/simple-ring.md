---
title: 단순환
title_en: Simple Rings
aliases: [단순 환, 단순 아르틴 환, 단순 대수, 유한차원 단순 대수, simple ring, simple Artinian ring, simple algebra]
kind: theorem
field: ring-theory
msc: ["16D60", "16K20", "16D25"]
level: undergrad
summary: 양쪽 아이디얼이 둘뿐인 환을 단순환이라 한다. 단순환이 극소 왼쪽 아이디얼을 하나라도 가지면 나눗셈환 위의 행렬환이다. 이런 환 위에서는 단순가군이 하나뿐이어서 유한차원 가군은 차원으로 정해지고, 유한차원 단순 대수는 단순가군의 자기준동형으로 되찾는다.
requires: [ring, field, center-and-opposite-ring, semisimple-ring, artin-wedderburn-theorem, uniqueness-in-artin-wedderburn, matrix-rings-over-division-rings, simple-left-module, composition-series-of-a-left-module, density-theorem, endomorphism-ring-of-a-left-module, direct-sum-of-left-modules, left-module, division-ring, algebraically-closed-field, ring-homomorphism]
proof: full
sources:
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/RingTheory/SimpleModule/WedderburnArtin.lean:45, :61, :80; Mathlib/RingTheory/SimpleRing/Basic.lean:51, :58"
    checked: original
    note: "단순환에서 반단순환, 아르틴 환, 극소 왼쪽 아이디얼이 있다는 것이 서로 같다는 것, 단순하고 아르틴인 것이 반단순이고 한 종류의 단순가군으로 되어 있다는 것과 같다는 것, 단순가군이 서로 동형이라는 것, 단순환에서 나가는 준동형이 단사이거나 0 = 1 인 환으로 간다는 것이다(SimpleRing/Basic.lean:58). 출처는 극소 왼쪽 아이디얼의 등형 성분이 전체라는 것으로 증명하고, 이 항목은 1 을 극소 왼쪽 아이디얼의 원소와 환의 원소의 곱의 합으로 적어 증명한다. SimpleRing/Basic.lean:51 은 나눗셈환이 단순환이라는 것이다."
  - ref: stacks-project-brauer
    loc: "Tag 074E (1)–(5), brauer.tex:280–318; Tag 0747, brauer.tex:140–159; Tag 074A, brauer.tex:192–206"
    checked: original
    note: "체 위의 유한차원 단순 대수에서 단순가군이 하나뿐이라는 것, 가군이 차원으로 정해진다는 것, A 가 단순가군의 자기준동형환 L 위의 자기준동형환이라는 것, 중심이 같다는 것, 두 차원의 곱이 단순가군의 차원의 제곱이라는 것이다. (3)에 해당한다. 출처의 가군은 오른쪽 가군이고, 증명은 행렬환 위의 가군과 성분의 환 위의 가군의 범주 동치를 쓴다. Tag 0747 은 (3)의 (i)에 해당한다. Tag 074A 는 유한차원 단순 대수의 중심이 바탕 체의 유한 확대체라는 것이고, (4)는 중심이 체라는 것을 모든 단순환에서 직접 보인다."
  - ref: bresar-wedderburn-artin
    loc: "2.1절의 단순환의 정의, Examples 2.1, p.2; Remark 2.2, p.2–3; Lemma 2.12, Example 2.13, Lemma 2.14, p.5; Theorem 3.1, p.7"
    checked: original
    note: "출처는 왼쪽 아르틴 환에 극소 왼쪽 아이디얼이 있다는 것과, 왼쪽 아르틴 환이 소환이면 나눗셈환 위의 행렬환이라는 것을(단순환은 소환이다) 멱등원으로 증명한다. (1)의 (다)에서 (가)로 가는 다른 증명이다. 확인 질문 '단순환과 단순가군의 \"단순\"은 같은 조건인가?'의 답은 Examples 2.1 과 Remark 2.2 에서 나눗셈환과 행렬환의 왼쪽 아이디얼에 관해 적은 것과 같다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "Basic definitions, p.4; Theorem 2.3 과 그 아래의 설명, p.6–7"
    checked: original
    note: "출처는 단순하고 가환인 유한차원 대수가 바탕 체의 유한 확대체라고 적으며, (4)의 마지막 문장에 해당한다. Theorem 2.3 은 멱등원을 나누어 (3)의 (i)을 얻는 다른 증명이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "1.4 Ideals, p.10"
    checked: original
    note: "출처는 양쪽 아이디얼이 0 과 A 뿐인 대수를 단순하다고 한다. 이 항목의 단순 대수와 같은 조건이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원 $1 \ne 0$을 갖는 [[ring|환]]이라 하자. 양쪽 아이디얼, 중심 $Z(R)$, 반대환, $k$-대수에 관한 약속은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이고, 극소 왼쪽 아이디얼과 반단순환은 [[semisimple-ring|반단순환]]의 것이다. 단순가군, 극소 조건, 길이 $\operatorname{len}_R$은 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것, $\operatorname{End}_R$은 [[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]]의 것이다.

**단순환.** $R$이 **단순환**(simple ring)인 것은 정확히 $R$의 양쪽 아이디얼이 $\{0\}$과 $R$뿐일 때이다. $k$가 체이고 $k$-대수 $A$가 환으로서 단순환이면 $A$를 **단순 대수**라 한다.

다음이 성립한다.

1. (같은 조건) 다음은 서로 동치이다.
   - (가) 자연수 $n$과 [[division-ring|나눗셈환]] $D$가 있어 $R \cong M_{n \times n}(D)$이다.
   - (나) $R$은 단순환이고 극소 왼쪽 아이디얼을 갖는다.
   - (다) $R$은 단순환이고 왼쪽 $R$-가군 $R$은 극소 조건을 갖는다.
   - (라) $R$은 단순환이고 반단순환이다.
   - (마) $R$은 반단순환이고 모든 단순 왼쪽 $R$-가군은 서로 동형이다.
2. (가군) $R$이 (1)의 조건을 만족하고 $S$가 단순 왼쪽 $R$-가군이라 하자. 유한생성 왼쪽 $R$-가군 $M$은 $m = \operatorname{len}_R M$에 대하여 $S^m$과 동형이고, 따라서 유한생성 왼쪽 $R$-가군 $M$, $M'$이 동형인 것은 정확히 $\operatorname{len}_R M = \operatorname{len}_R M'$일 때이다. (가)의 $n$과 $D$에 대하여 $n = \operatorname{len}_R R$이고 $D \cong \operatorname{End}_R(S)^{\mathrm{op}}$이다.
3. (유한차원 단순 대수) $k$가 체이고 $A$가 $k$ 위의 유한차원 단순 대수라 하자. $S$가 단순 왼쪽 $A$-가군이고 $L = \operatorname{End}_A(S)$라 하자.
   - (i) 자연수 $n$과 $k$ 위의 유한차원 나눗셈대수 $D$가 있어 $k$-대수로서 $A \cong M_{n \times n}(D)$이다. $k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이면 $A \cong M_{n \times n}(k)$이다.
   - (ii) $M$이 $k$ 위에서 유한차원인 왼쪽 $A$-가군이면 $\dim_k S$는 $\dim_k M$을 나눈다. $M'$도 그런 가군이면, $M \cong M'$인 것은 정확히 $\dim_k M = \dim_k M'$일 때이다.
   - (iii) $L$은 $k$ 위의 유한차원 나눗셈대수이다. $a \in A$를 $s$에서의 값이 $as$인 함수 $S \to S$로 보내는 함수는 $k$-대수의 동형사상 $A \to \operatorname{End}_L(S)$이다. 또 $\dim_k A \cdot \dim_k L = (\dim_k S)^2$이다.
   - (iv) $z \in Z(A)$를 $s$에서의 값이 $zs$인 함수로 보내는 함수는 $k$-대수의 동형사상 $Z(A) \to Z(L)$이다.
4. (중심과 준동형) $R$이 단순환이라 하자. $Z(R)$은 [[field|체]]이다. $R'$이 단위원을 갖는 환이고 $\varphi : R \to R'$이 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이면 $\varphi$는 단사이다. 단위원 $1 \ne 0$을 갖는 가환환이 단순환인 것은 정확히 체일 때이다.
:::

:::english
Let $R$ be a ring with identity $1 \ne 0$. Two-sided ideals, the center $Z(R)$, opposite rings and the conventions on $k$-algebras are those of the entry on the center and the opposite ring, and minimal left ideals and semisimple rings are those of the entry on semisimple rings. Simple modules, the minimal condition and the length $\operatorname{len}_R$ are those of the entry on composition series of a left module, and $\operatorname{End}_R$ is that of the entry on the endomorphism ring of a left module.

**Simple rings.** $R$ is a **simple ring** exactly when the only two-sided ideals of $R$ are $\{0\}$ and $R$. If $k$ is a field and a $k$-algebra $A$ is a simple ring, $A$ is called a **simple algebra**.

The following hold.

1. (Equivalent conditions) The following are equivalent.
   - (가) There are a natural number $n$ and a division ring $D$ with $R \cong M_{n \times n}(D)$.
   - (나) $R$ is a simple ring and has a minimal left ideal.
   - (다) $R$ is a simple ring and the left $R$-module $R$ satisfies the minimal condition.
   - (라) $R$ is a simple ring and a semisimple ring.
   - (마) $R$ is a semisimple ring and all simple left $R$-modules are isomorphic to one another.
2. (Modules) Let $R$ satisfy the conditions in (1) and let $S$ be a simple left $R$-module. A finitely generated left $R$-module $M$ is isomorphic to $S^m$ with $m = \operatorname{len}_R M$; hence finitely generated left $R$-modules $M$, $M'$ are isomorphic exactly when $\operatorname{len}_R M = \operatorname{len}_R M'$. For $n$ and $D$ as in (가), $n = \operatorname{len}_R R$ and $D \cong \operatorname{End}_R(S)^{\mathrm{op}}$.
3. (Finite-dimensional simple algebras) Let $k$ be a field and $A$ a finite-dimensional simple algebra over $k$. Let $S$ be a simple left $A$-module and $L = \operatorname{End}_A(S)$.
   - (i) There are a natural number $n$ and a finite-dimensional division algebra $D$ over $k$ with $A \cong M_{n \times n}(D)$ as $k$-algebras. If $k$ is algebraically closed, then $A \cong M_{n \times n}(k)$.
   - (ii) If $M$ is a left $A$-module that is finite-dimensional over $k$, then $\dim_k S$ divides $\dim_k M$. If $M'$ is also such a module, then $M \cong M'$ exactly when $\dim_k M = \dim_k M'$.
   - (iii) $L$ is a finite-dimensional division algebra over $k$. Sending $a \in A$ to the function $S \to S$ with value $as$ at $s$ is an isomorphism of $k$-algebras $A \to \operatorname{End}_L(S)$. Moreover $\dim_k A \cdot \dim_k L = (\dim_k S)^2$.
   - (iv) Sending $z \in Z(A)$ to the function with value $zs$ at $s$ is an isomorphism of $k$-algebras $Z(A) \to Z(L)$.
4. (The center and homomorphisms) Let $R$ be a simple ring. Then $Z(R)$ is a field. If $R'$ is a ring with identity and $\varphi : R \to R'$ is a ring homomorphism with $\varphi(1) = 1$, then $\varphi$ is injective. A commutative ring with $1 \ne 0$ is a simple ring exactly when it is a field.
:::

## 직관

양쪽 아이디얼은 환을 줄여 몫환을 만들 수 있는 자리입니다. 단순환은 그런 자리가 없는 환입니다. 가환환이면 체가 되지만, 비가환환에서는 행렬환처럼 가역이 아닌 원소가 많은 단순환이 있습니다. 왼쪽 아이디얼은 여럿 있어도 되기 때문입니다.

단순환이라는 조건만으로는 환의 모양을 다 알 수 없습니다. 여기에 극소 왼쪽 아이디얼이 하나라도 있으면 사정이 달라집니다. 극소 왼쪽 아이디얼 $L$의 오른쪽에 환의 원소를 곱한 $Lr$들은 $L$과 같은 모양이거나 $\{0\}$이고, 이들을 모으면 양쪽 아이디얼이 되어 전체를 차지합니다. 그래서 환 전체가 같은 조각 유한 개의 합입니다.

(3)은 단순가군 $S$ 하나에서 대수 $A$를 되찾는 방법입니다. $A$와 $L$은 $S$ 위에서 서로 상대와 교환하는 것 전부이고, 두 대수의 차원을 곱하면 $\dim_k S$의 제곱입니다. $A$가 크면 $L$이 작습니다. $A = M_{n \times n}(k)$이면 $S = k^n$, $L = k$이고, $A = D$가 나눗셈대수이면 $S = D$, $L \cong D^{\mathrm{op}}$입니다.

## 증명

:::idea
(나)에서 (라)로 가는 것이 핵심이다. $L$이 극소 왼쪽 아이디얼이면 $LR$은 $\{0\}$이 아닌 양쪽 아이디얼이므로 $1 = \sum_j l_jr_j$로 쓰인다. 그러면 $R = \sum_j Lr_j$이다.
:::

:::hint
$x$를 $xr$로 보내는 함수 $L \to Lr$은 왼쪽 $R$-가군의 준동형이다. $L$이 단순가군이면 $Lr$은 무엇인가?
:::

:::hint
(3)의 (iv)에서 $\zeta \in Z(L)$은 $L$의 모든 원소와 교환하므로 $\operatorname{End}_L(S)$에 속한다.
:::

:::proof
**1의 증명.** (가)를 가정하자. [[matrix-rings-over-division-rings|나눗셈환 위의 행렬환]]의 (1)과 (3)에 의해 $M_{n \times n}(D)$는 단순환이고 반단순환이며 단순가군이 한 종류이다. 이 성질들은 동형인 환으로 옮겨지므로 (라)와 (마)가 성립한다. (라)를 가정하면 왼쪽 $R$-가군 $R$은 유한 길이이므로 조성열 항목의 (4)의 (i)에 의해 (다)가 성립하고, (다)를 가정하면 $R \ne \{0\}$이므로 같은 항목의 (4)의 (iv)에 의해 (나)가 성립한다.

(나)를 가정하고 $L$을 극소 왼쪽 아이디얼이라 하자. $l_1, \dots, l_m \in L$, $r_1, \dots, r_m \in R$로 $\sum_j l_jr_j$로 쓰이는 원소 전체 $LR$은 [[left-module|왼쪽 가군]]의 (9)의 (iii)에 의해 양쪽 아이디얼이고 $L$을 포함하므로 $\{0\}$이 아니다. 따라서 $LR = R$이고 $1 = \sum_{j=1}^{m} l_jr_j$로 쓰인다. 모든 $x \in R$에서 $x = \sum_j (xl_j)r_j$이므로
$$
R = Lr_1 + \cdots + Lr_m
$$
이다. $x$를 $xr_j$로 보내는 함수는 왼쪽 $R$-가군의 전사 준동형 $L \to Lr_j$이므로, [[simple-left-module|단순가군]]의 (3)의 (i)에 의해 $Lr_j$는 $\{0\}$이거나 $L$과 동형인 단순가군이다. 따라서 $R$은 반단순환이고 (라)가 성립한다.

(라)를 가정하자. [[artin-wedderburn-theorem|아르틴–웨더번 정리]]에 의해 $R \cong \prod_{i=1}^{r} M_{n_i \times n_i}(D_i)$이다. $r \ge 2$이면 첫째 성분 말고는 모두 $0$인 원소 전체가 $\{0\}$도 전체도 아닌 양쪽 아이디얼이므로 $r = 1$이고 (가)가 성립한다. (마)를 가정하면 [[uniqueness-in-artin-wedderburn|아르틴–웨더번 분해의 유일성]]의 (1)에 의해 $r$은 단순가군의 종류의 개수 $1$이므로 (가)가 성립한다.

**2의 증명.** 반단순환의 (2)의 (iii)에서 단순가군이 한 종류일 때이다. $m = [M : S]$는 $M$의 길이이다. $n$과 $D$에 관한 것은 유일성 항목의 (1)에서 $r = 1$인 때이고, $\operatorname{End}_R(S) \cong D^{\mathrm{op}}$의 반대환을 취하면 된다.

**3의 증명.** (i) 조성열 항목의 (5)와 (4)의 (i)에 의해 왼쪽 $A$-가군 $A$는 극소 조건을 가지므로 (1)의 (다)가 성립한다. 아르틴–웨더번 정리의 (3)에 의해 동형을 $k$-대수의 동형으로 잡을 수 있고, $k$가 닫혀 있으면 $D = k$이다.

(ii) $M$은 $k$ 위에서 유한차원이므로 왼쪽 가군의 (10)의 (iii)에 의해 유한생성이다. (2)에 의해 $M \cong S^m$이고, [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (6)에 의해 $\dim_k M = m\dim_k S$이다. $\dim_k S \ge 1$이므로 차원이 같으면 $m$이 같다.

(iii) 단순가군의 (4)에 의해 $S$는 유한차원이고 $L$은 유한차원 나눗셈대수이다. [[density-theorem|밀도 정리]]의 (3)에 의해 $A \to \operatorname{End}_L(S)$는 전사이고, 핵 $\operatorname{Ann}_A(S)$는 $A$가 아닌 양쪽 아이디얼이므로 $\{0\}$이다. $n$과 $D$를 (i)의 것이라 하고 $d = \dim_k D$라 하자. $k$-대수의 동형 $A \cong M_{n \times n}(D)$로 보면 $S$는 열의 가군 $D^n$과 동형이므로, 나눗셈환 위의 행렬환의 (5)에 의해 $k$-대수로서 $L \cong D^{\mathrm{op}}$이고 $\dim_k L = d$이며
$$
\begin{aligned}
\dim_k A \cdot \dim_k L &= n^2d \cdot d = (nd)^2 \\
&= (\dim_k S)^2
\end{aligned}
$$
이다.

(iv) $a \in A$를 $s$에서의 값이 $as$인 함수로 보내는 (iii)의 동형사상을 $\lambda$라 하자. $z \in Z(A)$이면 $\lambda(z)$는 $\lambda(A)$의 모든 원소와 교환하므로 $L$에 속하고, $L$의 원소는 $\lambda(z)$와 교환하므로 $\lambda(z) \in Z(L)$이다. 거꾸로 $\zeta \in Z(L)$이면 $\zeta$는 $L$의 모든 원소와 교환하므로 $\zeta \in \operatorname{End}_L(S)$이고 $\zeta = \lambda(z)$인 $z \in A$가 있다. $\zeta \in L$이므로 $\lambda(z)$는 $\lambda(A)$의 모든 원소와 교환하고, $\lambda$가 단사이므로 $z \in Z(A)$이다.

**4의 증명.** $z \in Z(R)$이 $0$이 아니면 $Rz$는 $\{0\}$이 아닌 양쪽 아이디얼이므로 $Rz = R$이고, $uz = 1 = zu$인 $u$가 있다. 반대환 항목의 (2)에 의해 $u \in Z(R)$이다. 따라서 $Z(R)$은 체이다. $\operatorname{Ker} \varphi$는 양쪽 아이디얼이고 $\varphi(1) = 1 \ne 0$이므로 $R$이 아니다. 따라서 $\{0\}$이다. 가환환 $R$이 단순환이면 $R = Z(R)$이 체이고, 체의 아이디얼은 나눗셈환의 (6)에 의해 $\{0\}$과 전체뿐이다.
:::

## 예시와 반례

:::example[$M_{n \times n}(\mathbb{C})$를 $\mathbb{R}$ 위에서 보기]
$A = M_{n \times n}(\mathbb{C})$는 $\mathbb{R}$ 위에서 $2n^2$차원인 단순 대수입니다. 단순가군은 $S = \mathbb{C}^n$이고 $\mathbb{R}$ 위에서 $2n$차원이며 $L \cong \mathbb{C}$입니다. (3)의 (iii)의 식은 $2n^2 \cdot 2 = (2n)^2$입니다. $Z(A)$는 복소수의 스칼라행렬 전체이고 $L$의 중심 $\mathbb{C}$와 같은 크기입니다. 바탕 체는 $\mathbb{R}$이지만 중심은 더 큽니다.
:::

:::example[반단순환이지만 단순환이 아닌 환]
$k$가 체이면 $k \times k$는 반단순환이지만 단순환이 아닙니다. $k \times \{0\}$이 양쪽 아이디얼입니다. 단순가군이 두 종류이고 둘 다 $1$차원이므로, 차원이 같은 가군이 동형이라는 (3)의 (ii)도 성립하지 않습니다. (1)의 (라)에서 단순환이라는 조건을, (마)에서 단순가군이 서로 동형이라는 조건을 뺄 수 없다는 예입니다.
:::

:::counterexample[단순환이 아니면 준동형이 단사가 아닐 수 있다]
$k$가 체일 때 $(a, b)$를 $a$로 보내는 $k \times k \to k$는 $1$을 $1$로 보내는 환 준동형이지만 단사가 아닙니다. 단순환 $M_{2 \times 2}(k)$에서 나가는 준동형에는 이런 일이 없습니다. 예를 들어 $1$을 $1$로 보내는 환 준동형 $M_{2 \times 2}(k) \to k$는 없습니다. 있다면 단사인데 $M_{2 \times 2}(k)$는 가환환이 아니기 때문입니다.
:::

## 확인 질문

:::check[단순환과 단순가군의 "단순"은 같은 조건인가?]
다릅니다. $R$이 단순환이라는 것은 양쪽 아이디얼이 둘뿐이라는 것이고, 왼쪽 $R$-가군 $R$이 단순가군이라는 것은 왼쪽 아이디얼이 둘뿐이라는 것입니다. 뒤의 것은 $R$이 나눗셈환이라는 것과 같습니다. $n \ge 2$이면 $M_{n \times n}(D)$는 앞의 조건만 만족합니다.
:::

:::check[$k$ 위의 $4$차원 단순 대수 $A$의 단순가군은 몇 차원인가?]
$A \cong M_{n \times n}(D)$이면 $n^2\dim_k D = 4$입니다. $n = 2$, $\dim_k D = 1$이면 단순가군은 $2$차원이고, $n = 1$, $\dim_k D = 4$이면 $A$ 자신이 나눗셈대수이고 단순가군은 $4$차원입니다. $\mathbb{R}$ 위의 $M_{2 \times 2}(\mathbb{R})$과 사원수의 환이 두 경우의 예입니다.
:::
