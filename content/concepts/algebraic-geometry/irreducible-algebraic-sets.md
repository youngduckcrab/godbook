---
title: 기약인 대수적 집합과 소 아이디얼
title_en: Irreducible Algebraic Sets and Prime Ideals
aliases: [기약인 대수적 집합, 대수적 집합의 기약 성분, 대수적 집합과 근기 아이디얼의 대응, 초곡면의 기약 성분, irreducible algebraic set, irreducible components of an algebraic set, algebra-geometry correspondence, components of a hypersurface]
kind: theorem
field: algebraic-geometry
msc: ["14A10", "13A15"]
level: undergrad
summary: 대수적으로 닫힌 체 위에서 대수적 집합과 근기 아이디얼이 포함을 뒤집으며 하나씩 짝지어지고, 기약인 것은 소 아이디얼에, 점은 극대 아이디얼에 대응함을 보인다. 대수적 집합의 기약 성분은 극소 소 아이디얼에서, 다항식 하나의 영점의 기약 성분은 기약 인수에서 나온다.
requires: [field, integral-domain, ideal, maximal-and-prime-ideals, divisibility-in-integral-domains, factorization-into-irreducibles, unique-factorization-domain, uniqueness-when-irreducibles-are-prime, algebraically-closed-field, finite-set, polynomial-ring-in-several-variables, properties-of-polynomial-rings-in-several-variables, algebraic-set, vanishing-ideal, radical-of-an-ideal, minimal-prime-ideals, maximal-condition-on-submodules, hilbert-basis-theorem-for-the-maximal-condition, weak-nullstellensatz-over-an-arbitrary-field, strong-nullstellensatz-over-an-arbitrary-field, bounds-in-a-partially-ordered-set, zariski-topology, irreducible-topological-space, irreducible-components-of-a-space]
proof: full
sources:
  - ref: chen-napkin
    loc: "Affine varieties 장, Prime ideals correspond to irreducible affine varieties 절의 정리 Prime ⟺ irreducible 과 증명 (tex/alg-geom/affine-var.tex:372–385), 같은 절의 두 축의 예 (355–360)과 포물선과 한 점의 예 (438–441), Maximal ideals 절 (457–514), Hilbert's Nullstellensatz 의 진술 (193–205); Affine varieties as ringed spaces 장, A few harder problems to think about 절의 둘째 문제 (a) (tex/alg-geom/zariski.tex:552–561)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. 출처의 정리는 근기 아이디얼 I 와 공집합이 아닌 V(I) 에 대하여 I 가 소 아이디얼인 것과 V(I) 가 기약인 것이 같다고 하고, 한쪽 방향을 증명하고 다른 쪽은 비슷하다고 적는다. 이 항목의 (3)은 아무 체와 아무 부분집합 W 에 대하여 Van(W) 로 쓴다. Maximal ideals 절은 (4)를 적으면서, 극대 아이디얼이 모두 이 꼴이라는 영점정리의 증명은 다른 문헌으로 넘긴다. 둘째 문제 (a)는 대수적 집합에 줄어드는 닫힌집합의 무한 사슬이 없음을 보이라는 것으로 (1)의 극소 조건과 짝이 되는 말이다. (2)는 193–205줄의 영점정리를 전단사로 적은 것이다. 예 '포물선과 점 하나'는 출처의 포물선과 한 점의 예와 같은 꼴이고, 예 '두 직선과 겹친 인수'의 두 직선은 출처의 두 축의 예에 있다. 확인 질문 '대수적으로 닫힌 체 k 에서 k¹ 의 기약인 대수적 집합은 무엇인가?'의 답은 출처의 𝔸¹ 의 예 (346–354)에 있다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "2절 Theorem 2.5 (p.5), Corollary 2.6 (p.6), 끝의 문단 (Exercise 1 앞, p.7), 3절 Theorem 3.2 와 Remark 3.3 (p.8), Exercise 1 (p.13)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. 2절 끝의 문단이 닫힌집합과 근기 아이디얼의 전단사((2))를 영점정리의 따름으로 적는다. Remark 3.3 은 기약 성분으로의 분해가 rad I 를 극소 소 아이디얼의 교집합으로 쓰는 것에 해당한다고 하고 증명은 다른 문헌으로 넘긴다. 이 항목의 (5)가 그것이다. Theorem 2.5 는 (4)의 극대 아이디얼의 꼴이고, Corollary 2.6 은 (2)의 마지막 문장이다. 3절 Exercise 1 은 진아이디얼 I 에 대하여 Z(I) 가 기약인 것과 I 가 소 아이디얼인 것이 같음을 보이라고 한다. 이 항목의 (3)은 I 자리에 rad I 를 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $n$이 $0$ 이상인 정수이며 $P = k[X_1, \dots, X_n]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. $\mathbf{Z}(S)$는 [[algebraic-set|대수적 집합]], $\operatorname{Van}(W)$는 [[vanishing-ideal|점집합의 소멸 아이디얼]]의 것이다. 근기 $\operatorname{rad} I$와 근기 아이디얼은 [[radical-of-an-ideal|아이디얼의 근기]], 소 아이디얼과 극대 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]], $I$ 위의 극소 소 아이디얼은 [[minimal-prime-ideals|극소 소 아이디얼]]의 것이다. $k^n$에는 [[zariski-topology|자리스키 위상]]을, 그 부분집합에는 부분공간 위상을 준다. 기약은 [[irreducible-topological-space|기약인 위상공간]], 기약 성분과 닫힌집합의 극소 조건은 [[irreducible-components-of-a-space|위상공간의 기약 성분]]의 것이다.

