---
title: 터트 다항식
title_en: The Tutte Polynomial
aliases: [터트 다항식, 매트로이드의 터트 다항식, Tutte polynomial]
kind: definition
field: combinatorics
msc: ["05B35", "05C31"]
level: undergrad
summary: 바탕 집합의 부분집합마다 모자란 랭크와 남는 원소의 개수를 두 변수의 지수로 적어 더한 정수 계수 다항식이 터트 다항식이다. 쌍대로 바꾸면 두 변수가 자리를 바꾸고 직합은 곱이 된다. 몇 군데의 값이 기저, 독립집합, 기저를 품는 부분집합의 개수이고, 특성다항식도 이 다항식에 대입해서 얻는다.
requires: [matroid, bases-of-a-matroid, rank-function-of-a-matroid, dual-matroid, direct-sum-of-matroids, characteristic-polynomial-of-a-matroid, polynomial-ring-in-several-variables, substitution-in-several-variables, polynomial-ring, finite-products-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, set-operations, finite-set, prime-number, well-ordering-principle, number-of-functions, graphic-matroid]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.6.1 식 (25), p.119; Proposition 7.6.2, p.120; 7.7.1 General evaluations, p.122"
    checked: original
    note: "식 (25)가 여기의 정의이다. Proposition 7.6.2 가 (1), (2)이고, p.122 의 목록에 (3)의 값들과 (4)의 식이 있다. 이 책은 이 사실들을 증명 없이 적거나 점화식에서 얻을 수 있다고 하고, 여기서는 정의에서 바로 증명한다."
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "7.1 Definition 7.3, Proposition 7.4 와 그 뒤, p.27"
    checked: original
    note: "변수를 1 씩 옮기기 전의 다항식을 먼저 정하고 거기서 터트 다항식을 얻는다. 같은 식이다. (4)의 식도 이 쪽에 있고, 여기와 달리 점화식의 성질로 설명한다. 쌍대의 식((1))도 같은 쪽에 있다. Proposition 7.4 에 적힌 원소가 하나인 두 매트로이드의 값은 예시 '원소가 하나인 두 매트로이드'와 같다."
  - ref: ardila-geometry-of-geometries
    loc: "3 The Tutte polynomial, 식 (3.1) p.5, 쌍대와 특성다항식 p.6"
    checked: original
    note: "같은 합으로 정하고 (1)과 (4)의 식을 증명 없이 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 출처 메모의 번호와 쪽수, 인용 번호를 보완. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드, 바탕 집합, 독립집합, 동형은 [[matroid]], 기저와 $r(M)$은 [[bases-of-a-matroid|매트로이드의 기저]], 랭크 $r_M$은 [[rank-function-of-a-matroid|매트로이드의 랭크 함수]], 쌍대 매트로이드 $M^{*}$는 [[dual-matroid|쌍대 매트로이드]], 직합 $M_1 \oplus M_2$는 [[direct-sum-of-matroids|매트로이드의 직합과 분할 매트로이드]], 특성다항식 $\operatorname{Ch}_M$은 [[characteristic-polynomial-of-a-matroid|매트로이드의 특성다항식]]의 것이다. 부정원이 둘인 다항식환 $\mathbb{Z}[X, Y] = \mathbb{Z}[X_1, X_2]$와 상수 다항식을 읽는 약속은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]], 대입은 [[substitution-in-several-variables|여러 변수의 대입 준동형]], 한 변수의 다항식환 $\mathbb{Z}[X]$는 [[polynomial-ring|다항식환]], 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이고, 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. $A - B$는 [[set-operations|차집합]]이고, [[finite-set|유한집합]] $A$의 원소의 개수를 $|A|$로 쓴다. 아래에서 $M$은 매트로이드이고 $E$는 $M$의 바탕 집합이다.

**터트 다항식.** $A \subseteq E$이면 $r_M(E) - r_M(A) \ge 0$이고 $|A| - r_M(A) \ge 0$이다. $\mathbb{Z}[X, Y]$의 원소
$$
\begin{aligned}
\operatorname{Tu}_M = \sum_{A \subseteq E} &(X - 1)^{r_M(E) - r_M(A)} \\
&\cdot (Y - 1)^{|A| - r_M(A)}
\end{aligned}
$$
를 $M$의 **터트 다항식**(Tutte polynomial)이라 한다. 합은 $\mathscr{P}(E)$ 위의 합이고 가운뎃점은 곱이다. $f \in \mathbb{Z}[X, Y]$이고 $g$와 $h$가 $\mathbb{Z}[X, Y]$의 원소이거나 정수이면, $X$에 $g$를, $Y$에 $h$를 대입한 것을 $f(g, h)$로 쓴다.

다음이 성립한다.

