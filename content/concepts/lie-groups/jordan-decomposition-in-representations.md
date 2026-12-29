---
title: 표현에서의 조르당 분해
title_en: Jordan Decomposition in Representations
aliases: [표현에서 보존되는 조르당 분해, 추상 조르당 분해와 표현, preservation of Jordan decomposition, abstract and usual Jordan decomposition]
kind: theorem
field: lie-groups
msc: ["17B10", "17B20"]
level: undergrad
summary: 선형사상으로 된 반단순 리 대수의 원소는 대각화 가능 부분과 멱영 부분도 그 리 대수에 속하고, 이것이 추상 조르당 분해와 같다. 따라서 반단순 리 대수의 모든 표현은 추상 조르당 분해를 선형사상의 조르당 분해로 옮긴다.
requires: [vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, invariant-subspace-over-a-field, trace-of-linear-map-over-a-field, internal-direct-sum-of-submodules, lie-algebra, representation-of-a-lie-algebra, ideals-and-centralizers-in-a-lie-algebra, common-kernel-of-nilpotent-maps, engel-theorem, radical-of-a-lie-algebra, irreducible-linear-lie-algebra, commuting-diagonalizable-maps-over-c, jordan-chevalley-decomposition-over-c, decomposition-into-simple-ideals, derivations-and-jordan-decomposition-in-semisimple-lie-algebras, schur-lemma-for-lie-algebra-representations, weyl-complete-reducibility-theorem]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "19절 Structure of semisimple Lie algebras, I, 19.1 Semisimple elements, Definition 19.2 와 그 뒤의 글, Proposition 19.3, p.94; 18절의 Theorem 18.8, p.93; 44절의 44.2 Semisimple and unipotent elements, Exercise 44.6, p.227"
    checked: original
    note: "Proposition 19.3 이 추상 조르당 분해의 존재와 유일성이다. Definition 19.2 뒤의 글은 sl_n 에서 반단순인 원소와 멱영인 원소가 행렬의 뜻과 같다고 적는다. Theorem 18.8 이 증명에서 쓰는 완전 가약성이다. Exercise 44.6 은 복소 가약 리 군의 원소가 반단순인지를 충실한 표현 하나에서 판정할 수 있음을 보이게 한다. (3)과 비슷한 물음이다. (1)–(4)의 증명은 완전 가약성과 슈어 보조정리로 이 항목에서 풀어 쓴 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$V$가 $\mathbb{C}$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이라 하자. $V = \{0_V\}$도 허락한다. 선형사상의 대각화 가능 부분과 멱영 부분은 [[jordan-chevalley-decomposition-over-c|조르당–슈발레 분해]]의 것이다. 반단순은 [[radical-of-a-lie-algebra|리 대수의 근기와 반단순 리 대수]]의 것이고($\{0_L\}$도 반단순이다), 반단순 리 대수의 원소 $x$의 추상 조르당 분해 $x = x_s + x_n$과 ad-대각화 가능, ad-멱영은 [[derivations-and-jordan-decomposition-in-semisimple-lie-algebras|반단순 리 대수의 미분과 조르당 분해]]의 것이다. 리 대수 $L(V, V)$와 부분 리 대수는 [[lie-algebra|리 대수]], 표현은 [[representation-of-a-lie-algebra|리 대수의 표현]]의 것이다.

1. (선형사상의 리 대수) $M$이 $L(V, V)$의 부분 리 대수이고 반단순이라 하자. $T \in M$이고 $T$의 대각화 가능 부분이 $S$, 멱영 부분이 $N$이면 $S \in M$이고 $N \in M$이다. 또 $T$를 리 대수 $M$의 원소로 볼 때의 추상 조르당 분해는 $T_s = S$, $T_n = N$이다.
2. (표현) $L$이 $\mathbb{C}$ 위의 유한차원 반단순 리 대수이고 $(V, \sigma)$가 $L$의 표현이며 $x \in L$이면, $\sigma(x_s)$와 $\sigma(x_n)$은 $\sigma(x)$의 대각화 가능 부분과 멱영 부분이다.
3. (따름) $L$, $(V, \sigma)$, $x$가 (2)와 같다고 하자.
   - (i) $x$가 ad-대각화 가능이면 $\sigma(x)$는 대각화 가능이고, $x$가 ad-멱영이면 $\sigma(x)$는 멱영사상이다.
   - (ii) $\sigma$가 단사이면 거꾸로도 성립한다. 곧 $\sigma(x)$가 대각화 가능이면 $x$는 ad-대각화 가능이고, $\sigma(x)$가 멱영사상이면 $x$는 ad-멱영이다.
