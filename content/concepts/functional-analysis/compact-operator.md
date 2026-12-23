---
title: 콤팩트 작용소
title_en: Compact Operator
aliases: [완전연속 작용소, 유한 계수 작용소, 유한 계수, compact operator, completely continuous operator, finite-rank operator]
kind: definition
field: functional-analysis
msc: ["47B07", "47B01", "47B37", "03E25"]
level: undergrad
summary: 유계인 집합을 완전유계인 집합으로 보내는 선형사상을 콤팩트 작용소라 한다. 콤팩트 작용소가 합, 스칼라배, 유계 작용소와의 합성, 작용소 노름의 극한에 닫혀 있다는 것과 유한 계수 작용소가 콤팩트라는 것을 보이고, 항등함수와 곱셈 작용소가 콤팩트일 조건을 구한다.
requires: [normed-space, bounded-linear-operator, space-of-bounded-operators, totally-bounded, compact-space, interior-and-closure, compact-unit-ball-and-finite-dimension, norms-on-finite-dimensional-spaces, open-ball, image-and-preimage, finite-preimages-lemma, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, rank-nullity-over-a-field, basis-extension-over-a-field, dimension-over-a-field, span-and-independence-over-a-field, invariant-subspace-over-a-field, invertible-operators-and-neumann-series, spectrum-of-an-operator, operators-on-sequence-spaces, finitely-supported-and-null-functions, lp-space-on-a-set, finite-set, image-of-finite-set]
sources:
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "7.1 Compact Operators, 7.1.1, 7.1.2 Definition, 7.1.3, 7.1.4 Proposition 과 증명 (p.32); 7.1.8 (p.33)"
    checked: original
    note: "7.1.2 가 이 항목의 정의이고, 출처는 한 힐베르트 공간에서 자신으로 가는 작용소에 적으며 7.1.8 에서 두 힐베르트 공간 사이로 넓힐 수 있다고 적는다. 이 항목은 노름공간 사이에서 정의한다. 7.1.1 은 콤팩트 작용소를 특징짓는 여러 조건이 'These conditions may not be equivalent in the absence of CC' 라고 적고(CC 는 가산 선택이다), 이 정의가 'the best and most useful one' 으로 보인다고 적는다. 7.1.3 이 (2)의 첫 문장과 (6)의 첫 문장이고, 7.1.4 의 증명의 앞의 두 부분이 (3)과 (5)이다."
  - ref: arcozzi-functional-analysis
    loc: "4.1.1 Compact subsets of Banach spaces, Corollary 4.1 (pp.93–94); 4.1.2 Compact operators: generalities, 정의, 유한 계수 작용소, Exercise 4.1 (p.94), Proposition 4.1 (p.95); 4.2.2 의 Theorem 4.5 (p.99); 7.9.2 Compact self-adjoint operators and their inverses 의 첫 문장 (p.230)"
    checked: original
    note: "출처의 4.1.2 소절은 바나흐 공간 사이의 작용소가 닫힌 단위 공을 콤팩트 집합으로 보낼 때 콤팩트라 하고, 7.9.2 소절은 단위 공의 상의 폐포가 콤팩트일 때라고 한다. (2)의 둘째 문장은 뒤의 조건에서 이 항목의 뜻이 나온다는 것이다. 앞의 조건과의 차이는 반례 '상이 닫혀 있지 않은 유한 계수 작용소'에 있다. 출처는 p.94 에서 상이 유한차원인 유계 작용소가 콤팩트라고 하며 그 까닭으로 단위 공의 상이 'both bounded and closed in Y' 라고 적는데, 이 반례에서는 상이 유계이지만 닫혀 있지 않다. 폐포로 말하면 (6)의 첫 문장이 된다. Corollary 4.1 은 바나흐 공간의 단위 공이 콤팩트인 것이 유한차원인 것과 같다는 것으로, (7)의 첫 문장과 이어진다. Exercise 4.1 은 ℓ² 위의 곱셈 작용소의 상이 유한차원일 조건과 콤팩트일 조건을 묻고, 뒤의 것이 (9)에서 번호 집합이 자연수이고 p = 2 인 경우이다. Proposition 4.1 은 무한차원 바나흐 공간 위의 콤팩트 작용소가 전사가 아니라는 더 강한 진술이고, 출처는 열린 사상 정리를 쓴다. (7)은 가역이 아니라는 것만 말한다. Theorem 4.5 의 둘째 문장이 가분 힐베르트 공간에서의 (8)이고, 출처는 고유공간의 정규직교 기저의 상으로 증명한다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/Normed/Operator/Compact/Basic.lean, IsCompactOperator :70, isCompactOperator_iff_isCompact_closure_image_closedBall :192, IsCompactOperator.add :238, IsCompactOperator.comp_clm :272, IsCompactOperator.clm_comp :286, IsCompactOperator.codRestrict :309, IsCompactOperator.restrict :334, isClosed_setOfPred_isCompactOperator :418"
    checked: original
    note: "IsCompactOperator 는 어떤 콤팩트 집합의 역상이 0 의 근방이라는 조건으로 정의하고, :192 가 닫힌 공의 상의 폐포로 하는 판정이다. add 와 두 합성이 (3), codRestrict 와 restrict 가 (4), :418 이 (5)에 해당한다."
  - ref: lebl-basic-analysis-2
    loc: "11.6 Equicontinuity and the Arzelà–Ascoli theorem, 콤팩트 작용소를 말하는 문단 (p.176), Exercise 11.6.4 의 b) (p.177)"
    checked: original
    note: "출처는 C([0, 1], ℂ) 위의 적분 작용소에서 단위 공의 상의 폐포가 콤팩트이면 콤팩트 작용소라 부른다. (2)의 둘째 문장의 조건이다. 연습문제의 b)는 0 부터 x 까지의 적분을 취하는 작용소에서 닫힌 단위 공의 상이 닫혀 있지 않음을 보이라는 것이고, 반례 '상이 닫혀 있지 않은 유한 계수 작용소'와 같은 현상을 유한 계수가 아닌 작용소에서 본다."
  - ref: teschl-ode-dynamical-systems
    loc: "5.2 Compact symmetric operators, 콤팩트 작용소의 정의 (p.150), Problem 5.9 (p.152)"
    checked: original
    note: "출처는 내적공간에서 유계인 수열의 상에 언제나 수렴하는 부분수열이 있을 때 콤팩트라 한다. 이 항목은 수열 대신 완전유계로 정의한다. Problem 5.9 는 콤팩트 작용소가 유계라는 것과 유계 작용소와 콤팩트 작용소의 곱이 콤팩트라는 것을 보이라는 문제로, (2)의 첫 문장과 (3)의 둘째 문장에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$와 노름공간, 유계인 부분집합은 [[normed-space|노름공간]]의 것이고, 닫힌 공 $C(x, r)$는 [[open-ball|열린 공]], 상 $T(A) = \{Tx : x \in A\}$는 [[image-and-preimage|상과 역상]]의 것이다. 유계 작용소와 $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]], $\mathscr{L}(X, Y)$와 합성 $ST$는 [[space-of-bounded-operators|유계 작용소의 공간]], 선형사상과 $\operatorname{Ker}$, $\operatorname{Ran}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 영사상 $o$와 항등함수 $i_X$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. 유한차원과 무한차원은 $\mathbb{K}$ 위에서 [[dimension-over-a-field|체 위의 차원]]의 뜻이다. 완전유계인 부분집합은 [[totally-bounded|완전유계]], 콤팩트 부분집합은 [[compact-space|콤팩트 공간]], 폐포는 [[interior-and-closure|내부와 폐포]]의 것이다. $W$, $X$, $Y$, $Z$는 $\mathbb{K}$ 위의 노름공간이고 $C = C(0_X, 1)$이다.