1. (쌍대) $\operatorname{Tu}_{M^{*}}(X, Y) = \operatorname{Tu}_M(Y, X)$이다.
2. (직합) $M_1$, $M_2$가 바탕 집합이 서로소인 매트로이드이면 $\operatorname{Tu}_{M_1 \oplus M_2} = \operatorname{Tu}_{M_1} \operatorname{Tu}_{M_2}$이다.
3. (개수를 세는 값)
   - (i) $\operatorname{Tu}_M(1, 1)$은 $M$의 기저의 개수이다.
   - (ii) $\operatorname{Tu}_M(2, 1)$은 $M$의 독립집합의 개수이다.
   - (iii) $\operatorname{Tu}_M(1, 2)$는 $M$의 기저를 품는 $E$의 부분집합의 개수이다.
   - (iv) $\operatorname{Tu}_M(2, 2) = 2^{|E|}$이다.
4. (특성다항식) $\varphi : \mathbb{Z}[X, Y] \to \mathbb{Z}[X]$가 정수 $c$의 상수 다항식을 상수 다항식 $c$로, $X$를 $1 - X$로, $Y$를 $0$으로 보내는 환 준동형이라 하면
   $$
   \operatorname{Ch}_M = (-1)^{r(M)}\, \varphi(\operatorname{Tu}_M)
   $$
   이다. 이런 $\varphi$는 정확히 하나 있다.
5. (공집합과 동형) $E = \emptyset$이면 $\operatorname{Tu}_M = 1$이다. $M$과 매트로이드 $N$이 동형이면 $\operatorname{Tu}_M = \operatorname{Tu}_N$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Matroids, ground sets, independent sets and isomorphisms of matroids are as in the entry on matroids, bases and $r(M)$ as in the entry on bases of a matroid, the rank $r_M$ as in the entry on the rank function of a matroid, the dual matroid $M^{*}$ as in its entry, the direct sum $M_1 \oplus M_2$ as in the entry on direct sums of matroids, and the characteristic polynomial $\operatorname{Ch}_M$ as in its entry. The polynomial ring $\mathbb{Z}[X, Y] = \mathbb{Z}[X_1, X_2]$ in two indeterminates and the convention on reading constant polynomials are as in the entry on polynomial rings in several variables, substitution as in the entry on substitution in several variables, the polynomial ring $\mathbb{Z}[X]$ in one variable as in its entry, powers as in the entry on finite products in a commutative ring, and sums over finite sets as in the entry on sums over a finite set with values in an abelian group. $A - B$ is the set difference, and $|A|$ is the number of elements of a finite set $A$. Below, $M$ is a matroid and $E$ is the ground set of $M$.

**The Tutte polynomial.** If $A \subseteq E$, then $r_M(E) - r_M(A) \ge 0$ and $|A| - r_M(A) \ge 0$. The element
$$
\begin{aligned}
\operatorname{Tu}_M = \sum_{A \subseteq E} &(X - 1)^{r_M(E) - r_M(A)} \\
&\cdot (Y - 1)^{|A| - r_M(A)}
\end{aligned}
$$
of $\mathbb{Z}[X, Y]$ is called the **Tutte polynomial** of $M$. The sum is over $\mathscr{P}(E)$, and the dot is multiplication. If $f \in \mathbb{Z}[X, Y]$ and $g$ and $h$ are elements of $\mathbb{Z}[X, Y]$ or integers, write $f(g, h)$ for the result of substituting $g$ for $X$ and $h$ for $Y$.

The following hold.

1. (Duality) $\operatorname{Tu}_{M^{*}}(X, Y) = \operatorname{Tu}_M(Y, X)$.
2. (Direct sums) If $M_1$ and $M_2$ are matroids with disjoint ground sets, then $\operatorname{Tu}_{M_1 \oplus M_2} = \operatorname{Tu}_{M_1} \operatorname{Tu}_{M_2}$.
3. (Values that count)
   - (i) $\operatorname{Tu}_M(1, 1)$ is the number of bases of $M$.
   - (ii) $\operatorname{Tu}_M(2, 1)$ is the number of independent sets of $M$.
   - (iii) $\operatorname{Tu}_M(1, 2)$ is the number of subsets of $E$ containing a basis of $M$.
   - (iv) $\operatorname{Tu}_M(2, 2) = 2^{|E|}$.
4. (The characteristic polynomial) If $\varphi : \mathbb{Z}[X, Y] \to \mathbb{Z}[X]$ is the ring homomorphism sending the constant polynomial of each integer $c$ to the constant polynomial $c$, $X$ to $1 - X$ and $Y$ to $0$, then
   $$
   \operatorname{Ch}_M = (-1)^{r(M)}\, \varphi(\operatorname{Tu}_M).
   $$
   There is exactly one such $\varphi$.
