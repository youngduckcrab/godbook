---
title: 행렬군의 리 대수
title_en: The Lie Algebra of a Matrix Group
aliases: [닫힌 행렬군의 리 대수, 행렬군의 접공간, Lie(G), Lie algebra of a matrix Lie group, tangent space at the identity]
kind: theorem
field: lie-groups
msc: ["22E15", "17B45"]
level: undergrad
summary: 닫힌 행렬군 G 의 리 대수는 모든 실수 t 에서 exp(tX) 가 G 에 드는 행렬 X 전체이다. 이것은 실벡터공간이고 XY − YX 에 닫혀 있으며, 단위행렬을 지나는 G 안의 미분가능한 곡선의 속도 전체와 같다.
proof: full
requires: [closed-matrix-group, matrix-space-metric, matrix-exponential, lie-algebra, one-parameter-subgroup, matrix-over-a-ring, realification-of-complex-matrices, interval, complex-matrix-exponential-laws, lie-product-formula, open-set-in-metric-space, exponential-estimates, matrix-group-examples]
sources:
  - ref: hall-groups-and-representations
    loc: "Chapter 3 Lie Algebras and the Exponential Mapping, 5절 The Lie Algebra of a Matrix Lie Group, Definition 3.13과 이어지는 설명 (p.36–37), 5.2소절 (p.37); 6절 Properties of the Lie Algebra, Proposition 3.15, Theorem 3.16과 증명 (p.40–41); 8절 Lie Algebras, Proposition 3.30 (p.47); 10절 Exercises, Exercise 8 (p.51), Exercise 19 (p.52); Chapter 4, 4절의 Definition 4.6 (p.64)"
    checked: original
    note: "정의와 (1), (2), (3)의 증명의 길은 출처를 따른다. 출처는 합을 리 곱 공식의 극한으로, 괄호를 exp(tX)Y exp(−tX) 의 미분으로 얻는다. 이 항목은 극한 대신 오차의 부등식을 쓴다. (3)에서 출처는 벡터공간 안의 곡선의 도함수가 그 공간에 든다는 것을 쓰고, 이 항목은 그것을 부분공간이 닫혀 있다는 것으로 보인다. (7)은 출처 Exercise 19 이고, 출처는 매끄러운 곡선에 대해 묻고 로그를 쓰는 Proposition 3.8 을 힌트로 준다. 이 항목은 0 에서만 미분가능하면 되는 꼴을 로그 없이 증명한다. Exercise 8 은 SU(n) 의 리 대수에서 (2), (3)을 직접 확인하라는 문제이다. Proposition 3.30 은 행렬 리 군의 리 대수가 실수 위의 리 대수라는 것이고 (3)에 해당한다. 5.2소절의 끝은 GL(n;ℝ) 의 부분군의 리 대수가 실행렬로 이루어진다고 적는다((6)의 (ii)). Definition 4.6 은 닫혀 있다고 하지 않은 부분군에 같은 조건을 쓰고, 반례 '닫혀 있지 않은 부분군과 극한' 도 그런 부분군을 다룬다."
  - ref: gorodnik-lie-groups
    loc: "1.2절 Lie algebras, Definition 1.6, Proposition 1.7 (p.6)과 증명 (p.7–8), Remark 1.11 (p.9)"
    checked: original
    note: "출처는 GL_d(ℝ) 의 닫힌 부분군에 대해 L(G) 를 같은 조건으로 정의하고, 합과 괄호를 모두 관찰 (1.3), 곧 exp(C_n) ∈ G, C_n → 0, s_nC_n → D 이면 D ∈ L(G) 라는 것 하나로 얻는다. Remark 1.11 은 L(G) 가 단위행렬에서의 접공간이라고 적는다."
  - ref: alexandrino-bettiol-lie-groups
    loc: "1.4절 Closed subgroups, Theorem 1.45의 증명, Claim 1.47 (p.20)"
    checked: original
    note: "출처는 리 군의 닫힌 부분군에 대해 같은 조건으로 정한 집합이 벡터공간임을 두 지수의 곱의 전개로 보인다."
  - ref: etingof-lie-groups
    loc: "36절 Proof of the Peter–Weyl theorem의 끝, Exercise 36.13, (i)–(iii) (p.187–188); 8절 Lie algebras, Proposition 8.9 (i) (p.46)"
    checked: original
    note: "출처의 문제는 리 군의 닫힌 부분군 H 에 대해, H 의 원소의 열의 로그를 실수배한 것의 극한 전체가 exp(ta) 가 늘 H 에 드는 a 전체와 같고 리 대수임을 보이라고 한다. (1)과 (3)이 이 결론에 해당한다. 출처는 괄호를 네 지수의 곱으로 얻게 하고, 이 항목은 켤레를 미분해 얻는다. Proposition 8.9 의 (i)은 리 부분군의 리 대수가 부분 리 대수라는 것이고, (3)에 해당한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$는 $\mathbb{R}$이거나 $\mathbb{C}$이고 $n$은 자연수이며, $G$는 $F$ 위의 $n \times n$ [[closed-matrix-group|닫힌 행렬군]]이다. 노름 $\lVert \cdot \rVert_F$와 거리, $\mathbb{R}$ 위의 부분공간은 [[matrix-space-metric|행렬 공간의 노름과 거리]], 행렬 지수 $\exp$는 [[matrix-exponential|행렬 지수]], 리 대수와 부분 리 대수, $[X, Y] = XY - YX$, $\mathfrak{gl}_n(F)$, "$\mathbb{R}$ 위로 본"은 [[lie-algebra|리 대수]]의 것이다. 한 매개변수 부분군은 [[one-parameter-subgroup|한 매개변수 부분군]]의 뜻이고, $\iota(A)$는 [[matrix-over-a-ring|환 위의 행렬]], $\mathsf{R}_n$은 [[realification-of-complex-matrices|복소 행렬을 실행렬로 옮기기]]의 것이다. $F = \mathbb{C}$이면 실수 $t$에 대하여 $tX$는 $\iota(t)X$이다.

