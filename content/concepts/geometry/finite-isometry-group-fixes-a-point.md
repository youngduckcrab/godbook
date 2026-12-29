---
title: 유한한 강체 운동의 군은 한 점을 고정한다
title_en: A Finite Group of Rigid Motions Fixes a Point
aliases: [유한 부분군의 고정점, 유한한 점집합의 평균, 강체 운동은 평균을 보존한다, fixed point of a finite isometry group, centroid of a finite set]
kind: theorem
field: geometry
msc: ["51N20", "20H15"]
level: undergrad
summary: "강체 운동은 계수의 합이 1 인 일차결합을 그대로 옮긴다. 그래서 강체 운동으로 이루어진 유한군은 아무 점의 궤도를 평균한 점을 고정하고, 원점을 그 점으로 옮기면 직교행렬의 군이 된다. 공집합이 아닌 유한한 점집합을 자기 자신으로 옮기는 강체 운동은 그 점들의 평균을 고정한다."
requires: [real-function-space, matrix-vector-product, linear-map, finite-set, number-of-elements-is-unique, injective-surjective-bijective, standard-inner-product, group, subgroup, homomorphism-kernel-and-image, group-isomorphism, sum-over-a-finite-set-in-an-abelian-group, sums-over-a-finite-group, rotation-group, euclidean-group, fixed-point-decomposition-of-isometries]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, Theorem 12.15 의 증명, p.149–150"
    checked: original
    note: "출처는 평면의 유한한 대칭군을 분류하면서, 유한군에는 위수가 무한한 평행이동과 미끄럼 반사가 없다는 까닭으로 군이 원점을 고정한다고 두고 시작한다. 이 항목은 한 점을 함께 고정한다는 것을 모든 ℝⁿ 에서 진술하고 증명한다. 증명은 여기서 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]을 준다. $(A, b)$, $\operatorname{E}(n)$, $\operatorname{lin}$과 평행이동은 [[euclidean-group|유클리드 군]]의 것, $\operatorname{O}(n)$은 [[rotation-group|직교군]]이다. 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. $X$가 $\mathbb{R}^n$의 공집합이 아닌 유한 부분집합일 때
$$
\operatorname{mean}(X) = \frac{1}{|X|}\sum_{x \in X} x
$$
를 $X$의 **평균**이라 한다.

다음이 성립한다.

1. (**일차결합**) $f \in \operatorname{E}(n)$이고, $I$는 유한집합, $p : I \to \mathbb{R}^n$과 $t : I \to \mathbb{R}$는 함수이며 $\sum_{i \in I} t(i) = 1$이면
   $$
   \begin{aligned}
   &f\Bigl(\sum_{i \in I} t(i)\,p(i)\Bigr) \\
   &\quad = \sum_{i \in I} t(i)\,f(p(i))
   \end{aligned}
   $$
   이다.
2. (**유한한 점집합**) $X \subseteq \mathbb{R}^n$이 공집합이 아닌 유한집합이고 $f \in \operatorname{E}(n)$이면 $f(\operatorname{mean}(X)) = \operatorname{mean}(f(X))$이다. 특히 $f(X) = X$이면 $f$는 $\operatorname{mean}(X)$를 고정한다.
3. (**고정점**) $G$가 $\operatorname{E}(n)$의 유한한 [[subgroup|부분군]]이고 $x_0 \in \mathbb{R}^n$이면
   $$
   m = \frac{1}{|G|}\sum_{g \in G} g(x_0)
   $$
   은 모든 $g \in G$의 고정점이다.
4. (**직교군 안으로**) $G$가 $\operatorname{E}(n)$의 유한한 부분군이고 $m$이 모든 $g \in G$의 고정점이면
   $$
   \begin{aligned}
   &(I, m)^{-1}\,G\,(I, m) \\
   &\quad = \{(\operatorname{lin}(g), 0) : g \in G\}
   \end{aligned}
   $$
   이다. $\operatorname{lin}$을 $G$로 제한한 함수는 단사이고, $\operatorname{lin}(G)$는 $G$와 [[group-isomorphism|동형]]인 $\operatorname{O}(n)$의 유한한 부분군이다.
5. (**들어 있을 수 없는 것**) $G$가 $\operatorname{E}(n)$의 유한한 부분군이면 모든 $g \in G$의 고정 방향 성분은 $0$이고, $G$에 드는 평행이동은 항등함수뿐이다. 고정 방향 성분은 [[fixed-point-decomposition-of-isometries|강체 운동의 고정점과 평행이동 분해]]의 것이다.
:::