5. (The empty set and isomorphisms) If $E = \emptyset$, then $\operatorname{Tu}_M = 1$. If $M$ and a matroid $N$ are isomorphic, then $\operatorname{Tu}_M = \operatorname{Tu}_N$.

For computations and the order of integers, the proof uses (Z1) from the entry on prime numbers and the laws of computation, (Z5)–(Z7) and (L1)–(L3) accepted in the statement of the entry on the well-ordering principle.
:::

## 직관

부분집합 $A$를 하나 고르면 두 수를 잴 수 있습니다. $r_M(E) - r_M(A)$는 "아직 모자란 랭크"이고, $|A| - r_M(A)$는 "독립이 되기에는 남아도는 원소의 개수"입니다. 기저에서는 둘 다 $0$입니다. 터트 다항식은 모든 부분집합의 이 두 수를 하나의 다항식에 적어 둔 장부입니다.

장부의 한 변수를 $X$가 아니라 $X - 1$로 쓰는 것이 이상해 보이지만 덕분에 두 가지가 좋아집니다. $X = 1$을 넣으면 $X - 1 = 0$이 되어 모자란 랭크가 $0$인 부분집합만 남고, $Y = 1$을 넣으면 남아도는 원소가 없는 부분집합만 남습니다. 또 전개하면 뺄셈이 있는데도 모든 계수가 $0$ 이상이 됩니다. 이것은 원소를 하나씩 줄여 가는 점화식에서 드러납니다.

쌍대에서는 $A$를 여집합으로 바꾸어 봅니다. 여집합의 눈으로 보면 모자란 것과 남아도는 것이 서로 자리를 바꿉니다.

## 증명

:::idea
모두 정의의 합을 항마다 견주는 계산이다. (1)은 $A$를 $E - A$로 바꾸고 쌍대의 랭크 식을 넣는다. (3)에서는 $0^0 = 1$이고 $k \ge 1$이면 $0^k = 0$이라는 것으로 남는 항을 고른다.
:::

:::hint
$M^{*}$에서 $E - A$의 랭크를 $M$의 랭크로 적고, 정의의 두 지수를 계산해 보십시오.
:::

:::hint
$X = 1$, $Y = 1$을 넣었을 때 $0$이 되지 않는 항은 어떤 $A$의 항입니까?
:::

:::proof
**(1)의 증명.** $A \subseteq E$라 하자. [[dual-matroid|쌍대 매트로이드]]의 (3)에 의해 $r_{M^{*}}(E) = |E| - r_M(E)$이고
$$
\begin{aligned}
r_{M^{*}}(E - A) &= |E| - |A| \\
&\quad - r_M(E) + r_M(A)
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&r_{M^{*}}(E) - r_{M^{*}}(E - A) \\
&\quad = |A| - r_M(A), \\
&|E - A| - r_{M^{*}}(E - A) \\
&\quad = r_M(E) - r_M(A)
\end{aligned}
$$
이다. $A$를 $E - A$로 보내는 함수는 $\mathscr{P}(E)$에서 자신으로의 전단사이므로 $\operatorname{Tu}_{M^{*}}$는
$$
\begin{aligned}
\sum_{A \subseteq E} &(X - 1)^{|A| - r_M(A)} \\
&\cdot (Y - 1)^{r_M(E) - r_M(A)}
\end{aligned}
$$
이다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)). 대입은 환 준동형이므로([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 (i)) 이것은 $\operatorname{Tu}_M(Y, X)$이다.

**(2)의 증명.** $M = M_1 \oplus M_2$이고 바탕 집합이 $E_1$, $E_2$라 하자. $A$에 $(A \cap E_1, A \cap E_2)$를 대응시키는 함수는 $\mathscr{P}(E_1 \cup E_2)$에서 $\mathscr{P}(E_1) \times \mathscr{P}(E_2)$로의 전단사이고, 크기와 랭크가 두 쪽의 합이므로([[direct-sum-of-matroids|매트로이드의 직합과 분할 매트로이드]]의 (1)) $A$의 두 지수도 두 쪽의 합이다. 지수법칙에 의해 $A$의 항은 두 쪽의 항의 곱이고, 합 항목의 (3)과 (10)에 의해 등식이 성립한다.

**(3)의 증명.** 정수의 대입은 환 준동형이므로(대입 항목의 (2)) 항마다 대입해도 된다. $0^0 = 1$이고 $k \ge 1$이면 $0^k = 0$이며 $1^k = 1$이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)). $A \subseteq E$의 항은 $(1, 1)$에서 $r_M(A) = r_M(E)$이고 $|A| = r_M(A)$이면 $1$, 아니면 $0$이다. 두 조건은 $A$가 독립이고 크기가 $r(M)$인 것, 곧 기저인 것이다([[rank-function-of-a-matroid|매트로이드의 랭크 함수]]의 (1), [[bases-of-a-matroid|매트로이드의 기저]]의 (1)의 (ii)). $(2, 1)$에서는 $|A| = r_M(A)$, 곧 $A$가 독립이면 $1$, 아니면 $0$이다. $(1, 2)$에서는 $r_M(A) = r_M(E)$, 곧 $A$가 기저를 품으면 $1$, 아니면 $0$이다(랭크 함수의 (1)의 (iii)). $(2, 2)$에서는 항이 모두 $1$이고 부분집합은 $2^{|E|}$개이다([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)). 값이 $1$인 항의 개수가 합이므로 네 가지가 모두 성립한다.

