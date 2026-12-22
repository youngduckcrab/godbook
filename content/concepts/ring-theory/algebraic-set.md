---
title: 대수적 집합
title_en: Algebraic Sets
aliases: [대수적 집합, 공통 영점의 집합, 영점 집합, 아핀 대수적 집합, algebraic set, zero locus, common zeros]
kind: definition
field: ring-theory
msc: ["13", "14"]
level: undergrad
summary: 체 위의 여러 변수 다항식들의 공통 영점 전체를 대수적 집합으로 정의하고, 공통 영점이 생성한 아이디얼만으로 정해진다는 것, 유한 개의 다항식으로 충분하다는 것, 합집합과 교집합이 아이디얼의 곱과 합에 대응한다는 것, 부정원이 없거나 하나일 때의 모양을 다룬다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, subset-of-finite-set, image-of-finite-set, natural-numbers-are-infinite, mathematical-induction, ring, field, integral-domain, ring-homomorphism, ideal, product-of-ideals, ideal-generated-by-finitely-many-elements, noetherian-ring, factor-theorem-for-polynomials, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, properties-of-polynomial-rings-in-several-variables]
sources:
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "6.4 Solving polynomial systems using Gröbner bases, Definition 6.4.1, Proposition 6.4.2 와 그 증명 (pp.507–508), 각주 196 (p.509)"
    checked: original
    note: "출처는 다항식의 유한 열 (b₁, …, b_k) 의 가환 대수 A 안의 근을 정의하고, 그것이 생성한 아이디얼만으로 정해진다는 것(이 항목의 (2))을 보인다. 이 항목은 계수체 F 안의 영점만 다루고, 다항식의 아무 집합에 대해서도 정의한다. 근의 집합에 붙이는 기호와 '대수적 집합'이라는 이름은 아래 두 출처의 것을 따른다. 각주 196 은 ab = bc = ca = 0 의 해가 세 좌표축의 합집합이라고 적는다. 예시 '한 평면과 한 직선의 합집합'과 같은 종류의 예이다."
  - ref: goel-patil-verma-nullstellensaetze
    loc: "2.3 Affine K-algebraic sets (p.5–6), 2.4 Examples (2) (p.6), 2.5 (p.7), 2.6 Zariski K-topology (p.8)"
    checked: original
    note: "출처는 체의 확대 L | K 를 두고 계수는 K, 점은 Lⁿ 에서 잡으며 집합을 V_L 로 쓴다. 이 항목은 K = L = F 인 경우이고 𝐙 로 쓴다. (3)에 대하여 출처는 힐베르트 기저 정리로 주어진 다항식들 가운데 유한 개를 골라낸다. 이 항목은 유한 개의 다항식이 있다는 것만 진술한다. (5)는 2.6 이 'It is easy to check'라고 하는 닫힌집합의 공리에 들어 있다. (6)의 부정원이 하나인 경우는 2.4 (2)와, 무한이고 L 과 다른 부분집합은 대수적 집합이 아니라는 2.5 의 예와 같은 사실이고, 확인 질문 '유한체 위에서 $F^n$의 부분집합 가운데 대수적 집합이 아닌 것이 있는가?'의 답도 2.5 에 적혀 있다."
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.1 Basic facts of algebraic geometry in affine space I, Definition 2.5, (2.69), (2.70)과 그 뒤의 예 (p.23), Definition 2.10 뒤의 Remark (2.79), (2.80)과 그 뒤의 문단 (p.25), Proposition 2.11 의 1 (p.25), Exercise 2.2 의 3, Exercise 2.4 (p.49); 2.4.4 Basic facts of algebraic geometry in affine space II, 첫 문단과 Figure 2.9 (p.40)"
    checked: original
    note: "(2.69)와 (2.70)은 이 항목의 (2)이다. (2.80)이 (5)의 합집합의 등식이고, 출처는 그 증명을 연습문제 2.4 로 둔다. 연습문제 2.2 의 3 은 두 아이디얼의 합, 교집합, 곱의 공통 영점을 구하는 문제이다. 예시 '한 평면과 한 직선의 합집합'은 같은 종류의 계산이다. (2.80) 뒤의 문단은 복소평면에서 절댓값이 1 이상인 점 전체가 닫힌집합이 아니라는 예를 든다. 반례 '정수 좌표의 점으로 이루어진 $\\mathbb{R}^1$의 부분집합'과 같이 부정원이 하나일 때의 무한집합의 예이다. 40쪽은 x² − y², x³ + y³ − z² 의 공통 영점이 한 직선과 한 곡선으로 나뉜다고 적는다."
  - ref: mathlib4-multivariate-polynomials
    loc: "Mathlib/RingTheory/Nullstellensatz.lean:40–58 (zeroLocus, zeroLocus_anti_mono, zeroLocus_bot, zeroLocus_top), 96–99 (zeroLocus_span)"
    checked: original
    note: "형식화된 정의는 아이디얼 I 에 대해서만 공통 영점의 집합을 정한다. (1)과 (4)의 {0}, P 의 경우가 여기에 있고, zeroLocus_span 은 아무 집합과 그것이 생성한 아이디얼의 공통 영점이 같다는 것이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$F$가 [[field|체]]이고 $n$이 $0$ 이상인 정수이며 $P = F[X_1, \dots, X_n]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 점의 집합 $F^n$, 대입한 값 $f(a)$와 영점은 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이다. 아이디얼, 두 아이디얼의 교집합과 합은 [[ideal|아이디얼]], 열로 생성한 아이디얼 $f_1P + \cdots + f_sP$는 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]], 곱 $IJ$는 [[product-of-ideals|아이디얼의 곱]]의 것이다.

