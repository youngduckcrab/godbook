---
title: ℝⁿ 의 닮음사상과 자기닮음 집합
title_en: Similarities of ℝⁿ and Self-similar Sets
aliases: [ℝⁿ 의 닮음사상, 자기닮음 집합, 닮음비, similarity, similitude, self-similar set, similarity ratio]
kind: definition
field: measure-theory
msc: ["28A80", "51M05"]
level: undergrad
summary: 두 점 사이의 거리를 언제나 같은 양수 배로 바꾸는 사상을 닮음사상이라 한다. 닮음사상은 직교행렬과 상수배와 평행이동으로 쓰이고 부피를 닮음비의 n제곱 배로 바꾼다. 닮음비가 1보다 작은 닮음사상 유한 개의 끌개를 자기닮음 집합이라 한다.
requires: [euclidean-metric-on-rn, jordan-measurable-set, orthogonal-matrix, diameter, injective-surjective-bijective, similarity-of-the-plane, attractor-of-an-iterated-function-system, iterated-function-system, isometry-of-inner-product-space, matrix-of-a-linear-map, matrix-vector-product, volume-under-linear-map, complex-plane-as-metric-space, rn-identifications-and-concatenation, convergence-and-completeness-of-rn, convergence-of-complex-sequences]
sources:
  - ref: michelucci-hausdorff-examples
    loc: "Definition 3.2, 3.3 (p.11), Definition 3.4 (p.12), 3.5절 (p.12–13)"
    checked: original
    note: "Definition 3.2 는 닮음사상을 닮음비가 1 보다 작은 것으로 한정한다. 이 항목은 모든 양수의 닮음비를 허용하고, 자기닮음 집합을 정할 때만 1 보다 작다고 한다. Definition 3.4 는 자기닮음 집합을 그런 사상 유한 개의 상의 합집합과 같아지는 콤팩트 집합으로 정하고, 이 항목의 뜻과 같다. 3.5절은 단위 정사각형을 닮음비가 1/2 인 닮음사상 네 개의 자기닮음 집합으로 본다. 예시 '선분도 자기닮음 집합이다'는 선분에서 같은 일을 한다."
  - ref: shmerkin-projections-of-fractals
    loc: "2절 (p.2), 4절 Lemma 4.2 의 증명 (p.8)"
    checked: original
    note: "2절은 닮음사상들로 이루어진 축소사상계의 끌개를 자기닮음 집합이라 부른다. Lemma 4.2 의 증명은 평면의 닮음사상을 비, 반사나 항등, 회전, 평행이동으로 나누어 적고, 이것은 (1)의 식에서 n = 2 이고 r < 1 인 경우이다. 성질의 증명은 이 사이트의 도구로 썼다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 조르당 가측 집합과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]], 직교행렬은 [[orthogonal-matrix]], 지름 $\operatorname{diam}$은 [[diameter]]의 것이다.

**닮음사상.** $r$가 양의 실수이고 $f : \mathbb{R}^n \to \mathbb{R}^n$이 모든 $x, y \in \mathbb{R}^n$에서
$$
\lVert f(x) - f(y) \rVert = r \lVert x - y \rVert
$$
를 만족하면 $f$를 **닮음비**(ratio)가 $r$인 $\mathbb{R}^n$의 **닮음사상**(similarity)이라 한다. $\mathbb{R}^n$에는 서로 다른 두 점이 있으므로 닮음비는 $f$에서 하나로 정해진다.

다음이 성립한다.

1. (식) $f : \mathbb{R}^n \to \mathbb{R}^n$이 닮음비가 $r$인 닮음사상인 것은 정확히, $n \times n$ 직교행렬 $Q$와 $b \in \mathbb{R}^n$이 있어 모든 $x$에서 $f(x) = rQx + b$일 때이다. 이때 $Q$와 $b$는 $f$에서 하나씩만 정해지고 $b = f(0)$이다.
2. (역함수와 합성) 닮음비가 $r$인 닮음사상은 [[injective-surjective-bijective|전단사]]이고, 역함수는 닮음비가 $1/r$인 닮음사상이다. 닮음비가 $r$, $r'$인 두 닮음사상의 합성은 닮음비가 $rr'$인 닮음사상이다.
3. (부피) $f$가 닮음비가 $r$인 닮음사상이고 $B \subseteq \mathbb{R}^n$이 조르당 가측이면 $f(B)$도 조르당 가측이고
   $$
   \operatorname{vol}(f(B)) = r^n \operatorname{vol}(B)
   $$
   이다.
