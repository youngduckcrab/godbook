---
title: 매트로이드의 특성다항식
title_en: The Characteristic Polynomial of a Matroid
aliases: [매트로이드의 특성다항식, characteristic polynomial of a matroid]
kind: definition
field: combinatorics
msc: ["05B35", "05C31", "06A07"]
level: undergrad
summary: 바탕 집합의 부분집합마다 원소의 개수로 부호를 정하고 랭크로 지수를 정해 더한 다항식이 매트로이드의 특성다항식이다. 고리가 없으면 플랫의 순서격자의 뫼비우스 함수의 값을 계수로 하는 합과 같다. 원소 하나를 삭제하고 축약하는 점화식과 직합의 곱셈 공식을 증명하고 파노 매트로이드까지 계산한다.
requires: [matroid, bases-of-a-matroid, rank-function-of-a-matroid, loops-and-parallel-elements, minors-of-a-matroid, direct-sum-of-matroids, fano-matroid, lattice-of-flats, order-preserving-map, mobius-function-of-a-poset, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, finite-products-in-a-commutative-ring, prime-power-divisors, sum-over-a-finite-set-in-an-abelian-group, set-operations, finite-set, prime-number, well-ordering-principle, closure-in-a-matroid, mobius-inversion-on-a-poset, covering-relation-and-hasse-diagram, mathematical-induction, factor-theorem-for-polynomials]
proof: full
sources:
  - ref: ardila-geometry-of-geometries
    loc: "3 Enumerative invariants, p.4"
    checked: original
    note: "고리가 없는 매트로이드에서 부분집합의 합으로 정한다. 여기의 정의와 같은 식이고, 이 항목은 고리가 있을 때에도 같은 식을 쓴다."
  - ref: grinberg-broken-circuits-and-matroids
    loc: "8.2 Definition 8.17 p.81–82, 8.3 Theorem 8.20, 8.21 p.83, 증명 p.92–97"
    checked: original
    note: "Definition 8.17 은 플랫의 합으로 정하고, 고리가 있을 때 0 이 되게 고친 다항식을 따로 둔다. Theorem 8.21 이 그 고친 다항식을 부분집합의 합으로 쓴 것이어서 (1), (2)에 해당한다. 이 출처는 끊긴 회로까지 다루는 더 일반적인 정리에서 이것을 얻고, 뫼비우스 함수의 합의 성질을 쓰는 것은 같다."
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "7.1 p.26 (특성다항식의 네 성질), 7.3 Lemma 7.13 과 Theorem 7.12, p.30"
    checked: original
    note: "고리가 있으면 0, U_{1,1} 의 값, 직합의 곱, 삭제와 축약의 점화식이라는 네 성질로 특성다항식을 소개한다. (1), (3), (4)와 같다. Theorem 7.12 는 (2)의 (i)이고 Lemma 7.13 은 (2)의 증명의 가운데 단계이다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.7.1 General evaluations, p.122; 6.3 Theorem 6.3.1, Proposition 6.3.2, p.97–98"
    checked: original
    note: "p.122 는 특성다항식을 플랫의 합으로 적는다((2)의 (i)). 6.3 은 초평면 배치의 특성다항식을 부분집합의 합으로 쓴 식과 삭제와 축약의 점화식이고, 매트로이드로 옮기면 (3)의 (i)에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 출처 메모의 번호와 쪽수, 인용 번호를 보완. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드, 바탕 집합, 자유 매트로이드, $U_{k,n}$은 [[matroid]], $r(M)$은 [[bases-of-a-matroid|매트로이드의 기저]], 랭크 $r_M$은 [[rank-function-of-a-matroid|매트로이드의 랭크 함수]], 고리와 쌍대고리는 [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]], 삭제 $M - A$와 축약 $M/A$는 [[minors-of-a-matroid|매트로이드의 제한, 축약, 마이너]], 직합 $M_1 \oplus M_2$는 [[direct-sum-of-matroids|매트로이드의 직합과 분할 매트로이드]], 파노 매트로이드 $F_7$은 [[fano-matroid|파노 매트로이드]], 플랫의 순서격자 $\mathscr{L}(M)$은 [[lattice-of-flats|플랫의 순서격자]]의 것이다. 순서동형은 [[order-preserving-map|순서를 지키는 함수와 순서동형]], $\mu_L$은 [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 것이다. 다항식환 $\mathbb{Z}[X]$, 상수 다항식을 읽는 약속, 계수는 [[polynomial-ring|다항식환]], 차수와 모닉은 [[degree-of-a-polynomial|다항식의 차수]], 대입한 값은 [[evaluation-homomorphism|대입 준동형]], 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이고, 정수의 거듭제곱 $(-1)^k$는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. $A - B$는 [[set-operations|차집합]]이고, [[finite-set|유한집합]] $A$의 원소의 개수를 $|A|$로 쓴다. 아래에서 $M$은 매트로이드이고 $E$는 $M$의 바탕 집합이다.