:::english
Let $n$ be a positive integer and give $\mathbb{R}^n$ the standard inner product. $(A, b)$, $\operatorname{E}(n)$, $\operatorname{lin}$ and translations are as in "Euclidean Group", and $\operatorname{O}(n)$ is the orthogonal group. Sums over finite sets are as in "Sums over Finite Sets with Values in an Abelian Group". For a nonempty finite subset $X$ of $\mathbb{R}^n$,
$$
\operatorname{mean}(X) = \frac{1}{|X|}\sum_{x \in X} x
$$
is called the **mean** of $X$.

The following hold.

1. (**Linear combinations**) Let $f \in \operatorname{E}(n)$, let $I$ be a finite set, and let $p : I \to \mathbb{R}^n$ and $t : I \to \mathbb{R}$ be functions with $\sum_{i \in I} t(i) = 1$. Then
   $$
   \begin{aligned}
   &f\Bigl(\sum_{i \in I} t(i)\,p(i)\Bigr) \\
   &\quad = \sum_{i \in I} t(i)\,f(p(i)).
   \end{aligned}
   $$
2. (**Finite point sets**) If $X \subseteq \mathbb{R}^n$ is a nonempty finite set and $f \in \operatorname{E}(n)$, then $f(\operatorname{mean}(X)) = \operatorname{mean}(f(X))$. In particular, if $f(X) = X$, then $f$ fixes $\operatorname{mean}(X)$.
3. (**Fixed point**) If $G$ is a finite subgroup of $\operatorname{E}(n)$ and $x_0 \in \mathbb{R}^n$, then
   $$
   m = \frac{1}{|G|}\sum_{g \in G} g(x_0)
   $$
   is a fixed point of every $g \in G$.
4. (**Into the orthogonal group**) If $G$ is a finite subgroup of $\operatorname{E}(n)$ and $m$ is a fixed point of every $g \in G$, then
   $$
   \begin{aligned}
   &(I, m)^{-1}\,G\,(I, m) \\
   &\quad = \{(\operatorname{lin}(g), 0) : g \in G\}.
   \end{aligned}
   $$
   The restriction of $\operatorname{lin}$ to $G$ is injective, and $\operatorname{lin}(G)$ is a finite subgroup of $\operatorname{O}(n)$ isomorphic to $G$.
5. (**What cannot occur**) If $G$ is a finite subgroup of $\operatorname{E}(n)$, then the fixed-direction component of every $g \in G$ is $0$, and the only translation in $G$ is the identity function. The fixed-direction component is as in "Fixed Points and the Translation Part of a Rigid Motion".
:::

## 직관

무게가 같은 구슬 몇 개가 놓여 있고, 어떤 운동이 구슬들을 자기들끼리 자리만 바꾸게 옮긴다고 합시다. 구슬 전체는 그대로이므로 무게중심도 그대로입니다. 강체 운동은 무게중심을 무게중심으로 옮기므로, 이 운동은 무게중심을 움직이지 않습니다. (2)가 이 말입니다.

유한군 $G$가 있으면 구슬은 저절로 생깁니다. 아무 점 $x_0$에나 구슬을 놓고 $G$의 모든 원소로 옮겨 보면 구슬이 $|G|$개 생깁니다. 같은 자리에 겹치는 것도 따로 셉니다. $G$의 원소 하나를 더 적용하면 이 구슬들은 자리만 바뀝니다. 그래서 무게중심은 $G$ 전체가 고정하는 점입니다. 그 점을 원점으로 삼으면 미는 부분이 모두 사라지고 직교행렬만 남습니다. 유한한 대칭을 찾는 문제가 직교행렬의 유한한 군을 찾는 문제로 바뀌는 것이 이 정리의 쓸모입니다.

## 증명

:::idea
$f(x) = Ax + b$에서 $b$를 $\sum t(i)b$로 나누어 넣는 것이 전부이다. 나머지는 $g$를 $hg$로 바꾸어도 군 위의 합이 그대로라는 사실이다.
:::

:::hint[(3)]
$h \in G$를 $m$에 적용하고 (1)을 써라. $hg$는 $g$가 $G$를 다 도는 동안 무엇을 도는가?
:::

:::proof
**1의 증명.** $f = (A, b)$라 하자. $A$를 곱하는 것은 선형이므로 합을 항별로 옮길 수 있고(유한집합 위의 합의 (5)의 (i)), $\sum_{i \in I} t(i)\,b = \bigl(\sum_{i \in I} t(i)\bigr)b = b$이다(같은 항목의 (6)의 (ii)). 따라서
$$
\begin{aligned}
&A\Bigl(\sum_{i \in I} t(i)\,p(i)\Bigr) + b \\
&\quad = \sum_{i \in I} t(i)\,Ap(i) + \sum_{i \in I} t(i)\,b \\
&\quad = \sum_{i \in I} t(i)\,(Ap(i) + b)
\end{aligned}
$$
이다.