4. (평면의 닮음사상) $\varphi : \mathbb{C} \to \mathbb{R}^2$를 복소수 $a + bi$를 $(a, b)$로 보내는 전단사라 하자. 함수 $f : \mathbb{C} \to \mathbb{C}$가 [[similarity-of-the-plane|평면의 닮음사상]]인 것은 정확히 $\varphi \circ f \circ \varphi^{-1}$가 $\mathbb{R}^2$의 닮음사상일 때이고, 두 닮음비는 같다.

**자기닮음 집합.** $E$가 $\mathbb{R}^n$이거나 $\mathbb{C}$이고, $f_1, \dots, f_N$이 닮음비가 차례로 $r_1, \dots, r_N$인 $E$의 닮음사상이며 모든 $i$에서 $r_i < 1$이라 하자. 아래 (5)에 의해 이들은 축소사상계이다. 그 [[attractor-of-an-iterated-function-system|끌개]]를 $f_1, \dots, f_N$의 **자기닮음 집합**(self-similar set)이라 한다.

5. (닮음사상의 축소사상계) 위의 $\mathbf{f} = (f_1, \dots, f_N)$은 축소 상수를 $c_i = r_i$로 하여 $E$ 위의 [[iterated-function-system|축소사상계]]이다. 모든 낱말 $u$에서 $f_u$는 닮음비가 $c_u$인 닮음사상이고, $A \subseteq E$가 공집합이 아니고 유계이면 $\operatorname{diam} f_u(A) = c_u \operatorname{diam} A$이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the Euclidean metric. Jordan measurable sets and their volume $\operatorname{vol}$, orthogonal matrices, and the diameter $\operatorname{diam}$ are as in the entries on them.

**Similarity.** Let $r$ be a positive real number. If $f : \mathbb{R}^n \to \mathbb{R}^n$ satisfies
$$
\lVert f(x) - f(y) \rVert = r \lVert x - y \rVert
$$
for all $x, y \in \mathbb{R}^n$, then $f$ is called a **similarity** of $\mathbb{R}^n$ with **ratio** $r$. Since $\mathbb{R}^n$ has two distinct points, the ratio is determined by $f$.

The following hold.

1. (Formula) $f : \mathbb{R}^n \to \mathbb{R}^n$ is a similarity with ratio $r$ if and only if there are an $n \times n$ orthogonal matrix $Q$ and $b \in \mathbb{R}^n$ with $f(x) = rQx + b$ for all $x$. In this case $Q$ and $b$ are uniquely determined by $f$, and $b = f(0)$.
2. (Inverse and composition) A similarity with ratio $r$ is a bijection and its inverse is a similarity with ratio $1/r$. The composition of two similarities with ratios $r$ and $r'$ is a similarity with ratio $rr'$.
3. (Volume) If $f$ is a similarity with ratio $r$ and $B \subseteq \mathbb{R}^n$ is Jordan measurable, then $f(B)$ is Jordan measurable and
   $$
   \operatorname{vol}(f(B)) = r^n \operatorname{vol}(B).
   $$
4. (Similarities of the plane) Let $\varphi : \mathbb{C} \to \mathbb{R}^2$ be the bijection sending the complex number $a + bi$ to $(a, b)$. A function $f : \mathbb{C} \to \mathbb{C}$ is a similarity of the plane if and only if $\varphi \circ f \circ \varphi^{-1}$ is a similarity of $\mathbb{R}^2$, and the two ratios are equal.

**Self-similar set.** Let $E$ be $\mathbb{R}^n$ or $\mathbb{C}$ and let $f_1, \dots, f_N$ be similarities of $E$ with ratios $r_1, \dots, r_N$, where $r_i < 1$ for every $i$. By (5) below they form an iterated function system. Its attractor is called the **self-similar set** of $f_1, \dots, f_N$.

5. (Iterated function systems of similarities) $\mathbf{f} = (f_1, \dots, f_N)$ as above is an iterated function system on $E$ with contraction constants $c_i = r_i$. For every word $u$, $f_u$ is a similarity with ratio $c_u$, and if $A \subseteq E$ is nonempty and bounded then $\operatorname{diam} f_u(A) = c_u \operatorname{diam} A$.
:::