**콤팩트 작용소.** 선형사상 $T : X \to Y$가 **콤팩트 작용소**(compact operator)인 것은 정확히, $X$의 모든 유계인 부분집합 $A$에 대하여 $T(A)$가 $Y$에서 완전유계일 때이다. 이때 "$T$는 콤팩트이다"라고도 한다.

**유한 계수.** $T \in \mathscr{L}(X, Y)$이고 $\operatorname{Ran} T$가 유한차원일 때 $T$를 **유한 계수 작용소**(finite-rank operator)라 한다.

다음이 성립한다.

1. (단위 공으로 판정하기) 선형사상 $T : X \to Y$에 대하여 다음은 서로 같은 말이다.
   - (a) $T$는 콤팩트 작용소이다.
   - (b) $T(C)$는 $Y$에서 완전유계이다.
   - (c) 양의 실수 $\varepsilon$마다 $C$의 유한 부분집합 $G$가 있어, 모든 $x \in C$에 대하여 $\lVert Tx - Tg \rVert_Y < \varepsilon$인 $g \in G$가 있다.
2. (유계와 폐포) 콤팩트 작용소는 유계 작용소이다. 선형사상 $T : X \to Y$에 대하여 $T(C)$의 폐포가 $Y$의 콤팩트 부분집합이면 $T$는 콤팩트 작용소이다.
3. (연산) $T, T' : X \to Y$가 콤팩트 작용소이고 $\alpha \in \mathbb{K}$이면 $\alpha T + T'$은 콤팩트 작용소이다. $R \in \mathscr{L}(W, X)$이고 $S \in \mathscr{L}(Y, Z)$이면 $TR$와 $ST$는 콤팩트 작용소이다.
4. (제한과 공역) $T : X \to Y$가 콤팩트 작용소라 하자. $E$가 $X$의 부분공간이면 제한 $T|_E : E \to Y$는 콤팩트 작용소이다. $Y_0$이 $\operatorname{Ran} T$를 포함하는 $Y$의 부분공간이면, $T$를 $X$에서 $Y_0$으로의 사상으로 본 것도 콤팩트 작용소이다. 특히 $X = Y$이고 $E$가 [[invariant-subspace-over-a-field|T-불변 부분공간]]이면 $T|_E : E \to E$는 콤팩트 작용소이다.
5. (작용소 노름의 극한) $T \in \mathscr{L}(X, Y)$이고, 양의 실수 $\varepsilon$마다 $\lVert T - S \rVert_{\mathrm{op}} < \varepsilon$인 콤팩트 작용소 $S : X \to Y$가 있으면, $T$는 콤팩트 작용소이다. 따라서 $X$에서 $Y$로의 콤팩트 작용소 전체의 집합은 $\mathscr{L}(X, Y)$의 닫힌 부분공간이고, 콤팩트 작용소의 수열이 $\mathscr{L}(X, Y)$에서 $T$로 수렴하면 $T$는 콤팩트 작용소이다.
6. (유한 계수) 유한 계수 작용소는 콤팩트 작용소이다. $X$가 유한차원이면 모든 선형사상 $X \to Y$가, $Y$가 유한차원이면 모든 $T \in \mathscr{L}(X, Y)$가 유한 계수 작용소이고 콤팩트 작용소이다. $T, T' \in \mathscr{L}(X, Y)$가 유한 계수 작용소이고 $\alpha \in \mathbb{K}$, $R \in \mathscr{L}(W, X)$, $S \in \mathscr{L}(Y, Z)$이면 $\alpha T + T'$, $TR$, $ST$도 유한 계수 작용소이다.
7. (항등함수) $i_X$가 콤팩트 작용소인 것은 정확히 $X$가 유한차원일 때이다. $X$가 무한차원이고 $T : X \to X$가 콤팩트 작용소이면, $T$는 [[invertible-operators-and-neumann-series|가역]]이 아니다. 곧 $0 \in \operatorname{Sp}(T)$이다([[spectrum-of-an-operator|작용소의 스펙트럼]]).
8. (고유공간) $T : X \to X$가 콤팩트 작용소이고 $\lambda \in \mathbb{K}$, $\lambda \ne 0$이면 $\operatorname{Ker}(\lambda i_X - T)$는 유한차원이다.
9. (곱셈 작용소) $I$가 집합이고 $1 \le p \le \infty$이며 $a \in \ell^\infty(I)$라 하자. [[operators-on-sequence-spaces|수열공간의 곱셈 작용소]] $\mathsf{M}_a : \ell^p(I) \to \ell^p(I)$가 콤팩트 작용소인 것은 정확히 $a$가 [[finitely-supported-and-null-functions|0 으로 가는 함수]]일 때, 곧 $a \in \mathrm{c}_0(I)$일 때이다.
:::

