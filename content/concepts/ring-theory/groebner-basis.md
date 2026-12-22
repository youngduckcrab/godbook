---
title: 그뢰브너 기저
title_en: Gröbner Bases
aliases: [Gröbner basis, Groebner basis, 그뢰브너 바시스]
kind: definition
field: ring-theory
msc: ["13P10"]
level: undergrad
summary: 아이디얼 I 의 영이 아닌 원소의 유한 열 가운데, I 의 영이 아닌 모든 원소의 선두 지수가 열에 있는 어떤 다항식의 선두 지수 위에 있는 것을 I 의 그뢰브너 기저라 한다. 이것이 I 를 생성하고, 그것으로 나눈 나머지가 표준꼴과 같으며, 모든 아이디얼에 있다는 것을 증명한다.
requires: [set, subset, finite-set, field, ideal, ideal-generated-by-finitely-many-elements, polynomial-ring, degree-of-a-polynomial, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, dickson-lemma, upward-closed-sets-of-exponents, monomial-order, standard-monomial-orders, leading-exponent, multivariate-division, normal-form-modulo-an-ideal]
sources:
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.2 Gröbner basis, One-variable case, Example 2.12 (p.26)와 p.28–29 의 이어지는 설명; Gröbner basis, Definition 2.15 (p.28); Multivariate polynomial division, Proposition 2.16 (pp.29–30); Buchberger's Algorithm, 비고 2 (p.33)"
    checked: original
    note: "출처는 I 를 생성하고 I 의 원소마다 선두항이 그 선두항을 나누는 원소가 있는 집합을 그뢰브너 기저라 한다. 이 항목은 생성한다는 조건을 정의에 넣지 않고 (1)에서 증명한다. Proposition 2.16 은 나머지가 열의 순서에 따라 변하지 않는다는 것과, 아이디얼에 속하는 다항식의 나머지가 0 이라는 것이고, (3)에 있다. Example 2.12 는 한 변수에서 x³ − x² + 3x − 3 과 x² − 3x + 2 가 생성하는 아이디얼을 다루며, 이 둘은 그뢰브너 기저가 아니고 최대공약수 x − 1 하나로 이루어진 집합은 그뢰브너 기저라고 적는다(p.29). 앞의 것은 반례 '생성하지만 그뢰브너 기저가 아닌 열'과 같은 발상이고, 뒤의 것은 n = 1 인 경우를 묻는 확인 질문과 이어진다. 비고 2 는 그뢰브너 기저의 꼴이 단항식 순서에 크게 달라진다고 적는다."
  - ref: bigatti-et-al-solving-polynomial-systems
    loc: "1.1 Term Ordering and Gröbner Bases, Example 1.11, Definition 1.12, Lemma 1.13 (p.8); 1.2 Polynomial Division and Polynomial Reduction, Theorem 1.15 뒤의 문단 (p.10); 1.3 Buchberger's Algorithm, Proposition 1.20 (p.13)"
    checked: original
    note: "출처는 I 의 유한 부분집합 G 의 선두 단항식들이 생성하는 아이디얼이 LT(I) 와 같을 때 G 를 그뢰브너 기저라 한다. (2)의 (ii)가 이것을 지수의 말로 적은 것이다. Lemma 1.13 은 (1)이고, 선두항을 하나씩 지우며 끝남을 무한 내림 열로 보인다. Proposition 1.20 은 나눗셈의 나머지가 늘 0 이라는 것, 나머지가 0 인 나눗셈이 있다는 것과의 동치이고 (2)의 (iii)에 가깝다. Example 1.11 은 x² + y², xy 가 생성하는 아이디얼에 y³ 이 속한다는 예로, 반례 '생성하지만 그뢰브너 기저가 아닌 열'과 같은 발상이다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "6.3.2 The case of arbitrary ideals, Definition 6.3.5 (e)와 그 뒤의 문단 (p.498), Example 6.3.9 (p.500), Definition 6.3.11 (p.502), Theorem 6.3.13 (pp.502–503); 6.3.3 Monomial orders, Example 6.3.17 (p.505)"
    checked: original
    note: "출처는 모든 다항식의 나머지가 하나뿐인 열을 그뢰브너 기저라 하고, 그것이 I 를 생성하면 I 의 그뢰브너 기저라 한다. 여기서 나머지는 번호의 차례를 정하지 않고 아무 차례로나 줄여서 얻는 것이다. 열에 같은 다항식이 두 번 나와도 된다고 적는다. Theorem 6.3.13 은 체 위에서 모든 아이디얼에 그뢰브너 기저가 있다는 진술이고, 증명은 다른 책을 가리킨다. Example 6.3.17 은 차수 사전식 순서의 그뢰브너 기저가 사전식 순서에서는 그뢰브너 기저가 아닌 예이다. 반례 '다른 순서에서 본 그뢰브너 기저'가 같은 발상이다. Example 6.3.9 는 xy + 1, y + 1 이 그뢰브너 기저가 아니라는 것을 S-다항식으로 확인한다. 반례 '생성하지만 그뢰브너 기저가 아닌 열'과 같은 종류의 예이다."
  - ref: guo-et-al-groebner-lean
    loc: "3.3 Gröbner Basis, Definition 7, Theorem 2, Theorem 3 (p.7), Propositions 4–6, Theorem 7 (p.8)"
    checked: original
    note: "출처의 그뢰브너 기저는 유한하지 않아도 되는 부분집합이고, Theorem 2 가 변수가 유한 개일 때 유한한 것이 있다고 진술한다. Theorem 3 은 나머지가 0 인 것과 I 에 속하는 것이 같다는 것, Proposition 4 는 I 를 생성한다는 것, Proposition 5 는 I 를 생성하면서 I 의 영이 아닌 원소마다 그 선두 단항식을 나누는 선두 단항식을 갖는 원소가 있다는 것과의 동치, Proposition 6 은 I 의 모든 원소의 나머지가 0 이라는 것과의 동치, Theorem 7 은 나머지의 유일성이다."
  - ref: li-groebner-solvable-polynomial-algebras
    loc: "1.3 The Noetherianess, Theorem 1.3.2 (p.16)"
    checked: original
    note: "출처는 0 이 아닌 왼쪽 아이디얼에서 선두 단항식이 나눗셈으로 극소인 원소들을 모아 유한한 왼쪽 그뢰브너 기저를 얻는다. 유한성은 딕슨 보조정리에서 나온다. (4)의 증명이 같은 생각이고, 극소인 선두 지수마다 원소를 식으로 정한다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수, $F$는 [[field|체]]이고 $P = F[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이다. $\mathbb{Z}_{\ge 0}^n$ 위의 [[monomial-order|단항식 순서]] $\preceq$를 하나 정해 두고, $\operatorname{lead}$와 $\operatorname{lc}$는 이 순서에 관한 [[leading-exponent|선두 지수와 선두계수]]의 것으로 한다. 성분별 순서 $\le$는 [[exponent-vectors|지수 벡터]]의 것이고, 나머지 $\operatorname{rem}_G(f)$는 [[multivariate-division|여러 다항식으로 나누는 나눗셈]]의 것이며, $\operatorname{Lead}(I)$와 표준꼴 $\operatorname{nf}_I(f)$는 [[normal-form-modulo-an-ideal|아이디얼에 대한 표준꼴]]의 것이다.