**공통 영점.** $S \subseteq P$일 때
$$
\begin{aligned}
&\mathbf{Z}(S) = \{a \in F^n : \\
&\quad \text{모든 } f \in S \text{에서 } f(a) = 0\}
\end{aligned}
$$
으로 쓰고, 그 원소를 $S$의 **공통 영점**(common zero)이라 한다. $P$의 원소의 열 $f_1, \dots, f_s$($s \ge 0$)에 대하여 그 항 전체의 집합 $S$의 $\mathbf{Z}(S)$를 $\mathbf{Z}(f_1, \dots, f_s)$로도 쓴다.

**대수적 집합.** $W \subseteq F^n$이 **대수적 집합**(algebraic set)인 것은 정확히 $W = \mathbf{Z}(S)$인 $S \subseteq P$가 있을 때이다.

다음이 성립한다. 아래에서 $I$, $J$는 $P$의 아이디얼이다.

1. (포함이 뒤집힌다) $S \subseteq T \subseteq P$이면 $\mathbf{Z}(T) \subseteq \mathbf{Z}(S)$이다.
2. (생성한 아이디얼) $P$의 원소의 열 $f_1, \dots, f_s$에 대하여 $\mathbf{Z}(f_1, \dots, f_s) = \mathbf{Z}(f_1P + \cdots + f_sP)$이다. 따라서 같은 아이디얼을 생성하는 두 열은 공통 영점이 같다.
3. (유한 개로 충분하다) $W \subseteq F^n$에 대하여 다음 세 조건은 서로 동치이다: $W$가 대수적 집합이다, $W = \mathbf{Z}(I)$인 $P$의 아이디얼 $I$가 있다, $W = \mathbf{Z}(f_1, \dots, f_s)$인 정수 $s \ge 0$과 $P$의 원소의 열 $f_1, \dots, f_s$가 있다.
4. (양 끝과 한 점) $\mathbf{Z}(\emptyset) = \mathbf{Z}(\{0\}) = F^n$이고 $\mathbf{Z}(P) = \emptyset$이다. $S$가 $0$이 아닌 상수 다항식을 품으면 $\mathbf{Z}(S) = \emptyset$이다. $a \in F^n$이면 $\mathbf{Z}(X_1 - a_1, \dots, X_n - a_n) = \{a\}$이다.
5. (합집합과 교집합) 다음이 성립한다.
   $$
   \begin{aligned}
   \mathbf{Z}(I) \cup \mathbf{Z}(J) &= \mathbf{Z}(I \cap J) \\
   &= \mathbf{Z}(IJ), \\
   \mathbf{Z}(I) \cap \mathbf{Z}(J) &= \mathbf{Z}(I + J)
   \end{aligned}
   $$
   따라서 두 대수적 집합의 합집합과 교집합은 대수적 집합이고, $F^n$의 유한 부분집합은 모두 대수적 집합이다.