**특성다항식.** $A \subseteq E$이면 $r_M(E) - r_M(A) \ge 0$이다. $\mathbb{Z}[X]$의 원소
$$
\begin{aligned}
&\operatorname{Ch}_M \\
&\quad = \sum_{A \subseteq E} (-1)^{|A|} X^{r_M(E) - r_M(A)}
\end{aligned}
$$
를 $M$의 **특성다항식**(characteristic polynomial)이라 한다. 합은 $\mathscr{P}(E)$ 위의 합이다. 행렬이나 선형사상의 특성다항식, 점화식의 특성다항식과는 다른 것이다.

다음이 성립한다.

1. (고리) $M$에 고리가 있으면 $\operatorname{Ch}_M = 0$이다.
2. (플랫의 합) $M$에 고리가 없다고 하자. 그러면 $\emptyset$은 $\mathscr{L}(M)$의 최소 원소이다.
   - (i) $L = \mathscr{L}(M)$이라 하면
     $$
     \begin{aligned}
     &\operatorname{Ch}_M \\
     &\ = \sum_{F \in L} \mu_L(\emptyset, F) \\
     &\quad\ \cdot X^{r_M(E) - r_M(F)}
     \end{aligned}
     $$
     이다. $\operatorname{Ch}_M$은 차수가 $r(M)$인 모닉 다항식이고, 상수항은 $\mu_L(\emptyset, E)$이다.
   - (ii) $M'$도 고리가 없는 매트로이드이고 $\mathscr{L}(M)$과 $\mathscr{L}(M')$이 순서동형이면 $\operatorname{Ch}_M = \operatorname{Ch}_{M'}$이다.
3. (삭제와 축약) $e \in E$라 하자.
   - (i) $e$가 고리도 쌍대고리도 아니면 $\operatorname{Ch}_M = \operatorname{Ch}_{M - \{e\}} - \operatorname{Ch}_{M/\{e\}}$이다.
   - (ii) $e$가 쌍대고리이면 $\operatorname{Ch}_M = (X - 1) \operatorname{Ch}_{M - \{e\}}$이다.
4. (직합) $M_1$, $M_2$가 바탕 집합이 서로소인 매트로이드이면 $\operatorname{Ch}_{M_1 \oplus M_2} = \operatorname{Ch}_{M_1} \operatorname{Ch}_{M_2}$이다.
5. ($1$에서의 값) $E \ne \emptyset$이면 $\operatorname{Ch}_M(1) = 0$이다. $E = \emptyset$이면 $\operatorname{Ch}_M = 1$이다.
6. (예)
   - (i) $M$이 $E$ 위의 자유 매트로이드이면 $\operatorname{Ch}_M = (X - 1)^{|E|}$이다.
   - (ii) $n \ge 2$이면 $U_{2,n}$의 특성다항식은 $X^2 - nX + (n - 1)$이다.
   - (iii) $F_7$의 특성다항식은
     $$
     \begin{aligned}
     &X^3 - 7X^2 + 14X - 8 \\
     &\ = (X - 1)(X - 2) \\
     &\quad\ \cdot (X - 4)
     \end{aligned}
     $$
     이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Matroids, ground sets, free matroids and $U_{k,n}$ are as in the entry on matroids, $r(M)$ as in the entry on bases of a matroid, the rank $r_M$ as in the entry on the rank function of a matroid, loops and coloops as in the entry on loops and parallel elements, the deletion $M - A$ and the contraction $M/A$ as in the entry on minors of a matroid, the direct sum $M_1 \oplus M_2$ as in the entry on direct sums of matroids, the Fano matroid $F_7$ as in its entry, and the lattice of flats $\mathscr{L}(M)$ as in its entry. Order-isomorphic sets are as in the entry on order-preserving maps, and $\mu_L$ as in the entry on the Möbius function of a partially ordered set. The polynomial ring $\mathbb{Z}[X]$, the convention on reading constant polynomials and coefficients are as in the entry on polynomial rings, degrees and monic polynomials as in the entry on the degree of a polynomial, values as in the entry on evaluation homomorphisms, powers as in the entry on finite products in a commutative ring, and the integer powers $(-1)^k$ as in the entry on divisors of prime powers. Sums over finite sets are as in the entry on sums over a finite set with values in an abelian group. $A - B$ is the set difference, and $|A|$ is the number of elements of a finite set $A$. Below, $M$ is a matroid and $E$ is the ground set of $M$.

**The characteristic polynomial.** If $A \subseteq E$, then $r_M(E) - r_M(A) \ge 0$. The element
$$
\begin{aligned}
&\operatorname{Ch}_M \\
&\quad = \sum_{A \subseteq E} (-1)^{|A|} X^{r_M(E) - r_M(A)}
\end{aligned}
$$
of $\mathbb{Z}[X]$ is called the **characteristic polynomial** of $M$. The sum is over $\mathscr{P}(E)$. It is different from the characteristic polynomial of a matrix or a linear map and from that of a recurrence.

The following hold.

1. (Loops) If $M$ has a loop, then $\operatorname{Ch}_M = 0$.
2. (A sum over flats) Suppose that $M$ has no loops. Then $\emptyset$ is the least element of $\mathscr{L}(M)$.
   - (i) With $L = \mathscr{L}(M)$,
     $$
     \begin{aligned}
     &\operatorname{Ch}_M \\
     &\ = \sum_{F \in L} \mu_L(\emptyset, F) \\
     &\quad\ \cdot X^{r_M(E) - r_M(F)}.
     \end{aligned}
     $$
     $\operatorname{Ch}_M$ is a monic polynomial of degree $r(M)$, and its constant term is $\mu_L(\emptyset, E)$.
   - (ii) If $M'$ is also a matroid without loops and $\mathscr{L}(M)$ and $\mathscr{L}(M')$ are order-isomorphic, then $\operatorname{Ch}_M = \operatorname{Ch}_{M'}$.
3. (Deletion and contraction) Let $e \in E$.
   - (i) If $e$ is neither a loop nor a coloop, then $\operatorname{Ch}_M = \operatorname{Ch}_{M - \{e\}} - \operatorname{Ch}_{M/\{e\}}$.
   - (ii) If $e$ is a coloop, then $\operatorname{Ch}_M = (X - 1) \operatorname{Ch}_{M - \{e\}}$.
4. (Direct sums) If $M_1$ and $M_2$ are matroids with disjoint ground sets, then $\operatorname{Ch}_{M_1 \oplus M_2} = \operatorname{Ch}_{M_1} \operatorname{Ch}_{M_2}$.
5. (The value at $1$) If $E \ne \emptyset$, then $\operatorname{Ch}_M(1) = 0$. If $E = \emptyset$, then $\operatorname{Ch}_M = 1$.
6. (Examples)
   - (i) If $M$ is the free matroid on $E$, then $\operatorname{Ch}_M = (X - 1)^{|E|}$.
   - (ii) If $n \ge 2$, the characteristic polynomial of $U_{2,n}$ is $X^2 - nX + (n - 1)$.
   - (iii) The characteristic polynomial of $F_7$ is
     $$
     \begin{aligned}
     &X^3 - 7X^2 + 14X - 8 \\
     &\ = (X - 1)(X - 2) \\
     &\quad\ \cdot (X - 4).
     \end{aligned}
     $$

For computations and the order of integers, the proof uses (Z1) from the entry on prime numbers and the laws of computation, (Z5)–(Z7) and (L1)–(L3) accepted in the statement of the entry on the well-ordering principle.
:::

## 직관

정의의 합은 포함배제에서 나오는 꼴입니다. 부분집합마다 $+1$이나 $-1$을 붙이고, 그 부분집합이 아직 채우지 못한 랭크만큼 $X$를 곱합니다. 부분집합은 $2^{|E|}$개나 되지만, 폐포가 같은 부분집합은 랭크가 같아 같은 거듭제곱을 곱합니다. 그것들을 한데 묶으면 플랫마다 정수 하나가 남고, (2)는 그 정수가 바로 플랫의 순서격자의 뫼비우스 함수의 값이라고 합니다. 이 다항식은 플랫들이 포함되는 모양만으로 정해집니다.

고리가 있으면 $0$이 되는 까닭은 간단합니다. 고리를 넣고 빼도 랭크가 그대로이므로 부호가 반대인 두 항이 늘 짝을 지어 없어집니다.

쓸모는 (3)에 있습니다. 원소 하나를 버린 것과 이미 고른 것으로 친 것의 두 작은 매트로이드로 큰 매트로이드의 다항식을 얻습니다. 그래프의 꼭짓점을 색칠하는 방법의 수도 똑같은 점화식을 따릅니다.

## 증명

:::idea
부분집합을 $e$를 포함하지 않는 것 $A$와 포함하는 것 $A \cup \{e\}$로 짝지으면 (1), (3), (5)가 나온다. (2)에서는 폐포가 $F$인 부분집합의 부호의 합 $g(F)$를 생각한다. $F$ 아래의 플랫에서 $g$를 모두 더하면 $F$의 부분집합 전체에서 부호를 더한 것이 되어 $F = \emptyset$일 때만 $1$이고 나머지는 $0$이다. 뫼비우스 함수도 같은 조건을 만족하고, 그런 함수는 하나뿐이다.
:::

:::hint
$A \subseteq E - \{e\}$에 대하여 $r_M(A \cup \{e\})$를 $M/\{e\}$의 랭크로 적어 보십시오.
:::

:::hint
$F$가 플랫일 때 $\operatorname{cl}_M(A) \subseteq F$인 $A$는 어떤 부분집합입니까?
:::

:::proof
$e \in E$이고 $f$가 $\mathscr{P}(E)$에서 덧셈군으로의 함수이면, $e$를 포함하는 부분집합은 $A \subseteq E - \{e\}$에 대한 $A \cup \{e\}$로 꼭 한 번씩 나타나므로 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (7)의 (ii)와 (3)에 의해
$$
\begin{aligned}
&\sum_{A \subseteq E} f(A) \\
&\quad = \sum_{A \subseteq E - \{e\}} f(A) \\
&\qquad + \sum_{A \subseteq E - \{e\}} f(A \cup \{e\})
\end{aligned}
\qquad (*)
$$
이다. $A \subseteq E - \{e\}$이면 $(-1)^{|A \cup \{e\}|} = -(-1)^{|A|}$이다. 특히 $S$가 유한집합이면
$$
\sum_{A \subseteq S} (-1)^{|A|} = \begin{cases} 1 & S = \emptyset \\ 0 & S \ne \emptyset \end{cases}
\qquad (**)
$$
이다. $S \ne \emptyset$이면 $e \in S$를 잡아 $S$에서 $(*)$와 같이 나누면 두 합이 서로 부호만 반대이기 때문이다.

**(1)의 증명.** $e$가 고리이면 $A \subseteq E - \{e\}$에서 $r_M(A \cup \{e\}) = r_M(A)$이다([[minors-of-a-matroid|매트로이드의 제한, 축약, 마이너]]의 (5)의 (i)). $(*)$의 두 합은 부호만 반대이므로 $\operatorname{Ch}_M = 0$이다.

**(2)의 증명.** (i): 고리가 없으므로 $\operatorname{cl}_M(\emptyset) = \emptyset$이고, 이것이 $L$의 최소 원소이다([[lattice-of-flats|플랫의 순서격자]]의 (1)의 (i)). $F \in L$마다
$$
g(F) = \sum_{\substack{A \subseteq E \\ \operatorname{cl}_M(A) = F}} (-1)^{|A|}
$$
로 둔다. $r_M(A) = r_M(\operatorname{cl}_M(A))$이므로([[closure-in-a-matroid|매트로이드의 폐포와 플랫]]의 (1)의 (iv)) 부분집합을 폐포에 따라 묶으면(합 항목의 (8))
$$
\operatorname{Ch}_M = \sum_{F \in L} g(F)\, X^{r_M(E) - r_M(F)}
$$
이다.

$F \in L$이라 하자. $A \subseteq E$에 대하여 $\operatorname{cl}_M(A) \subseteq F$인 것은 정확히 $A \subseteq F$일 때이다(폐포와 플랫의 (4)의 (iii)). 따라서 $F$의 부분집합을 폐포에 따라 묶고 $(**)$를 쓰면
$$
\begin{aligned}
\sum_{\substack{G \in L \\ G \subseteq F}} g(G) &= \sum_{A \subseteq F} (-1)^{|A|} \\
&= \begin{cases} 1 & F = \emptyset \\ 0 & F \ne \emptyset \end{cases}
\end{aligned}
$$
이다. $\emptyset$이 최소 원소이므로 $G \subseteq F$인 $G \in L$ 전체는 구간 $[\emptyset, F]$이고, [[mobius-function-of-a-poset|부분순서집합의 뫼비우스 함수]]의 (1)의 (i)에 의해 $F$에서의 값이 $\mu_L(\emptyset, F)$인 함수도 같은 등식을 만족한다. [[mobius-inversion-on-a-poset|부분순서집합 위의 뫼비우스 반전]]의 마지막 문장에 의해 아래쪽 합이 같은 두 함수는 같으므로 $g(F) = \mu_L(\emptyset, F)$이다.

$F \ne \emptyset$인 플랫은 $r_M(F) > 0$이므로(플랫의 순서격자의 (2)의 (i)) $X^{r_M(E)}$의 계수는 $\mu_L(\emptyset, \emptyset) = 1$이고, 더 큰 지수는 나타나지 않는다. $r_M(F) = r_M(E)$인 플랫은 같은 곳에 의해 $E$뿐이므로 상수항은 $\mu_L(\emptyset, E)$이다.

(ii): $\theta$가 $L$에서 $L' = \mathscr{L}(M')$으로의 순서동형사상이라 하자. $\theta$는 최소 원소와 최대 원소를 최소 원소와 최대 원소로 보내고 $\mu_{L'}(\theta(\emptyset), \theta(F)) = \mu_L(\emptyset, F)$이다(뫼비우스 함수의 (3)의 (ii)). 플랫의 순서격자의 (4)에 의해 $r_M(E) - r_M(F)$는 $F$에서 $E$까지 $\lessdot$로 이은 열의 길이이고, $\theta$는 이런 열을 이런 열로 보낸다([[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]]의 (5)의 (i)). 따라서 (i)의 두 합의 항이 $\theta$로 짝지어 같다.

**(3)의 증명.** $A \subseteq E - \{e\}$라 하자. 축약의 랭크의 정의에 의해
$$
\begin{aligned}
&r_M(E) - r_M(A \cup \{e\}) \\
&\quad = r_{M/\{e\}}(E - \{e\}) - r_{M/\{e\}}(A)
\end{aligned}
$$
이므로, $\operatorname{Ch}_M$을 $(*)$로 나눈 둘째 합은 언제나 $-\operatorname{Ch}_{M/\{e\}}$이다. 첫째 합은
$$
\sum_{A \subseteq E - \{e\}} (-1)^{|A|} X^{r_M(E) - r_M(A)}
$$
이고, $A$의 랭크는 $M - \{e\}$에서도 $r_M(A)$이다.

(i): $e$가 쌍대고리가 아니므로 $r_M(E - \{e\}) = r_M(E)$이다([[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]]의 (2)와 [[rank-function-of-a-matroid|매트로이드의 랭크 함수]]의 (2)의 (iv)). 첫째 합은 $\operatorname{Ch}_{M - \{e\}}$이다.

(ii): $e$가 쌍대고리이면 $r_M(E) = r_M(E - \{e\}) + 1$이므로 첫째 합은 $X \operatorname{Ch}_{M - \{e\}}$이다. 또 $M/\{e\} = M - \{e\}$이므로(마이너의 (5)의 (ii)) 둘째 합은 $-\operatorname{Ch}_{M - \{e\}}$이다.

**(4)의 증명.** $M = M_1 \oplus M_2$라 하고 바탕 집합을 $E_1$, $E_2$라 하자. $A \subseteq E_1 \cup E_2$에 $(A \cap E_1, A \cap E_2)$를 대응시키는 함수는 $\mathscr{P}(E_1) \times \mathscr{P}(E_2)$로의 전단사이다. $A_1 = A \cap E_1$, $A_2 = A \cap E_2$이면 $|A| = |A_1| + |A_2|$이고 $r_M(A) = r_{M_1}(A_1) + r_{M_2}(A_2)$이므로([[direct-sum-of-matroids|매트로이드의 직합과 분할 매트로이드]]의 (1)) $A$의 항은 $A_1$의 항과 $A_2$의 항의 곱이다. 합 항목의 (3)과 (10)에 의해 등식이 성립한다.

**(5)의 증명.** $1$을 대입하면 [[evaluation-homomorphism|대입 준동형]]의 (2)에 의해 $\operatorname{Ch}_M(1) = \sum_{A \subseteq E} (-1)^{|A|}$이고, $E \ne \emptyset$이면 $(**)$에 의해 $0$이다. $E = \emptyset$이면 항은 $A = \emptyset$ 하나이고 $X^0 = 1$이다.

**(6)의 증명.** (i): $|E|$에 관한 [[mathematical-induction|귀납법]]을 쓴다. $E = \emptyset$이면 (5)이다. $e \in E$이면 $E$가 하나뿐인 기저이므로 $e$는 쌍대고리이고, $M - \{e\}$는 $E - \{e\}$ 위의 자유 매트로이드이다. (3)의 (ii)를 쓰면 된다.

(ii): $n \ge 2$이므로 $U_{2,n}$에는 고리가 없다. 플랫은 $\emptyset$, $n$개의 $\{i\}$, 바탕 집합이고([[lattice-of-flats|플랫의 순서격자]]의 (6)의 (ii)) 랭크는 $0$, $1$, $2$이다. $\emptyset$과 바탕 집합 사이에는 서로 비교 가능하지 않은 $n$개의 원소가 있으므로 뫼비우스 함수의 (2)에 의해 $\mu_L(\emptyset, \{i\}) = -1$이고 $\mu_L(\emptyset, \{1, \dots, n\}) = n - 1$이다. (2)에 넣으면 된다.

(iii): [[fano-matroid|파노 매트로이드]]의 (1)에 의해 $F_7$은 랭크 $3$인 단순 매트로이드이다. 따라서 랭크가 $1$인 플랫은 $\{x\}$ 꼴의 일곱 개이다. 랭크가 $2$인 플랫은 크기가 $2$인 독립집합 $\{x, y\}$의 폐포이다. $z \ne x, y$가 이 폐포에 속하는 것은 $\{x, y, z\}$가 종속인 것이고(폐포와 플랫의 (3)의 (ii)), 이것은 $z = x + y$인 것이다. $x + y$는 $x$, $y$와 다르고 $000$이 아니므로 폐포는 $\{x, y, x + y\}$이고, 이것은 크기 $3$인 회로 일곱 개 가운데 하나이다. 거꾸로 그 일곱 개는 모두 이런 꼴이다. 그러므로 플랫은 $\emptyset$, $\{x\}$ 일곱 개, 크기 $3$인 것 일곱 개, 바탕 집합이다.

$\emptyset$과 크기 $3$인 플랫 사이에는 서로 비교 가능하지 않은 원소가 셋 있으므로 뫼비우스 함수의 값은 차례로 $1$, $-1$, $2$이다. 바탕 집합에서의 값은 (1)의 (i)의 합의 조건에 의해
$$
-(1 - 7 + 7 \cdot 2) = -8
$$
이다. (2)에 의해 특성다항식은 $X^3 - 7X^2 + 14X - 8$이고, 곱을 펼치면 $(X^2 - 3X + 2)(X - 4)$에서 같은 것을 얻는다.
:::

## 예시와 반례

:::example[점화식으로 다시 계산하기]
$U_{2,3}$에서 원소 하나 $e$를 삭제하면 원소가 둘인 자유 매트로이드이고 특성다항식은 $(X - 1)^2$입니다. $e$를 축약하면 평행한 두 원소만 있는 랭크 $1$의 매트로이드이고, 정의대로 더하면 $X - 2 + 1 = X - 1$입니다. 빼면 $(X - 1)^2 - (X - 1) = X^2 - 3X + 2$이고 (6)의 (ii)에서 $n = 3$인 것과 같습니다.
:::

:::example[평행한 원소는 특성다항식을 바꾸지 않는다]
$U_{1,1}$과 $U_{1,2}$의 특성다항식은 모두 $X - 1$입니다. 둘 다 고리가 없고 플랫의 순서격자가 원소가 둘인 사슬이므로 (2)의 (ii)에서도 알 수 있습니다. 특성다항식이 같아도 매트로이드는 다를 수 있습니다.
:::

:::counterexample[고리가 있으면 플랫의 합과 같지 않다]
바탕 집합이 $\{e\}$이고 $e$가 고리인 매트로이드에서 부분집합의 합은 $1 - 1 = 0$입니다. 플랫은 $\{e\}$ 하나뿐이고, 최소 원소에서 시작하는 뫼비우스 함수의 값은 $1$이므로 플랫 위의 합은 $1$이 됩니다. (2)에서 고리가 없다는 가정이 필요합니다.
:::

## 확인 질문

:::check[랭크가 $0$인 매트로이드의 특성다항식은?]
바탕 집합이 공집합이면 $1$입니다. 공집합이 아니면 모든 원소가 고리이므로 $0$입니다.
:::

:::check[특성다항식이 $X - 1$로 나누어떨어지는 매트로이드는 어떤 것인가?]
바탕 집합이 공집합이 아니면 언제나 그렇습니다. (5)에 의해 $1$이 근이고, [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (2)에 의해 $X - 1$이 나눕니다. 고리가 있으면 $0$이므로 역시 나누어떨어집니다. 바탕 집합이 공집합이면 $1$이므로 나누어떨어지지 않습니다.
:::