$I$가 $P$의 [[ideal|아이디얼]]이라 하자. $P$의 원소의 길이 $s \ge 0$인 열 $G = (g_1, \dots, g_s)$가 ($\preceq$에 관한) $I$의 **그뢰브너 기저**(Gröbner basis)인 것은 정확히 다음 두 조건이 모두 성립할 때이다.

- 모든 $i$에서 $g_i \in I$이고 $g_i \ne 0$이다.
- $f \in I$이고 $f \ne 0$이면 $\operatorname{lead}(g_i) \le \operatorname{lead}(f)$인 $i$가 있다.

여기서 "기저"는 벡터공간의 기저라는 뜻이 아니다. 그뢰브너 기저인지는 $\preceq$에 따라 다르다. 다음이 성립한다. 아래에서 $I$는 $P$의 아이디얼이고 $G = (g_1, \dots, g_s)$이다.

1. (생성) $G$가 $I$의 그뢰브너 기저이면 $I = g_1P + \cdots + g_sP$이다. 오른쪽은 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]이다.
2. (같은 조건) 모든 $i$에서 $g_i \in I$이고 $g_i \ne 0$이라 하자. 다음 다섯 조건은 서로 동치이다.
   - (i) $G$는 $I$의 그뢰브너 기저이다.
   - (ii) $\operatorname{Lead}(I)$는 $\operatorname{lead}(g_i) \le \beta$인 $i$가 있는 $\beta$ 전체의 집합이다.
   - (iii) 모든 $f \in I$에서 $\operatorname{rem}_G(f) = 0$이다.
   - (iv) 모든 $f \in P$에서 $\operatorname{rem}_G(f) = \operatorname{nf}_I(f)$이다.
   - (v) $\operatorname{Min}(\operatorname{Lead}(I))$의 모든 원소가 $\operatorname{lead}(g_1), \dots, \operatorname{lead}(g_s)$ 가운데 있다. $\operatorname{Min}$은 [[dickson-lemma|딕슨 보조정리]]의 극소 원소의 집합이다.