:::english
The convention on scalars $\mathbb{K}$, normed spaces and bounded subsets are as in the entry on normed spaces, the closed ball $C(x, r)$ is as in the entry on open balls, and the image $T(A) = \{Tx : x \in A\}$ is as in the entry on images and preimages. Bounded operators and $\lVert \cdot \rVert_{\mathrm{op}}$ are as in the entry on bounded operators and the operator norm, $\mathscr{L}(X, Y)$ and the composition $ST$ are as in the entry on the space of bounded operators, linear maps, $\operatorname{Ker}$ and $\operatorname{Ran}$ are as in the entry on linear maps over a field, and the zero map $o$ and the identity function $i_X$ are as in the entry on matrices and linear maps over a field. Finite-dimensional and infinite-dimensional are meant over $\mathbb{K}$ in the sense of the entry on dimension over a field. Totally bounded subsets are as in the entry on total boundedness, compact subsets are as in the entry on compact spaces, and closures are as in the entry on interior and closure. $W$, $X$, $Y$, $Z$ are normed spaces over $\mathbb{K}$, and $C = C(0_X, 1)$.

**Compact operators.** A linear map $T : X \to Y$ is a **compact operator** exactly when, for every bounded subset $A$ of $X$, the set $T(A)$ is totally bounded in $Y$. We then also say "$T$ is compact".

