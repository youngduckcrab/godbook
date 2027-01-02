---
title: 노름을 지키는 연장과 쌍대공간
title_en: Norm-Preserving Extensions and the Dual Space
aliases: [정렬 가분 공간의 한–바나흐 정리, 노름을 지키는 연장, 반노름에 눌린 연장, 쌍대공간, 노름공간의 쌍대공간, norm-preserving extension theorem, Hahn–Banach extension theorem, dual space of a normed space]
kind: theorem
field: functional-analysis
msc: ["46A22", "46B10", "46B26"]
level: grad
summary: 정렬 가분 노름공간의 부분공간 위의 유계 범함수는 노름을 지키며 전체까지 연장된다. 반노름에 눌린 연장으로 증명하고, 노름을 재는 범함수와 부분공간과 점을 가르는 범함수, 유한 개의 벡터에서 값을 정한 범함수를 얻는다. 정렬된 조밀한 집합을 하나 정하면 이 범함수들이 모두 함수로 정해진다.
requires: [hahn-banach-for-sublinear-functionals, sublinear-functional-and-seminorm, well-orderably-separable-space, separable-normed-space, normed-space, bounded-linear-operator, space-of-bounded-operators, duals-of-lp-spaces, norms-on-finite-dimensional-spaces, distance-to-a-set, orthogonal-decomposition-of-a-hilbert-space, span-and-independence-over-a-field, linear-maps-over-a-field, vector-space-over-a-field, complex-field, complex-conjugate, modulus-of-complex-number, interior-and-closure, dense-subset, infimum-exists]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.2 The Hahn-Banach Theorem and some of its consequences, Exercise 3.1 (p.57), Exercise 3.2 와 그 앞의 문단 (p.59), Theorem 3.5 와 증명 (pp.59–60); 3.3 The dual of a Banach space, Corollary 3.1–3.3 (pp.61–62), Exercise 3.9 (p.63)"
    checked: original
    note: "복소수인 경우를 실수부의 연장에서 얻는 길과, 노름을 지키는 연장, 노름을 재는 범함수, 부분공간까지의 거리를 재는 범함수가 이 항목의 (1)–(4)에 해당한다. 출처는 Theorem 3.5 를 벡터공간에서, Corollary 3.1 과 3.2 를 바나흐 공간에서, 3.3 을 노름공간에서 정렬 가분의 가정 없이 진술하고 초른의 보조정리를 쓴다. 가분이면 초른의 보조정리가 필요 없다는 것은 p.59 에 있다. 이 항목은 정렬 가분을 가정하고 선택을 쓰지 않는다. Exercise 3.1 은 힐베르트 공간에서 연장이 하나뿐이라는 것이고, Exercise 3.9 는 지수가 1 인 수열공간의 1차원 부분공간에서 노름을 지키는 연장을 모두 찾게 한다. 예시 '연장이 하나뿐인 경우와 여럿인 경우'와 같은 발상이다."
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "2절, Proposition 2.0.1 의 (1) (p.3), 증명 (1)과 그 뒤의 문단 (p.4), Proposition 2.0.2 (p.4)"
    checked: original
    note: "정렬된 조밀한 부분집합이 있는 바나흐 공간에서 한–바나흐 연장 정리가 성립한다는 것을 적는다. 가분인 경우는 2.0.1 의 (1)이고, 증명 뒤의 문단은 그것이 가분 노름공간에서도 성립한다고 적는다((7)). (2)는 정렬 가분인 경우를 바나흐 공간이 아닌 노름공간에서도 말한다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "exists_extension_norm_eq, exists_dual_vector, Analysis/Normed/Module/HahnBanach.lean:43, 66"
    checked: original
    note: "(2)와 (3)의 형식 증명이다. 정렬 가분을 가정하지 않는다."
  - ref: karagila-zornian-functional-analysis
    loc: "4.1 Extending linear functionals, Theorem 52 와 증명 (p.24)"
    checked: original
    note: "가분 바나흐 공간에서 노름을 지키는 연장을 조밀한 열을 따라 선택 없이 만든다. (7)에서 (2)를 가분인 경우로 읽은 것에 해당한다."
  - ref: acosta-babb-exploring-convexity
    loc: "Proposition 12, Example 13 (pp.6–7), Theorem 14, Corollary 15, Example 16 (p.7)"
    checked: original
    note: "Proposition 12 는 바나흐 공간에서의 (2)이고 증명은 다른 책을 가리킨다. Example 13 은 벡터의 노름을 재는 범함수이다((3)의 (i)). Theorem 14 는 쌍대공간이 엄격하게 볼록하면 노름을 지키는 연장이 하나뿐이라는 것이고, Example 16 은 지수가 1 인 수열공간에서 연장이 둘인 예이다. 예시 '연장이 하나뿐인 경우와 여럿인 경우'와 같은 발상이다."
  - ref: saito-bnb-theorem-and-minimum-modulus
    loc: "2절, Lemma 13 (p.8), Lemma 17, Remark 18 (p.9)"
    checked: original
    note: "Lemma 13 은 실바나흐 공간에서의 (2)이고, Lemma 17 과 Remark 18 은 부분공간에서 영이고 점까지의 거리를 재는 범함수이다((4)의 (i)). 출처는 점에서의 값을 1 로 맞추어 노름이 거리의 역수가 된다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], 유계 작용소와 작용소 노름은 [[bounded-linear-operator|유계 작용소와 작용소 노름]], 유계 범함수는 [[duals-of-lp-spaces|수열공간의 유계 범함수]]의 것이다. 정렬 가분과 정렬된 조밀한 집합은 [[well-orderably-separable-space|정렬 가분 공간]], 반노름은 [[sublinear-functional-and-seminorm|부분선형 범함수와 반노름]], 거리 $\operatorname{dist}$는 [[distance-to-a-set|점과 집합 사이의 거리]]의 것이다.