3. (나머지로 판정하기) $G$가 $I$의 그뢰브너 기저이고 $f, h \in P$라 하자. $f \in I$인 것은 정확히 $\operatorname{rem}_G(f) = 0$일 때이고, $f - h \in I$인 것은 정확히 $\operatorname{rem}_G(f) = \operatorname{rem}_G(h)$일 때이다. $G'$도 $I$의 그뢰브너 기저이면 모든 $f \in P$에서 $\operatorname{rem}_G(f) = \operatorname{rem}_{G'}(f)$이다.
4. (존재) 모든 아이디얼 $I$에 그뢰브너 기저가 있다. 더 자세히, $\operatorname{Min}(\operatorname{Lead}(I))$는 유한집합이고, 그 원소를 빠짐없이 늘어놓은 열 $\mu^{(1)}, \dots, \mu^{(s)}$에 대하여 $i$번째 항이 $X^{\mu^{(i)}} - \operatorname{nf}_I(X^{\mu^{(i)}})$인 열은 $I$의 그뢰브너 기저이다.
5. (열을 바꾸기) $G$가 $I$의 그뢰브너 기저이고 $G' = (g_1', \dots, g_t')$은 $I$의 영이 아닌 원소의 열이며, 모든 $i \in \{1, \dots, s\}$마다 $\operatorname{lead}(g_j') \le \operatorname{lead}(g_i)$인 $j \in \{1, \dots, t\}$가 있다고 하자. 그러면 $G'$도 $I$의 그뢰브너 기저이다. 특히 열의 차례를 바꾸거나, 항에 $0$이 아닌 상수를 곱하거나, $I$의 영이 아닌 원소를 덧붙여도 그뢰브너 기저이다. $i \ne j$이고 $\operatorname{lead}(g_i) \le \operatorname{lead}(g_j)$일 때 $g_j$를 열에서 빼도 그뢰브너 기저이다.
6. (작은 경우)
   - (i) 빈 열이 $I$의 그뢰브너 기저인 것은 정확히 $I = \{0\}$일 때이다. $\{0\}$의 그뢰브너 기저는 빈 열뿐이다.
   - (ii) $P$의 영이 아닌 원소의 열이 아이디얼 $P$의 그뢰브너 기저인 것은 정확히 $0$이 아닌 상수 다항식이 열에 있을 때이다.
   - (iii) $g \ne 0$이면 길이 $1$인 열 $(g)$는 주 아이디얼 $gP$의 그뢰브너 기저이다.
:::

:::english
Let $n \ge 0$ be an integer, $F$ a field and $P = F[X_1, \dots, X_n]$ the polynomial ring in several variables. Fix a monomial order $\preceq$ on $\mathbb{Z}_{\ge 0}^n$; $\operatorname{lead}$ and $\operatorname{lc}$ are the leading exponent and the leading coefficient with respect to this order. The componentwise order $\le$ is that of the entry on exponent vectors, the remainder $\operatorname{rem}_G(f)$ is that of the entry on division by several polynomials, and $\operatorname{Lead}(I)$ and the normal form $\operatorname{nf}_I(f)$ are those of the entry on normal forms modulo an ideal.

