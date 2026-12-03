---
title: k번 연속미분가능한 역함수 정리
title_en: Inverse Function Theorem for k Times Continuously Differentiable Maps
aliases: [Cᵏ 역함수 정리, 고계 역함수 정리, 전역 역사상, inverse function theorem for C^k maps]
kind: theorem
field: real-analysis
msc: ["26B10"]
level: undergrad
summary: "ℝⁿ 의 열린집합 위의 k번 연속미분가능한 사상 f (k ≥ 1)의 국소 역함수는 k번 연속미분가능하다. f 가 단사이고 모든 점에서 전미분이 가역이면 f 의 상은 열린집합이고, 역함수는 상 전체에서 k번 연속미분가능하며 그 전미분은 f 의 전미분의 역이다."
requires: [function, image-and-preimage, injective-surjective-bijective, inverse-function, bijective-iff-inverse-is-a-function, mathematical-induction, matrix, matrix-product, matrix-of-a-linear-map, invertible-matrix, linear-map, determinant, determinant-and-invertibility, open-set-in-metric-space, euclidean-metric-on-rn, invertible-linear-maps, total-derivative, differentiable-implies-continuous-in-rn, partial-derivative, jacobian-matrix, continuously-differentiable-map, inverse-function-theorem, open-mapping-corollary, inverse-function-theorem-examples, exponential-function, power-of-a-real-number, higher-derivative, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "6.3 The Inverse Function Theorem, Example 6.3.4, trench_real_analysis.tex:28574; Definition 6.3.2, tex:28856–28864; Example 6.3.6, tex:28866–28913; Theorem 6.3.3, tex:28915–28926; Theorem 6.3.4, Corollary 6.3.5, tex:29450–29479; 연습문제 6.3.11, tex:29662–29667"
    checked: original
    note: "출처 Definition 6.3.2(tex:28856)는 열린집합 S 위에서 F 가 단사이고 연속미분가능하며 모든 점에서 JF(X) ≠ 0 일 때 F 를 S 위에서 regular 라 한다. Theorem 6.3.3(tex:28915)은 F 가 열린 S 위에서 regular 이면 F(S) 가 열려 있고 G = F_S⁻¹ 이 F(S) 위에서 연속미분가능하며 G′(U) = (F′(X))⁻¹ (U = F(X)) 라는 것으로, 이 항목의 (4)와 같은 진술이다. 이 항목은 가정을 'Df(x) 가 가역'으로 두고 행렬식으로 진술하지 않으며, (4)를 국소 역함수 정리와 열린 사상의 따름정리에서 얻는다(출처의 증명은 닫힌 공 위의 최솟값 논법이고, 이 항목은 그 증명을 따르지 않는다). 출처 연습문제 6.3.11(tex:29662)은 Theorem 6.3.3 의 가정에 더해 F 의 성분의 모든 q계(q > 1) 편도함수가 S 위에서 연속이면 F_S⁻¹ 의 모든 q계 편도함수가 F(S) 위에서 연속임을 보이라고 하며, 이 항목의 (3)이 그 진술을 이 사이트의 'k번 연속미분가능'으로 쓴 것이다. 출처의 연습문제는 q계 편도함수만의 연속을 말하고 낮은 차수의 편도함수를 따로 말하지 않는다. 증명은 출처에 없고, 이 항목은 역함수의 야코비 행렬이 원래 야코비 행렬의 역행렬이라는 것과 역행렬의 성분의 규칙으로 차수에 대한 귀납을 한다. 확인 질문 '$\\mathbb{R}^2 - \\{0\\}$ 위의 $f(x) = (x_1^2 - x_2^2,\\ 2x_1 x_2)$에 (3)을 쓸 수 있는가? (2)는?'의 사상은 출처 Example 6.3.4(tex:28574: 이 변환은 F(−x, −y) = F(x, y) 이므로 단사가 아니다)와 같은 대상이고, 출처 Example 6.3.6(tex:28866–28913)은 같은 사상의 야코비 행렬식 JF(x, y) = 2(x² + y²) 를 구해 원점을 품지 않는 열린집합 위에서 단사이면 regular 라고 적는다. (2)의 k = 1 인 경우는 출처 Theorem 6.3.4(The Inverse Function Theorem, tex:29450–29463)와 Corollary 6.3.5(tex:29474–29479)의 국소 역함수의 연속미분가능성과 같은 결론이다."
  - ref: lebl-basic-analysis-2
    loc: "8.5절 Inverse and implicit function theorems, Theorem 8.5.1 (p.51), Example 8.5.4 와 그 뒤 문단 (p.54); 8.5.2소절 Exercises 의 연습문제 8.5.2, 8.5.4 (p.58), 8.5.9 (p.59)"
    checked: original
    note: "출처 Theorem 8.5.1(p.51)은 연속미분가능한 f 의 국소 역함수가 연속미분가능하다는 것이고, 이 항목의 (2)는 그것을 k번 연속미분가능으로 넓힌 것이다. 출처 8.5절에서 고계판은 음함수 정리 뒤의 Remark 8.5.8(p.57)에만 증명 없이 적혀 있고 역함수 정리에 대해서는 적혀 있지 않다(그 절 본문과 연습문제 8.5.1–8.5.11 을 읽었다). 출처 연습문제 8.5.9(p.59)는 상반평면에서 단위원판으로 가는 한 사상이 전단사이고 연속미분가능하며 역도 연속미분가능함을 보이라고 하는데, 이 항목의 (4)가 말하는 전역 역함수의 한 예를 묻는 것이다. 예시 '지수함수로 만든 전단사의 역'은 출처 연습문제 8.5.2(p.58: (x, y + h(x)) 가 일대일이고 위로이며 도함수가 모든 점에서 가역임을 보이고 그 역을 구하라)와 같은 종류의 대상, 곧 ℝ² 전체에서 단사이고 도함수가 늘 가역인 사상이다. 확인 질문 '$\\mathbb{R}^2 - \\{0\\}$ 위의 $f(x) = (x_1^2 - x_2^2,\\ 2x_1 x_2)$에 (3)을 쓸 수 있는가? (2)는?'는 출처 Example 8.5.4(p.54: 같은 사상이 도함수가 늘 가역이지만 2 대 1 이다)와 같은 대상이다. 반례 '역이 원점에서 미분가능하지 않은 $(x_1^3, x_2)$'는 출처 p.54 의 문단('The function f(x) := x³ … although the inverse is not differentiable at x = 0')과 연습문제 8.5.4(p.58: 일대일이고 위로의 연속미분가능한 f : ℝⁿ → ℝⁿ 으로 f′(0) = 0 인 것을 찾아라. 힌트는 x³ 을 n 차원으로 넓히는 것)와 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(Trench 합성 고계 도함수 문단 메모 대조). 자기 검토에서 경계 경우의 문장과 메모를 고쳤고, 단원 마무리에서 390px 에서 넘친 식 하나를 나눴다."
added: 2026-12-02
---

:::statement
$n$은 자연수이고 $k$는 $1$ 이상인 정수이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, 열린집합은 [[open-set-in-metric-space]]의 것이다. 미분가능과 전미분 $Df(x)$는 [[total-derivative|전미분]]의 것이고, 가역과 역 $T^{-1}$은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 것이다. 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이고, $k$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이다. 야코비 행렬 $[Df(x)]$는 [[jacobian-matrix|야코비 행렬]]의 것이고, 행렬식은 [[determinant|행렬식]]의 것이다. 상 $f(O)$는 [[image-and-preimage]]의 것이고, 역함수는 [[inverse-function|역관계와 역함수]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합이고 $f : U \to \mathbb{R}^n$은 함수이다.

1. (역의 꼴이면) $f$가 $k$번 연속미분가능하다고 하자. $W$가 $\mathbb{R}^n$의 열린집합이고 $g : W \to \mathbb{R}^n$이 다음을 만족한다고 하자. 모든 $y \in W$에서 $g(y) \in U$이고, $g$는 $y$에서 미분가능하며, $Df(g(y))$는 가역이고 $Dg(y) = \bigl(Df(g(y))\bigr)^{-1}$이다. 그러면 $g$는 $k$번 연속미분가능하다.
2. (국소 역함수) $f$가 $k$번 연속미분가능하고 $p \in U$에서 $Df(p)$가 가역이라 하자. $f$는 연속미분가능하므로([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (iii)) [[inverse-function-theorem|다변수 역함수 정리]]에 의해 그 정리의 (1)을 만족하는 열린집합 $V$, $W$가 있고, 그 정리의 (3)에 의해 $p$를 품는 주어진 열린집합 안에 $V$를 잡을 수도 있다. (1)을 만족하는 $V$, $W$가 무엇이든, 그 정리의 (1)의 역함수 $g : W \to V$를 $W$에서 $\mathbb{R}^n$으로의 사상으로 보면 $g$는 $k$번 연속미분가능하다.
3. (전역 역함수) $f$가 $k$번 연속미분가능하고 단사이며 모든 $x \in U$에서 $Df(x)$가 가역이라 하자. 그러면 $f(U)$는 $\mathbb{R}^n$의 열린집합이고, $U$에 포함된 모든 열린집합 $O$에서 $f(O)$도 열린집합이다. $x$에서의 값이 $f(x)$인 함수 $U \to f(U)$는 전단사이고, 그 역함수 $g : f(U) \to U$(곧 $f^{-1}$)를 $f(U)$에서 $\mathbb{R}^n$으로의 사상으로 보면, $g$는 $f(U)$의 모든 점 $y$에서 미분가능하고
   $$
   Dg(y) = \bigl(Df(g(y))\bigr)^{-1}
   $$
   이며, $g$는 $k$번 연속미분가능하다.
4. (연속미분가능한 판) $f$가 연속미분가능하고 단사이며 모든 $x \in U$에서 $Df(x)$가 가역이라 하자. 그러면 $f(U)$는 열린집합이고, (3)의 역함수 $g : f(U) \to U$는 연속미분가능하며, 모든 $y \in f(U)$에서 $Dg(y) = \bigl(Df(g(y))\bigr)^{-1}$이고
   $$
   \begin{aligned}
   &[Dg(y)] = [Df(g(y))]^{-1}, \\
   &\det\,[Dg(y)] \\
   &\quad = \bigl(\det\,[Df(g(y))]\bigr)^{-1}
   \end{aligned}
   $$
   이다. 특히 $\det\,[Dg(y)] \ne 0$이다.
:::

:::english
$n$ is a natural number and $k$ is an integer with $k \ge 1$. $\mathbb{R}^n$ carries the euclidean metric, and open sets are as in the entry on open sets in metric spaces. Differentiability and the total derivative $Df(x)$ are as in the total derivative entry, and invertibility and the inverse $T^{-1}$ are as in the entry on the set of invertible linear maps. Continuous differentiability is as in the entry on continuously differentiable maps, and being $k$ times continuously differentiable is as in the entry on $k$ times continuously differentiable functions. The Jacobian matrix $[Df(x)]$ is as in the Jacobian matrix entry, and the determinant is as in the determinant entry. The image $f(O)$ is as in the entry on images and preimages, and inverse functions are as in the entry on inverse relations and inverse functions. Below, $U$ is an open subset of $\mathbb{R}^n$ and $f : U \to \mathbb{R}^n$ is a function.

1. (If it has the form of an inverse) Let $f$ be $k$ times continuously differentiable. Let $W$ be an open subset of $\mathbb{R}^n$ and let $g : W \to \mathbb{R}^n$ satisfy the following: for every $y \in W$, $g(y) \in U$, $g$ is differentiable at $y$, $Df(g(y))$ is invertible, and $Dg(y) = \bigl(Df(g(y))\bigr)^{-1}$. Then $g$ is $k$ times continuously differentiable.
2. (Local inverse) Let $f$ be $k$ times continuously differentiable and let $Df(p)$ be invertible at $p \in U$. Since $f$ is continuously differentiable ((2)(iii) of the entry on $k$ times continuously differentiable functions), the inverse function theorem in several variables gives open sets $V$, $W$ satisfying (1) of that theorem, and by (3) of that theorem $V$ may be chosen inside a given open set containing $p$. Whatever $V$, $W$ satisfy (1), the inverse function $g : W \to V$ of (1) of that theorem, viewed as a map from $W$ to $\mathbb{R}^n$, is $k$ times continuously differentiable.
3. (Global inverse) Let $f$ be $k$ times continuously differentiable and injective, with $Df(x)$ invertible for every $x \in U$. Then $f(U)$ is an open subset of $\mathbb{R}^n$, and $f(O)$ is open for every open set $O$ contained in $U$. The function $U \to f(U)$ with value $f(x)$ at $x$ is a bijection, and its inverse $g : f(U) \to U$ (that is, $f^{-1}$), viewed as a map from $f(U)$ to $\mathbb{R}^n$, is differentiable at every point $y$ of $f(U)$ with
   $$
   Dg(y) = \bigl(Df(g(y))\bigr)^{-1},
   $$
   and $g$ is $k$ times continuously differentiable.
4. (Continuously differentiable version) Let $f$ be continuously differentiable and injective, with $Df(x)$ invertible for every $x \in U$. Then $f(U)$ is open, the inverse $g : f(U) \to U$ of (3) is continuously differentiable, and for every $y \in f(U)$, $Dg(y) = \bigl(Df(g(y))\bigr)^{-1}$ and
   $$
   \begin{aligned}
   &[Dg(y)] = [Df(g(y))]^{-1}, \\
   &\det\,[Dg(y)] \\
   &\quad = \bigl(\det\,[Df(g(y))]\bigr)^{-1}.
   \end{aligned}
   $$
   In particular $\det\,[Dg(y)] \ne 0$.
:::

## 직관

[[inverse-function-theorem|다변수 역함수 정리]]는 $f$가 연속미분가능하면 국소 역함수도 연속미분가능하다고 말했습니다. 이 항목은 "$f$가 $k$번이면 역함수도 $k$번"이라는 것입니다. 열쇠는 역함수의 전미분이 $Dg(y) = Df(g(y))^{-1}$이라는 식입니다. 이 식의 오른쪽은 "$f$의 편도함수들을 $g$에 넣고 역행렬을 취한 것"이므로, 재료가 $g$ 자신과 $f$의 편도함수뿐입니다.

그래서 차수가 한 단계씩 올라갑니다. $g$가 $j$번 연속미분가능하다는 것을 알면, $f$의 편도함수는 $k - 1$번이고 역행렬의 성분은 행렬식의 몫이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]에 의해 오른쪽이 $j$번이 되고(단 $j \le k - 1$), 그러면 $g$는 $j + 1$번이 됩니다. 이것을 $j = 0$부터 $k$에 이를 때까지 되풀이합니다. 사다리의 비유로는, $g$가 한 칸 올라가려면 $f$가 그보다 한 칸 위에 있어야 하므로, 이 논법으로 $g$는 $f$가 있는 칸까지 올라갑니다.

(3)은 $f$가 $U$ 전체에서 단사일 때 국소 역함수들을 하나로 이은 것입니다. 단사이므로 점마다 얻은 국소 역함수는 모두 같은 역함수 $f^{-1}$의 일부이고, 미분가능은 한 점 근처에서 정해지는 성질이므로 $f^{-1}$은 모든 점에서 미분가능합니다.

## 증명

:::idea
(1)은 $j = 0, 1, \dots, k$에 대한 귀납이다. $[Dg(y)]$는 $f$의 편도함수를 $g(y)$에서 본 값들로 된 행렬의 역행렬이고, $f$의 편도함수는 $k - 1$번 연속미분가능하므로, 규칙 항목의 합성과 역행렬의 성분의 규칙으로 $g$의 편도함수가 $g$보다 한 차수 낮게 따라온다. (2)와 (3)은 국소 역함수 정리가 주는 역이 (1)의 조건을 만족한다는 것을 보인다.
:::

:::hint
(1)에서 $\partial_i g_l(y)$는 $[Dg(y)]$의 $(l, i)$ 성분이고 $[Dg(y)] = [Df(g(y))]^{-1}$이다. $[Df(g(y))]$의 성분 $\partial_q f_p(g(y))$를 $W$ 위의 함수로 보고, 그 행렬의 역행렬의 성분에 규칙을 쓴다.
:::

:::hint
(3)에서 $y = f(p)$ 둘레의 국소 역함수 $g_p$와 전역의 역함수 $g$는 $g_p$의 정의역 위에서 같은 값을 갖는다. 같은 값을 갖는 사상의 미분가능은 [[total-derivative|전미분]]의 (4)의 (ii)가 다룬다.
:::

:::proof
"$k$번 (n)"은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 번호, "규칙 (n)"은 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 번호, "역함수 정리 (n)"은 [[inverse-function-theorem|다변수 역함수 정리]]의 번호, "야코비 (n)"은 [[jacobian-matrix|야코비 행렬]]의 번호이다.

**먼저 하나.** (ㄱ) $T \in L(\mathbb{R}^n, \mathbb{R}^n)$이 가역이면 $[T]$는 가역이고 $[T^{-1}] = [T]^{-1}$이다. 가역 선형사상의 정의에 의해 $T \circ T^{-1}$과 $T^{-1} \circ T$는 항등함수이므로, [[matrix-product|행렬의 곱]]의 (3)과 [[matrix-of-a-linear-map|선형사상의 행렬]]의 (5)에 의해 $[T][T^{-1}] = [T^{-1}][T] = I_n$이고, [[invertible-matrix|가역행렬과 역행렬]]의 (1)에 의해 $[T]$는 가역이고 $[T]^{-1} = [T^{-1}]$이다.

**(1).** $y \in W$와 $l, i \in \{1, \dots, n\}$에 대하여, $g$가 $y$에서 미분가능하므로 야코비 (2)에 의해 $\partial_i g_l(y)$가 있고 그것은 $[Dg(y)]$의 $(l, i)$ 성분이다. 가정에 의해 $Dg(y) = Df(g(y))^{-1}$이므로 (ㄱ)에 의해 $[Df(g(y))]$는 가역이고 $[Dg(y)] = [Df(g(y))]^{-1}$이다. 곧 $\partial_i g_l(y)$는 $[Df(g(y))]^{-1}$의 $(l, i)$ 성분이다.

$f$는 $k$번이므로 $k$번 (2)의 (iii)에 의해 연속미분가능하다. $p, q \in \{1, \dots, n\}$마다 $u_{p,q} = \partial_q f_p : U \to \mathbb{R}$로 두고, $z \in U$마다 $(p, q)$ 성분이 $u_{p,q}(z)$인 $n \times n$ 행렬을 $A(z)$라 하자. 야코비 (2)에 의해 $A(z) = [Df(z)]$이다. $f_p$가 $k$번이므로 $k$번 (2)의 (i)에 의해 $u_{p,q}$는 $k - 1$번이다. $y \in W$에서 $A(g(y)) = [Df(g(y))]$는 앞 문단에 의해 가역이므로 [[determinant-and-invertibility|행렬식과 가역성]]의 (1)에 의해 $\det A(g(y)) \ne 0$이다.

$j \in \{0, 1, \dots, k\}$에 대하여 "$g$가 $j$번 연속미분가능하다"를 $j$에 대한 귀납으로 보인다. $j = 0$: [[differentiable-implies-continuous-in-rn|전미분가능하면 연속]]의 (2)에 의해 $g$는 연속이고, $k$번 (1)의 (i)에 의해 $0$번이다.

$j$에서 $j + 1$로($j < k$): $g$가 $j$번이라 하자. $j \le k - 1$이므로 $k$번 (2)의 (ii)에 의해 $u_{p,q}$는 $j$번이고, 규칙 (5)의 실숫값 함수의 문장($V = U$, $f$ 대신 $g$)에 의해 $y$에서의 값이 $u_{p,q}(g(y))$인 함수는 $W$ 위의 $j$번 연속미분가능한 함수이다. $W$ 위의 이 함수들을 성분으로 하는 행렬은 $A(g(y))$이고 그 행렬식은 $0$이 아니므로, 규칙 (8)을 $U$ 대신 $W$에 쓰면 $y$에서의 값이 $A(g(y))^{-1}$의 $(l, i)$ 성분인 함수는 $j$번이다. (1)의 첫 문단에 의해 이 함수는 $\partial_i g_l$이다. 곧 모든 $\partial_i g_l$은 $W$의 모든 점에서 있고 $j$번이며, 특히 $k$번 (2)의 (iii)에 의해 연속이다. [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)의 (나)에서 (가)로 가는 방향에 의해 $g$는 연속미분가능하다. [[partial-derivative|편도함수와 방향 미분계수]]의 $\mathbb{R}^m$ 값 사상의 정의에 의해 함수 $\partial_i g : W \to \mathbb{R}^n$의 성분 함수는 $\partial_i g_1, \dots, \partial_i g_n$이므로 $\partial_i g$는 $j$번이고, $k$번 (2)의 (i)에 의해 $g$는 $j + 1$번이다. $j = k$에 이르면 결론이다.

**(2).** 역함수 정리 (1)에 의해 그 $g$는 모든 $y \in W$에서 $g(y) \in V \subseteq U$이고, $W$에서 $\mathbb{R}^n$으로의 사상으로서 연속미분가능하므로 $W$의 모든 점에서 미분가능하며, $Df(g(y))$는 가역이고 $Dg(y) = (Df(g(y)))^{-1}$이다. $W$는 열린집합이므로 (1)의 조건이 모두 성립하고, (1)에 의해 $g$는 $k$번이다.

**(3).** $k$번 (2)의 (iii)에 의해 $f$는 연속미분가능하고, 모든 점에서 $Df(x)$가 가역이므로 [[open-mapping-corollary|전미분이 모든 점에서 가역인 사상은 열린 사상]]의 (1)에 의해 $U$에 포함된 모든 열린집합 $O$에서 $f(O)$는 열린집합이고, 특히 $f(U)$가 그렇다. $x$에서 $f(x)$로 가는 $U \to f(U)$는 $f$가 단사이므로 단사이고, 상의 정의에 의해 전사이다. 따라서 [[bijective-iff-inverse-is-a-function|전단사일 조건]]에 의해 역함수 $g : f(U) \to U$가 있고, [[inverse-function|역관계와 역함수]]의 진술에 의해 모든 $x \in U$에서 $g(f(x)) = x$, 모든 $y \in f(U)$에서 $f(g(y)) = y$이다.

$y \in f(U)$라 하고 $p = g(y)$로 두면 $p \in U$이고 $Df(p)$는 가역이다. 역함수 정리 (1)에 의해 $p \in V_p \subseteq U$, $W_p = f(V_p)$이고 $f|_{V_p}$가 단사인 열린집합 $V_p$, $W_p$와 역함수 $g_p : W_p \to V_p$가 있어, $g_p$는 $W_p$에서 $\mathbb{R}^n$으로의 사상으로서 연속미분가능하고 $f(p) = y \in W_p$이며 모든 $z \in W_p$에서 $Dg_p(z) = (Df(g_p(z)))^{-1}$이다. $z \in W_p$이면 $x = g_p(z) \in V_p$는 $f(x) = z$를 만족하므로 $g(z) = g(f(x)) = x = g_p(z)$이다. 곧 $g$와 $g_p$는 $W_p$ 위에서 같은 값을 갖고, $W_p = f(V_p) \subseteq f(U)$이다. [[total-derivative|전미분]]의 (4)의 (ii)를 정의역 $W_p$의 사상 $g_p$, 열린집합 $W_p \subseteq f(U)$, 사상 $g : f(U) \to \mathbb{R}^n$에 쓰면, $g_p$가 $y$에서 미분가능하므로 $g$도 $y$에서 미분가능하고

$$
\begin{aligned}
Dg(y) &= Dg_p(y) \\
&= \bigl(Df(g_p(y))\bigr)^{-1} \\
&= \bigl(Df(g(y))\bigr)^{-1}
\end{aligned}
$$

이다. 따라서 $f(U)$와 $g$는 (1)의 $W$와 $g$의 조건을 모두 만족하고, (1)에 의해 $g$는 $k$번이다.

**(4).** $k$번 (1)의 (ii)에 의해 $f$는 $1$번이므로 (3)을 $k = 1$로 쓰면 $f(U)$는 열린집합이고, $g$는 $1$번이며 $Dg(y) = (Df(g(y)))^{-1}$이다. $k$번 (1)의 (ii)에 의해 $g$는 연속미분가능하다. (ㄱ)을 $T = Df(g(y))$에 쓰면 $[Dg(y)] = [Df(g(y))^{-1}] = [Df(g(y))]^{-1}$이다. 행렬식과 가역성의 (1)에 의해 $\det\,[Df(g(y))] \ne 0$이고, 같은 항목의 (2)에 의해 $\det\,([Df(g(y))]^{-1}) = (\det\,[Df(g(y))])^{-1}$이며 이것은 $0$이 아니다.
:::

## 예시와 반례

:::example[지수함수로 만든 전단사의 역]
[[inverse-function-theorem-examples|다변수 역함수 정리의 예]]의 (5)의 사상 $f(x) = (\exp(x_1),\ x_2 \exp(x_1))$, $f : \mathbb{R}^2 \to \mathbb{R}^2$를 봅니다. 그 항목의 (5)의 (i)에 의해 모든 $x$에서 $Df(x)$는 가역이고, (ii)에 의해 $f$는 단사이며 $f(\mathbb{R}^2) = H = \{u : 0 < u_1\}$이고 역함수는 $g(u) = (\ln u_1,\ u_2 u_1^{-1})$입니다.

$f$는 모든 $k$에서 $k$번 연속미분가능합니다. [[exponential-function|지수함수]]의 (2), (3)과 [[higher-derivative|고계 도함수]]의 (9)에 의해 $\exp$는 모든 $k$에서 $k$번 미분가능하고 $\exp^{(k)} = \exp$는 연속함수이므로, [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)의 첫째 좌표 함수에 그 규칙의 (6)을 쓰면 첫째 성분 $\exp(x_1)$이 모든 $k$에서 $k$번입니다. 둘째 성분은 좌표 함수 $x_2$와 첫째 성분의 곱이므로 그 규칙의 (2)에 의해 그렇습니다. 따라서 (3)에 의해 $g$는 $H$ 위에서 모든 $k$에서 $k$번 연속미분가능합니다.
:::

:::counterexample[역이 원점에서 미분가능하지 않은 $(x_1^3, x_2)$]
[[inverse-function-theorem-examples|다변수 역함수 정리의 예]]의 (4)의 사상 $f(x) = (x_1^3,\ x_2)$를 봅니다. 첫째 성분 $x_1^3$은 [[power-of-a-real-number|실수의 거듭제곱]]의 정의에 의해 좌표 함수 $x_1$ 셋의 곱 $x_1 x_1 x_1$이고 둘째 성분은 좌표 함수이므로, [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)에 의해 $f$는 모든 $k$에서 $k$번 연속미분가능합니다. 그 항목의 (4)의 (ii)에 의해 $f$는 전단사이지만, (iii)에 의해 역함수 $g$는 원점에서 미분가능하지 않으므로 연속미분가능하지 않고, [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (iii)에 의해 어떤 $k \ge 1$에서도 $k$번 연속미분가능하지 않습니다. 깨지는 것은 (3)의 가정 가운데 "모든 $x$에서 $Df(x)$가 가역"입니다. 그 항목의 (4)의 (i)에 의해 $x_1 = 0$인 점에서 $Df(x)$는 가역이 아닙니다.
:::

## 확인 질문

:::check[$\mathbb{R}^2 - \{0\}$ 위의 $f(x) = (x_1^2 - x_2^2,\ 2x_1 x_2)$에 (3)을 쓸 수 있는가? (2)는?]
(3)은 쓸 수 없습니다. [[inverse-function-theorem-examples|다변수 역함수 정리의 예]]의 (3)의 (iii)에 의해 $f(-x) = f(x)$이고 $-x \ne x$이므로 $f$는 단사가 아닙니다. (2)는 모든 점에서 쓸 수 있습니다. 같은 항목의 (3)의 (i)에 의해 모든 점에서 $Df(x)$가 가역이고, 두 성분은 좌표 함수의 곱과 합·상수배이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)(좌표 함수를 $U$로 제한한 것), (2)에 의해 $f$는 모든 $k$에서 $k$번 연속미분가능합니다. 따라서 각 점 둘레의 국소 역함수는 모든 $k$에서 $k$번 연속미분가능합니다.
:::

:::check[$f$가 3번 연속미분가능하고 (3)의 가정을 만족하면, 역함수 $g$의 편도함수 $\partial_1 g$는 몇 번 연속미분가능한가?]
$2$번입니다. (3)에 의해 $g$는 $3$번 연속미분가능하고, [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (i)에 의해 함수 $\partial_1 g : f(U) \to \mathbb{R}^n$은 $2$번 연속미분가능합니다.
:::