6. (부정원이 없거나 하나일 때)
   - (i) $n = 0$이면 $F^0$의 원소는 빈 열 하나이고, $S \subseteq \{0\}$이면 $\mathbf{Z}(S) = F^0$, $S$가 $0$이 아닌 원소를 가지면 $\mathbf{Z}(S) = \emptyset$이다.
   - (ii) $n = 1$이면 $W \subseteq F^1$이 대수적 집합인 것은 정확히 $W = F^1$이거나 $W$가 [[finite-set|유한집합]]일 때이다.
:::

:::english
Let $F$ be a field, let $n$ be an integer with $n \ge 0$, and let $P = F[X_1, \dots, X_n]$ be the polynomial ring in several variables. The set of points $F^n$, the value $f(a)$ and zeros are those of the item on substitution in several variables. Ideals and the intersection and sum of two ideals are those of the item on ideals, the ideal $f_1P + \cdots + f_sP$ generated by a sequence is that of the item on ideals generated by finitely many elements, and the product $IJ$ is that of the item on products of ideals.

**Common zeros.** For $S \subseteq P$ we write
$$
\begin{aligned}
&\mathbf{Z}(S) = \{a \in F^n : \\
&\quad f(a) = 0 \text{ for all } f \in S\}
\end{aligned}
$$
and call its elements the **common zeros** of $S$. For a sequence $f_1, \dots, f_s$ ($s \ge 0$) of elements of $P$, we also write $\mathbf{Z}(f_1, \dots, f_s)$ for $\mathbf{Z}(S)$, where $S$ is the set of all its terms.

**Algebraic sets.** A subset $W \subseteq F^n$ is an **algebraic set** if and only if $W = \mathbf{Z}(S)$ for some $S \subseteq P$.

The following hold. Below, $I$ and $J$ are ideals of $P$.

1. (Inclusions are reversed) If $S \subseteq T \subseteq P$, then $\mathbf{Z}(T) \subseteq \mathbf{Z}(S)$.
2. (The generated ideal) For a sequence $f_1, \dots, f_s$ of elements of $P$, $\mathbf{Z}(f_1, \dots, f_s) = \mathbf{Z}(f_1P + \cdots + f_sP)$. Hence two sequences that generate the same ideal have the same common zeros.
3. (Finitely many suffice) For $W \subseteq F^n$ the following three conditions are equivalent: $W$ is an algebraic set; $W = \mathbf{Z}(I)$ for some ideal $I$ of $P$; $W = \mathbf{Z}(f_1, \dots, f_s)$ for some integer $s \ge 0$ and some sequence $f_1, \dots, f_s$ of elements of $P$.
4. (The two extremes and a point) $\mathbf{Z}(\emptyset) = \mathbf{Z}(\{0\}) = F^n$ and $\mathbf{Z}(P) = \emptyset$. If $S$ contains a nonzero constant polynomial, then $\mathbf{Z}(S) = \emptyset$. If $a \in F^n$, then $\mathbf{Z}(X_1 - a_1, \dots, X_n - a_n) = \{a\}$.
5. (Unions and intersections) The following hold.
   $$
   \begin{aligned}
   \mathbf{Z}(I) \cup \mathbf{Z}(J) &= \mathbf{Z}(I \cap J) \\
   &= \mathbf{Z}(IJ), \\
   \mathbf{Z}(I) \cap \mathbf{Z}(J) &= \mathbf{Z}(I + J)
   \end{aligned}
   $$
   Hence the union and the intersection of two algebraic sets are algebraic sets, and every finite subset of $F^n$ is an algebraic set.
