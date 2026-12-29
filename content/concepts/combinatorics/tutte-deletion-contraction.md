---
title: 터트 다항식의 삭제와 축약
title_en: Deletion and Contraction for the Tutte Polynomial
aliases: [터트 다항식의 점화식, 삭제와 축약의 점화식, deletion-contraction recurrence, deletion–contraction]
kind: theorem
field: combinatorics
msc: ["05B35", "05C31"]
level: undergrad
summary: 고리도 쌍대고리도 아닌 원소를 삭제한 것과 축약한 것의 터트 다항식을 더하면 처음의 터트 다항식이고, 고리와 쌍대고리는 변수 하나로 떨어져 나온다. 이 점화식을 만족하는 함수는 터트 다항식뿐이다. 여기서 터트 다항식의 계수가 모두 0 이상이라는 것이 나온다.
requires: [matroid, rank-function-of-a-matroid, loops-and-parallel-elements, minors-of-a-matroid, tutte-polynomial, polynomial-ring-in-several-variables, sum-over-a-finite-set-in-an-abelian-group, set-operations, finite-set, prime-number, well-ordering-principle, mathematical-induction]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.6.2 Theorem 7.6.1, p.120 (정의는 식 (26), p.119); 7.6.3 p.120; 7.8 p.129"
    checked: original
    note: "Theorem 7.6.1 의 1 이 (1)이다. 증명은 정의에서 바로 계산하라는 한 줄이다. 그 정리의 2 는 모든 매트로이드 위의 함수에 관한 더 일반적인 진술이고, (2)는 매트로이드 하나를 정하고 그 마이너 위의 함수로 좁힌 것이다. 계수가 0 이상이라는 말은 7.6.3 의 첫머리에 있다. 쌍대고리의 식은 출처가 축약으로, (1)의 (ii)가 삭제로 적는다. 확인 질문 '$e$가 쌍대고리일 때 (1)의 (ii)에서 $M - \\{e\\}$를 $M/\\{e\\}$로 바꾸어도 되는가?'가 그 차이를 다룬다. 7.8 의 첫 식은 균등 매트로이드의 터트 다항식으로 (4)와 겹친다."
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "7.1 Proposition 7.4, p.27"
    checked: original
    note: "점화식과 직합의 곱과 원소가 하나인 매트로이드의 값으로 터트 다항식이 하나로 정해진다는 진술이다. (2)와 같은 종류의 진술이다. 증명은 없다."
  - ref: ardila-geometry-of-geometries
    loc: "3 식 (3.2), p.5–6"
    checked: original
    note: "점화식의 꼴과 그런 함수가 터트 다항식의 값이라는 것을 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 출처 메모의 번호와 쪽수, 인용 번호를 보완. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드, 바탕 집합, $U_{k,n}$은 [[matroid]], 랭크 $r_M$은 [[rank-function-of-a-matroid|매트로이드의 랭크 함수]], 고리와 쌍대고리는 [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]], 삭제 $M - A$, 축약 $M/A$, 마이너는 [[minors-of-a-matroid|매트로이드의 제한, 축약, 마이너]], 터트 다항식 $\operatorname{Tu}_M$은 [[tutte-polynomial|터트 다항식]]의 것이다. $\mathbb{Z}[X, Y]$와 계수는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 것이고, 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. $A - B$는 [[set-operations|차집합]]이고, [[finite-set|유한집합]] $A$의 원소의 개수를 $|A|$로 쓴다. 아래에서 $M$은 매트로이드이고 $E$는 $M$의 바탕 집합이다. 다음이 성립한다.

1. (삭제와 축약) $e \in E$라 하자.
   - (i) $e$가 고리이면 $\operatorname{Tu}_M = Y \operatorname{Tu}_{M - \{e\}}$이다.
   - (ii) $e$가 쌍대고리이면 $\operatorname{Tu}_M = X \operatorname{Tu}_{M - \{e\}}$이다.
   - (iii) $e$가 고리도 쌍대고리도 아니면 $\operatorname{Tu}_M = \operatorname{Tu}_{M - \{e\}} + \operatorname{Tu}_{M/\{e\}}$이다.