다음이 성립한다. (1), (3), (7)에서 $k$는 아무 체이고, (2), (4), (5), (6)에서 $k$는 [[algebraically-closed-field|대수적으로 닫힌 체]]이다.

1. (유한 개의 성분) $k^n$과 그 모든 부분집합은 닫힌집합의 극소 조건을 갖는다. 따라서 대수적 집합의 기약 성분은 유한 개이고 모두 대수적 집합이며, 그 합집합이 처음의 대수적 집합이다.
2. (근기 아이디얼) $P$의 근기 아이디얼 $I$에 $\mathbf{Z}(I)$를 대응시키는 함수와 $k^n$의 대수적 집합 $V$에 $\operatorname{Van}(V)$를 대응시키는 함수는, $P$의 근기 아이디얼 전체와 $k^n$의 대수적 집합 전체 사이의 서로 역인 전단사이고 포함을 뒤집는다. $P$의 아이디얼 $I$에 대하여 $\mathbf{Z}(I) = \emptyset$인 것은 정확히 $I = P$일 때이다.
3. (소 아이디얼) $W \subseteq k^n$이 기약인 것은 정확히 $\operatorname{Van}(W)$가 $P$의 소 아이디얼일 때이다. $k$가 대수적으로 닫혀 있으면, $P$의 아이디얼 $I$에 대하여 $\mathbf{Z}(I)$가 기약인 것은 정확히 $\operatorname{rad} I$가 소 아이디얼일 때이고, (2)의 전단사는 $P$의 소 아이디얼 전체와 $k^n$의 기약인 대수적 집합 전체를 하나씩 짝짓는다.
4. (점) (2)의 전단사는 $P$의 극대 아이디얼 전체와 $k^n$의 한 점 집합 전체를 하나씩 짝짓는다. $a \in k^n$에 대응하는 극대 아이디얼은 $\operatorname{Van}(\{a\}) = (X_1 - a_1)P + \cdots + (X_n - a_n)P$이다.
5. (기약 성분) $I$가 $P$의 진아이디얼이면, $\mathbf{Z}(I)$의 기약 성분은 정확히 $I$ 위의 극소 소 아이디얼 $Q$에 대한 $\mathbf{Z}(Q)$이고, 서로 다른 $Q$는 서로 다른 성분을 준다.
6. (다항식 하나의 영점) $f \in P$가 상수 다항식이 아니라 하자. $f$를 나누는 $P$의 [[divisibility-in-integral-domains|기약원]] $g_1, \dots, g_r$이 있어, 서로 다른 둘은 연관원이 아니고 $f$를 나누는 모든 기약원은 그 가운데 하나와 연관원이다. 이때 $r \ge 1$이고 다음이 성립한다.
   - (i) $\mathbf{Z}(f)$의 기약 성분은 정확히 $\mathbf{Z}(g_1), \dots, \mathbf{Z}(g_r)$이고, 이들은 서로 다르다.
   - (ii) $\operatorname{Van}(\mathbf{Z}(f)) = g_1 \cdots g_r P$이다. 특히 $f$가 기약원이면 $\mathbf{Z}(f)$는 기약이고 $\operatorname{Van}(\mathbf{Z}(f)) = fP$이다.