6. (No indeterminate or one indeterminate)
   - (i) If $n = 0$, the only element of $F^0$ is the empty sequence; $\mathbf{Z}(S) = F^0$ if $S \subseteq \{0\}$, and $\mathbf{Z}(S) = \emptyset$ if $S$ has a nonzero element.
   - (ii) If $n = 1$, a subset $W \subseteq F^1$ is an algebraic set if and only if $W = F^1$ or $W$ is a finite set.
:::

## 직관

방정식을 하나씩 더 적는 것은 회원 자격의 조건을 하나씩 더 거는 것과 같습니다. 조건이 늘면 통과하는 점은 줄거나 그대로입니다. 그래서 $S$가 커지면 $\mathbf{Z}(S)$는 작아집니다. 조건이 하나도 없으면 모든 점이 통과합니다.

$f_1$과 $f_2$가 $0$이 되는 점에서는 $X_1f_1 + 3f_2$도 $0$입니다. 이렇게 이미 있는 조건에서 저절로 나오는 조건을 모두 모은 것이 $f_1P + f_2P$입니다. 그러므로 연립방정식의 해를 연구할 때는 식의 목록보다 아이디얼을 봅니다. 목록을 풀기 쉬운 다른 생성원으로 바꾸어도 해는 그대로입니다.

곱이 $0$이면 두 인수 가운데 하나가 $0$이라는 체의 성질이 합집합을 만듭니다. $f(a)g(a) = 0$은 "$f(a) = 0$이거나 $g(a) = 0$"입니다. (5)에서 이 성질은 합집합 쪽에 쓰이고, 교집합 쪽에는 쓰이지 않습니다.

## 증명

:::idea
(3)은 $W = \mathbf{Z}(S)$ 위에서 $0$인 다항식을 모두 모으면 아이디얼이 되고, 다항식환이 뇌터 환이라 그 아이디얼을 유한 개로 생성할 수 있다는 것이다. (5)의 합집합은 $f(a) \ne 0$인 $f$ 하나로 $J$의 모든 원소를 시험한다.
:::

:::hint
$a \in \mathbf{Z}(IJ)$이고 $a \notin \mathbf{Z}(I)$이면 $f(a) \ne 0$인 $f \in I$가 있습니다. $g \in J$일 때 $(fg)(a)$를 계산해 보세요.
:::