4. (부분 리 대수) $L$이 $\mathbb{C}$ 위의 유한차원 반단순 리 대수이고 $M$이 $L$의 반단순인 부분 리 대수이며 $x \in M$이라 하자. 리 대수 $M$에서 구한 $x$의 추상 조르당 분해는 $L$에서 구한 것과 같다.
:::

:::english
Let $V$ be a finite-dimensional [[vector-space-over-a-field|vector space]] over $\mathbb{C}$; $V = \{0_V\}$ is allowed. The diagonalizable part and the nilpotent part of a linear map are those of its Jordan–Chevalley decomposition. The Lie algebra $\{0_L\}$ is semisimple. For an element $x$ of a semisimple Lie algebra, $x = x_s + x_n$ is its abstract Jordan decomposition.

1. (Lie algebras of linear maps) Let $M$ be a semisimple Lie subalgebra of $L(V, V)$. If $T \in M$ has diagonalizable part $S$ and nilpotent part $N$, then $S \in M$ and $N \in M$. Moreover the abstract Jordan decomposition of $T$ as an element of the Lie algebra $M$ is $T_s = S$, $T_n = N$.
2. (Representations) If $L$ is a finite-dimensional semisimple Lie algebra over $\mathbb{C}$, $(V, \sigma)$ is a representation of $L$ and $x \in L$, then $\sigma(x_s)$ and $\sigma(x_n)$ are the diagonalizable part and the nilpotent part of $\sigma(x)$.
3. (Consequences) Let $L$, $(V, \sigma)$ and $x$ be as in (2).
   - (i) If $x$ is ad-diagonalizable, then $\sigma(x)$ is diagonalizable; if $x$ is ad-nilpotent, then $\sigma(x)$ is a nilpotent map.
   - (ii) If $\sigma$ is injective, the converses hold: if $\sigma(x)$ is diagonalizable, then $x$ is ad-diagonalizable, and if $\sigma(x)$ is nilpotent, then $x$ is ad-nilpotent.
4. (Subalgebras) Let $L$ be a finite-dimensional semisimple Lie algebra over $\mathbb{C}$, $M$ a semisimple Lie subalgebra of $L$, and $x \in M$. The abstract Jordan decomposition of $x$ computed in the Lie algebra $M$ is the same as the one computed in $L$.
:::

## 직관

반단순 리 대수의 원소 $x$에는 두 부분 $x_s$, $x_n$이 있습니다. 이 분해는 딸림 표현 하나만 보고 정한 것입니다. 표현 $\sigma$가 달라지면 $\sigma(x)$는 전혀 다른 크기의 행렬인데, 그 행렬에도 선형대수의 조르당–슈발레 분해가 있습니다. 두 분해가 서로 관계있을 까닭은 언뜻 보이지 않습니다. 이 정리는 둘이 언제나 맞는다고 말합니다.

그래서 "대각화 가능하다"와 "멱영이다"는 원소 $x$ 자신의 성질이 됩니다. 어느 표현에서 보든 답이 같습니다. $\mathfrak{sl}_2(\mathbb{C})$의 $H$는 모든 표현에서 대각화 가능하고 $X$는 모든 표현에서 멱영입니다.

어려운 것은 (1)에서 $S$와 $N$이 $M$ 밖으로 나가지 않는다는 것입니다. $S$와 $N$은 $T$의 다항식이지만, 리 대수는 합성에 닫혀 있지 않으므로 다항식이라는 것만으로는 부족합니다. 증명은 $S$와 $N$이 $M$의 원소처럼 행동한다는 조건들을 모읍니다. $M$과의 괄호가 $M$에 들고, $M$이 보존하는 부분공간을 보존하고, 그 부분공간에서 대각합이 $0$이라는 조건입니다. 그런 다음 바일의 정리를 써서 이 조건을 모두 만족하는 사상은 $M$의 원소뿐임을 보입니다.

