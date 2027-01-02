---
title: 노름공간의 볼록집합의 분리
title_en: Separation of Convex Sets in Normed Spaces
aliases: [노름공간의 분리 정리, 한–바나흐 분리 정리, 게이지, 민코프스키 범함수, 균형집합, Hahn–Banach separation theorem, geometric Hahn–Banach theorem, gauge, Minkowski functional, balanced set]
kind: theorem
field: functional-analysis
msc: ["46A22", "46B20", "52A07"]
level: grad
summary: 정렬 가분 노름공간에서 서로소인 두 볼록집합은 하나가 열려 있으면 유계 범함수의 실수부로 갈라지고, 하나가 콤팩트이고 다른 하나가 닫혀 있으면 틈을 두고 갈라진다. 볼록집합이 정하는 게이지에 눌린 연장으로 증명하고, 닫힌 볼록집합이 닫힌 반공간들의 교집합임을 얻는다.
requires: [norm-preserving-extension-theorem, hahn-banach-for-sublinear-functionals, sublinear-functional-and-seminorm, well-orderably-separable-space, normed-space, bounded-linear-operator, convex-set, open-ball, closed-set, interior-and-closure, closure-in-a-metric-space, continuity-criteria, distance-to-a-set, compact-space, extreme-value-theorem-for-compact-spaces, infimum-exists, upper-bound-and-supremum, finitely-supported-and-null-functions, lp-space-on-a-set, vector-space-over-a-field, modulus-of-complex-number]
proof: full
sources:
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "geometric_hahn_banach_open, geometric_hahn_banach_compact_closed, iInter_halfSpaces_eq, Analysis/LocallyConvex/Separation.lean:95, 198, 247; setOfPred_gauge_lt_one_eq_interior, gauge_le_one_iff_mem_closure, Analysis/Convex/Gauge.lean:486, 502"
    checked: original
    note: "(1)–(4)의 형식 증명이다. 두 집합의 차의 게이지에 눌린 연장을 쓰는 길이 같다. 형식 증명은 정렬 가분을 가정하지 않는다. 콤팩트와 닫힌집합의 경우 출처는 두 집합을 품는 서로소인 열린 볼록집합을 쓰고, 이 항목은 콤팩트집합을 두 집합의 거리만큼 불린 집합을 쓴다."
  - ref: zhou-characterizations-of-reflexive-spaces
    loc: "3.1절, Theorem 3.11, Corollary 3.12, Corollary 3.13 (p.16)"
    checked: original
    note: "국소볼록공간에서 진술한다. 3.11 은 하나가 내점을 갖는 두 볼록집합의 분리로 (2)에 해당한다. 3.12 는 닫힌 볼록집합과 그 밖의 한 점, 3.13 은 집합의 볼록 폐포를 범함수의 상한으로 적는 식이다. (3)의 특별한 경우와 (4)에 해당한다."
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "2절, Proposition 2.0.1 의 (5) (p.3), 증명의 (4), (5) (p.4); 6절 6.1.5 (pp.28–29)"
    checked: original
    note: "가분 바나흐 공간에서 하나가 열린 두 볼록집합의 분리를 적는다. 출처는 선택 공리를 쓰지 않는 보통의 증명을 모른다고 적고('we don’t know ordinary proofs of these assertions that do not use the Axiom of Choice'), 6.1.5 에서 진술의 절대성으로 ZF 의 정리임을 보인다. 이 항목은 게이지에 눌린 연장을 정렬된 조밀한 집합을 따라 만들어 직접 증명한다."
  - ref: saito-bnb-theorem-and-minimum-modulus
    loc: "2절, Lemma 15 와 증명 (pp.8–9), Lemma 16 과 증명 (p.9)"
    checked: original
    note: "실바나흐 공간에서, 영벡터를 포함하는 열린 볼록집합이나 닫힌 볼록집합과 그 밖의 한 점을 가른다. 게이지에 눌린 연장을 쓰고, 닫힌 경우에는 집합까지의 거리가 점까지의 거리의 반보다 작은 점을 모은 열린 볼록집합으로 바꾼다. 집합을 거리만큼 불리는 것이 이 항목의 (3)의 길과 같다. (1)의 게이지의 성질은 식 (11a)–(11d)에 있다."
  - ref: ramesh-weak-topologies
    loc: "2.2절, Theorem 2.15 (p.9)"
    checked: original
    note: "실바나흐 공간의 서로소인 두 볼록집합을 초평면으로 가른다는 진술이 증명 없이 있다. 열려 있거나 콤팩트하고 닫혀 있다는 조건은 적혀 있지 않다. 이 항목은 (2)와 (3)에서 그 조건을 두고, 반례 '조밀한 부분공간과 그 밖의 점'이 조건이 없을 때를 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{K}$, $\operatorname{Re}$와 노름공간은 [[normed-space|노름공간]], 쌍대공간 $X'$은 [[norm-preserving-extension-theorem|노름을 지키는 연장과 쌍대공간]], 부분선형 범함수와 반노름은 [[sublinear-functional-and-seminorm|부분선형 범함수와 반노름]], 정렬 가분은 [[well-orderably-separable-space|정렬 가분 공간]]의 것이다. $\mathbb{C}$ 위의 노름공간의 부분집합이 볼록이라는 것은 스칼라를 실수로 제한한 벡터공간에서 [[convex-set|볼록집합]]이라는 뜻이다. $\operatorname{Int} A$와 $\overline{A}$는 내부와 폐포이다.