**Finite rank.** When $T \in \mathscr{L}(X, Y)$ and $\operatorname{Ran} T$ is finite-dimensional, we call $T$ a **finite-rank operator**.

The following hold.

1. (Criterion by the unit ball) For a linear map $T : X \to Y$ the following are equivalent.
   - (a) $T$ is a compact operator.
   - (b) $T(C)$ is totally bounded in $Y$.
   - (c) For every positive real number $\varepsilon$ there is a finite subset $G$ of $C$ such that for every $x \in C$ there is $g \in G$ with $\lVert Tx - Tg \rVert_Y < \varepsilon$.
2. (Boundedness and closure) A compact operator is a bounded operator. For a linear map $T : X \to Y$, if the closure of $T(C)$ is a compact subset of $Y$, then $T$ is a compact operator.
3. (Operations) If $T, T' : X \to Y$ are compact operators and $\alpha \in \mathbb{K}$, then $\alpha T + T'$ is a compact operator. If $R \in \mathscr{L}(W, X)$ and $S \in \mathscr{L}(Y, Z)$, then $TR$ and $ST$ are compact operators.
4. (Restriction and codomain) Let $T : X \to Y$ be a compact operator. If $E$ is a subspace of $X$, then the restriction $T|_E : E \to Y$ is a compact operator. If $Y_0$ is a subspace of $Y$ containing $\operatorname{Ran} T$, then $T$ regarded as a map from $X$ to $Y_0$ is also a compact operator. In particular, if $X = Y$ and $E$ is a $T$-invariant subspace, then $T|_E : E \to E$ is a compact operator.
5. (Limits in the operator norm) If $T \in \mathscr{L}(X, Y)$ and for every positive real number $\varepsilon$ there is a compact operator $S : X \to Y$ with $\lVert T - S \rVert_{\mathrm{op}} < \varepsilon$, then $T$ is a compact operator. Hence the set of all compact operators from $X$ to $Y$ is a closed subspace of $\mathscr{L}(X, Y)$, and if a sequence of compact operators converges to $T$ in $\mathscr{L}(X, Y)$, then $T$ is a compact operator.
6. (Finite rank) A finite-rank operator is a compact operator. If $X$ is finite-dimensional, every linear map $X \to Y$ is a finite-rank operator and a compact operator, and if $Y$ is finite-dimensional, so is every $T \in \mathscr{L}(X, Y)$. If $T, T' \in \mathscr{L}(X, Y)$ are finite-rank operators, $\alpha \in \mathbb{K}$, $R \in \mathscr{L}(W, X)$ and $S \in \mathscr{L}(Y, Z)$, then $\alpha T + T'$, $TR$ and $ST$ are also finite-rank operators.
7. (The identity function) $i_X$ is a compact operator exactly when $X$ is finite-dimensional. If $X$ is infinite-dimensional and $T : X \to X$ is a compact operator, then $T$ is not invertible. That is, $0 \in \operatorname{Sp}(T)$ (as in the entry on the spectrum of an operator).
8. (Eigenspaces) If $T : X \to X$ is a compact operator and $\lambda \in \mathbb{K}$, $\lambda \ne 0$, then $\operatorname{Ker}(\lambda i_X - T)$ is finite-dimensional.
9. (Multiplication operators) Let $I$ be a set, $1 \le p \le \infty$ and $a \in \ell^\infty(I)$. The multiplication operator $\mathsf{M}_a : \ell^p(I) \to \ell^p(I)$ is a compact operator exactly when $a$ is a null function, that is, when $a \in \mathrm{c}_0(I)$.
:::