Let $I$ be an ideal of $P$. A sequence $G = (g_1, \dots, g_s)$ of length $s \ge 0$ of elements of $P$ is a **Gröbner basis** of $I$ (with respect to $\preceq$) if and only if both of the following conditions hold.

- $g_i \in I$ and $g_i \ne 0$ for every $i$.
- If $f \in I$ and $f \ne 0$, then there is an $i$ with $\operatorname{lead}(g_i) \le \operatorname{lead}(f)$.

Here "basis" does not mean a basis of a vector space. Whether a sequence is a Gröbner basis depends on $\preceq$. The following hold. Below, $I$ is an ideal of $P$ and $G = (g_1, \dots, g_s)$.

1. (Generation) If $G$ is a Gröbner basis of $I$, then $I = g_1P + \cdots + g_sP$. The right-hand side is the ideal generated by finitely many elements.
2. (Equivalent conditions) Suppose that $g_i \in I$ and $g_i \ne 0$ for every $i$. The following five conditions are equivalent.
   - (i) $G$ is a Gröbner basis of $I$.
   - (ii) $\operatorname{Lead}(I)$ is the set of all $\beta$ for which there is an $i$ with $\operatorname{lead}(g_i) \le \beta$.
   - (iii) $\operatorname{rem}_G(f) = 0$ for every $f \in I$.
   - (iv) $\operatorname{rem}_G(f) = \operatorname{nf}_I(f)$ for every $f \in P$.
   - (v) Every element of $\operatorname{Min}(\operatorname{Lead}(I))$ occurs among $\operatorname{lead}(g_1), \dots, \operatorname{lead}(g_s)$. Here $\operatorname{Min}$ is the set of minimal elements of Dickson's lemma.
3. (Deciding by remainders) Let $G$ be a Gröbner basis of $I$ and $f, h \in P$. Then $f \in I$ if and only if $\operatorname{rem}_G(f) = 0$, and $f - h \in I$ if and only if $\operatorname{rem}_G(f) = \operatorname{rem}_G(h)$. If $G'$ is also a Gröbner basis of $I$, then $\operatorname{rem}_G(f) = \operatorname{rem}_{G'}(f)$ for every $f \in P$.
4. (Existence) Every ideal $I$ has a Gröbner basis. More precisely, $\operatorname{Min}(\operatorname{Lead}(I))$ is a finite set, and if $\mu^{(1)}, \dots, \mu^{(s)}$ is a sequence listing all its elements, then the sequence whose $i$-th term is $X^{\mu^{(i)}} - \operatorname{nf}_I(X^{\mu^{(i)}})$ is a Gröbner basis of $I$.
5. (Changing the sequence) Let $G$ be a Gröbner basis of $I$ and let $G' = (g_1', \dots, g_t')$ be a sequence of nonzero elements of $I$ such that for every $i \in \{1, \dots, s\}$ there is a $j \in \{1, \dots, t\}$ with $\operatorname{lead}(g_j') \le \operatorname{lead}(g_i)$. Then $G'$ is also a Gröbner basis of $I$. In particular, the sequence remains a Gröbner basis if its terms are permuted, if terms are multiplied by nonzero constants, or if nonzero elements of $I$ are appended. If $i \ne j$ and $\operatorname{lead}(g_i) \le \operatorname{lead}(g_j)$, it also remains a Gröbner basis when $g_j$ is removed from the sequence.
6. (Small cases)
   - (i) The empty sequence is a Gröbner basis of $I$ if and only if $I = \{0\}$. The only Gröbner basis of $\{0\}$ is the empty sequence.
   - (ii) A sequence of nonzero elements of $P$ is a Gröbner basis of the ideal $P$ if and only if a nonzero constant polynomial occurs in it.
   - (iii) If $g \ne 0$, then the sequence $(g)$ of length $1$ is a Gröbner basis of the principal ideal $gP$.