**2의 증명.** (1)에서 $I = X$, $p(x) = x$, 모든 $t(x) = 1/|X|$로 두면 $f(\operatorname{mean}(X)) = |X|^{-1}\sum_{x \in X} f(x)$이다. $f$는 단사이므로 $X$에서 $f(X)$로의 전단사를 주고, 합을 이 전단사로 옮기면(유한집합 위의 합의 (3)) 오른쪽은 $\operatorname{mean}(f(X))$이다.

**3의 증명.** $h \in G$라 하자. (1)에서 $I = G$, $p(g) = g(x_0)$, 모든 $t(g) = 1/|G|$로 두면
$$
\begin{aligned}
h(m) &= \frac{1}{|G|}\sum_{g \in G} h(g(x_0)) \\
&= \frac{1}{|G|}\sum_{g \in G} (hg)(x_0) = m
\end{aligned}
$$
이다. 마지막 등호는 [[sums-over-a-finite-group|유한군 위의 합의 바꿔 쓰기]]의 (1)이다.

**4의 증명.** $g = (A, b) \in G$이면 $Am + b = m$이고, 유클리드 군의 (4)에서 $s = -m$으로 두면
$$
\begin{aligned}
&(I, m)^{-1}g(I, m) \\
&\quad = (A,\ b - m + Am) = (A, 0)
\end{aligned}
$$
이다. 그래서 등식이 나온다. $\operatorname{lin}(g) = I$이면 $(I, m)^{-1}g(I, m) = (I, 0)$이므로 $g$는 항등함수이다. 곧 $\operatorname{lin}$을 $G$로 제한한 준동형의 핵은 자명하므로 이 함수는 단사이고([[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)), 상 $\operatorname{lin}(G)$는 $\operatorname{O}(n)$의 부분군으로 $G$와 동형이다([[group-isomorphism|군의 동형]]의 (4)).

**5의 증명.** (3)에 의해 $G$의 모든 원소에는 고정점이 있으므로 고정점과 평행이동 분해의 (4)에 의해 고정 방향 성분은 $0$이다. 평행이동 $(I, b)$의 고정 방향 성분은 $b$이므로 $G$에 드는 평행이동은 $(I, 0)$뿐이다.
:::

## 예시와 반례

:::example[반사 하나가 만드는 군]
평면에서 $f(x) = (x_1, -x_2 + 4)$는 $f^2 = (I, 0)$이므로 $G = \{(I, 0), f\}$는 군입니다. $x_0 = (3, 0)$으로 두면 $f(x_0) = (3, 4)$이고 $m = (3, 2)$입니다. 실제로 $f(3, 2) = (3, 2)$입니다. $x_0 = (5, 0)$으로 시작하면 $m = (5, 2)$가 나옵니다. 함께 고정되는 점은 하나가 아니어도 되고, 이 경우 $x_2 = 2$인 직선 전체입니다.
:::

:::example[삼각형의 세 꼭짓점]
$X = \{(0, 0), (6, 0), (0, 3)\}$이면 $\operatorname{mean}(X) = (2, 1)$입니다. 이 점은 삼각형의 무게중심이고, $X$를 $X$로 옮기는 강체 운동이 있다면 모두 $(2, 1)$을 고정해야 합니다. 세 변의 길이가 $6$, $3$, $3\sqrt{5}$로 모두 다르므로 이 삼각형에서는 그런 운동이 항등함수뿐입니다.
:::

:::counterexample[무한군]
평행이동 $(I, b)$, $b \ne 0$의 거듭제곱 전체는 군이지만 고정점이 없습니다. (3)에서 유한군이라는 조건을 뺄 수 없습니다. 직선 $\mathbb{R}^1$에서 $-x$와 $-x + 1$이 생성하는 군도 그렇습니다. 두 생성원은 저마다 고정점 $0$과 $\tfrac{1}{2}$을 가지고 위수가 $2$이지만, 둘의 곱이 평행이동이어서 함께 고정하는 점은 없습니다.
:::

## 확인 질문

:::check[$G$가 항등함수만으로 된 군이면 (3)의 $m$은?]
$m = x_0$입니다. 모든 점이 고정점이므로 $x_0$을 어떻게 잡아도 맞습니다.
:::

:::check[$f(X) \subseteq X$이기만 해도 유한한 $X$의 평균은 고정되는가?]
그렇습니다. $f$는 단사이므로 $f(X)$와 $X$의 원소의 개수가 같고, 유한집합에서는 $f(X) \subseteq X$이면 $f(X) = X$입니다. $X$가 무한집합이면 $f(X)$가 $X$보다 작을 수 있습니다. 예를 들어 $x + 1$은 자연수 전체를 $2$ 이상인 자연수 전체로 보냅니다.
:::