7. ($k^n$) $k$가 [[finite-set|무한집합]]이거나 $n = 0$이면 $k^n$은 기약이다. $k$가 유한집합이고 $n \ge 1$이면 $k^n$은 기약이 아니다.
:::

:::english
Let $k$ be a field, let $n$ be an integer with $n \ge 0$, and let $P = k[X_1, \dots, X_n]$ be the polynomial ring in several variables. The notations $\mathbf{Z}(S)$ and $\operatorname{Van}(W)$ are those of the items on algebraic sets and on the vanishing ideal. The radical $\operatorname{rad} I$ and radical ideals, prime and maximal ideals, and minimal prime ideals over $I$ are those of the respective items. We give $k^n$ the Zariski topology and its subsets the subspace topology. Irreducibility, irreducible components and the minimal condition on closed subsets are those of the respective items.

The following hold. In (1), (3) and (7), $k$ is any field; in (2), (4), (5) and (6), $k$ is an algebraically closed field.

1. (Finitely many components) $k^n$ and all of its subsets satisfy the minimal condition on closed subsets. Hence an algebraic set has finitely many irreducible components, all of them are algebraic sets, and their union is the given algebraic set.
2. (Radical ideals) The function sending a radical ideal $I$ of $P$ to $\mathbf{Z}(I)$ and the function sending an algebraic set $V$ in $k^n$ to $\operatorname{Van}(V)$ are mutually inverse bijections between the set of radical ideals of $P$ and the set of algebraic sets in $k^n$, and they reverse inclusions. For an ideal $I$ of $P$, $\mathbf{Z}(I) = \emptyset$ if and only if $I = P$.
3. (Prime ideals) $W \subseteq k^n$ is irreducible if and only if $\operatorname{Van}(W)$ is a prime ideal of $P$. If $k$ is algebraically closed, then for an ideal $I$ of $P$ the set $\mathbf{Z}(I)$ is irreducible if and only if $\operatorname{rad} I$ is a prime ideal, and the bijections of (2) match the prime ideals of $P$ with the irreducible algebraic sets in $k^n$.
4. (Points) The bijections of (2) match the maximal ideals of $P$ with the one-point subsets of $k^n$. The maximal ideal corresponding to $a \in k^n$ is $\operatorname{Van}(\{a\}) = (X_1 - a_1)P + \cdots + (X_n - a_n)P$.
5. (Irreducible components) If $I$ is a proper ideal of $P$, the irreducible components of $\mathbf{Z}(I)$ are exactly the sets $\mathbf{Z}(Q)$ for $Q$ a minimal prime ideal over $I$, and distinct $Q$ give distinct components.
6. (Zeros of one polynomial) Let $f \in P$ be a nonconstant polynomial. There are irreducible elements $g_1, \dots, g_r$ of $P$ dividing $f$ such that no two of them are associates and every irreducible element dividing $f$ is an associate of one of them. Then $r \ge 1$ and the following hold.
   - (i) The irreducible components of $\mathbf{Z}(f)$ are exactly $\mathbf{Z}(g_1), \dots, \mathbf{Z}(g_r)$, and these are distinct.
   - (ii) $\operatorname{Van}(\mathbf{Z}(f)) = g_1 \cdots g_r P$. In particular, if $f$ is irreducible, then $\mathbf{Z}(f)$ is irreducible and $\operatorname{Van}(\mathbf{Z}(f)) = fP$.