:::

## 직관

아이디얼을 생성하는 다항식 몇 개로 나눗셈을 하면 두 가지 불편한 일이 생깁니다. 아이디얼에 속하는 다항식인데도 나머지가 $0$이 아닐 수 있고, 나누는 차례에 따라 나머지가 달라질 수 있습니다. 까닭은 하나입니다. 생성원들을 섞어 만든 다항식의 선두항이 어느 생성원으로도 지워지지 않는 경우가 있기 때문입니다.

그뢰브너 기저는 이런 일이 없는 열입니다. 아이디얼의 어떤 원소가 오더라도 그 선두항을 지울 수 있는 $g_i$가 열에 있습니다. 그러면 아이디얼의 원소는 선두항을 지워도 여전히 아이디얼의 원소이므로 끝까지 지워지고, 나머지는 $0$입니다. 나머지가 표준꼴과 같아지므로 차례와도 관계가 없습니다.

벡터공간의 기저와는 다릅니다. 필요 없는 원소가 들어 있어도 되고, 같은 원소가 두 번 있어도 됩니다. 그래서 영이 아닌 아이디얼에는 그뢰브너 기저가 여러 개 있습니다.

그런 열이 유한하게 있다는 것이 (4)입니다. 선두 지수의 집합 $\operatorname{Lead}(I)$가 아무리 커도 그 극소 원소는 유한 개이므로, 극소 원소마다 그것을 선두 지수로 갖는 $I$의 원소를 하나씩 준비하면 됩니다.

## 증명

:::idea
나머지의 받침은 어느 $\operatorname{lead}(g_i)$의 위에도 있지 않다. (ii)가 성립하면 이것은 나머지의 받침이 $\operatorname{Lead}(I)$와 만나지 않는다는 뜻이고, 표준꼴의 유일성에 의해 나머지는 표준꼴이다. 존재는 딕슨 보조정리에서 나온다.
:::

:::hint
(iii)에서 (i)로 갈 때는 영이 아닌 $f \in I$의 나머지가 $0$이면 $\operatorname{lead}(f)$가 어디에 속하는지 [[multivariate-division|여러 다항식으로 나누는 나눗셈]]의 (3)에서 찾으세요.
:::

:::hint
(4)에서 극소 원소마다 $I$의 원소를 고를 필요가 없습니다. [[normal-form-modulo-an-ideal|아이디얼에 대한 표준꼴]]의 (7)이 식을 하나 줍니다.
:::

:::proof
“나눗셈 (3)”처럼 쓴 것은 [[multivariate-division|여러 다항식으로 나누는 나눗셈]]의 번호이고, “표준꼴 (2)”처럼 쓴 것은 [[normal-form-modulo-an-ideal|아이디얼에 대한 표준꼴]]의 번호이다. $\lambda_i = \operatorname{lead}(g_i)$로 쓴다. 나눗셈의 $\Delta_0$은 $\lambda_i \le \beta$인 $i$가 없는 $\beta$ 전체의 집합이다.

**2의 증명.** (i) ⇒ (ii). $\lambda_i \in \operatorname{Lead}(I)$이고 표준꼴 (1)의 (i)에 의해 $\operatorname{Lead}(I)$는 위로 닫혀 있으므로 $\lambda_i \le \beta$이면 $\beta \in \operatorname{Lead}(I)$이다. 거꾸로 $\beta \in \operatorname{Lead}(I)$이면 $\beta = \operatorname{lead}(f)$인 영이 아닌 $f \in I$가 있고, 정의에 의해 $\lambda_i \le \beta$인 $i$가 있다.

(ii) ⇒ (iv). $f \in P$이고 $r = \operatorname{rem}_G(f)$라 하자. 나눗셈 (5)의 (ii)와 $g_i \in I$에 의해 $f - r \in I$이다. $\operatorname{supp} r \subseteq \Delta_0$이고 (ii)에 의해 $\Delta_0 \cap \operatorname{Lead}(I) = \emptyset$이다. 표준꼴 (2)의 유일성에 의해 $r = \operatorname{nf}_I(f)$이다.