## 직관

사진을 확대하거나 축소하고, 돌리거나 뒤집고, 다른 자리로 옮겨도 모양은 그대로입니다. 모양이 그대로라는 것을 거리로 말하면, 모든 두 점 사이의 거리가 같은 배율로 바뀐다는 것입니다. (1)은 거꾸로 거리에 관한 이 조건 하나만으로 사상이 "돌리거나 뒤집기, 확대·축소, 옮기기"로 쓰인다는 것을 말합니다. 배율로 나누면 거리를 그대로 두는 사상이 되므로, 등거리 사상에 관한 정리를 그대로 씁니다.

길이가 $r$배가 되면 넓이는 $r^2$배, 부피는 $r^3$배가 됩니다. (3)은 이것을 $\mathbb{R}^n$에서 말한 것입니다. 이 지수 $n$이 공간의 차원이라는 점은 자기닮음 집합의 크기를 잴 때 실마리가 됩니다.

축소사상계의 끌개는 자신을 옮긴 조각들의 합집합입니다. 사상들이 닮음사상이면 조각 하나하나가 전체와 정확히 닮은 모양입니다. 일반적인 축소 사상은 조각을 찌그러뜨릴 수 있어 조각의 지름을 위에서 누르는 부등식만 얻지만, 닮음사상에서는 (5)처럼 등식이 됩니다.

## 성질의 증명

:::proof
**1의 증명.** $f$가 닮음비가 $r$인 닮음사상이면 $x$에서의 값이 $\frac1r f(x)$인 함수 $g$는 모든 $x$, $y$에서 $\lVert g(x) - g(y) \rVert = \lVert x - y \rVert$이므로 $\mathbb{R}^n$에서 $\mathbb{R}^n$으로의 [[isometry-of-inner-product-space|등거리 사상]]이다. 그 항목의 (3)에 의해 직교사상 $T : \mathbb{R}^n \to \mathbb{R}^n$이 있어 $g(x) = Tx + g(0)$이다. $T$의 [[matrix-of-a-linear-map|행렬]]을 $Q$라 하면 $Tx = Qx$이고, [[orthogonal-matrix]]의 (2)에 의해 $Q$는 직교행렬이다. 따라서 $f(x) = rQx + f(0)$이다.

거꾸로 $f(x) = rQx + b$이고 $Q$가 직교행렬이면 $f(x) - f(y) = rQ(x - y)$이고, 같은 (2)에 의해 $\lVert Q(x - y) \rVert = \lVert x - y \rVert$이므로 $f$는 닮음비가 $r$인 닮음사상이다.

이때 $b = f(0)$이고, $Qx = \frac1r (f(x) - b)$가 모든 $x$에서 정해지므로 [[matrix-vector-product|행렬과 벡터의 곱]]의 (5)에 의해 $Q$도 하나뿐이다.