**정의.**
$$
\begin{aligned}
\operatorname{Lie}(G) = \{&X \in M_{n \times n}(F) \\
&: \text{모든 실수 } t \text{에서} \\
&\quad \exp(tX) \in G\}
\end{aligned}
$$
를 $G$의 **리 대수**(Lie algebra of $G$)라 한다. $F = \mathbb{C}$일 때도 $t$는 실수만 움직인다. 이 이름은 아래 (3)이 정당화한다.

다음이 성립한다.

1. (실벡터공간) $\operatorname{Lie}(G)$는 $M_{n \times n}(F)$의 $\mathbb{R}$ 위의 부분공간이다. 곧 $O \in \operatorname{Lie}(G)$이고, $X, Y \in \operatorname{Lie}(G)$이고 $c$가 실수이면 $X + Y$, $cX \in \operatorname{Lie}(G)$이다. 따라서 $\operatorname{Lie}(G)$는 $M_{n \times n}(F)$에서 닫힌집합이다.
2. (켤레) $A \in G$이고 $X \in \operatorname{Lie}(G)$이면 $AXA^{-1} \in \operatorname{Lie}(G)$이다.
3. (리 괄호) $X, Y \in \operatorname{Lie}(G)$이면 $[X, Y] \in \operatorname{Lie}(G)$이다. 따라서 $\operatorname{Lie}(G)$는 $\mathbb{R}$ 위로 본 $\mathfrak{gl}_n(F)$의 부분 리 대수이고, 그 자신이 $\mathbb{R}$ 위의 리 대수이다.
4. (한 매개변수 부분군) $\gamma$가 $GL_n(F)$의 한 매개변수 부분군이면, 모든 $t$에서 $\gamma(t) \in G$인 것은 정확히 $\gamma'(0) \in \operatorname{Lie}(G)$일 때이다. 따라서 값이 모두 $G$에 속하는 한 매개변수 부분군마다 $\gamma'(0)$을 주는 함수는 그런 $\gamma$ 전체의 집합에서 $\operatorname{Lie}(G)$로의 전단사이고, $\gamma(t) = \exp(t\gamma'(0))$이다.
5. (다른 군과의 비교) $H$도 $F$ 위의 $n \times n$ 닫힌 행렬군이고 $Q \in GL_n(F)$라 하자.
   - (i) $H \subseteq G$이면 $\operatorname{Lie}(H) \subseteq \operatorname{Lie}(G)$이다.
   - (ii) $G \cap H$는 닫힌 행렬군이고 $\operatorname{Lie}(G \cap H) = \operatorname{Lie}(G) \cap \operatorname{Lie}(H)$이다.
   - (iii) $\operatorname{Lie}(QGQ^{-1})$은 $X \in \operatorname{Lie}(G)$에 대한 $QXQ^{-1}$ 전체의 집합이다.
6. (체를 바꾸기)
   - (i) $F = \mathbb{C}$이면 $\operatorname{Lie}(\mathsf{R}_n(G))$는 $X \in \operatorname{Lie}(G)$에 대한 $\mathsf{R}_n(X)$ 전체의 집합이다.
   - (ii) $F = \mathbb{R}$이면 $\operatorname{Lie}(\iota(G))$는 $X \in \operatorname{Lie}(G)$에 대한 $\iota(X)$ 전체의 집합이다.
7. (단위행렬을 지나는 곡선) $J$가 $0$을 원소로 갖는 [[interval|구간]]이고 $\Gamma : J \to M_{n \times n}(F)$가 함수이며, $J$의 모든 $h$에서 $\Gamma(h) \in G$이고 $\Gamma(0) = I_n$이라 하자. $\Gamma$가 $0$에서 미분가능하면([[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 뜻) $\Gamma'(0) \in \operatorname{Lie}(G)$이다. 거꾸로 $\operatorname{Lie}(G)$의 원소는 모두 이런 $\Gamma'(0)$이다.
:::

:::english
Let $F$ be $\mathbb{R}$ or $\mathbb{C}$, let $n$ be a natural number and let $G$ be an $n \times n$ closed matrix group over $F$. The norm, the matrix exponential, Lie algebras and Lie subalgebras, the bracket $[X, Y] = XY - YX$, one-parameter subgroups, $\iota$ and $\mathsf{R}_n$ are those of the corresponding entries. If $F = \mathbb{C}$ then $tX$ means $\iota(t)X$ for real $t$.

**Definition.** The set
$$
\begin{aligned}
\operatorname{Lie}(G) = \{&X \in M_{n \times n}(F) \\
&: \exp(tX) \in G \\
&\quad \text{for all real } t\}
\end{aligned}
$$
is called the **Lie algebra of $G$**. The parameter $t$ is real also when $F = \mathbb{C}$. The name is justified by (3).

1. (A real vector space) $\operatorname{Lie}(G)$ is a subspace of $M_{n \times n}(F)$ over $\mathbb{R}$: it contains $O$, and $X + Y$, $cX \in \operatorname{Lie}(G)$ for all $X, Y \in \operatorname{Lie}(G)$ and real $c$. Hence it is closed in $M_{n \times n}(F)$.
2. (Conjugation) If $A \in G$ and $X \in \operatorname{Lie}(G)$ then $AXA^{-1} \in \operatorname{Lie}(G)$.
3. (Bracket) If $X, Y \in \operatorname{Lie}(G)$ then $[X, Y] \in \operatorname{Lie}(G)$. Hence $\operatorname{Lie}(G)$ is a Lie subalgebra of $\mathfrak{gl}_n(F)$ regarded over $\mathbb{R}$, and is itself a Lie algebra over $\mathbb{R}$.
4. (One-parameter subgroups) A one-parameter subgroup $\gamma$ of $GL_n(F)$ has all its values in $G$ if and only if $\gamma'(0) \in \operatorname{Lie}(G)$. Hence sending $\gamma$ to $\gamma'(0)$ is a bijection from the set of one-parameter subgroups with values in $G$ onto $\operatorname{Lie}(G)$, and $\gamma(t) = \exp(t\gamma'(0))$.
5. (Comparison with other groups) Let $H$ be another $n \times n$ closed matrix group over $F$ and $Q \in GL_n(F)$.
   - (i) If $H \subseteq G$ then $\operatorname{Lie}(H) \subseteq \operatorname{Lie}(G)$.
   - (ii) $G \cap H$ is a closed matrix group and $\operatorname{Lie}(G \cap H) = \operatorname{Lie}(G) \cap \operatorname{Lie}(H)$.
   - (iii) $\operatorname{Lie}(QGQ^{-1})$ is the set of all $QXQ^{-1}$ with $X \in \operatorname{Lie}(G)$.
6. (Changing the field)
   - (i) If $F = \mathbb{C}$, then $\operatorname{Lie}(\mathsf{R}_n(G))$ is the set of all $\mathsf{R}_n(X)$ with $X \in \operatorname{Lie}(G)$.
   - (ii) If $F = \mathbb{R}$, then $\operatorname{Lie}(\iota(G))$ is the set of all $\iota(X)$ with $X \in \operatorname{Lie}(G)$.
7. (Curves through the identity) Let $J$ be an interval containing $0$ and let $\Gamma : J \to M_{n \times n}(F)$ satisfy $\Gamma(h) \in G$ for all $h \in J$ and $\Gamma(0) = I_n$. If $\Gamma$ is differentiable at $0$ then $\Gamma'(0) \in \operatorname{Lie}(G)$. Conversely every element of $\operatorname{Lie}(G)$ is such a $\Gamma'(0)$.
:::

## 직관

굽은 호숫가에 서서 물가를 따라 걷기 시작한다고 합시다. 걷는 길은 굽어 있어도, 첫걸음을 떼는 순간의 방향과 빠르기는 화살표 하나로 적을 수 있습니다. 가능한 화살표를 모두 모으면 곧은 선이 됩니다. $G$가 호숫가이고 $I_n$이 서 있는 곳이면, $\operatorname{Lie}(G)$는 이 화살표의 모임입니다. (7)이 바로 그 말입니다.

정의는 화살표 대신 화살표를 따라 끝까지 가 보는 방식을 씁니다. $X$를 처음 속도로 하고 같은 규칙으로 계속 움직이는 것이 $\exp(tX)$이고, 그 움직임이 $G$를 한 번도 벗어나지 않을 때 $X$를 $\operatorname{Lie}(G)$에 넣습니다. 이렇게 정하면 실수배에 닫혀 있다는 것은 바로 보이지만, 두 화살표를 더한 것도 $G$ 안의 화살표인지는 보이지 않습니다. $\exp(tX)\exp(tY)$는 $G$에 들지만 $\exp(t(X + Y))$와 다를 수 있기 때문입니다. 리 곱 공식은 $X$ 쪽으로 조금, $Y$ 쪽으로 조금 번갈아 가면 $X + Y$ 쪽으로 간 것과 가까워진다는 것이고, $G$가 닫혀 있다는 가정은 이 가까워지는 자리가 $G$에 든다는 데 쓰입니다.

괄호 $[X, Y]$는 곱하는 순서의 흔적입니다. $Y$를 $\exp(tX)$로 켤레한 것은 (2)에 의해 늘 $\operatorname{Lie}(G)$ 안에 있고, $t = 0$에서의 변화율이 $XY - YX$입니다. 곧은 공간 안에서만 움직이는 점은 속도도 그 공간 안에 있습니다.

## 증명

:::idea
(1)의 합과 (7)은 같은 틀이다. $G$의 원소를 $m$번 곱한 것이 $\exp(tX)$ 꼴의 행렬에 얼마든지 가까움을 보이고, $G$가 닫혀 있다는 것을 쓴다. (3)은 (2)의 켤레를 $t$에 대해 미분한 것이고, (1)에서 얻은 "부분공간은 닫혀 있다"를 쓴다. (4), (5), (6)은 정의를 지수의 성질로 옮긴 것이다.
:::

:::hint
$X, Y \in \operatorname{Lie}(G)$이고 $t$가 실수이면, 모든 자연수 $m$에서 $\exp(tX/m)\exp(tY/m)$의 $m$제곱은 $G$에 속한다. $m$이 크면 이것은 무엇에 가까운가?
:::

:::hint
(7)에서 $h = t/m$으로 두고 $\Gamma(h)^m$과 $\exp(hX)^m = \exp(tX)$를 비교하라. $\Gamma(h)$와 $\exp(hX)$의 차는 $|h|$에 비해 작다. $m$번 곱하는 동안 이 차가 얼마나 불어나는지 귀납법으로 어림하라.
:::

:::proof
**닫힌 행렬군의 판정.** $B \in GL_n(F)$이고, 모든 $\varepsilon > 0$에 대하여 $\lVert C - B \rVert_F < \varepsilon$인 $C \in G$가 있으면 $B \in G$이다([[closed-matrix-group|닫힌 행렬군]]의 (1)의 (다)). 이것을 "판정"이라 부른다. $\exp$의 값은 늘 가역이다([[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (2)).

**(1)의 증명.** $\exp(tO) = I_n \in G$이므로 $O \in \operatorname{Lie}(G)$이다. $X \in \operatorname{Lie}(G)$이고 $c$가 실수이면 모든 실수 $t$에서 $\exp(t(cX)) = \exp((tc)X) \in G$이므로 $cX \in \operatorname{Lie}(G)$이다.

$X, Y \in \operatorname{Lie}(G)$이고 $t$가 실수라 하자. $s = \lVert X \rVert_F + \lVert Y \rVert_F$로 두면 [[lie-product-formula|리 곱 공식]]의 (2)에 의해 모든 자연수 $m$에서
$$
\begin{aligned}
&\bigl\lVert \bigl(\exp(tX/m)\exp(tY/m)\bigr)^m \\
&\qquad - \exp(t(X + Y)) \bigr\rVert_F \\
&\quad \le \frac{t^2s^2\exp(|t|s)}{m}
\end{aligned}
$$
이다. $\exp(tX/m)$과 $\exp(tY/m)$은 $G$의 원소이고 $G$는 군이므로 왼쪽의 $m$제곱은 $G$의 원소이다. $\varepsilon > 0$이면 오른쪽이 $\varepsilon$보다 작은 $m$이 있으므로, 판정에 의해 $\exp(t(X + Y)) \in G$이다. $t$는 임의의 실수이므로 $X + Y \in \operatorname{Lie}(G)$이다. 마지막 문장은 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 (6)이다.

**(2)의 증명.** 모든 실수 $t$에서 $\exp(tAXA^{-1}) = A\exp(tX)A^{-1}$이고([[matrix-exponential|행렬 지수]]의 (7)) 오른쪽은 $G$의 원소 셋의 곱이다.

**(3)의 증명.** 실수 $t$에 대하여 $W(t) = \exp(tX)\,Y\exp(-tX)$라 하자. $\exp(tX) \in G$이고 그 역행렬이 $\exp(-tX)$이므로 (2)에 의해 $W(t) \in \operatorname{Lie}(G)$이다. $W(0) = Y$이고, 복소 행렬 지수의 법칙의 (5)의 (ii)와 (6)에 의해 $W$는 $0$에서 미분가능하며
$$
W'(0) = XY + Y(-X) = [X, Y]
$$
이다. $\varepsilon > 0$이라 하자. 같은 항목의 (5)의 (iv)에 의해 $0$이 아닌 실수 $t$가 있어 $\lVert W(t) - W(0) - tW'(0) \rVert_F \le \varepsilon|t|$이다. $D = t^{-1}(W(t) - W(0))$으로 두면 (1)에 의해 $D \in \operatorname{Lie}(G)$이고 $\lVert D - [X, Y] \rVert_F \le \varepsilon$이다. 곧 $[X, Y]$에 얼마든지 가까운 $\operatorname{Lie}(G)$의 원소가 있다. $\operatorname{Lie}(G)$는 닫힌집합이므로 $[X, Y] \in \operatorname{Lie}(G)$이다([[open-set-in-metric-space|거리공간의 열린집합과 닫힌집합]]의 (3)).

$\mathfrak{gl}_n(F)$를 $\mathbb{R}$ 위로 본 것은 $\mathbb{R}$ 위의 리 대수이고($F = \mathbb{C}$이면 [[lie-algebra|리 대수]]의 (8)의 (ii)), $\operatorname{Lie}(G)$는 그 부분공간이면서 리 괄호에 닫혀 있으므로 부분 리 대수이다. 같은 항목의 (5)의 (i)에 의해 그 자신이 $\mathbb{R}$ 위의 리 대수이다.

**(4)의 증명.** [[one-parameter-subgroup|한 매개변수 부분군]]의 (2)에 의해 모든 $t$에서 $\gamma(t) = \exp(t\gamma'(0))$이다. 따라서 값이 모두 $G$에 속한다는 것은 $\gamma'(0) \in \operatorname{Lie}(G)$라는 것과 같은 말이다. 이 식에 의해 $\gamma$는 $\gamma'(0)$으로 정해지므로 주어진 함수는 단사이다. $X \in \operatorname{Lie}(G)$이면 $t$에서의 값이 $\exp(tX)$인 함수는 한 매개변수 부분군이고(같은 항목의 (1)) $0$에서의 미분계수가 $X$이므로 전사이다.

**(5)의 증명.** (i)은 정의에서 바로 나온다. (ii) $G \cap H$가 닫힌 행렬군인 것은 닫힌 행렬군의 (3)의 (i)이다. $\exp(tX) \in G \cap H$인 것은 $\exp(tX) \in G$이고 $\exp(tX) \in H$인 것이므로 등식이 성립한다. (iii) $QGQ^{-1}$은 닫힌 행렬군이다(닫힌 행렬군의 (3)의 (iii)). $\exp(tQXQ^{-1}) = Q\exp(tX)Q^{-1}$이므로, $QXQ^{-1} \in \operatorname{Lie}(QGQ^{-1})$인 것은 정확히 $X \in \operatorname{Lie}(G)$일 때이다. $M_{n \times n}(F)$의 모든 원소는 $QXQ^{-1}$ 꼴이므로 등식을 얻는다.

**(6)의 증명.** $\mathsf{R}_n(G)$와 $\iota(G)$는 닫힌 행렬군이다(닫힌 행렬군의 (4), (6)). $\mathsf{R}_n$과 $\iota$는 단사이다.

(i) $X \in M_{n \times n}(\mathbb{C})$이면 $\exp(t\mathsf{R}_n(X)) = \mathsf{R}_n(\exp(tX))$이다([[realification-of-complex-matrices|복소 행렬을 실행렬로 옮기기]]의 (1), (6)). 따라서 $\mathsf{R}_n(X) \in \operatorname{Lie}(\mathsf{R}_n(G))$인 것은 정확히 $X \in \operatorname{Lie}(G)$일 때이다. 남은 것은 $\operatorname{Lie}(\mathsf{R}_n(G))$의 원소 $Z$가 모두 $\mathsf{R}_n$의 상에 든다는 것이다. 모든 실수 $t$에서 $\exp(tZ)$는 $\mathsf{R}_n$의 상에 들므로, 같은 항목의 (2)에 의해 $\exp(tZ)\mathsf{J}_n = \mathsf{J}_n\exp(tZ)$이다. 두 쪽을 $0$에서 미분하면 $Z\mathsf{J}_n = \mathsf{J}_nZ$이고, 다시 (2)에 의해 $Z = \mathsf{R}_n(X)$인 $X \in M_{n \times n}(\mathbb{C})$가 있다.

(ii) $X \in M_{n \times n}(\mathbb{R})$이면 $\exp(t\iota(X)) = \iota(\exp(tX))$이므로(행렬 지수의 (3)) $\iota(X) \in \operatorname{Lie}(\iota(G))$인 것은 정확히 $X \in \operatorname{Lie}(G)$일 때이다. $Z \in \operatorname{Lie}(\iota(G))$이면 모든 $t$에서 $\exp(tZ)$가 실행렬을 옮긴 것이므로, 한 매개변수 부분군의 (5)의 (iii)에 의해 $Z = \iota(X)$인 실행렬 $X$가 있다.

**(7)의 증명.** $X = \Gamma'(0)$, $a = \lVert X \rVert_F$라 하자. $J$는 $0$ 말고도 원소를 가지므로, $J$에는 $0$보다 큰 원소가 있거나 $0$보다 작은 원소가 있다. 앞의 경우에는 $t > 0$인 모든 $t$에서, 뒤의 경우에는 $t < 0$인 모든 $t$에서 $\exp(tX) \in G$임을 보인다. $\exp(-tX) = \exp(tX)^{-1}$이므로 그러면 모든 실수 $t$에서 $\exp(tX) \in G$이다.

그런 $t$를 하나 잡고 $0 < \eta \le 1$이라 하자. 복소 행렬 지수의 법칙의 (5)의 (iv)를 $\Gamma$와 $h$에서의 값이 $\exp(hX)$인 함수에 쓰면, $\delta > 0$이 있어 $|h| < \delta$인 $J$의 모든 $h$에서
$$
\begin{aligned}
&\lVert \Gamma(h) - I_n - hX \rVert_F \le \tfrac{\eta}{2}|h|, \\
&\lVert \exp(hX) - I_n - hX \rVert_F \le \tfrac{\eta}{2}|h|
\end{aligned}
$$
이다. $m$을 $h = t/m$이 $|h| < \delta$이고 $h \in J$일 만큼 큰 자연수라 하자. $t$의 부호를 위와 같이 잡았으므로 그런 $m$이 있다. $E = \exp(hX)$, $q = \exp((a + 1)|h|)$로 쓰면 다음 셋이 성립한다.

- $\lVert \Gamma(h) - E \rVert_F \le \eta|h|$이다.
- 모든 $C \in M_{n \times n}(F)$에서 $\lVert \Gamma(h)C \rVert_F \le q\lVert C \rVert_F$이다. 실제로 왼쪽은 $\lVert C \rVert_F + \lVert \Gamma(h) - I_n \rVert_F \lVert C \rVert_F$ 이하이고, $\lVert \Gamma(h) - I_n \rVert_F \le (a + 1)|h|$이며 $1 + x \le \exp(x)$이다.
- 모든 자연수 $k$와 $C$에서 $\lVert CE^k \rVert_F \le q^k\lVert C \rVert_F$이다. $E^k = \exp(khX)$이므로 [[exponential-estimates|행렬 지수의 어림]]의 (2)에 의해 왼쪽은 $\exp(k|h|a)\lVert C \rVert_F$ 이하이다.

이제 모든 자연수 $k$에서
$$
\lVert \Gamma(h)^k - E^k \rVert_F \le k\eta|h|q^k
$$
임을 $k$에 대한 귀납법으로 보인다. $k = 1$이면 첫째 부등식과 $1 \le q$에서 나온다. $k$에서 성립하면
$$
\begin{aligned}
&\Gamma(h)^{k+1} - E^{k+1} \\
&\quad = \Gamma(h)\bigl(\Gamma(h)^k - E^k\bigr) \\
&\qquad + (\Gamma(h) - E)E^k
\end{aligned}
$$
이므로 왼쪽의 노름은 $q \cdot k\eta|h|q^k + q^k\eta|h| \le (k + 1)\eta|h|q^{k+1}$ 이하이다.

$k = m$으로 두면 $E^m = \exp(tX)$이고 $m|h| = |t|$이므로
$$
\begin{aligned}
&\lVert \Gamma(h)^m - \exp(tX) \rVert_F \\
&\quad \le \eta|t|\exp((a + 1)|t|)
\end{aligned}
$$
이다. $\Gamma(h)^m \in G$이고, 오른쪽에서 $t$와 $a$는 정해져 있고 $\eta$는 얼마든지 작게 잡을 수 있다. 판정에 의해 $\exp(tX) \in G$이다.

거꾸로 $X \in \operatorname{Lie}(G)$이면 $J = \mathbb{R}$, $\Gamma(h) = \exp(hX)$로 두어 $\Gamma'(0) = X$이다(복소 행렬 지수의 법칙의 (6)).
:::

## 예시와 반례

:::example[양수로 된 1 × 1 행렬의 군]
$G = \{(x) : x > 0\}$은 $GL_1(\mathbb{R})$의 닫힌 부분군입니다. 모든 실수 $c$에서 $\exp(t(c)) = (\exp(tc)) \in G$이므로 $\operatorname{Lie}(G) = M_{1 \times 1}(\mathbb{R})$입니다. $GL_1(\mathbb{R})$의 리 대수도 $M_{1 \times 1}(\mathbb{R})$입니다. 서로 다른 두 군의 리 대수가 같을 수 있습니다.
:::

:::example[복소평면의 나선]
$G = \{(\exp((1 + i)t)) : t \in \mathbb{R}\}$은 $GL_1(\mathbb{C})$의 부분군입니다. 절댓값이 $\exp(t)$이므로 절댓값이 $t$를 정하고, $G$는 $0$이 아닌 $z$ 가운데 $z = \exp((1 + i)\ln|z|)$인 것 전체입니다. 이 식의 양쪽이 $z$에 대해 연속이므로 $G$는 닫힌 행렬군입니다. $\operatorname{Lie}(G) = \{(c(1 + i)) : c \in \mathbb{R}\}$입니다. 오른쪽의 원소가 든다는 것은 바로 보입니다. 거꾸로 $\exp(tw)$가 모든 $t$에서 $G$에 들면 $\exp(tw) = \exp((1 + i)t\operatorname{Re} w)$이고, $0$에서 미분하면 $w = (1 + i)\operatorname{Re} w$입니다. $1 + i$에 $i$를 곱한 $-1 + i$는 여기에 들지 않으므로 이 리 대수는 복소수배에 닫혀 있지 않습니다.
:::

:::counterexample[단위행렬에서 출발하지 않는 곡선]
(7)의 $\Gamma(0) = I_n$을 빼면 결론이 깨집니다. 각이 $\frac{\pi}{2} + h$인 회전을 $\Gamma(h)$라 하면 모든 값이 $\operatorname{SO}(2)$에 들지만 $\Gamma'(0) = -I_2$입니다. $\exp(-tI_2) = \exp(-t)I_2$는 $t \ne 0$이면 행렬식이 $1$이 아니므로 $-I_2$는 $\operatorname{Lie}(\operatorname{SO}(2))$의 원소가 아닙니다. 속도에 $\Gamma(0)^{-1}$을 곱해 출발점을 $I_2$로 옮기면 다시 (7)을 쓸 수 있습니다.
:::

:::counterexample[닫혀 있지 않은 부분군과 극한]
(1)의 증명은 $G$의 원소에 얼마든지 가까운 가역행렬이 $G$에 든다는 것을 썼습니다. 닫혀 있지 않은 부분군에서는 이 대목을 쓸 수 없습니다. [[matrix-group-examples|닫힌 행렬군인 것과 아닌 것]]의 (4)의 군, 곧 성분이 모두 유리수인 가역 실행렬의 군에서는 단위행렬에 가까운 원소가 끝없이 많지만, 모든 $t$에서 $\exp(tX)$의 성분이 유리수인 $X$는 $O$뿐입니다. $t$에 대해 연속인 실함수의 값이 모두 유리수이면 상수이기 때문입니다.
:::

## 확인 질문

:::check[정의에서 "모든 실수 $t$"를 "$|t| < \delta$인 모든 실수 $t$"로 바꾸면 집합이 달라지는가?]
달라지지 않습니다. $\delta > 0$이고 $|t| < \delta$인 모든 $t$에서 $\exp(tX) \in G$라 합시다. 임의의 실수 $t$에 대하여 $|t/m| < \delta$인 자연수 $m$을 잡으면 $\exp(tX) = \exp((t/m)X)^m$이고, $G$가 곱셈에 닫혀 있으므로 $\exp(tX) \in G$입니다. $t = 1$ 하나로 바꾸면 사정이 다릅니다. 그때는 더 큰 집합이 될 수 있습니다.
:::

:::check[$\operatorname{Lie}(G)$의 원소는 $G$의 원소이거나 적어도 가역이어야 하는가?]
그렇지 않습니다. $O$는 언제나 $\operatorname{Lie}(G)$의 원소이지만 가역이 아닙니다. $\operatorname{Lie}(G)$는 덧셈으로 다루는 속도의 모임이고 $G$는 곱셈으로 다루는 위치의 모임입니다. 둘을 잇는 것은 $\exp$입니다.
:::