(iv) ⇒ (iii). $f \in I$이면 표준꼴 (4)에 의해 $\operatorname{nf}_I(f) = 0$이다.

(iii) ⇒ (i). $f \in I$, $f \ne 0$이라 하자. $\operatorname{rem}_G(f) = 0$이므로 나눗셈 (3)의 마지막 문장에 의해 $\lambda_i \le \operatorname{lead}(f)$인 $i$가 있다.

(ii) ⇒ (v). $\mu \in \operatorname{Min}(\operatorname{Lead}(I))$이면 $\lambda_i \le \mu$인 $i$가 있다. $\lambda_i \in \operatorname{Lead}(I)$이고 $\mu$가 극소이므로 $\lambda_i = \mu$이다.

(v) ⇒ (i). $f \in I$, $f \ne 0$이면 [[dickson-lemma|딕슨 보조정리]]의 (1)에 의해 $\mu \le \operatorname{lead}(f)$인 $\mu \in \operatorname{Min}(\operatorname{Lead}(I))$가 있고, $\mu = \lambda_i$인 $i$가 있다.

**1의 증명.** $g_i \in I$이므로 $g_1P + \cdots + g_sP \subseteq I$이다. $f \in I$이면 (2)의 (iii)에 의해 $\operatorname{rem}_G(f) = 0$이고, 나눗셈 (5)의 (ii)에 의해 $f \in g_1P + \cdots + g_sP$이다.