## 직관

유한차원 공간에서는 유계인 집합을 작은 공 유한 개로 언제나 덮을 수 있습니다. 무한차원에서는 단위 공부터 그럴 수 없습니다. 서로 멀리 떨어진 방향이 끝없이 있기 때문입니다. 콤팩트 작용소는 이런 집합을 다시 유한 개의 작은 공으로 덮이게 만드는 작용소입니다. 정의역이 무한차원이어도, 허용하는 오차를 하나 정하면 그 작용소가 내는 값은 유한 개의 값으로 대신할 수 있습니다.

(9)의 곱셈 작용소에서 그 모습이 보입니다. $\mathsf{M}_a$는 $e_s$ 방향을 $a(s)$배 합니다. 오차 $\varepsilon$보다 크게 남는 방향이 유한 개이면 나머지는 무시해도 됩니다. 크게 남는 방향이 무한히 많으면 서로 멀리 떨어진 값이 그대로 무한히 많이 남습니다.

콤팩트 작용소를 단위 공의 상의 폐포가 콤팩트라는 조건으로 정의하는 책도 있습니다. (2)에 의해 그런 작용소는 여기서도 콤팩트 작용소입니다. 이 항목은 완전유계로 정의합니다. 아래의 성질은 모두 유한 개의 공으로 덮는다는 것만으로 증명되기 때문입니다.

## 증명

:::idea
모든 것이 유한 개의 공으로 덮는 일이다. (3)은 두 덮개의 중심을 더하거나 옮기고, (5)는 가까운 작용소의 덮개를 조금 넓혀 쓴다. (6)은 유한차원 공간에서 유계인 집합이 완전유계라는 것이다. (7)과 (8)은 항등함수가 콤팩트이면 단위 공이 완전유계가 된다는 데서 나온다.
:::

:::hint
(1)에서 (c)를 알 때 반지름 $r$인 공에 든 벡터 $x$는 $r^{-1}x$로 줄여서 보라.
:::

:::hint
(8)에서 $E = \operatorname{Ker}(\lambda i_X - T)$로 두면 $T$를 $E$로 제한한 것은 $\lambda i_E$이다.
:::

:::hint
(9)에서 $|a(s)| \ge \varepsilon$이고 $|a(t)| \ge \varepsilon$이며 $s \ne t$이면 $\mathsf{M}_a e_s$와 $\mathsf{M}_a e_t$는 거리가 $\varepsilon$ 이상이다.
:::