**(4)의 증명.** $\kappa : \mathbb{Z} \to \mathbb{Z}[X]$를 정수를 상수 다항식으로 보내는 함수라 하고, 대입 항목의 (4)를 $\varphi = \kappa$, $s = (1 - X, 0)$에 쓰면 조건을 만족하는 환 준동형이 있다. 그 항목의 (6)에 의해 하나뿐이다. $\varphi(X - 1) = -X$이고 $\varphi(Y - 1) = -1$이므로 $A$의 항의 상은
$$
\begin{aligned}
&(-X)^{r_M(E) - r_M(A)} (-1)^{|A| - r_M(A)} \\
&\quad = (-1)^{r_M(E) + |A| - 2 r_M(A)} \\
&\qquad \cdot X^{r_M(E) - r_M(A)}
\end{aligned}
$$
이다. 여기에 $(-1)^{r_M(E)}$를 곱하면 부호의 지수는 $|A|$에 짝수 $2\,r_M(E) - 2\,r_M(A)$를 더한 것이므로 $(-1)^{|A|} X^{r_M(E) - r_M(A)}$이 된다. 모두 더하면 $\operatorname{Ch}_M$이다.

**(5)의 증명.** $E = \emptyset$이면 항은 $A = \emptyset$ 하나이고 두 지수가 $0$이므로 $1$이다. $\psi$가 $M$에서 $N$으로의 동형이면 $A$의 부분집합인 독립집합이 $\psi(A)$의 부분집합인 독립집합과 짝지어지므로 $r_N(\psi(A)) = r_M(A)$이고 $|\psi(A)| = |A|$이다. $A$에 $\psi(A)$를 대응시키는 전단사로 두 합의 항이 짝지어 같다.
:::

## 예시와 반례

:::example[원소가 하나인 두 매트로이드]
바탕 집합이 $\{e\}$이고 $\{e\}$가 독립이면(이때 $e$는 쌍대고리입니다) $\emptyset$의 항은 $X - 1$, $\{e\}$의 항은 $1$이므로 터트 다항식은 $X$입니다. $e$가 고리이면 $\emptyset$의 항은 $1$, $\{e\}$의 항은 $Y - 1$이므로 $Y$입니다. 두 매트로이드는 서로 쌍대이고, 두 변수가 자리를 바꾼 것이 보입니다.
:::

:::example[그래프에서 세는 것]
$G$가 연결 그래프이면 [[graphic-matroid|그래프 매트로이드]] $M(G)$의 기저는 $G$의 생성나무이므로 $\operatorname{Tu}_{M(G)}(1, 1)$은 생성나무의 개수입니다. $\operatorname{Tu}_{M(G)}(2, 1)$은 사이클이 없도록 변을 고르는 방법의 수이고, $\operatorname{Tu}_{M(G)}(1, 2)$는 모든 꼭짓점이 이어지도록 변을 고르는 방법의 수입니다. 삼각형의 그래프에서는 차례로 $3$, $7$, $4$입니다.
:::

:::counterexample[값 하나로는 매트로이드를 구별하지 못한다]
다항식 전체가 아니라 값 하나만 보면 정보를 많이 잃습니다. $U_{1,3}$과 $U_{2,3}$은 기저가 모두 $3$개라서 $(1, 1)$에서의 값이 같지만 독립집합은 각각 $4$개와 $7$개입니다.
:::

## 확인 질문

:::check[$\operatorname{Tu}_M(1, 1) = 1$인 매트로이드는 어떤 것인가?]
기저가 하나뿐인 매트로이드입니다. 그 기저의 원소는 모두 쌍대고리이고 나머지 원소는 어느 기저에도 속하지 않으므로 모두 고리입니다.
:::

:::check[$M^{*} = M$이면 터트 다항식에 대하여 무엇을 알 수 있는가?]
$\operatorname{Tu}_M(X, Y) = \operatorname{Tu}_M(Y, X)$입니다. 곧 두 변수를 바꾸어도 그대로입니다. 예를 들어 $U_{1,2}$와 $U_{2,4}$가 그렇습니다.
:::