**균형집합.** $\mathbb{K}$ 위의 벡터공간의 부분집합 $A$가 **균형집합**(balanced set)인 것은 정확히 $a \in A$이고 $|\lambda| \le 1$인 모든 $\lambda \in \mathbb{K}$에서 $\lambda a \in A$일 때이다.

**게이지.** $X$가 $\mathbb{K}$ 위의 노름공간이고 $A \subseteq X$가 볼록이며 $B(0_X, r) \subseteq A$인 실수 $r > 0$이 있다고 하자. $x \in X$에 대하여
$$
\begin{aligned}
&p_A(x) \\
&\quad = \inf\{t : t > 0 \text{인 실수},\ t^{-1}x \in A\}
\end{aligned}
$$
로 정한 함수 $p_A : X \to \mathbb{R}$를 $A$의 **게이지**(gauge)라 한다. $t > r^{-1}\lVert x \rVert_X$이면 $t^{-1}x \in A$이므로 이 집합은 공집합이 아니다.

다음이 성립한다. (1)에서 $X$는 아무 노름공간이고, (2)–(5)에서 $X$는 $\mathbb{K}$ 위의 정렬 가분 노름공간이다.

1. (게이지의 성질) $A$와 $r$가 위와 같으면 $p_A$는 부분선형이고, 모든 $x \in X$에서 $0 \le p_A(x) \le r^{-1}\lVert x \rVert_X$이다. 또
   $$
   \begin{aligned}
   \operatorname{Int} A &= \{x \in X : p_A(x) < 1\}, \\
   \overline{A} &= \{x \in X : p_A(x) \le 1\}
   \end{aligned}
   $$
   이다. $A$가 균형집합이면 $p_A$는 반노름이다.
2. (열린 볼록집합과 볼록집합) $A$, $B$가 $X$의 공집합이 아닌 볼록집합이고 $A \cap B = \emptyset$이며 $A$가 열린집합이면, 모든 $a \in A$와 $b \in B$에서
   $$
   \operatorname{Re} \varphi(a) < \gamma \le \operatorname{Re} \varphi(b)
   $$
   인 $\varphi \in X'$과 실수 $\gamma$가 있다.
3. (콤팩트 볼록집합과 닫힌 볼록집합) $A$, $B$가 $X$의 공집합이 아닌 볼록집합이고 $A \cap B = \emptyset$이며 $A$가 콤팩트이고 $B$가 닫힌집합이면, 모든 $a \in A$와 $b \in B$에서
   $$
   \operatorname{Re} \varphi(a) \le \gamma_1 < \gamma_2 \le \operatorname{Re} \varphi(b)
   $$
   인 $\varphi \in X'$과 실수 $\gamma_1$, $\gamma_2$가 있다. $A$가 한 점 집합일 때가 특히 쓰인다.