**2의 증명.** (1)의 꼴로 쓰면 $Q$는 [[orthogonal-matrix]]의 (2)에 의해 가역이다. 모든 $y$에서 $f(x) = y$인 $x$는 $\frac1r Q^{-1}(y - b)$ 하나뿐이므로 $f$는 전단사이다. $f(x) = y$, $f(x') = y'$이면 $\lVert x - x' \rVert = \frac1r \lVert y - y' \rVert$이므로 역함수의 닮음비는 $1/r$이다. 합성에서는 거리가 $r$배와 $r'$배로 차례로 바뀌므로 $rr'$배가 된다.

**3의 증명.** (1)의 $rQ$는 행렬식이 $r^n \det Q$이고, [[orthogonal-matrix]]의 (5)에 의해 $\det Q$는 $1$이거나 $-1$이다. 따라서 [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (4)에 의해 $f(B)$는 조르당 가측이고 부피는 $r^n \operatorname{vol}(B)$이다.

**4의 증명.** [[complex-plane-as-metric-space|복소평면의 거리]]의 (1)과 [[rn-identifications-and-concatenation|ℝ², ℝ × ℝ 의 대응]]의 (3)에 의해 모든 복소수 $z$, $w$에서 $\lVert \varphi(z) - \varphi(w) \rVert = |z - w|$이다. $g = \varphi \circ f \circ \varphi^{-1}$라 하면 $\lVert g(\varphi(z)) - g(\varphi(w)) \rVert = |f(z) - f(w)|$이다. $\varphi$가 전사이므로 $f$가 거리를 언제나 $r$배로 바꾸는 것은 정확히 $g$가 그럴 때이다.

**5의 증명.** $\mathbb{R}^n$은 [[convergence-and-completeness-of-rn|ℝⁿ 의 성분별 수렴과 완비성]]의 (4)에 의해, $\mathbb{C}$는 [[convergence-of-complex-sequences|복소수열의 수렴]]의 (5)에 의해 완비이다. $0 < r_i < 1$이고 $f_i$는 거리를 $r_i$배로 바꾸므로 축소 상수가 $r_i$인 축소 사상이다. 따라서 $\mathbf{f}$는 축소사상계이다. 빈 낱말에서 $f_u$는 항등사상이고 $c_u = 1$이다. 글자 하나를 앞에 붙일 때마다 거리는 그 글자의 닮음비만큼 더 곱해지므로, 낱말의 길이에 대한 귀납법으로 $f_u$는 거리를 $c_u$배로 바꾼다.

$A$가 공집합이 아니고 유계이면 $p, q \in A$에서 $f_u(p)$와 $f_u(q)$의 거리는 $c_u$ 곱하기 $p$와 $q$의 거리이다. 따라서 $f_u(A)$의 두 점 사이의 거리는 $c_u \operatorname{diam} A$ 이하이고, [[diameter]]의 (2)의 (iii)에 의해 $\operatorname{diam} f_u(A) \le c_u \operatorname{diam} A$이다. $c_u > 0$이므로 $f_u$의 역함수에 같은 논법을 쓰면 $\operatorname{diam} A \le \frac{1}{c_u} \operatorname{diam} f_u(A)$이고, 두 부등식을 합치면 등식을 얻는다.
:::

## 예시와 반례

:::example[ℝ 의 닮음사상]
$n = 1$일 때 $1 \times 1$ 직교행렬의 성분은 $1$이거나 $-1$입니다. 그래서 $\mathbb{R}$의 닮음사상은 $a \ne 0$인 일차함수 $f(t) = at + b$ 전체이고, 닮음비는 $|a|$입니다. $f_1(t) = \frac{t}{3}$과 $f_2(t) = \frac{t + 2}{3}$는 닮음비가 $\frac13$인 닮음사상이므로 그 끌개는 자기닮음 집합입니다.
:::

:::example[선분도 자기닮음 집합이다]
$f_1(t) = \frac{t}{2}$, $f_2(t) = \frac{t + 1}{2}$이면 $f_1([0, 1]) \cup f_2([0, 1]) = [0, 1]$입니다. 끌개는 하나뿐이므로 $[0, 1]$은 이 두 닮음사상의 자기닮음 집합입니다. 자기닮음 집합이라는 말이 복잡한 모양을 뜻하지는 않습니다.
:::

:::counterexample[축소 사상이지만 닮음사상이 아니다]
$\mathbb{R}^2$에서 $f(x, y) = \left(\frac{x}{2}, \frac{y}{3}\right)$는 축소 상수가 $\frac12$인 축소 사상입니다. 그런데 $(0, 0)$과 $(1, 0)$의 거리는 $\frac12$배가 되고 $(0, 0)$과 $(0, 1)$의 거리는 $\frac13$배가 되므로 닮음사상이 아닙니다. 정사각형을 넣으면 직사각형이 나옵니다.
:::

## 확인 질문

:::check[닮음비가 1 보다 작은 닮음사상의 부피]
$\mathbb{R}^3$에서 닮음비가 $\frac12$인 닮음사상 $f$로 정육면체를 옮기면 부피는 몇 배가 될까요?

---

(3)에 의해 $\left(\frac12\right)^3 = \frac18$배입니다. 옮긴 집합은 변의 길이가 절반인 정육면체이고, 돌아가거나 뒤집혀 있을 수 있습니다.
:::

:::check[상수 사상]
모든 점을 한 점으로 보내는 사상은 닮음사상일까요?

---

아닙니다. 두 점 사이의 거리를 $0$배로 바꾸는데, 닮음비는 양수여야 합니다. 상수 사상은 축소 사상이므로 축소사상계에는 들어갈 수 있지만, 자기닮음 집합의 정의에는 쓰지 않습니다.
:::