2. (점화식이 정한다) $M$의 마이너 전체의 집합을 $\mathscr{D}$라 하면 $\mathscr{D}$는 유한집합이다. 함수 $h : \mathscr{D} \to \mathbb{Z}[X, Y]$가 다음 두 조건을 만족하면 모든 $N \in \mathscr{D}$에서 $h(N) = \operatorname{Tu}_N$이다.
   - $N \in \mathscr{D}$의 바탕 집합이 $\emptyset$이면 $h(N) = 1$이다.
   - $N \in \mathscr{D}$이고 $e$가 $N$의 바탕 집합의 원소이면, (1)의 (i), (ii), (iii)에서 $M$을 $N$으로, $\operatorname{Tu}$를 $h$로 바꾼 것이 성립한다.
3. (계수) $\operatorname{Tu}_M$의 계수는 모두 $0$ 이상이다. $E$의 원소가 고리 $i$개와 쌍대고리 $j$개뿐이면 $\operatorname{Tu}_M = X^j Y^i$이다.
4. (예)
   - (i) $n \ge 1$이면 $U_{1,n}$의 터트 다항식은 $X + \sum_{k=1}^{n-1} Y^k$이다. $n = 1$이면 $X$이다.
   - (ii) $U_{2,3}$의 터트 다항식은 $X^2 + X + Y$이다.
   - (iii) $U_{2,4}$의 터트 다항식은 $X^2 + 2X + 2Y + Y^2$이다.

(2)의 $\mathscr{D}$는 이 항목 안에서 쓰는 이름이다. 증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Matroids, ground sets and $U_{k,n}$ are as in the entry on matroids, the rank $r_M$ as in the entry on the rank function of a matroid, loops and coloops as in the entry on loops and parallel elements, the deletion $M - A$, the contraction $M/A$ and minors as in the entry on minors of a matroid, and the Tutte polynomial $\operatorname{Tu}_M$ as in its entry. $\mathbb{Z}[X, Y]$ and coefficients are as in the entry on polynomial rings in several variables, and sums over finite sets as in the entry on sums over a finite set with values in an abelian group. $A - B$ is the set difference, and $|A|$ is the number of elements of a finite set $A$. Below, $M$ is a matroid and $E$ is the ground set of $M$. The following hold.

1. (Deletion and contraction) Let $e \in E$.
   - (i) If $e$ is a loop, then $\operatorname{Tu}_M = Y \operatorname{Tu}_{M - \{e\}}$.
   - (ii) If $e$ is a coloop, then $\operatorname{Tu}_M = X \operatorname{Tu}_{M - \{e\}}$.
   - (iii) If $e$ is neither a loop nor a coloop, then $\operatorname{Tu}_M = \operatorname{Tu}_{M - \{e\}} + \operatorname{Tu}_{M/\{e\}}$.
2. (The recurrence determines it) Let $\mathscr{D}$ be the set of all minors of $M$; it is a finite set. If a function $h : \mathscr{D} \to \mathbb{Z}[X, Y]$ satisfies the following two conditions, then $h(N) = \operatorname{Tu}_N$ for every $N \in \mathscr{D}$.
   - If the ground set of $N \in \mathscr{D}$ is $\emptyset$, then $h(N) = 1$.
   - If $N \in \mathscr{D}$ and $e$ is an element of the ground set of $N$, then (i), (ii), (iii) of (1) hold with $M$ replaced by $N$ and $\operatorname{Tu}$ by $h$.
3. (Coefficients) All coefficients of $\operatorname{Tu}_M$ are at least $0$. If the elements of $E$ are just $i$ loops and $j$ coloops, then $\operatorname{Tu}_M = X^j Y^i$.
4. (Examples)
   - (i) If $n \ge 1$, the Tutte polynomial of $U_{1,n}$ is $X + \sum_{k=1}^{n-1} Y^k$. For $n = 1$ it is $X$.
   - (ii) The Tutte polynomial of $U_{2,3}$ is $X^2 + X + Y$.
   - (iii) The Tutte polynomial of $U_{2,4}$ is $X^2 + 2X + 2Y + Y^2$.