## 증명

:::idea
(1)에서 위의 세 조건을 만족하는 사상 전체를 $M'$이라 하면 $M \subseteq M'$이고 $S, N \in M'$입니다. $M'$을 딸림 작용으로 $M$의 표현으로 보면 바일의 정리에 의해 $M' = M + U$, $M \cap U = \{o\}$이고 $U$는 불변입니다. $U$의 원소는 $M$ 전체와 교환하므로 슈어 보조정리에 의해 $V$의 기약인 조각마다 스칼라이고, 대각합이 $0$이므로 $o$입니다. 따라서 $M' = M$입니다. (2)는 (1)을 $\sigma(L)$에 쓴 것입니다.
:::

:::hint
$[M, M] = M$이므로 $T \in M$과 $M$이 보존하는 부분공간 $W$에서 $\operatorname{tr}(T|_W) = 0$입니다.
:::

:::hint
$\operatorname{ad}(S)$와 $\operatorname{ad}(N)$은 $\operatorname{ad}(T)$의 두 부분이므로, $\operatorname{ad}(T)$가 보존하는 부분공간 $M$을 보존합니다.
:::

:::proof
"JC의 (n)"은 조르당–슈발레 분해의 (n), "추상의 (n)"은 반단순 리 대수의 미분과 조르당 분해의 (n)이다. 괄호는 $[A, B] = A \circ B - B \circ A$이다.

**1의 증명.** 포함사상 $M \to L(V, V)$는 리 대수 $M$의 $V$ 위의 표현이다. 이 표현의 불변 부분공간, 곧 모든 $A \in M$에 대하여 불변인 $V$의 부분공간을 $M$-불변이라 하자. $M'$을 다음을 모두 만족하는 $B \in L(V, V)$ 전체라 하자.

- (가) 모든 $A \in M$에서 $[B, A] \in M$이다.
- (나) $V$의 모든 $M$-불변 부분공간 $W$에 대하여 $W$는 $B$-불변이고 $\operatorname{tr}(B|_W) = 0$이다.

*$M'$은 부분 리 대수이고 $M \subseteq M'$이다.* $M'$은 부분공간이다. $B, B' \in M'$이라 하자. (가)를 만족하는 사상 전체는 $M$의 정규화 부분 리 대수이므로([[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]]의 (4)) $[B, B']$은 (가)를 만족한다. $W$가 $M$-불변이면 $W$는 $[B, B']$-불변이고 $[B, B']|_W = [B|_W, B'|_W]$의 대각합은 $0$이다([[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (3)의 (ii)). 그래서 $[B, B'] \in M'$이다. $A \in M$이면 (가)는 $M$이 부분 리 대수라는 것이다. $M$은 반단순이므로 [[decomposition-into-simple-ideals|단순 아이디얼로의 분해]]의 (4)의 (i)에 의해 $M = [M, M]$이고, $A$는 $[A_1, A_2]$($A_1, A_2 \in M$) 꼴의 원소의 유한 합이다. 따라서 $M$-불변인 $W$에서 $\operatorname{tr}(A|_W) = 0$이고 (나)도 성립한다.

*$S, N \in M'$이다.* $\operatorname{ad}$를 리 대수 $L(V, V)$의 딸림 표현이라 하자. JC의 (5)의 (ii)에 의해 $\operatorname{ad}(S)$와 $\operatorname{ad}(N)$은 $\operatorname{ad}(T)$의 대각화 가능 부분과 멱영 부분이다. $T \in M$이므로 $\operatorname{ad}(T)$는 $M$을 $M$ 안으로 보내고, JC의 (4)에 의해 $\operatorname{ad}(S)$와 $\operatorname{ad}(N)$도 그렇다. 이것이 (가)이다. $W$가 $M$-불변이면 $W$는 $T$-불변이므로 JC의 (4)에 의해 $S$-불변이고 $N$-불변이며, $N|_W$는 멱영사상이다. [[engel-theorem|엥겔 정리]]의 (3)에 의해 $\operatorname{tr}(N|_W) = 0$이고, $T \in M \subseteq M'$이므로 $\operatorname{tr}(S|_W) = \operatorname{tr}(T|_W) - \operatorname{tr}(N|_W) = 0$이다. 이것이 (나)이다.