:::proof
**(1).** (a)이면 (b)이다. $C$가 유계이기 때문이다. (b)를 가정하고 $\varepsilon > 0$이라 하자. 완전유계의 (3)에 의해 $T(C)$의 유한 부분집합 $G'$이 있어 $T(C)$의 모든 점이 $G'$의 어떤 점과의 거리가 $\varepsilon$보다 작다. [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (3)에 의해 $T(G) = G'$인 $C$의 유한 부분집합 $G$가 있고, 이 $G$가 (c)를 만족한다. (c)를 가정하고 $A$가 $X$의 유계인 부분집합이라 하자. $A \subseteq C(0_X, r)$인 실수 $r > 0$이 있다. $\varepsilon > 0$에 대하여 $\varepsilon r^{-1}$에 (c)를 써서 $G$를 얻는다. $x \in A$이면 $r^{-1}x \in C$이므로 $\lVert T(r^{-1}x) - Tg \rVert_Y < \varepsilon r^{-1}$인 $g \in G$가 있고, $r$배 하면 $\lVert Tx - T(rg) \rVert_Y < \varepsilon$이다. 따라서 $T(A)$는 $\{T(rg) : g \in G\}$의 점을 중심으로 하는 반지름 $\varepsilon$인 공으로 덮인다.

**(2).** $T$가 콤팩트이면 $T(C)$는 완전유계이므로 완전유계의 (1)에 의해 유계이고, 유계 작용소와 작용소 노름의 (1)에 의해 $T$는 유계 작용소이다. $T(C)$의 폐포가 콤팩트이면 완전유계의 (4)에 의해 폐포가 완전유계이고, (2)에 의해 그 부분집합 $T(C)$도 완전유계이다. (1)에 의해 $T$는 콤팩트이다.

**(3).** $A$가 $X$의 유계인 부분집합이고 $\varepsilon > 0$이라 하자. $\delta = \frac{\varepsilon}{2(|\alpha| + 1)}$로 두고, $T(A)$를 덮는 반지름 $\delta$인 공들의 중심의 유한집합 $F$와 $T'(A)$를 덮는 반지름 $\frac{\varepsilon}{2}$인 공들의 중심의 유한집합 $F'$을 잡는다. $x \in A$이면 $\lVert Tx - y \rVert_Y < \delta$인 $y \in F$와 $\lVert T'x - y' \rVert_Y < \frac{\varepsilon}{2}$인 $y' \in F'$이 있고
$$
\begin{aligned}
&\lVert (\alpha T + T')x - (\alpha y + y') \rVert_Y \\
&\quad \le |\alpha|\,\delta + \tfrac{\varepsilon}{2} < \varepsilon
\end{aligned}
$$
이다. $\{\alpha y + y' : y \in F,\ y' \in F'\}$은 유한집합이다. 따라서 $\alpha T + T'$은 콤팩트이다.

$B$가 $W$의 유계인 부분집합이면 $R(B)$는 $X$에서 유계이므로 $TR(B) = T(R(B))$는 완전유계이다. $ST$에 대해서는, $\delta = \varepsilon (\lVert S \rVert_{\mathrm{op}} + 1)^{-1}$로 두고 $T(A)$를 덮는 반지름 $\delta$인 공들의 중심의 유한집합 $F$를 잡는다. $\lVert Tx - y \rVert_Y < \delta$이면 $\lVert STx - Sy \rVert_Z \le \lVert S \rVert_{\mathrm{op}}\, \delta < \varepsilon$이므로 $ST(A)$는 $S(F)$의 점을 중심으로 하는 반지름 $\varepsilon$인 공으로 덮인다.

**(4).** $E$의 유계인 부분집합은 $X$의 유계인 부분집합이므로 $T|_E$는 콤팩트이다. $T(A) \subseteq Y_0$이면 완전유계의 (3)에 의해 $T(A)$가 $Y$에서 완전유계인 것과 $Y_0$에서 완전유계인 것은 같다. 마지막 문장은 두 말을 이어 쓴 것이다.

**(5).** $\varepsilon > 0$이라 하고 $\lVert T - S \rVert_{\mathrm{op}} < \frac{\varepsilon}{2}$인 콤팩트 작용소 $S$를 잡는다. $S(C)$를 덮는 반지름 $\frac{\varepsilon}{2}$인 공들의 중심의 유한집합을 $F$라 하자. $x \in C$이면 $\lVert Sx - y \rVert_Y < \frac{\varepsilon}{2}$인 $y \in F$가 있고
$$
\begin{aligned}
\lVert Tx - y \rVert_Y &\le \lVert Tx - Sx \rVert_Y \\
&\quad + \lVert Sx - y \rVert_Y \\
&< \varepsilon
\end{aligned}
$$
이다. 따라서 $T(C)$는 완전유계이고 (1)에 의해 $T$는 콤팩트이다. 영사상은 $T(A) \subseteq \{0_Y\}$이므로 콤팩트이고, (2), (3)에 의해 콤팩트 작용소 전체는 $\mathscr{L}(X, Y)$의 부분공간이다. 방금 보인 것은 이 부분공간의 폐포가 자신에 포함된다는 말이고, 수열의 극한도 가정을 만족한다.

**(6).** $T$가 유한 계수 작용소이고 $A$가 $X$에서 유계이면 $T(A)$는 유한차원 노름공간 $\operatorname{Ran} T$의 유계인 부분집합이다. [[compact-unit-ball-and-finite-dimension|단위 공이 콤팩트인 노름공간은 유한차원이다]]의 (3)에 의해 $T(A)$는 $\operatorname{Ran} T$에서, 따라서 $Y$에서도 완전유계이다. $X$가 유한차원이면 [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (4)에 의해 모든 선형사상 $X \to Y$가 유계 작용소이고, [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (1)에 의해 상이 유한차원이다. $Y$가 유한차원이면 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 상이 유한차원이다.

$u_1, \dots, u_m$이 $\operatorname{Ran} T$를, $v_1, \dots, v_n$이 $\operatorname{Ran} T'$을 생성하면 $\alpha T + T'$의 상은 두 열을 이어 붙인 열의 생성에 포함된다. $TR$의 상은 $\operatorname{Ran} T$에 포함되고, $ST$의 상은 $Su_1, \dots, Su_m$의 생성이다. 유한차원인 공간의 부분공간은 유한차원이므로 셋 모두 유한 계수 작용소이다.

**(7).** $i_X(C) = C$이므로 (1)에 의해 $i_X$가 콤팩트인 것은 정확히 $C$가 완전유계일 때이다. 이것은 단위 공이 콤팩트인 노름공간은 유한차원이다의 (3)에 의해 $X$가 유한차원이라는 것과 같다. $T$가 콤팩트이고 가역이면 (3)에 의해 $i_X = T^{-1}T$가 콤팩트이므로 $X$는 유한차원이다. $T$가 가역이 아니면 $0 \cdot i_X - T = -T$도 가역이 아니므로 $0 \in \operatorname{Sp}(T)$이다.

**(8).** $E = \operatorname{Ker}(\lambda i_X - T)$라 하자. 모든 $x \in E$에서 $Tx = \lambda x \in E$이므로 $E$는 $T$-불변이고 $T|_E = \lambda i_E$이다. (4)에 의해 $\lambda i_E$는 콤팩트이고, $\lambda \ne 0$이므로 (3)에 의해 $i_E = \lambda^{-1}(\lambda i_E)$도 콤팩트이다. (7)에 의해 $E$는 유한차원이다.

**(9).** $a \in \mathrm{c}_0(I)$이고 $\varepsilon > 0$이면 수열공간의 곱셈 작용소와 밀기 작용소의 (4)의 (ii)에 의해 $\lVert \mathsf{M}_a - \mathsf{M}_{a_F} \rVert_{\mathrm{op}} < \varepsilon$인 유한집합 $F \subseteq I$가 있다. $a_F \in \mathrm{c}_{00}(I)$이므로 그 (iii)에 의해 $\mathsf{M}_{a_F}$는 유한 계수 작용소이고 (6)에 의해 콤팩트이다. (5)에 의해 $\mathsf{M}_a$는 콤팩트이다.

거꾸로 $\mathsf{M}_a$가 콤팩트라 하고 $\varepsilon > 0$에 대하여 $E = \{s \in I : |a(s)| \ge \varepsilon\}$이라 하자. $e_s \in C$이고 $\mathsf{M}_a e_s = a(s)\,e_s$이다. $s, t \in E$이고 $s \ne t$이면 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 (4)의 (i)에 의해
$$
\begin{aligned}
&\lVert \mathsf{M}_a e_s - \mathsf{M}_a e_t \rVert_{\ell^p} \\
&\quad \ge |a(s)| \ge \varepsilon
\end{aligned}
$$
이다. 왼쪽 벡터의 $s$에서의 값이 $a(s)$이기 때문이다. $\mathsf{M}_a(C)$를 덮는 반지름 $\frac{\varepsilon}{2}$인 공들의 중심의 유한집합을 $F$라 하자. 삼각부등식에 의해, $F$의 점 $y$마다 $\lVert \mathsf{M}_a e_s - y \rVert_{\ell^p} < \frac{\varepsilon}{2}$인 $s \in E$는 많아야 하나이다. 그런 $s$가 있는 $y \in F$ 전체의 집합 $F_0$에서, $y$를 그 $s$로 보내는 함수 $F_0 \to E$를 생각하면 $F$가 $\mathsf{M}_a(C)$를 덮으므로 이 함수는 전사이다. [[image-of-finite-set|유한집합의 상]]의 (4)에 의해 $E$는 유한집합이다. $\varepsilon$은 임의의 양수이므로 $a \in \mathrm{c}_0(I)$이다.
:::

## 예시와 반례

:::example[점점 작아지는 곱]
$a(n) = \frac{1}{n}$이면 $\ell^2(\mathbb{N})$ 위의 $\mathsf{M}_a$는 (9)에 의해 콤팩트 작용소입니다. 모든 $e_n$이 상에 들므로 유한 계수 작용소는 아닙니다. 처음 $N$개의 자리만 남긴 곱셈 작용소와의 노름의 차이는 $\frac{1}{N+1}$이어서, 유한 계수 작용소로 얼마든지 가까이 어림됩니다. $\mathsf{M}_a$는 단사이고, (7)에 의해 가역이 아닙니다.
:::

:::example[한 벡터의 방향으로 모으는 작용소]
$V$가 $\mathbb{K}$ 위의 내적공간이고 $u, v \in V$일 때 $Tx = \langle x, u \rangle v$로 정한 $T : V \to V$는 유한 계수 작용소입니다. 상은 $v$의 스칼라배에 들고, $\lVert Tx \rVert \le \lVert u \rVert\, \lVert v \rVert\, \lVert x \rVert$이므로 유계입니다. 따라서 $T$는 콤팩트 작용소입니다. $u$나 $v$가 $0_V$이면 $T = o$입니다.
:::

:::counterexample[오른쪽 밀기]
$1 \le p \le \infty$일 때 $\ell^p(\mathbb{N})$ 위의 오른쪽 밀기 $\mathsf{S}_{+}$는 유계 작용소이지만 콤팩트 작용소가 아닙니다. $\mathsf{S}_{-}\mathsf{S}_{+}$가 항등함수이므로, $\mathsf{S}_{+}$가 콤팩트이면 (3)에 의해 항등함수가 콤팩트입니다. $\ell^p(\mathbb{N})$은 무한차원이므로 (7)과 어긋납니다. 같은 까닭으로 $\mathsf{S}_{-}$도 콤팩트 작용소가 아닙니다.
:::

:::counterexample[상이 닫혀 있지 않은 유한 계수 작용소]
$\mathrm{c}_0(\mathbb{N})$에서 $Tx = \sum_{n=1}^{\infty} 2^{-n} x(n)$으로 정한 $T : \mathrm{c}_0(\mathbb{N}) \to \mathbb{K}$는 유한 계수 작용소이고 콤팩트 작용소입니다. $\lVert x \rVert_{\ell^\infty} \le 1$이면 $|x(n)| < 1$인 $n$이 있으므로 $|Tx| < 1$입니다. 거꾸로 $|z| < 1$이면 $|z| \le 1 - 2^{-N}$인 $N$이 있고, 처음 $N$개의 값이 $(1 - 2^{-N})^{-1}z$이고 나머지가 $0$인 $x$에서 $Tx = z$입니다. 그래서 닫힌 단위 공의 상은 $\{z \in \mathbb{K} : |z| < 1\}$이고, 이 집합은 콤팩트가 아닙니다. 콤팩트인 것은 그 폐포입니다. 콤팩트 작용소를 상으로 정의할 때 폐포를 말하는 까닭입니다.
:::

:::counterexample[콤팩트가 아닌 두 작용소의 곱]
$\ell^2(\mathbb{N})$에서 $a$는 짝수에서 $1$, 홀수에서 $0$이고 $b$는 홀수에서 $1$, 짝수에서 $0$이라 합시다. (9)에 의해 $\mathsf{M}_a$와 $\mathsf{M}_b$는 콤팩트 작용소가 아닙니다. 그런데 $\mathsf{M}_a \mathsf{M}_b = o$는 콤팩트 작용소입니다. (3)의 거꾸로는 성립하지 않을 수 있습니다.
:::

## 확인 질문

:::check[$X = \{0_X\}$이면 $i_X$는 콤팩트 작용소인가? (7)의 둘째 문장은 무엇을 말하는가?]
콤팩트 작용소입니다. $X$는 유한차원이고 $i_X = o$입니다. (7)의 둘째 문장은 무한차원인 $X$에 대한 말이므로 여기에는 쓰지 않습니다. 실제로 $\{0_X\}$ 위의 $o$는 가역이고 스펙트럼은 공집합입니다.
:::

:::check[(8)에서 $\lambda \ne 0$이 필요한 까닭은 무엇인가?]
$\lambda = 0$이면 $\operatorname{Ker}(\lambda i_X - T)$는 $\operatorname{Ker} T$입니다. 무한차원 공간 위의 영사상은 콤팩트 작용소이고 그 핵은 공간 전체입니다. 증명에서는 $\lambda i_E$에서 $i_E$를 얻으려고 $\lambda$로 나누는 곳에 쓰였습니다.
:::

:::check[$T, T' \in \mathscr{L}(X)$이고 $T + T'$이 콤팩트이면 $T$와 $T'$도 콤팩트인가?]
아닐 수 있습니다. $X$가 무한차원이면 $i_X + (-i_X) = o$는 콤팩트이지만 $i_X$는 콤팩트가 아닙니다. $T$가 콤팩트라는 것까지 알면 $T' = (T + T') - T$이므로 (3)에 의해 $T'$도 콤팩트입니다.
:::