4. (닫힌 볼록집합과 반공간) $X$의 모든 닫힌 볼록집합 $C$는, $C$를 포함하고 $\{x \in X : \operatorname{Re} \varphi(x) \le t\}$($\varphi \in X'$, $t \in \mathbb{R}$)의 꼴인 집합 전체의 교집합이다. 여기서 $\varphi$는 영사상이어도 된다.
5. (닫힌 균형 볼록집합) $C$가 $X$의 공집합이 아닌 닫힌 볼록집합이고 균형집합이며 $x \in X - C$이면, 모든 $y \in C$에서 $|\varphi(y)| \le 1$이고 $|\varphi(x)| > 1$인 $\varphi \in X'$이 있다.
6. (가분인 경우) $X$가 가분이면 (2)–(5)가 아무 가정 없이 성립한다.
:::

:::english
$\mathbb{K}$, $\operatorname{Re}$, normed spaces, the dual space $X'$, sublinear functionals, seminorms and well-orderable separability are as in their entries. A subset of a normed space over $\mathbb{C}$ is convex when it is convex in the vector space obtained by restricting the scalars to the reals. $\operatorname{Int} A$ and $\overline{A}$ are the interior and the closure.

**Balanced sets.** A subset $A$ of a vector space over $\mathbb{K}$ is **balanced** exactly when $\lambda a \in A$ for all $a \in A$ and all $\lambda \in \mathbb{K}$ with $|\lambda| \le 1$.

**Gauge.** Let $X$ be a normed space over $\mathbb{K}$ and let $A \subseteq X$ be convex with $B(0_X, r) \subseteq A$ for some real $r > 0$. The function $p_A : X \to \mathbb{R}$ given by
$$
\begin{aligned}
&p_A(x) \\
&\quad = \inf\{t : t > 0 \text{ real},\ t^{-1}x \in A\}
\end{aligned}
$$
is called the **gauge** of $A$. The set is nonempty, since $t^{-1}x \in A$ for $t > r^{-1}\lVert x \rVert_X$.

The following hold. In (1), $X$ is any normed space; in (2)–(5), $X$ is a well-orderably separable normed space over $\mathbb{K}$.

1. (Properties of the gauge) For $A$ and $r$ as above, $p_A$ is sublinear and $0 \le p_A(x) \le r^{-1}\lVert x \rVert_X$ for all $x \in X$. Moreover,
   $$
   \begin{aligned}
   \operatorname{Int} A &= \{x \in X : p_A(x) < 1\}, \\
   \overline{A} &= \{x \in X : p_A(x) \le 1\}.
   \end{aligned}
   $$
   If $A$ is balanced, then $p_A$ is a seminorm.
2. (An open convex set and a convex set) If $A$, $B$ are nonempty convex sets of $X$ with $A \cap B = \emptyset$ and $A$ is open, then there are $\varphi \in X'$ and a real number $\gamma$ such that for all $a \in A$ and $b \in B$
   $$
   \operatorname{Re} \varphi(a) < \gamma \le \operatorname{Re} \varphi(b).
   $$
3. (A compact convex set and a closed convex set) If $A$, $B$ are nonempty convex sets of $X$ with $A \cap B = \emptyset$, $A$ is compact and $B$ is closed, then there are $\varphi \in X'$ and real numbers $\gamma_1$, $\gamma_2$ such that for all $a \in A$ and $b \in B$
   $$
   \operatorname{Re} \varphi(a) \le \gamma_1 < \gamma_2 \le \operatorname{Re} \varphi(b).
   $$
   The case where $A$ is a single point is used most often.
4. (Closed convex sets and half-spaces) Every closed convex set $C$ of $X$ is the intersection of all sets of the form $\{x \in X : \operatorname{Re} \varphi(x) \le t\}$ ($\varphi \in X'$, $t \in \mathbb{R}$) that contain $C$. Here $\varphi$ may be the zero map.
5. (Closed balanced convex sets) If $C$ is a nonempty closed convex balanced set of $X$ and $x \in X - C$, then there is $\varphi \in X'$ with $|\varphi(y)| \le 1$ for all $y \in C$ and $|\varphi(x)| > 1$.
6. (The separable case) If $X$ is separable, then (2)–(5) hold without any further assumption.
:::

## 직관

평면에서 겹치지 않는 두 볼록한 섬 사이에는 곧은 금을 그을 수 있습니다. 볼록 강의의 [[separation-of-disjoint-convex-sets|분리 정리]]는 이것을 $\mathbb{R}^n$에서 내적으로 보였습니다. 노름만 있는 공간에는 내적도 좌표도 없습니다.

대신 집합을 자로 바꿉니다. 원점을 안쪽에 품은 볼록집합 $A$가 있으면, 벡터 $x$를 재는 자를 "$A$를 몇 배로 불려야 $x$에 닿는가"로 정합니다. 단위공으로 재면 노름이 나오고, 찌그러진 $A$로 재면 방향마다 눈금이 다른 자가 나옵니다. 이것이 게이지이고, $A$가 볼록하다는 것이 바로 삼각부등식입니다. $A$가 원점에 대하여 대칭이 아니면 앞뒤의 눈금이 다를 수 있으므로, 노름이 아니라 부분선형 범함수에 눌린 연장이 필요합니다.

$A$ 밖의 점 $v$에서는 눈금이 $1$ 이상입니다. 그래서 $v$에서 값이 $1$인 범함수를 $v$가 생성하는 직선에서 정하면 게이지에 눌리고, 눌린 채로 전체까지 늘리면 $A$의 안쪽에서는 값이 $1$보다 작습니다. 두 집합을 가르는 일은 두 집합의 차 $\{a - b\}$와 원점을 가르는 일로 바뀝니다.

## 증명

:::idea
두 집합의 차를 옮겨 원점을 안에 품은 열린 볼록집합을 만들고, 그 게이지에 눌린 범함수를 연장한다.
:::

:::hint
$a_0 \in A$, $b_0 \in B$를 잡고 $v = b_0 - a_0$이라 하자. $C = \{a - b + v : a \in A,\ b \in B\}$에 $v$가 들 수 있는가?
:::

:::hint
(3)에서는 $A$의 모든 점에서 $B$까지의 거리가 어떤 양수 이상이다. $A$를 그만큼 불려 (2)를 쓰라.
:::

:::proof
**(1).** $s, t > 0$이고 $s^{-1}x \in A$, $t^{-1}y \in A$이면
$$
\begin{aligned}
&(s + t)^{-1}(x + y) \\
&\quad = \frac{s}{s + t}\, s^{-1}x + \frac{t}{s + t}\, t^{-1}y
\end{aligned}
$$
가 $A$에 들므로 $p_A(x + y) \le s + t$이고, 하한을 잡으면 $p_A(x + y) \le p_A(x) + p_A(y)$이다. $\lambda > 0$이면 $t^{-1}x \in A$와 $(\lambda t)^{-1}(\lambda x) \in A$가 같은 말이므로 $p_A(\lambda x) = \lambda\,p_A(x)$이고, $0_X \in A$이므로 $p_A(0_X) = 0$이다. 모든 $t > r^{-1}\lVert x \rVert_X$에서 $p_A(x) \le t$이므로 부등식이 나온다. 부분선형 범함수와 반노름의 (4)에 의해 $p_A$는 연속이다.

*내부.* $p_A(x) < 1$이면 $t^{-1}x \in A$이고 $0 < t < 1$인 $t$가 있고, $x = t(t^{-1}x) + (1 - t)0_X \in A$이다. 따라서 $\{x : p_A(x) < 1\}$은 $A$에 포함되는 열린집합이고 $\operatorname{Int} A$에 포함된다. 거꾸로 $x \in \operatorname{Int} A$이면 $(1 + s)x \in A$인 $s > 0$이 있으므로 $p_A(x) \le (1 + s)^{-1} < 1$이다.

*폐포.* $x \in A$이면 $p_A(x) \le 1$이고 $\{x : p_A(x) \le 1\}$은 닫힌집합이므로 $\overline{A}$를 포함한다. 거꾸로 $p_A(x) \le 1$이면 자연수 $n$마다 $x_n = (1 - n^{-1})x$는 $p_A(x_n) < 1$이므로 $A$에 들고 $(x_n)$이 $x$로 수렴한다. 따라서 $x \in \overline{A}$이다.

*균형집합.* $|\mu| = 1$이면 $A$의 원소에 $\mu$나 $\mu^{-1}$을 곱한 것이 $A$에 들므로 $t^{-1}x \in A$와 $t^{-1}\mu x \in A$가 같은 말이고 $p_A(\mu x) = p_A(x)$이다. $\lambda \ne 0$이면 $\lambda = |\lambda| \mu$, $|\mu| = 1$로 적어 $p_A(\lambda x) = |\lambda|\,p_A(x)$를 얻는다. $\lambda = 0$일 때는 분명하다.

**(2).** $a_0 \in A$, $b_0 \in B$를 잡고 $v = b_0 - a_0$,
$$
C = \{a - b + v : a \in A,\ b \in B\}
$$
라 하자. $C$는 $b \in B$마다 $A$를 평행이동한 열린집합들의 합집합이므로 열린집합이다. $C$의 두 원소의 볼록 결합은 $A$와 $B$의 볼록 결합으로 적히므로 $C$는 볼록이다. $a = a_0$, $b = b_0$에서 $0_X \in C$이므로 $B(0_X, r) \subseteq C$인 $r > 0$이 있다. $A \cap B = \emptyset$이므로 $v \notin C$이고, 특히 $v \ne 0_X$이며 (1)에 의해 $p_C(v) \ge 1$이다.

$X$를 $\mathbb{R}$ 위의 노름공간으로 본다. 거리가 같으므로 정렬 가분이다. $\{tv : t \in \mathbb{R}\}$ 위에서 $f(tv) = t$로 두면 $t > 0$일 때 $f(tv) = t \le t\,p_C(v) = p_C(tv)$이고 $t \le 0$일 때 $f(tv) \le 0 \le p_C(tv)$이다. [[hahn-banach-for-sublinear-functionals|부분선형 범함수에 눌린 연장]]의 (4)를 $c = r^{-1}$로 쓰면 $U(v) = 1$이고 모든 $x$에서 $U(x) \le p_C(x)$인 유계 $\mathbb{R}$-선형 $U : X \to \mathbb{R}$가 있다. $\mathbb{K} = \mathbb{R}$이면 $\varphi = U$, $\mathbb{K} = \mathbb{C}$이면 $\varphi(x) = U(x) - i\,U(ix)$로 둔다. 노름을 지키는 연장과 쌍대공간의 (1)의 증명에서처럼 $\varphi$는 $\mathbb{C}$-선형이고, $|\varphi(x)| \le 2 \lVert U \rVert_{\mathrm{op}} \lVert x \rVert_X$이므로 $\varphi \in X'$이며 $\operatorname{Re} \varphi = U$이다.

$a \in A$, $b \in B$이면 $a - b + v \in C = \operatorname{Int} C$이므로 (1)에 의해
$$
\begin{aligned}
&U(a) - U(b) + 1 \\
&\quad = U(a - b + v) \\
&\quad \le p_C(a - b + v) < 1
\end{aligned}
$$
이고 $U(a) < U(b)$이다. $\gamma = \inf\{U(b) : b \in B\}$로 두면 모든 $a \in A$에서 $U(a) \le \gamma$이다. $U(a) = \gamma$인 $a \in A$가 있다면, $A$가 열린집합이므로 $a + sv \in A$인 $s > 0$이 있고 $U(a + sv) = \gamma + s > \gamma$가 되어 모순이다. 따라서 $U(a) < \gamma$이다.

**(3).** $B$가 닫힌집합이고 $A \cap B = \emptyset$이므로 [[distance-to-a-set|점과 집합 사이의 거리]]의 (3), (5)에 의해 $a$에서의 값이 $\operatorname{dist}(a, B)$인 함수는 $A$에서 연속이고 양수이다. $A$가 콤팩트이고 공집합이 아니므로 [[extreme-value-theorem-for-compact-spaces|최솟값]] $\delta > 0$이 있다. $A_\delta = \{a + u : a \in A,\ \lVert u \rVert_X < \delta\}$는 열린 공들의 합집합이므로 열린집합이고 볼록이다. $a + u = b \in B$이면 $\operatorname{dist}(a, B) \le \lVert u \rVert_X < \delta$가 되므로 $A_\delta \cap B = \emptyset$이다. (2)를 $A_\delta$와 $B$에 써서 $\varphi$와 $\gamma$를 얻는다. $\operatorname{Re} \varphi$는 콤팩트인 $A$에서 최댓값 $\gamma_1$을 갖고, $A \subseteq A_\delta$이므로 $\gamma_1 < \gamma$이다. $\gamma_2 = \gamma$로 둔다.

**(4).** 그런 집합 전체의 교집합을 $C'$이라 하면 $C \subseteq C'$이다($\varphi = o$, $t = 0$이 주는 $X$가 들어 있으므로 교집합은 정해진다). $C = \emptyset$이면 $\varphi = o$, $t = -1$이 주는 집합이 $\emptyset$이므로 $C' = \emptyset$이다. $C \ne \emptyset$이고 $x \notin C$라 하자. (3)을 $\{x\}$와 $C$에 쓰면 $\operatorname{Re} \varphi(x) < \gamma_2 \le \operatorname{Re} \varphi(y)$($y \in C$)인 $\varphi$와 $\gamma_2$가 있다. $\{z : \operatorname{Re} (-\varphi)(z) \le -\gamma_2\}$는 $C$를 포함하고 $x$를 포함하지 않으므로 $x \notin C'$이다.

**(5).** (3)을 $\{x\}$와 $C$에 쓰고 범함수에 $-1$을 곱하면, 모든 $y \in C$에서 $\operatorname{Re} \psi(y) \le t$이고 $\operatorname{Re} \psi(x) > t$인 $\psi \in X'$과 실수 $t$가 있다. $C$는 공집합이 아닌 균형집합이므로 $0_X \in C$이고 $t \ge 0$이다. $y \in C$이고 $\psi(y) \ne 0$이면 $|\mu| = 1$인 $\mu \in \mathbb{K}$로 $\psi(\mu y) = \mu \psi(y) = |\psi(y)|$가 되게 할 수 있고 $\mu y \in C$이므로 $|\psi(y)| \le t$이다. $t < s < \operatorname{Re} \psi(x)$인 $s$를 잡고 $\varphi = s^{-1}\psi$로 두면 $s > 0$이고, $y \in C$에서 $|\varphi(y)| \le s^{-1}t \le 1$이며 $|\varphi(x)| \ge s^{-1}\operatorname{Re} \psi(x) > 1$이다.

**(6).** 가분이면 정렬 가분 공간의 (1)의 (i)에 의해 정렬 가분이다.
:::

## 예시와 반례

:::example[띠와 반평면의 게이지]
$\mathbb{R}^2$에서 $A = \{(x_1, x_2) : |x_1| < 1\}$의 게이지는 $p_A(x_1, x_2) = |x_1|$입니다. 균형집합이므로 반노름이고, 노름은 아닙니다. $A = \{(x_1, x_2) : x_1 < 1\}$의 게이지는 $p_A(x_1, x_2) = \max\{x_1, 0\}$입니다. 왼쪽으로는 $A$를 아무리 줄여도 벡터가 들어 있으므로 눈금이 $0$입니다. 이 게이지는 부분선형이지만 반노름은 아닙니다.
:::

:::counterexample[조밀한 부분공간과 그 밖의 점]
$X = \ell^2(\mathbb{N})$, $A = \mathrm{c}_{00}(\mathbb{N})$이고 $x \in X - A$라 합시다. $A$와 $\{x\}$는 서로소인 볼록집합입니다. $\varphi \in X'$의 실수부가 $A$에서 어떤 실수 이하이면, $A$가 부분공간이므로 $\operatorname{Re} \varphi$는 $A$에서 $0$이고 $\varphi$도 $A$에서 $0$입니다. $A$가 조밀하므로 $\varphi = o$입니다. 따라서 $A$와 $x$는 영사상이 아닌 유계 범함수로는 $\operatorname{Re} \varphi(a) \le \gamma \le \operatorname{Re} \varphi(x)$의 꼴로도 가를 수 없습니다. $\mathbb{R}^n$에서는 서로소이기만 하면 이런 분리가 늘 되었지만, 무한차원에서는 열려 있거나 콤팩트하고 닫혀 있다는 조건이 필요합니다.
:::

:::counterexample[틈 없이 다가가는 두 닫힌집합]
$\mathbb{R}^2$에서 $A = \{(x_1, x_2) : x_1 > 0,\ x_1 x_2 \ge 1\}$과 $B = \mathbb{R} \times \{0\}$은 서로소인 닫힌 볼록집합입니다. $B$에서 한쪽으로 유계인 선형범함수는 $\varphi(x_1, x_2) = c x_2$의 꼴뿐이고, $A$에서 $x_2$의 하한은 $0$입니다. 따라서 (3)처럼 $\gamma_1 < \gamma_2$인 틈을 두고 가를 수 없습니다. 둘 가운데 하나가 콤팩트라는 가정은 뺄 수 없습니다.
:::

## 확인 질문

:::check[$X$가 정렬 가분 노름공간이면 닫힌 단위공 $\{x : \lVert x \rVert_X \le 1\}$을 (4)처럼 적을 때 어떤 반공간들만 쓰면 되는가?]
$\lVert \varphi \rVert_{\mathrm{op}} \le 1$인 $\varphi \in X'$마다 $\{x : \operatorname{Re} \varphi(x) \le 1\}$을 쓰면 됩니다. $\lVert x \rVert_X > 1$이면 [[norm-preserving-extension-theorem|노름을 재는 범함수]] $\varphi$에서 $\varphi(x) = \lVert x \rVert_X > 1$이므로 $x$가 빠집니다.
:::

:::check[(5)에서 $C$가 닫힌 부분공간이면 $\varphi$는 $C$에서 어떤 값을 갖는가?]
$0$입니다. $y \in C$이면 모든 자연수 $n$에서 $ny \in C$이므로 $|\varphi(y)| \le 1/n$이기 때문입니다. 이 경우 (5)는 부분공간과 그 밖의 점을 가르는 범함수를 줍니다.
:::