The name $\mathscr{D}$ in (2) is used only in this entry. For computations and the order of integers, the proof uses (Z1) from the entry on prime numbers and the laws of computation, (Z5)–(Z7) and (L1)–(L3) accepted in the statement of the entry on the well-ordering principle.
:::

## 직관

원소 $e$ 하나를 놓고 부분집합을 두 무리로 나눕니다. $e$를 넣지 않은 부분집합은 $e$를 삭제한 매트로이드의 부분집합이고, $e$를 넣은 부분집합은 $e$를 이미 골랐다고 치는 매트로이드, 곧 축약의 부분집합입니다. $e$가 보통의 원소이면 두 무리에서 모자란 랭크와 남아도는 개수가 저마다의 매트로이드에서 잰 값과 꼭 맞아서, 터트 다항식이 두 터트 다항식의 합이 됩니다.

고리와 쌍대고리는 이 셈이 한 칸 어긋나는 예외입니다. 고리는 넣으면 언제나 남아도는 원소가 하나 늘고, 쌍대고리는 빼면 언제나 랭크가 하나 모자랍니다. 어긋난 한 칸을 모으면 $1 + (Y - 1) = Y$와 $(X - 1) + 1 = X$가 됩니다. 정의에서 $X - 1$과 $Y - 1$을 쓴 까닭이 여기서 드러납니다.

점화식의 오른쪽에는 덧셈과 $X$, $Y$를 곱하는 것뿐이므로, 처음의 정의에서는 보이지 않던 사실, 곧 계수가 모두 $0$ 이상이라는 것이 저절로 나옵니다.

## 증명

:::idea
부분집합을 $e$를 포함하는지에 따라 둘로 나누어 정의의 합을 두 합으로 적고, 세 경우에 두 지수를 $M - \{e\}$와 $M/\{e\}$의 랭크로 옮긴다. (2), (3)은 바탕 집합의 크기에 관한 귀납이다.
:::

:::hint
$e$가 고리가 아니면 $r_{M/\{e\}}(A) = r_M(A \cup \{e\}) - 1$입니다. $A \cup \{e\}$의 항의 두 지수를 이것으로 적어 보십시오.
:::

:::hint
(2)에서 $N - \{e\}$와 $N/\{e\}$는 $\mathscr{D}$에 속합니까?
:::