7. (The space $k^n$) If $k$ is infinite or $n = 0$, then $k^n$ is irreducible. If $k$ is finite and $n \ge 1$, then $k^n$ is not irreducible.
:::

## 직관

이 정리는 도형의 말과 식의 말 사이의 사전입니다. 왼쪽 낱말은 점의 집합, 오른쪽 낱말은 아이디얼입니다. 대수적 집합은 근기 아이디얼로, 기약인 것은 소 아이디얼로, 점은 극대 아이디얼로 번역됩니다. 도형이 커지면 그 위에서 모두 $0$이 되는 식은 줄어들므로 순서는 거꾸로 됩니다.

기약과 소 아이디얼이 맞는 까닭은 곱이 $0$이라는 말을 두 가지로 읽을 수 있기 때문입니다. $fg$가 $W$에서 모두 $0$이라는 것은 $W$가 $f$의 영점과 $g$의 영점으로 덮인다는 것입니다. $W$가 나뉘지 않으면 둘 가운데 하나가 혼자서 $W$를 덮습니다. 이것이 $f$나 $g$가 $\operatorname{Van}(W)$에 든다는 말입니다.

(6)은 인수분해를 그림으로 본 것입니다. $f = g_1^{e_1} \cdots g_r^{e_r}$의 영점은 각 인수의 영점을 합친 것이고, 지수는 점의 집합에 자취를 남기지 않습니다. 그래서 점의 집합에서 되돌아오면 지수가 모두 $1$인 곱을 얻습니다.

## 증명

:::idea
(1)은 닫힌집합의 극소 원소를 소멸 아이디얼의 극대 원소로 바꾸어 찾는다. (2)와 (4)는 영점정리를 옮겨 적은 것이다. (5)는 $\operatorname{rad} I$가 극소 소 아이디얼의 교집합이라는 것에 $\mathbf{Z}$를 취하고, (6)은 $fP$ 위의 극소 소 아이디얼이 기약 인수가 생성하는 아이디얼임을 보인다.
:::

:::hint
(3)의 거꾸로 방향에서 $W \subseteq Z_1 \cup Z_2$이고 $W$가 어느 쪽에도 포함되지 않는다면, $\operatorname{Van}(Z_1)$과 $\operatorname{Van}(Z_2)$에서 $W$의 어떤 점에서 $0$이 아닌 다항식을 하나씩 찾아 곱해 보세요.
:::