**3의 증명.** (2)의 (iv)에 의해 $\operatorname{rem}_G(f) = \operatorname{nf}_I(f) = \operatorname{rem}_{G'}(f)$이다. 앞의 두 문장은 표준꼴 (4)이다.

**4의 증명.** [[dickson-lemma|딕슨 보조정리]]의 (2)에 의해 $\operatorname{Min}(\operatorname{Lead}(I))$는 [[finite-set|유한집합]]이므로 그 원소를 빠짐없이 늘어놓은 열이 있다. 표준꼴 (7)에 의해 $i$번째 항은 $I$의 영이 아닌 원소이고 그 선두 지수는 $\mu^{(i)}$이다. 따라서 (2)의 (v)가 성립한다.

**5의 증명.** $f \in I$, $f \ne 0$이면 $\lambda_i \le \operatorname{lead}(f)$인 $i$가 있고, $\operatorname{lead}(g_j') \le \lambda_i$인 $j$가 있다. $\le$는 추이적이므로 $\operatorname{lead}(g_j') \le \operatorname{lead}(f)$이다. 특별한 경우들은 이 가정을 만족한다. $0$이 아닌 상수를 곱해도 선두 지수는 그대로이고([[leading-exponent|선두 지수와 선두계수]]의 (4)), $g_j$를 뺀 열에서는 $g_j$에 대해 $g_i$를 쓴다.

**6의 증명.** (i) 빈 열은 첫 조건을 만족하고, 둘째 조건은 $I$에 영이 아닌 원소가 없다는 뜻이 된다. $I = \{0\}$이면 첫 조건을 만족하는 열은 빈 열뿐이다. (ii) $1 \in P$이고 $\operatorname{lead}(1) = \mathbf{0}$이다. 열이 $P$의 그뢰브너 기저이면 $\lambda_i \le \mathbf{0}$, 곧 $\lambda_i = \mathbf{0}$인 $i$가 있고, 선두 지수와 선두계수의 (1)에 의해 $g_i$는 $0$이 아닌 상수 다항식이다. 거꾸로 $\lambda_i = \mathbf{0}$이면 모든 $\beta$에서 $\lambda_i \le \beta$이다. (iii) $gP$의 영이 아닌 원소 $f$에서 표준꼴 (1)의 (iii)에 의해 $\operatorname{lead}(g) \le \operatorname{lead}(f)$이다.
:::

## 예시와 반례

:::example[받침을 비교해 확인한 그뢰브너 기저]
$P = \mathbb{Q}[X, Y]$에 [[standard-monomial-orders|차수 사전식 순서]]를 주고
$$
\begin{aligned}
&g_1 = XY - 1, \quad g_2 = X^2 + Y, \\
&g_3 = Y^2 + X, \\
&I = g_1P + g_2P
\end{aligned}
$$
라 합시다. $g_3 = Yg_2 - Xg_1$이므로 $g_3 \in I$입니다. $(g_1, g_2, g_3)$이 $I$의 그뢰브너 기저임을 (2)의 (iii)으로 확인합니다.

선두 지수는 $(1, 1)$, $(2, 0)$, $(0, 2)$이고, 이 가운데 어느 것의 위에도 있지 않은 지수는 $(0, 0)$, $(1, 0)$, $(0, 1)$뿐입니다. $f \in I$의 나머지 $r$은 $r = a + bX + cY$ 꼴이고, $f - r \in I$이므로 $r \in I$입니다. 한 변수의 [[polynomial-ring|다항식환]] $\mathbb{Q}[T]$로 가는, $X$에 $T$를, $Y$에 $-T^2$을 넣는 준동형([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (4))을 생각합니다. 이것은 $g_1$을 $-(T^3 + 1)$로, $g_2$를 $0$으로 보내므로 $I$의 원소를 모두 $T^3 + 1$의 배수로 보냅니다. $r$의 상은 $a + bT - cT^2$입니다. 이것이 $T^3 + 1$의 배수이면서 $0$이거나 [[degree-of-a-polynomial|차수]]가 $2$ 이하이므로 $0$이고, $a = b = c = 0$입니다. 따라서 $r = 0$입니다.
:::

:::counterexample[생성하지만 그뢰브너 기저가 아닌 열]
앞의 예에서 $(g_1, g_2)$는 $I$를 생성하지만 $I$의 그뢰브너 기저가 아닙니다. $g_3 = Y^2 + X \in I$의 선두 지수 $(0, 2)$는 $(1, 1)$과 $(2, 0)$ 어느 쪽의 위에도 있지 않습니다. (1)의 역은 성립하지 않습니다.
:::

:::counterexample[다른 순서에서 본 그뢰브너 기저]
같은 $I$에서 $(g_1, g_2, g_3)$을 사전식 순서로 보면 선두 지수는 $(1, 1)$, $(2, 0)$, $(1, 0)$입니다. $g_3 = X + Y^2$의 선두항이 $X$로 바뀌기 때문입니다. 그런데
$$
Yg_3 - g_1 = Y^3 + 1
$$
이 $I$에 속하고 그 선두 지수 $(0, 3)$은 세 지수 어느 것의 위에도 있지 않습니다. 따라서 $(g_1, g_2, g_3)$은 사전식 순서에 관한 $I$의 그뢰브너 기저가 아닙니다.
:::

## 확인 질문

:::check[$G$가 $I$의 그뢰브너 기저이고 $f \in I$이면, $G$의 차례를 바꾼 열로 $f$를 나눈 몫도 같은가?]
나머지는 (3)에 의해 $0$으로 같지만 몫은 다를 수 있습니다. 예컨대 $(X, X + Y)$는 차수 사전식 순서에서 $XP + (X + Y)P$의 그뢰브너 기저가 아니지만 $Y$를 덧붙인 $(X, X + Y, Y)$는 그뢰브너 기저입니다. $f = X$를 이 열로 나누면 첫째 다항식 $X$를 써서 몫이 $1$, $0$, $0$입니다. $X + Y$를 맨 앞에 둔 열로 나누면 $X + Y$의 몫이 $1$이고 $Y$의 몫이 $-1$입니다.
:::

:::check[$n = 1$이고 $I \ne \{0\}$이면 $I$의 그뢰브너 기저는 어떤 열인가?]
$I$의 영이 아닌 원소의 열로서, $I$의 영이 아닌 원소 가운데 선두 지수가 가장 작은 것이 들어 있는 열입니다. $n = 1$이면 $\operatorname{Min}(\operatorname{Lead}(I))$의 원소는 하나이므로 (2)의 (v)에서 나옵니다. (1)에 의해 이런 원소 하나가 $I$를 생성합니다.
:::