*$M' = M$이다.* $A \in M$에서의 값이, $B \in M'$을 $[A, B]$로 보내는 사상인 함수는 $M'$의 딸림 표현을 $M$으로 제한한 것이므로 $M$의 $M'$ 위의 표현이고, $M$은 그 불변 부분공간이다. [[weyl-complete-reducibility-theorem|바일의 완전 가약성 정리]]의 (1)에 의해 $M' = M + U$, $M \cap U = \{o\}$인 불변 부분공간 $U$가 있다. $B \in U$, $A \in M$이면 $[A, B] \in U$이고, (가)에 의해 $[A, B] = -[B, A] \in M$이므로 $[A, B] = o$이다. 곧 $B$는 $M$의 모든 원소와 교환한다. 바일의 완전 가약성 정리의 (2)에 의해 $V$는 $M$-불변이고 기약인 부분공간 $W_1, \dots, W_k$의 내부 직합이다. 각 $W_i$는 (나)에 의해 $B$-불변이고 $B|_{W_i}$는 부분표현 $W_i$에서 자신으로의 얽힘 사상이므로, [[schur-lemma-for-lie-algebra-representations|리 대수의 표현의 슈어 보조정리]]의 (2)에 의해 $B|_{W_i}$는 $\operatorname{tr}(B|_{W_i})/\dim_{\mathbb{C}} W_i = 0$을 곱하는 사상이다. $V$는 $W_1, \dots, W_k$의 합이므로 $B = o$이다. 따라서 $U = \{o\}$이고 $M' = M$이다. 그래서 $S, N \in M$이다.

*추상 조르당 분해와 같다.* $T = S + N$이고 $[S, N] = o$이다. JC의 (5)의 (i)에 의해 $L(V, V)$ 위의 $\operatorname{ad}(S)$는 대각화 가능이고, 이것을 불변 부분공간 $M$으로 제한한 것도 대각화 가능이다([[commuting-diagonalizable-maps-over-c|교환하는 대각화 가능 사상]]의 (2)). [[common-kernel-of-nilpotent-maps|멱영사상의 공통 핵]]의 (2)에 의해 $\operatorname{ad}(N)$을 $M$으로 제한한 것은 멱영사상이다. 곧 $S$는 리 대수 $M$에서 ad-대각화 가능이고 $N$은 ad-멱영이므로, 추상의 (3)의 유일성에 의해 $T_s = S$, $T_n = N$이다.

**2의 증명.** 단순 아이디얼로의 분해의 (4)의 (iii)에 의해 $M = \operatorname{Ran} \sigma$는 $L(V, V)$의 반단순인 부분 리 대수이고, $\sigma : L \to M$은 전사인 준동형이다. 추상의 (4)의 (iv)에 의해 $M$에서 $\sigma(x)_s = \sigma(x_s)$, $\sigma(x)_n = \sigma(x_n)$이고, (1)에 의해 이 둘은 $\sigma(x)$의 대각화 가능 부분과 멱영 부분이다.

**3의 증명.** (i) $x$가 ad-대각화 가능이면 $x_n = 0_L$이고(추상의 (4)의 (ii)), (2)에 의해 $\sigma(x)$의 멱영 부분이 $o$이므로 $\sigma(x)$는 대각화 가능이다(JC의 (3)의 (iii)). $x$가 ad-멱영이면 $x_s = 0_L$이고 $\sigma(x)$의 대각화 가능 부분이 $o$이므로 $\sigma(x)$는 멱영사상이다. (ii) $\sigma(x)$가 대각화 가능이면 $\sigma(x_n) = o$이고, $\sigma$가 단사이므로 $x_n = 0_L$이다. $\sigma(x)$가 멱영사상이면 $\sigma(x_s) = o$이고 $x_s = 0_L$이다. 다시 추상의 (4)의 (ii)를 쓴다.