:::proof
**쓰는 사실.** $a \in F^n$에서의 대입은 $1$을 $1$로 보내는 환 준동형이다([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (2)). 따라서 합과 곱의 값은 값의 합과 곱이다. 체는 [[integral-domain|정역]]이다([[field|가역원과 체]]의 (3)).

**1의 증명.** $a \in \mathbf{Z}(T)$이면 모든 $f \in T$에서 $f(a) = 0$이고, 특히 모든 $f \in S$에서 그렇다.

**2의 증명.** $I = f_1P + \cdots + f_sP$라 하자. 각 $f_i$가 $I$에 속하므로([[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (1)) (1)에 의해 $\mathbf{Z}(I) \subseteq \mathbf{Z}(f_1, \dots, f_s)$이다. 거꾸로 $a \in \mathbf{Z}(f_1, \dots, f_s)$이고 $f \in I$라 하자. $f = \sum_{i=1}^{s} f_ih_i$인 $h_i \in P$가 있으므로 $f(a) = \sum_{i=1}^{s} f_i(a)h_i(a) = 0$이다. $s = 0$이면 $f = 0$이고 이때도 $f(a) = 0$이다.

**3의 증명.** 셋째 조건이면 첫째 조건이다(정의). 첫째 조건을 가정하고 $W = \mathbf{Z}(S)$라 하자. $I$를 모든 $a \in W$에서 $f(a) = 0$인 $f \in P$ 전체의 집합이라 하자. $0 \in I$이고, $f, g \in I$, $h \in P$, $a \in W$이면 $(f - g)(a) = 0$, $(hf)(a) = h(a) \cdot 0 = 0$이므로 $I$는 아이디얼이다([[ideal|아이디얼]]의 (1)). $S \subseteq I$이므로 (1)에 의해 $\mathbf{Z}(I) \subseteq \mathbf{Z}(S) = W$이고, $I$의 정의에서 $W \subseteq \mathbf{Z}(I)$이다. 그러므로 $W = \mathbf{Z}(I)$이고 둘째 조건이 성립한다. 둘째 조건을 가정하면, $P$는 [[noetherian-ring|뇌터 환]]이므로([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (5)) $I = f_1P + \cdots + f_sP$인 열이 있고, (2)에 의해 $W = \mathbf{Z}(f_1, \dots, f_s)$이다.

**4의 증명.** $\emptyset$에는 확인할 $f$가 없고, 영다항식의 값은 늘 $0$이다. $c \ne 0$이면 상수 다항식 $c$의 값은 늘 $c \ne 0$이므로([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (1)) $c \in S$이면 $\mathbf{Z}(S) = \emptyset$이다. $1 \in P$이므로 $\mathbf{Z}(P) = \emptyset$이다. $b \in F^n$에서 $X_k - a_k$의 값은 $b_k - a_k$이므로, 모든 $k$에서 이것이 $0$인 것은 정확히 $b = a$일 때이다. $n = 0$이면 왼쪽은 빈 열의 공통 영점 $F^0$이고 $F^0 = \{a\}$이다.

**5의 증명.** $IJ \subseteq I \cap J$이고([[product-of-ideals|아이디얼의 곱]]의 (1)) $I \cap J$는 $I$와 $J$에 포함되므로 (1)에 의해
$$
\begin{aligned}
&\mathbf{Z}(I) \cup \mathbf{Z}(J) \subseteq \mathbf{Z}(I \cap J) \\
&\qquad \subseteq \mathbf{Z}(IJ)
\end{aligned}
$$
이다. $a \in \mathbf{Z}(IJ)$이고 $a \notin \mathbf{Z}(I)$라 하자. $f(a) \ne 0$인 $f \in I$가 있다. 모든 $g \in J$에서 $fg \in IJ$이므로 $f(a)g(a) = 0$이고, $F$가 정역이므로 $g(a) = 0$이다. 곧 $a \in \mathbf{Z}(J)$이다. 그러므로 세 집합은 같다. 다음으로 $I$와 $J$가 $I + J$에 포함되므로([[ideal|아이디얼]]의 (8)의 (ii)) $\mathbf{Z}(I + J) \subseteq \mathbf{Z}(I) \cap \mathbf{Z}(J)$이고, $a$가 오른쪽에 속하면 $f \in I$, $g \in J$에서 $(f + g)(a) = 0 + 0 = 0$이므로 $a \in \mathbf{Z}(I + J)$이다. 두 대수적 집합은 (3)에 의해 $\mathbf{Z}(I)$, $\mathbf{Z}(J)$ 꼴이므로 합집합과 교집합도 대수적 집합이다. 유한 부분집합에 대해서는 원소의 개수에 대한 [[mathematical-induction|귀납법]]을 쓴다. 공집합은 (4)에 의해 $\mathbf{Z}(P)$이고, 원소가 하나 늘 때마다 (4)의 한 점 집합과 합집합을 만든다.

**6의 증명.** (i) $n = 0$이면 $P$의 모든 원소는 상수 다항식이다([[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (3)의 (ii)). (4)를 쓴다. (ii) $F^1 = \mathbf{Z}(\{0\})$이고 유한집합은 (5)에 의해 대수적 집합이다. 거꾸로 $W = \mathbf{Z}(S)$이고 $W \ne F^1$이라 하자. (4)에 의해 $S$는 $f \ne 0$인 원소를 갖고 $W \subseteq \mathbf{Z}(\{f\})$이다. [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (4)의 (i)의 동형사상으로 $f$에 대응하는 $g \in F[X]$는 $0$이 아니고, $r \in F$를 항으로 갖는 길이 $1$인 열에서의 $f$의 값은 $g(r)$이다. $g$의 근은 유한 개이므로([[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)) 그 근을 항으로 갖는 열의 집합 $\mathbf{Z}(\{f\})$도 유한집합이고([[image-of-finite-set|유한집합의 상]]의 1), 부분집합 $W$도 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 1).
:::

## 예시와 반례

:::example[생성원을 바꾸어 포물선과 직선의 교점 구하기]
$\mathbb{R}[X, Y]$에서 $f_1 = Y - X^2$, $f_2 = Y - 1$이라 합시다. $X^2 - 1 = f_2 - f_1$이고 $f_1 = f_2 - (X^2 - 1)$이므로 $f_1P + f_2P = (X^2 - 1)P + (Y - 1)P$입니다. (2)에 의해 $\mathbf{Z}(f_1, f_2) = \mathbf{Z}(X^2 - 1, Y - 1)$이고, 오른쪽은 바로 읽을 수 있습니다. 공통 영점은 $(1, 1)$과 $(-1, 1)$입니다.
:::

:::example[한 평면과 한 직선의 합집합]
$\mathbb{R}[X, Y, Z]$에서 $\mathbf{Z}(XY, XZ)$를 구합시다. $xy = 0$이고 $xz = 0$인 점에서 $x \ne 0$이면 $y = z = 0$입니다. 그러므로 공통 영점은 평면 $\{x = 0\}$과 직선 $\{y = z = 0\}$의 합집합입니다. (5)로도 같은 답이 나옵니다. $I = XP$, $J = YP + ZP$이면 $IJ = XYP + XZP$이고 $\mathbf{Z}(IJ) = \mathbf{Z}(I) \cup \mathbf{Z}(J)$입니다.
:::

:::example[같은 다항식의 실수 영점과 복소수 영점]
$X^2 + Y^2 \in \mathbb{R}[X, Y]$의 $\mathbb{R}^2$ 안의 영점은 $(0, 0)$ 하나입니다. $\mathbb{C}[X, Y]$에서 보면 $X^2 + Y^2 = (Y - iX)(Y + iX)$이므로 $\mathbb{C}^2$ 안의 영점은 두 직선 $\{w = iz\}$와 $\{w = -iz\}$의 합집합입니다($(z, w) \in \mathbb{C}^2$). $\mathbf{Z}$는 어느 체 위에서 보는지에 따라 달라집니다.
:::

:::counterexample[정수 좌표의 점으로 이루어진 $\mathbb{R}^1$의 부분집합]
항이 정수인 길이 $1$인 열 전체의 집합 $W \subseteq \mathbb{R}^1$은 무한집합이고([[natural-numbers-are-infinite|자연수의 집합은 무한집합이다]]의 2) $\mathbb{R}^1$과 다릅니다. (6)의 (ii)에 의해 $W$는 대수적 집합이 아닙니다. 한 점 집합은 모두 대수적 집합이므로, (5)의 "두 대수적 집합의 합집합"을 "무한히 많은 대수적 집합의 합집합"으로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[$\mathbb{R}[X, Y]$에서 $\mathbf{Z}(X^2 + Y^2 - 1,\ X - 1)$은? $\mathbf{Z}(X^2 + Y^2 - 1,\ X - 2)$는?]
$x = 1$을 넣으면 $y^2 = 0$이므로 첫째는 $\{(1, 0)\}$입니다. $x = 2$를 넣으면 $y^2 = -3$이고 이런 실수는 없으므로 둘째는 공집합입니다.
:::

:::check[유한체 위에서 $F^n$의 부분집합 가운데 대수적 집합이 아닌 것이 있는가?]
없습니다. $F$가 유한집합이면 $F^n$도 유한집합이고 그 부분집합은 모두 유한집합이므로 (5)에 의해 대수적 집합입니다.
:::