:::proof
**1의 증명.** $\mathcal{S}$가 $k^n$의 닫힌집합으로 이루어진 공집합이 아닌 집합족이라 하자. $P$는 극대 조건을 가지므로([[hilbert-basis-theorem-for-the-maximal-condition|극대 조건에 대한 힐베르트 기저 정리]]의 (3)) 아이디얼의 집합 $\{\operatorname{Van}(W) : W \in \mathcal{S}\}$에 극대 원소 $\operatorname{Van}(W_0)$, $W_0 \in \mathcal{S}$가 있다([[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 정의). $W \in \mathcal{S}$이고 $W \subseteq W_0$이면 $\operatorname{Van}(W_0) \subseteq \operatorname{Van}(W)$이므로 둘은 같고, 대수적 집합은 소멸 아이디얼로 정해지므로([[vanishing-ideal|점집합의 소멸 아이디얼]]의 (3)) $W = W_0$이다. 따라서 $W_0$은 $\mathcal{S}$의 극소 원소이다. 부분집합에 대해서는 [[irreducible-components-of-a-space|위상공간의 기약 성분]]의 (1)이다. $V$가 대수적 집합이면 같은 항목의 (2)와 (3)에 의해 기약 성분은 유한 개이고 $V$에서 닫혀 있으며 합집합이 $V$이다. $V$에서 닫힌집합은 대수적 집합이다([[zariski-topology|자리스키 위상]]의 (1)).

**2의 증명.** $\operatorname{Van}(V)$는 근기 아이디얼이다([[radical-of-an-ideal|아이디얼의 근기]]의 (5)의 (i)). $V$가 대수적 집합이면 $\mathbf{Z}(\operatorname{Van}(V)) = V$이고(점집합의 소멸 아이디얼의 (3)), $I$가 근기 아이디얼이면 $\operatorname{Van}(\mathbf{Z}(I)) = \operatorname{rad} I = I$이다([[strong-nullstellensatz-over-an-arbitrary-field|임의의 체 위의 강한 영점정리]]의 (4)). 따라서 두 함수는 서로 역이다. 포함을 뒤집는 것은 [[algebraic-set|대수적 집합]]의 (1)과 점집합의 소멸 아이디얼의 (1)이다. $\mathbf{Z}(P) = \emptyset$이고, $I$가 진아이디얼이면 $\mathbf{Z}(I) \ne \emptyset$이다([[weak-nullstellensatz-over-an-arbitrary-field|임의의 체 위의 약한 영점정리]]의 (4)의 (i)).

**3의 증명.** $\operatorname{Van}(W)$가 진아이디얼인 것은 정확히 $W \ne \emptyset$일 때이다(점집합의 소멸 아이디얼의 (1)). 그러므로 $W \ne \emptyset$이라 하자.

$W$가 기약이고 $fg \in \operatorname{Van}(W)$라 하자. $a \in W$이면 $f(a)g(a) = 0$이므로 $W \subseteq \mathbf{Z}(f) \cup \mathbf{Z}(g)$이다. [[irreducible-topological-space|기약인 위상공간]]의 (2)에 의해 $W \subseteq \mathbf{Z}(f)$이거나 $W \subseteq \mathbf{Z}(g)$이고, 곧 $f \in \operatorname{Van}(W)$이거나 $g \in \operatorname{Van}(W)$이다.

거꾸로 $\operatorname{Van}(W)$가 소 아이디얼이라 하자. $Z_1$, $Z_2$가 닫힌집합이고 $W \not\subseteq Z_1$, $W \not\subseteq Z_2$라 하자. $\operatorname{Van}(Z_1) \subseteq \operatorname{Van}(W)$라면 $W \subseteq \mathbf{Z}(\operatorname{Van}(W)) \subseteq \mathbf{Z}(\operatorname{Van}(Z_1)) = Z_1$이 되므로, $\operatorname{Van}(W)$에 속하지 않는 $f \in \operatorname{Van}(Z_1)$이 있다. 마찬가지로 $\operatorname{Van}(W)$에 속하지 않는 $g \in \operatorname{Van}(Z_2)$가 있다. $fg \notin \operatorname{Van}(W)$이고 $fg$는 $Z_1 \cup Z_2$에서 $0$이므로 $W \not\subseteq Z_1 \cup Z_2$이다. 기약인 위상공간의 (2)에 의해 $W$는 기약이다.

$k$가 대수적으로 닫혀 있으면 $\operatorname{Van}(\mathbf{Z}(I)) = \operatorname{rad} I$이므로 둘째 문장이 나온다. 소 아이디얼은 근기 아이디얼이므로(아이디얼의 근기의 (4)) 마지막 문장은 (2)와 첫 문장에서 나온다.

**4의 증명.** $P$의 극대 아이디얼은 정확히 $a \in k^n$에 대한 $(X_1 - a_1)P + \cdots + (X_n - a_n)P$이고(임의의 체 위의 약한 영점정리의 (4)의 (ii)), 이것은 $\operatorname{Van}(\{a\})$이다(점집합의 소멸 아이디얼의 (4)). 한 점 집합은 대수적 집합이므로 (2)의 전단사에서 $\{a\}$와 $\operatorname{Van}(\{a\})$가 짝이다.

**5의 증명.** $I$ 위의 극소 소 아이디얼은 하나 이상 유한 개이다([[minimal-prime-ideals|극소 소 아이디얼]]의 (2)). 이들을 겹치지 않게 $Q_1, \dots, Q_r$이라 하면 $\operatorname{rad} I = Q_1 \cap \cdots \cap Q_r$이다(그 항목의 (3)). 아이디얼의 근기의 (5)의 (ii)와 대수적 집합의 (5)에 의해
$$
\begin{aligned}
\mathbf{Z}(I) &= \mathbf{Z}(\operatorname{rad} I) \\
&= \mathbf{Z}(Q_1) \cup \cdots \cup \mathbf{Z}(Q_r)
\end{aligned}
$$
이다. (3)에 의해 $\mathbf{Z}(Q_i)$는 기약인 닫힌집합이다. $\mathbf{Z}(Q_i) \subseteq \mathbf{Z}(Q_j)$이면 (2)에 의해 $Q_j \subseteq Q_i$이고, $Q_i$가 극소이므로 $Q_i = Q_j$, 곧 $i = j$이다. 위상공간의 기약 성분의 (3)에 의해 $\mathbf{Z}(Q_1), \dots, \mathbf{Z}(Q_r)$이 $\mathbf{Z}(I)$의 기약 성분 전체이다.

**6의 증명.** $P$는 [[unique-factorization-domain|유일 인수분해 정역]]이고 그 가역원은 정확히 $0$이 아닌 상수 다항식이다([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1), (5)). $f$는 $0$도 가역원도 아니므로 [[factorization-into-irreducibles|기약원 분해]]를 갖고, 기약원은 소원이므로([[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (2)) $f$를 나누는 기약원은 분해에 나오는 어느 하나를 나누어 그것과 연관원이다. 분해에 나오는 것 가운데 서로 연관원인 것을 하나만 남겨 $g_1, \dots, g_r$을 얻는다.

$g_iP$는 소 아이디얼이고(정역의 나누어떨어짐과 기약원의 (7)) $f \in g_iP$이다. $Q$가 $f \in Q$인 소 아이디얼이면 $f$의 분해에 나오는 기약원 가운데 $Q$에 속하는 것이 있고, 그것은 어떤 $g_i$와 연관원이므로 $g_iP \subseteq Q$이다. $g_iP \subseteq g_jP$이면 $g_j \mid g_i$이고 둘 다 기약원이므로 연관원, 곧 $i = j$이다. 따라서 $fP$ 위의 극소 소 아이디얼은 정확히 서로 다른 $g_1P, \dots, g_rP$이고, (5)에 의해 (i)이 성립한다.

(ii) 임의의 체 위의 강한 영점정리의 (4)와 극소 소 아이디얼의 (3)에 의해
$$
\begin{aligned}
&\operatorname{Van}(\mathbf{Z}(f)) = \operatorname{rad} fP \\
&\quad = g_1P \cap \cdots \cap g_rP
\end{aligned}
$$
이다. 이 교집합은 $g_1 \cdots g_r$을 품는다. 거꾸로 $h$가 교집합의 원소이고 $1 \le i < r$일 때 $h = g_1 \cdots g_i h'$이라 하자. 소원 $g_{i+1}$은 $h$를 나누고, 그것과 연관원이 아닌 기약원 $g_1, \dots, g_i$를 나누지 않으므로 $h'$을 나눈다. $i = 1$에서 시작해 이것을 되풀이하면 $g_1 \cdots g_r \mid h$이다. $f$가 기약원이면 $r = 1$이고 $g_1$은 $f$와 연관원이다.

**7의 증명.** $k$가 무한집합이거나 $n = 0$이면 $\operatorname{Van}(k^n) = \{0\}$이고(점집합의 소멸 아이디얼의 (5)), $P$가 정역이므로 이것은 소 아이디얼이다(극대 아이디얼과 소 아이디얼의 (6)). (3)에 의해 $k^n$은 기약이다. $k$가 유한집합이고 $n \ge 1$이면 $k^n$의 모든 부분집합이 열려 있고(자리스키 위상의 (6)) 서로 다른 두 점이 있으므로, 만나지 않는 두 한 점 집합 때문에 기약이 아니다(기약인 위상공간의 (1)).
:::

## 예시와 반례

:::example[두 직선과 겹친 인수]
$k$가 대수적으로 닫힌 체이고 $f = X^2Y \in k[X, Y]$이면 기약 인수는 연관원을 빼고 $X$와 $Y$입니다. $\mathbf{Z}(f)$의 기약 성분은 두 직선 $\mathbf{Z}(X)$와 $\mathbf{Z}(Y)$이고 $\operatorname{Van}(\mathbf{Z}(f)) = XY P$입니다. $X^2Y$와 $XY$는 영점이 같습니다.
:::

:::example[포물선과 점 하나]
$k$가 대수적으로 닫힌 체일 때 $P = k[X, Y]$에서 $I$를 $(Y - X^2)X$와 $(Y - X^2)(Y - 1)$로 생성한 아이디얼이라 합시다. $(a, b) \in \mathbf{Z}(I)$인 것은 $b = a^2$이거나 $a = 0$, $b = 1$일 때입니다. $\mathbf{Z}(I)$는 포물선과 그 밖의 점 $(0, 1)$의 합집합입니다. $Y - X^2$은 $Y$에 대하여 $1$차이고 $Y$의 계수가 $1$이므로 기약원입니다. (6)에 의해 포물선은 기약이고, 한 점 집합도 기약입니다. 두 부분은 서로 포함하지 않으므로 기약 성분은 이 둘입니다.
:::

:::counterexample[실수 위에서 두 점이 되는 기약 다항식]
$k = \mathbb{R}$이고 $f = Y^2 + X^2(X - 1)^2$이라 합시다. $f$는 $\mathbb{R}[X, Y]$에서 기약입니다. $Y$의 다항식으로 보면 모닉인 이차식이므로 인수로 나뉜다면 $(Y - p)(Y + p)$, $p \in \mathbb{R}[X]$ 꼴이고 $-p^2 = X^2(X - 1)^2$이어야 하는데, 양쪽의 최고차항의 계수의 부호가 다릅니다. 그러나 $\mathbf{Z}(f)$는 두 점 $(0, 0)$, $(1, 0)$이므로 기약이 아닙니다. (6)에서 $k$가 대수적으로 닫혀 있다는 가정을 뺄 수 없습니다.
:::

:::counterexample[근기 아이디얼이 아닌 것]
$P = k[X]$에서 $X^2P$와 $XP$는 서로 다른 아이디얼이지만 $\mathbf{Z}$가 같습니다. $X^2P$는 소 아이디얼이 아니지만 $\mathbf{Z}(X^2)$은 기약입니다. (3)의 둘째 문장에서 $\operatorname{rad} I$를 $I$로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[대수적으로 닫힌 체 k 에서 k¹ 의 기약인 대수적 집합은 무엇인가?]
$k^1$ 전체와 한 점 집합입니다. $k[X_1]$의 소 아이디얼은 $\{0\}$과 $(X_1 - a)P$이고 차례로 이 둘에 대응합니다.
:::

:::check[I = P 이면 (5)는 왜 제외하는가?]
$\mathbf{Z}(P) = \emptyset$에는 기약 성분이 없고, $P$를 포함하는 소 아이디얼도 없습니다. 극소 소 아이디얼은 진아이디얼 위에서만 정했으므로 따로 뺐습니다.
:::