:::proof
**(1)의 증명.** $E' = E - \{e\}$라 하고, $A \subseteq E$의 항을 $t(A)$로 쓴다. $e$를 포함하는 부분집합은 $A \subseteq E'$에 대한 $A \cup \{e\}$로 꼭 한 번씩 나타나므로
$$
\begin{aligned}
\operatorname{Tu}_M &= \sum_{A \subseteq E'} t(A) \\
&\quad + \sum_{A \subseteq E'} t(A \cup \{e\})
\end{aligned}
$$
이다. $A \subseteq E'$이면 $M - \{e\}$에서 $A$의 랭크는 $r_M(A)$이고 $|A \cup \{e\}| = |A| + 1$이다.

(i): $e$가 고리이면 $r_M(A \cup \{e\}) = r_M(A)$이고 $r_M(E) = r_M(E')$이다([[minors-of-a-matroid|매트로이드의 제한, 축약, 마이너]]의 (5)의 (i)). 첫째 합은 $\operatorname{Tu}_{M - \{e\}}$이고, $t(A \cup \{e\})$는 $t(A)$에서 $Y - 1$의 지수가 하나 는 것이므로 둘째 합은 $(Y - 1) \operatorname{Tu}_{M - \{e\}}$이다. 더하면 $Y \operatorname{Tu}_{M - \{e\}}$이다.

(ii): $e$가 쌍대고리이면 $r_M(A \cup \{e\}) = r_M(A) + 1$이고 $r_M(E) = r_M(E') + 1$이다(같은 곳). $t(A)$에서 $X - 1$의 지수는 $r_M(E') - r_M(A) + 1$이므로 첫째 합은 $(X - 1) \operatorname{Tu}_{M - \{e\}}$이다. $t(A \cup \{e\})$의 두 지수는 $r_M(E') - r_M(A)$와 $|A| - r_M(A)$이므로 둘째 합은 $\operatorname{Tu}_{M - \{e\}}$이다. 더하면 $X \operatorname{Tu}_{M - \{e\}}$이다.

(iii): $e$가 쌍대고리가 아니므로 $r_M(E') = r_M(E)$이고([[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]]의 (2)와 [[rank-function-of-a-matroid|매트로이드의 랭크 함수]]의 (2)의 (iv)) 첫째 합은 $\operatorname{Tu}_{M - \{e\}}$이다. $e$가 고리가 아니므로 $r_M(\{e\}) = 1$이고 $r_{M/\{e\}}(A) = r_M(A \cup \{e\}) - 1$이다. 따라서 $t(A \cup \{e\})$의 두 지수는
$$
\begin{aligned}
&r_M(E) - r_M(A \cup \{e\}) \\
&\quad = r_{M/\{e\}}(E') - r_{M/\{e\}}(A), \\
&|A| + 1 - r_M(A \cup \{e\}) \\
&\quad = |A| - r_{M/\{e\}}(A)
\end{aligned}
$$
이고 둘째 합은 $\operatorname{Tu}_{M/\{e\}}$이다.

**(2)의 증명.** $M$의 마이너는 $A \subseteq F \subseteq E$인 쌍 $(A, F)$에 대한 $(M|_F)/A$이고 이런 쌍은 유한개이므로 $\mathscr{D}$는 유한집합이다. $N \in \mathscr{D}$이면 마이너의 마이너는 마이너이므로(마이너의 (3)) $N - \{e\}$와 $N/\{e\}$도 $\mathscr{D}$에 속하고, 둘째 조건의 말이 뜻을 갖는다. $N$의 바탕 집합의 크기에 관한 [[mathematical-induction|귀납법]]을 쓴다. 크기가 $0$이면 $h(N) = 1 = \operatorname{Tu}_N$이다([[tutte-polynomial|터트 다항식]]의 (5)). 크기가 $1$ 이상이면 원소 $e$를 하나 잡는다. $N - \{e\}$와 $N/\{e\}$는 바탕 집합이 더 작으므로 귀납 가정에 의해 $h$와 $\operatorname{Tu}$의 값이 같다. $h$와 $\operatorname{Tu}$가 $N$과 $e$에서 같은 점화식을 만족하므로 $h(N) = \operatorname{Tu}_N$이다.

**(3)의 증명.** $|E|$에 관한 귀납법을 쓴다. $E = \emptyset$이면 $\operatorname{Tu}_M = 1$이다. $e \in E$라 하자. 계수가 모두 $0$ 이상인 두 다항식의 합은 계수가 모두 $0$ 이상이고, 그런 다항식에 $X$나 $Y$를 곱하면 계수의 자리만 옮겨지고 빈자리의 계수는 $0$이다([[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (2)와 (4)의 (iv)). (1)과 귀납 가정에 의해 $\operatorname{Tu}_M$의 계수도 모두 $0$ 이상이다.

$E$의 원소가 모두 고리이거나 쌍대고리라고 하고, $f \in E' = E - \{e\}$라 하자. $f$가 $M$의 고리이면 $M - \{e\}$에서도 $\{f\}$의 랭크가 $0$이므로 고리이다. $f$가 $M$의 쌍대고리이면 마이너의 (5)의 (i)에 의해 $r_M(E') = r_M(E' - \{f\}) + 1$이므로 $f$는 $M - \{e\}$의 쌍대고리이다(고리와 평행한 원소의 (2)). 따라서 $M - \{e\}$도 고리와 쌍대고리뿐이고, 개수는 $e$의 종류가 하나 준 것이다. 어떤 원소도 고리이면서 쌍대고리일 수는 없다. 고리는 어느 기저에도 속하지 않고 기저는 있기 때문이다. (1)의 (i), (ii)와 귀납 가정에 의해 $\operatorname{Tu}_M = X^j Y^i$이다.

**(4)의 증명.** (i): $n$에 관한 귀납법을 쓴다. $n = 1$이면 $1$은 쌍대고리이므로 $X$이다. $n \ge 2$이고 $e = n$이라 하자. $\{n\}$은 독립이고 $\{1\}$은 $n$을 포함하지 않는 기저이므로 $e$는 고리도 쌍대고리도 아니다. $U_{1,n}$에서 $e$를 삭제하면 $U_{1,n-1}$이고, 축약하면 $n - 1$개의 원소가 모두 랭크 $0$이 되어 고리이므로 (3)에 의해 $Y^{n-1}$이다. 더하면 된다.

(ii): $e = 3$은 고리도 쌍대고리도 아니다. 삭제하면 $\{1, 2\}$ 위의 자유 매트로이드이고 두 원소가 쌍대고리이므로 $X^2$이다. 축약하면 $I \subseteq \{1, 2\}$가 독립인 것은 $I \cup \{3\}$의 크기가 $2$ 이하인 것이므로(마이너의 (2)의 (i)) $U_{1,2}$이고, (i)에 의해 $X + Y$이다.

(iii): 같은 방법으로 $U_{2,4}$에서 $4$를 삭제하면 $U_{2,3}$이고 축약하면 $U_{1,3}$이다. 두 터트 다항식의 합은
$$
\begin{aligned}
&(X^2 + X + Y) + (X + Y + Y^2) \\
&\quad = X^2 + 2X + 2Y + Y^2
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[정의로 확인하기]
$U_{1,2}$의 부분집합 네 개의 항은 $\emptyset$에서 $X - 1$, $\{1\}$과 $\{2\}$에서 $1$, $\{1, 2\}$에서 $Y - 1$입니다. 더하면 $X + Y$이고 (4)의 (i)에서 $n = 2$인 것과 같습니다.
:::

:::example[값으로 되짚어 보기]
$U_{2,4}$의 터트 다항식에 $(1, 1)$을 넣으면 $1 + 2 + 2 + 1 = 6$이고 이것은 크기가 $2$인 부분집합, 곧 기저의 개수입니다. $(2, 2)$를 넣으면 $4 + 4 + 4 + 4 = 16 = 2^4$입니다. 계산이 맞는지 살피는 데 이 두 값이 편리합니다.
:::

:::counterexample[고리와 쌍대고리에 셋째 식을 쓰면 틀린다]
바탕 집합이 $\{e\}$이고 $e$가 쌍대고리이면 $M - \{e\}$와 $M/\{e\}$는 모두 바탕 집합이 공집합이라 터트 다항식이 $1$입니다. (iii)의 식을 쓰면 $1 + 1 = 2$가 되지만 터트 다항식은 $X$입니다.
:::

## 확인 질문

:::check[원소를 고르는 차례를 바꾸면 점화식으로 얻는 다항식이 달라질 수 있는가?]
달라지지 않습니다. 어떤 차례로 줄여 가든 각 단계의 등식은 (1)에서 증명한 터트 다항식 사이의 등식이고, 터트 다항식은 차례와 상관없는 부분집합의 합으로 정했습니다.
:::

:::check[$e$가 쌍대고리일 때 (1)의 (ii)에서 $M - \{e\}$를 $M/\{e\}$로 바꾸어도 되는가?]
됩니다. $e$가 고리이거나 쌍대고리이면 두 매트로이드가 같습니다. 이것은 [[minors-of-a-matroid|매트로이드의 제한, 축약, 마이너]]의 (5)의 (ii)입니다.
:::