**4의 증명.** $L$의 딸림 표현 $\operatorname{ad}$를 $M$으로 제한하면 $M$의 $L$ 위의 표현이다. $M$에서 구한 분해를 $x = a + b$($a$가 ad-대각화 가능한 쪽)라 하면 (2)에 의해 $\operatorname{ad}(a)$는 $L$ 위의 사상 $\operatorname{ad}(x)$의 대각화 가능 부분이다. $L$에서 구한 $x_s$의 $\operatorname{ad}(x_s)$도 그렇다(추상의 (3)). $L$이 반단순이므로 $\operatorname{ad}$는 단사이고(리 대수의 근기와 반단순 리 대수의 (3)) $a = x_s$이다. 따라서 $b = x - a = x_n$이다.
:::

## 예시와 반례

:::example[대각합이 0 인 3×3 행렬의 두 부분]
$\mathfrak{sl}_3(\mathbb{C})$는 반단순입니다([[irreducible-linear-lie-algebra|기약으로 작용하는 리 대수의 근기]]의 (5)).
$$
A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -2 \end{pmatrix}
$$
의 대각화 가능 부분은 $\operatorname{diag}(1, 1, -2)$이고 멱영 부분은 $E_{1,2}$입니다. 둘의 대각합은 모두 $0$이므로 (1)이 말하는 대로 $\mathfrak{sl}_3(\mathbb{C})$에 속합니다. $8$차원 공간 위의 $\operatorname{ad}(A)$를 따로 분해하지 않아도, 그 두 부분은 $\operatorname{ad}(\operatorname{diag}(1, 1, -2))$와 $\operatorname{ad}(E_{1,2})$입니다.
:::

:::example[행렬이 대각화 가능한지 보고 판정하기]
$\mathfrak{sl}_2(\mathbb{C})$의 원소 $X + Y = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$은 고윳값이 $1$, $-1$로 서로 달라 대각화 가능합니다. 표준 표현은 단사이므로 (3)의 (ii)에 의해 $X + Y$는 ad-대각화 가능이고, (3)의 (i)에 의해 $\mathfrak{sl}_2(\mathbb{C})$의 모든 표현 $\sigma$에서 $\sigma(X) + \sigma(Y)$는 대각화 가능합니다. $\sigma(X)$와 $\sigma(Y)$가 각각 멱영사상인데도 그렇습니다.
:::

:::counterexample[반단순이 아니면 두 부분이 밖으로 나갈 수 있다]
$T = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$이고 $M = \operatorname{span}_{\mathbb{C}}(T)$라 합시다. $M$은 $1$차원 가환 리 대수이고 반단순이 아닙니다. $T$의 대각화 가능 부분은 $I_2$이고 멱영 부분은 $E_{1,2}$인데, 둘 다 $T$의 상수배가 아니므로 $M$에 속하지 않습니다.
:::

:::counterexample[반단순이 아니면 ad-대각화 가능이 표현으로 옮겨지지 않는다]
가환 리 대수 $L = \mathbb{C}$에서는 모든 $\operatorname{ad}(x)$가 $o$이고, $o$는 대각화 가능하면서 멱영입니다. 표현 $\sigma(x) = xT_N$, $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$에서 $\sigma(1)$은 대각화 가능하지 않고, 표현 $\sigma'(x) = x\,i_{\mathbb{C}}$에서 $\sigma'(1)$은 멱영이 아닙니다. (3)의 (i)에는 반단순이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[(3)의 (ii)에서 $\sigma$가 단사라는 가정을 뺄 수 있는가?]
뺄 수 없습니다. $\sigma$가 $\mathfrak{sl}_2(\mathbb{C})$의 자명한 표현이면 $\sigma(X) = o$는 대각화 가능하지만 $X$는 ad-대각화 가능이 아닙니다. $X$는 ad-멱영이고 $X \ne O$이기 때문입니다.
:::

:::check[$L$이 반단순이고 $x \in L$의 모든 표현 $\sigma$에서 $\sigma(x)$가 대각화 가능하면서 멱영이면 $x$는 무엇인가?]
$x = 0_L$입니다. 딸림 표현에서 보면 $x$는 ad-대각화 가능이고 ad-멱영이므로 $x_n = 0_L$이고 $x_s = 0_L$입니다.
:::