**쌍대공간.** $X$가 $\mathbb{K}$ 위의 노름공간이면 $X$ 위의 유계 범함수 전체의 노름공간 $\mathscr{L}(X, \mathbb{K})$([[space-of-bounded-operators|유계 작용소의 공간]])를
$$
X' = \mathscr{L}(X, \mathbb{K})
$$
로 쓰고 $X$의 **쌍대공간**(dual space)이라 한다. $X$가 완비가 아니어도 $X'$은 바나흐 공간이다.

아래에서 $X$는 $\mathbb{K}$ 위의 정렬 가분 노름공간이고 $M$은 $X$의 부분공간이며 $x \in X$이다. 다음이 성립한다.

1. (반노름에 눌린 연장) $p$가 $X$ 위의 반노름이고 실수 $c \ge 0$이 모든 $y \in X$에서 $p(y) \le c\,\lVert y \rVert_X$를 만족한다고 하자. 선형인 $f : M \to \mathbb{K}$가 모든 $m \in M$에서 $|f(m)| \le p(m)$을 만족하면, $F|_M = f$이고 모든 $y \in X$에서 $|F(y)| \le p(y)$인 $F \in X'$이 있다.
2. (노름을 지키는 연장) $f \in M'$이면 $F|_M = f$이고 $\lVert F \rVert_{\mathrm{op}} = \lVert f \rVert_{\mathrm{op}}$인 $F \in X'$이 있다.
3. (노름을 재는 범함수)
   - (i) $x \ne 0_X$이면 $\lVert \varphi \rVert_{\mathrm{op}} = 1$이고 $\varphi(x) = \lVert x \rVert_X$인 $\varphi \in X'$이 있다.
   - (ii) $\lVert x \rVert_X = \max\{|\varphi(x)| : \varphi \in X',\ \lVert \varphi \rVert_{\mathrm{op}} \le 1\}$이다.
   - (iii) 모든 $\varphi \in X'$에서 $\varphi(x) = 0$이면 $x = 0_X$이다.
4. (부분공간과 점을 가르기)
   - (i) $\delta = \operatorname{dist}(x, M) > 0$이면 $M$에서 값이 $0$이고 $\varphi(x) = \delta$, $\lVert \varphi \rVert_{\mathrm{op}} = 1$인 $\varphi \in X'$이 있다.
   - (ii) $x \in \overline{M}$인 것은 정확히 $M$에서 값이 $0$인 모든 $\varphi \in X'$에서 $\varphi(x) = 0$일 때이다.
   - (iii) $M$이 $X$에서 조밀한 것은 정확히 $M$에서 값이 $0$인 $\varphi \in X'$이 영사상뿐일 때이다.
5. (유한 개의 벡터에서 정한 값) $x_1, \dots, x_n$이 $X$의 일차독립인 벡터이고 $\gamma_1, \dots, \gamma_n \in \mathbb{K}$이면 모든 $j$에서 $\varphi(x_j) = \gamma_j$인 $\varphi \in X'$이 있다. 특히 $\varphi_i(x_j)$가 $i = j$일 때 $1$, $i \ne j$일 때 $0$인 $\varphi_1, \dots, \varphi_n \in X'$이 있다.
6. (한꺼번에 정하기) $X$의 정렬된 조밀한 집합 $(D, \preceq)$를 하나 정하면, 그것으로 정해지는 다음 함수들이 있다.
   - (i) (1)의 조건을 만족하는 $(p, M, f)$마다 (1)의 $F$를 하나씩 주는 함수. 특히 부분공간 $M$과 $f \in M'$의 순서쌍마다 (2)의 $F$를 하나씩 주는 함수.
   - (ii) $x \ne 0_X$인 $x \in X$마다 (3)의 (i)의 $\varphi$를 하나씩 주는 함수.
   - (iii) $\operatorname{dist}(x, M) > 0$인 순서쌍 $(x, M)$마다 (4)의 (i)의 $\varphi$를 하나씩 주는 함수.
7. (가분인 경우) $X$가 가분이면 (1)–(6)이 아무 가정 없이 성립한다.
:::

:::english
$\mathbb{K}$, normed spaces, bounded operators, the operator norm and bounded functionals are as in their entries; so are well-orderable separability, well-ordered dense sets, seminorms and the distance $\operatorname{dist}$.

**Dual space.** For a normed space $X$ over $\mathbb{K}$, the normed space $\mathscr{L}(X, \mathbb{K})$ of all bounded functionals on $X$ is written
$$
X' = \mathscr{L}(X, \mathbb{K})
$$
and called the **dual space** of $X$. It is a Banach space even when $X$ is not complete.

Below, $X$ is a well-orderably separable normed space over $\mathbb{K}$, $M$ is a subspace of $X$ and $x \in X$. The following hold.

1. (Extensions dominated by a seminorm) Let $p$ be a seminorm on $X$ and let the real number $c \ge 0$ satisfy $p(y) \le c\,\lVert y \rVert_X$ for all $y \in X$. If $f : M \to \mathbb{K}$ is linear and $|f(m)| \le p(m)$ for all $m \in M$, then there is $F \in X'$ with $F|_M = f$ and $|F(y)| \le p(y)$ for all $y \in X$.
2. (Norm-preserving extensions) If $f \in M'$, then there is $F \in X'$ with $F|_M = f$ and $\lVert F \rVert_{\mathrm{op}} = \lVert f \rVert_{\mathrm{op}}$.
3. (Functionals that measure the norm)
   - (i) If $x \ne 0_X$, then there is $\varphi \in X'$ with $\lVert \varphi \rVert_{\mathrm{op}} = 1$ and $\varphi(x) = \lVert x \rVert_X$.
   - (ii) $\lVert x \rVert_X = \max\{|\varphi(x)| : \varphi \in X',\ \lVert \varphi \rVert_{\mathrm{op}} \le 1\}$.
   - (iii) If $\varphi(x) = 0$ for all $\varphi \in X'$, then $x = 0_X$.
4. (Separating a subspace and a point)
   - (i) If $\delta = \operatorname{dist}(x, M) > 0$, then there is $\varphi \in X'$ that vanishes on $M$ with $\varphi(x) = \delta$ and $\lVert \varphi \rVert_{\mathrm{op}} = 1$.
   - (ii) $x \in \overline{M}$ exactly when $\varphi(x) = 0$ for all $\varphi \in X'$ that vanish on $M$.
   - (iii) $M$ is dense in $X$ exactly when the zero map is the only $\varphi \in X'$ that vanishes on $M$.
5. (Prescribed values at finitely many vectors) If $x_1, \dots, x_n$ are linearly independent vectors of $X$ and $\gamma_1, \dots, \gamma_n \in \mathbb{K}$, then there is $\varphi \in X'$ with $\varphi(x_j) = \gamma_j$ for all $j$. In particular, there are $\varphi_1, \dots, \varphi_n \in X'$ such that $\varphi_i(x_j)$ is $1$ if $i = j$ and $0$ if $i \ne j$.
6. (Simultaneous choices) Once a well-ordered dense set $(D, \preceq)$ of $X$ is fixed, there are the following functions, determined by it.
   - (i) A function assigning to each $(p, M, f)$ as in (1) one $F$ as in (1). In particular, a function assigning to each pair of a subspace $M$ and $f \in M'$ one $F$ as in (2).
   - (ii) A function assigning to each $x \in X$ with $x \ne 0_X$ one $\varphi$ as in (3)(i).
   - (iii) A function assigning to each pair $(x, M)$ with $\operatorname{dist}(x, M) > 0$ one $\varphi$ as in (4)(i).
7. (The separable case) If $X$ is separable, then (1)–(6) hold without any further assumption.
:::

## 직관

노름공간을 바깥에서 알아보는 도구가 유계 범함수입니다. 범함수 하나는 벡터마다 수 하나를 읽어 주는 계기입니다. 계기가 넉넉하면 벡터를 직접 보지 않고도 눈금만으로 벡터의 크기를 알고, 두 벡터가 다른지, 부분공간에서 떨어져 있는지를 알 수 있습니다. 이 정리는 계기가 정말 넉넉하다는 말입니다.

만드는 방법은 늘 같습니다. 원하는 눈금을 작은 부분공간에서 먼저 정합니다. 작은 부분공간에서는 식으로 적을 수 있습니다. 그다음 크기를 넘기지 않으면서 전체로 늘립니다. (3)에서는 벡터 하나가 생성하는 직선에서, (4)에서는 $M$에 벡터 하나를 보탠 곳에서 시작합니다.

(4)에서 자로 쓰는 것은 노름이 아니라 $M$까지의 거리입니다. 거리는 반노름이고 $M$에서 $0$이므로, 거리에 눌린 범함수는 저절로 $M$에서 $0$이 됩니다. 자를 잘 고르면 확인할 것이 줄어듭니다.

(6)은 앞 강의의 [[hahn-banach-theorem|한–바나흐 정리]]에는 없던 말입니다. 앞에서는 벡터마다 범함수가 "있다"고만 했습니다. 뒤의 증명에서는 벡터나 부분공간 여럿에 대하여 범함수를 한꺼번에 정해야 하는 일이 있습니다. 조밀한 집합의 순서를 하나 정해 두면 연장이 그것으로 정해지므로, 따로 고르지 않고도 범함수를 주는 함수를 얻습니다.

## 증명

:::idea
실수일 때는 부분선형 범함수에 눌린 연장을 그대로 쓴다. 복소수일 때는 실수부를 연장하고, 실수부에서 복소수 값 범함수를 되살린다.
:::

:::hint
$\mathbb{C}$ 위에서 선형인 $F$의 실수부를 $U$라 하면 $F(x)$의 허수부는 $U$로 어떻게 적히는가? $F(ix) = iF(x)$를 보라.
:::

:::proof
$X'$이 바나흐 공간이라는 것은 [[space-of-bounded-operators|유계 작용소의 공간]]의 (5)이다.

**(1).** $\mathbb{K} = \mathbb{R}$이라 하자. $f(m) \le |f(m)| \le p(m)$이므로 [[hahn-banach-for-sublinear-functionals|부분선형 범함수에 눌린 연장]]의 (4)에 의해 $f$의 연장 $F$로서 $F(y) \le p(y)$인 것이 있고 $F$는 유계이다. [[sublinear-functional-and-seminorm|부분선형 범함수와 반노름]]의 (3)의 (ii)에 의해 $|F(y)| \le p(y)$이다.

$\mathbb{K} = \mathbb{C}$라 하자. 스칼라를 실수로 제한하면 $X$는 같은 노름으로 $\mathbb{R}$ 위의 노름공간이고 거리가 같으므로 정렬 가분이다. $u(m) = \operatorname{Re} f(m)$은 $M$ 위에서 $\mathbb{R}$-선형이고 $u(m) \le |f(m)| \le p(m)$이다. 같은 정리에 의해 $u$를 연장하고 $U(y) \le p(y)$인 유계 $\mathbb{R}$-선형 $U : X \to \mathbb{R}$가 있다.
$$
F(y) = U(y) - i\,U(iy)
$$
로 둔다. $F$는 $\mathbb{R}$-선형이고
$$
\begin{aligned}
F(iy) &= U(iy) - i\,U(-y) \\
&= U(iy) + i\,U(y) = i\,F(y)
\end{aligned}
$$
이므로 $\mathbb{C}$-선형이다. $m \in M$이면 $f(im) = i f(m)$의 실수부가 $u(im) = -\operatorname{Im} f(m)$이므로 $F(m) = u(m) - i\,u(im) = f(m)$이다. $\operatorname{Re} F(y) = U(y) \le p(y)$이므로 부분선형 범함수와 반노름의 (3)의 (ii)에 의해 $|F(y)| \le p(y) \le c\,\lVert y \rVert_X$이고 $F \in X'$이다.

**(2).** $p(y) = \lVert f \rVert_{\mathrm{op}} \lVert y \rVert_X$는 반노름이고 $|f(m)| \le p(m)$이다. (1)의 $F$는 $\lVert F \rVert_{\mathrm{op}} \le \lVert f \rVert_{\mathrm{op}}$이고, $f = F|_M$이므로 [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (6)에 의해 $\lVert f \rVert_{\mathrm{op}} \le \lVert F \rVert_{\mathrm{op}}$이다.

**(3).** (i) $\{\lambda x : \lambda \in \mathbb{K}\}$ 위에서 $f(\lambda x) = \lambda \lVert x \rVert_X$는 잘 정해진 선형범함수이고 $|f(\lambda x)| = \lVert \lambda x \rVert_X$이므로 $\lVert f \rVert_{\mathrm{op}} = 1$이다. (2)의 연장을 $\varphi$라 한다.

(ii) $\lVert \varphi \rVert_{\mathrm{op}} \le 1$이면 $|\varphi(x)| \le \lVert x \rVert_X$이다. $x \ne 0_X$이면 (i)의 $\varphi$에서, $x = 0_X$이면 영사상에서 등호가 성립한다. (iii)은 (ii)에서 나온다.

**(4).** (i) $q(y) = \operatorname{dist}(y, M)$은 $X$ 위의 반노름이고 $q(y) \le \lVert y \rVert_X$이다. 부분선형 범함수와 반노름의 (6)에서 $W = M$, $T$를 포함사상, $q$를 영함수로 둔 경우이기 때문이다. $m \in M$이면 $q(m) = 0$이므로 모든 $y \in X$에서 $q(y + m) \le q(y)$이고, 같은 까닭으로 $q(y) \le q(y + m)$이므로 $q(y + m) = q(y)$이다. $\delta > 0$이므로 $x \notin M$이고, $M$의 벡터와 $\lambda \in \mathbb{K}$에 대하여 $f(m + \lambda x) = \lambda \delta$로 정한 $f$는 $\{m + \lambda x : m \in M,\ \lambda \in \mathbb{K}\}$ 위의 선형범함수이며
$$
\begin{aligned}
|f(m + \lambda x)| &= |\lambda|\,\delta = q(\lambda x) \\
&= q(m + \lambda x)
\end{aligned}
$$
이다. (1)에 의해 $f$의 연장 $\varphi \in X'$으로서 $|\varphi(y)| \le q(y)$인 것이 있다. $\varphi$는 $M$에서 $0$이고 $\varphi(x) = \delta$이며 $\lVert \varphi \rVert_{\mathrm{op}} \le 1$이다. 모든 $m \in M$에서 $\delta = |\varphi(x - m)| \le \lVert \varphi \rVert_{\mathrm{op}} \lVert x - m \rVert_X$이므로 하한을 잡으면 $\delta \le \lVert \varphi \rVert_{\mathrm{op}}\,\delta$이고 $\lVert \varphi \rVert_{\mathrm{op}} \ge 1$이다.

(ii) $x \in \overline{M}$이고 $\varphi \in X'$이 $M$에서 $0$이면, $\operatorname{Ker} \varphi$가 $M$을 포함하는 닫힌집합이므로 $\varphi(x) = 0$이다. $x \notin \overline{M}$이면 점과 집합 사이의 거리의 (5)에 의해 $\operatorname{dist}(x, M) > 0$이고 (i)의 $\varphi$에서 $\varphi(x) \ne 0$이다.

(iii) (ii)에 의해 $\overline{M} = X$인 것은 $M$에서 $0$인 모든 $\varphi \in X'$이 $X$ 전체에서 $0$인 것과 같다.

**(5).** $N$을 $x_1, \dots, x_n$이 생성하는 부분공간이라 하자. $f(\sum_j \lambda_j x_j) = \sum_j \lambda_j \gamma_j$는 $N$ 위의 선형범함수이다. $N$이 유한차원이므로 [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (4)에 의해 $f \in N'$이고, (2)의 연장을 쓴다.

**(6).** (1)의 증명에서 $F$는 부분선형 범함수에 눌린 연장의 (4)가 주는 범함수에서 식으로 얻었고, 그 범함수는 $(D, \preceq)$, $p$, $M$, $f$로 정해진다. $\mathbb{K} = \mathbb{C}$일 때 쓰는 정렬된 조밀한 집합도 같은 $(D, \preceq)$이다. 따라서 (i)이 성립한다. (2), (3)의 (i), (4)의 (i)은 $f$와 $p$를 식으로 정한 뒤 (1)을 쓴 것이므로 나머지도 성립한다.

**(7).** 가분이면 정렬 가분 공간의 (1)의 (i)에 의해 정렬 가분이다.
:::

## 예시와 반례

:::example[연장이 하나뿐인 경우와 여럿인 경우]
$X = \mathbb{R}^2$, $M = \mathbb{R} \times \{0\}$이고 $f(t, 0) = t$라 합시다. $\mathbb{R}^2$에 유클리드 노름을 주면 노름을 지키는 연장은 $F(x_1, x_2) = x_1$ 하나입니다. $F(x_1, x_2) = x_1 + b x_2$의 노름이 $\sqrt{1 + b^2}$이기 때문입니다. 노름을 $|x_1| + |x_2|$로 바꾸면 그 노름은 $\max\{1, |b|\}$이므로 $|b| \le 1$인 모든 $b$에서 노름을 지키는 연장이 됩니다.
:::

:::example[수열공간에서 노름을 재는 범함수]
[[duals-of-lp-spaces|공간]] $\ell^1(\mathbb{N})$의 $x \ne 0$에 대하여, $x(s) \ne 0$이면 $y(s) = |x(s)|^{-1}\,\overline{x(s)}$, $x(s) = 0$이면 $y(s) = 0$으로 둡시다. $\varphi(x') = \sum_s x'(s)\,y(s)$는 노름이 $1$이고 $\varphi(x) = \lVert x \rVert_{\ell^1}$입니다. 이처럼 범함수를 식으로 적을 수 있는 공간에서는 정리가 필요 없습니다. 정리의 값은 쌍대공간의 모양을 모르는 공간에서도 같은 말을 할 수 있다는 데 있습니다.
:::

:::counterexample[유계가 아닌 범함수의 핵]
$X = \mathrm{c}_{00}(\mathbb{N})$에 $\ell^2$ 노름을 주고 $f(x) = \sum_{s} x(s)$라 합시다. $f$는 선형이지만 유계가 아닙니다. 처음 $n$개의 좌표가 $1/n$인 벡터의 노름은 $1/\sqrt{n}$인데 $f$의 값은 $1$이기 때문입니다. 이 벡터들을 $e_1$에서 빼면 $\operatorname{Ker} f$의 벡터가 $e_1$로 수렴하므로 $e_1 \in \overline{\operatorname{Ker} f}$이지만 $f(e_1) = 1$입니다. (4)의 (ii)에서 범함수가 유계라는 조건은 뺄 수 없습니다.
:::

## 확인 질문

:::check[$X$가 정렬 가분 노름공간이고 $x, y \in X$가 모든 $\varphi \in X'$에서 $\varphi(x) = \varphi(y)$를 만족하면 $x = y$인가? $\lVert \varphi \rVert_{\mathrm{op}} \le 1$인 $\varphi$만 보아도 되는가?]
둘 다 그렇습니다. (3)의 (iii)을 $x - y$에 쓰면 $x = y$입니다. 또 $\varphi \ne o$이면 $\lVert \varphi \rVert_{\mathrm{op}}^{-1}\varphi$의 노름이 $1$이므로, 노름이 $1$ 이하인 범함수에서만 같아도 모든 범함수에서 같습니다.
:::

:::check[(5)에서 일차독립을 빼면 어떻게 되는가?]
값을 마음대로 정할 수 없습니다. $x_2 = 2x_1$이면 모든 $\varphi$에서 $\varphi(x_2) = 2\varphi(x_1)$이므로 $\gamma_1 = \gamma_2 = 1$인 범함수는 없습니다.
:::
