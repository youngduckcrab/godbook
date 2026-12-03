---
title: k번 연속미분가능한 음함수 정리
title_en: Implicit Function Theorem for k Times Continuously Differentiable Maps
aliases: [Cᵏ 음함수 정리, 고계 음함수 정리, implicit function theorem for C^k maps]
kind: theorem
field: real-analysis
msc: ["26B10"]
level: undergrad
summary: "음함수 정리의 사상 f 가 k번 연속미분가능하면(k ≥ 1) 음함수 정리가 주는 함수 g 도 k번 연속미분가능하다. g 의 전미분이 f 의 편도함수와 g 로 적힌다는 것에서 차수를 하나씩 올린다."
requires: [mathematical-induction, real-number-arithmetic, matrix, matrix-product, matrix-of-a-linear-map, invertible-matrix, linear-map, determinant-and-invertibility, open-set-in-metric-space, euclidean-metric-on-rn, rn-identifications-and-concatenation, invertible-linear-maps, total-derivative, differentiable-implies-continuous-in-rn, partial-derivative, second-partial-derivatives, jacobian-matrix, continuously-differentiable-map, continuously-differentiable-rules, linear-implicit-function-theorem, implicit-function-theorem, implicit-function-theorem-examples, exponential-function, higher-derivative, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "6.4 The Implicit Function Theorem, Theorem 6.4.1, trench_real_analysis.tex:30052–30079; Example 6.4.8 뒤 문단과 Example 6.4.9, tex:30813–30860; 연습문제 6.4.17, tex:31090–31093"
    checked: original
    note: "출처(tex:30813–30818)는 Theorem 6.4.1 이 정한 함수 u_1, …, u_m 이 f_1, …, f_m 이 고계 도함수를 가지면 고계 도함수를 갖고, (6.4.13)을 연쇄법칙으로 미분해 얻을 수 있다고 적으며 연습문제 6.4.17 을 가리킨다. 연습문제 6.4.17(tex:31090)은 Theorem 6.4.1 의 가정에 더해 F 가 S 에서 q계 이하의 모든 편도함수를 가지면 U = U(X) 가 N 에서 q계 이하의 모든 편도함수를 가짐을 보이라고 한다. 출처의 연습문제는 편도함수가 있다는 것만 말하고 그 연속을 말하지 않는다. 이 항목은 편도함수가 있고 연속인 판, 곧 'k번 연속미분가능'의 판만 진술하고 증명한다. 출처는 방법을 '(6.4.13)을 연쇄법칙으로 미분해'라고만 적고 증명은 연습문제로 둔다. 이 항목의 증명은 음함수 정리의 (3)의 식(출처의 (6.4.7)과 같은 꼴)을 행렬의 성분으로 적고 차수에 대한 귀납을 한다. 출처 Example 6.4.9(tex:30822–30860)는 두 식으로 정한 음함수의 일계 편도함수를 구한 뒤 'These can be differentiated as many times as we wish' 라 적고 이계 편도함수를 계산하는데, 예시 '$y\\exp y = x$의 음함수'에서 이계 편도함수를 계산하는 것과 같은 발상이다."
  - ref: lebl-basic-analysis-2
    loc: "8.5절 Inverse and implicit function theorems, 8.5.1소절 Implicit function theorem, Theorem 8.5.6 (p.55)과 Remark 8.5.8 (p.57)"
    checked: original
    note: "출처 Remark 8.5.8(p.57)은 'There are versions of the theorem for arbitrarily many derivatives: If f has k continuous derivatives (see the next section), then the solution has k continuous derivatives as well.' 라고 적고 증명은 적지 않는다. 이 항목은 그 판을 이 사이트의 'k번 연속미분가능'으로 진술하고 증명한다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(Trench 합성 고계 도함수 문단 메모 대조). 자기 검토에서 경계 경우의 문장과 메모를 고쳤고, 단원 마무리에서 390px 에서 넘친 식 하나를 나눴다."
added: 2026-12-02
---

:::statement
$m$, $n$은 자연수이고 $k$는 $1$ 이상인 정수이다. $\mathbb{R}^n$ 등에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, 열린집합은 [[open-set-in-metric-space]]의 것이다. 이어 붙인 벡터 $x \frown y$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 것이다. 미분가능과 전미분 $Df(z)$는 [[total-derivative|전미분]]의 것이고, $k$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이다. $A \in L(\mathbb{R}^{n+m}, \mathbb{R}^m)$의 두 부분 $A_x$, $A_y$는 [[linear-implicit-function-theorem|선형 음함수 정리]]의 것이고, 가역과 역은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 것이다. 아래에서 $U$는 $\mathbb{R}^{n+m}$의 열린집합, $f : U \to \mathbb{R}^m$은 함수이고, $z \in U$에서 $f$가 미분가능하면 $Df(z)$의 두 부분을 $Df(z)_x$, $Df(z)_y$로 쓴다.

1. (음함수의 꼴이면) $f$가 $k$번 연속미분가능하다고 하자. $W$가 $\mathbb{R}^n$의 열린집합이고 $g : W \to \mathbb{R}^m$이 다음을 만족한다고 하자. 모든 $x \in W$에서 $x \frown g(x) \in U$이고 $g$는 $x$에서 미분가능하며, $z = x \frown g(x)$로 두면 $Df(z)_y$가 가역이고
   $$
   \begin{aligned}
   &Dg(x) \\
   &= (-1)\bigl(Df(z)_y^{-1} \circ Df(z)_x\bigr)
   \end{aligned}
   $$
   이다. 그러면 $g$는 $k$번 연속미분가능하다.
2. (음함수 정리의 함수) $f$가 $k$번 연속미분가능하고, $p \in \mathbb{R}^n$, $q \in \mathbb{R}^m$이 $p \frown q \in U$, $f(p \frown q) = 0_{\mathbb{R}^m}$을 만족하며, $A = Df(p \frown q)$로 두면 $A_y$가 가역이라 하자. $f$는 연속미분가능하므로([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (iii)) [[implicit-function-theorem|음함수 정리]]에 의해 그 정리의 (1), (2), (3)의 결론을 함께 만족하는 $W$, $W'$, $g$가 있다. 그 정리의 (1)과 (3)의 결론을 함께 만족하는 $W$, $W'$, $g$가 무엇이든, $g : W \to \mathbb{R}^m$은 $k$번 연속미분가능하다.
:::

:::english
$m$ and $n$ are natural numbers and $k$ is an integer with $k \ge 1$. $\mathbb{R}^n$ and the like carry the euclidean metric, and open sets are as in the entry on open sets in metric spaces. The concatenated vector $x \frown y$ is as in (4) of the entry on identifications with $\mathbb{R}^1$, $\mathbb{R}^2$ and concatenation of vectors. Differentiability and the total derivative $Df(z)$ are as in the total derivative entry, and being $k$ times continuously differentiable is as in the entry on $k$ times continuously differentiable functions. The two parts $A_x$, $A_y$ of $A \in L(\mathbb{R}^{n+m}, \mathbb{R}^m)$ are as in the entry on the linear implicit function theorem, and invertibility and inverses are as in the entry on the set of invertible linear maps. Below, $U$ is an open subset of $\mathbb{R}^{n+m}$, $f : U \to \mathbb{R}^m$ is a function, and when $f$ is differentiable at $z \in U$ the two parts of $Df(z)$ are written $Df(z)_x$, $Df(z)_y$.

1. (If it has the form of an implicit function) Let $f$ be $k$ times continuously differentiable. Let $W$ be an open subset of $\mathbb{R}^n$ and let $g : W \to \mathbb{R}^m$ satisfy the following: for every $x \in W$, $x \frown g(x) \in U$, $g$ is differentiable at $x$, and with $z = x \frown g(x)$ the map $Df(z)_y$ is invertible and
   $$
   \begin{aligned}
   &Dg(x) \\
   &= (-1)\bigl(Df(z)_y^{-1} \circ Df(z)_x\bigr).
   \end{aligned}
   $$
   Then $g$ is $k$ times continuously differentiable.
2. (The function of the implicit function theorem) Let $f$ be $k$ times continuously differentiable, let $p \in \mathbb{R}^n$, $q \in \mathbb{R}^m$ satisfy $p \frown q \in U$ and $f(p \frown q) = 0_{\mathbb{R}^m}$, and with $A = Df(p \frown q)$ let $A_y$ be invertible. Since $f$ is continuously differentiable ((2)(iii) of the entry on $k$ times continuously differentiable functions), the implicit function theorem gives $W$, $W'$, $g$ satisfying the conclusions of (1), (2), (3) of that theorem together. Whatever $W$, $W'$, $g$ satisfy the conclusions of (1) and (3) of that theorem together, $g : W \to \mathbb{R}^m$ is $k$ times continuously differentiable.
:::

## 직관

[[implicit-function-theorem|음함수 정리]]는 방정식 $f(x \frown y) = 0$을 $y = g(x)$로 풀 수 있고 $g$가 연속미분가능하다고 말했습니다. 이 항목은 $f$가 더 여러 번 연속미분가능하면 $g$도 그만큼 연속미분가능하다는 것입니다. 실마리는 음함수 정리의 (3)이 주는 식 $Dg(x) = -Df(z)_y^{-1} \circ Df(z)_x$($z = x \frown g(x)$)입니다. 오른쪽의 재료는 $f$의 편도함수를 점 $x \frown g(x)$에서 본 값과 그 역행렬뿐이므로, $g$가 $j$번 연속미분가능하다는 것을 알면 오른쪽도 $j$번이 되고(단 $j \le k - 1$), 그러면 $g$는 $j + 1$번이 됩니다.

[[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]와 같은 모양의 귀납입니다. 다른 점은 재료에 $g$ 자신이 $x \frown g(x)$의 꼴로 들어간다는 것뿐이고, 이어 붙이기는 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (4)가 다룹니다. 계단의 비유로는, $g$가 한 칸 오를 때마다 그 칸을 받쳐 주는 것이 $f$의 한 칸 위이므로, $g$는 $f$가 서 있는 칸까지 오릅니다.

## 증명

:::idea
(1)은 $j = 0, 1, \dots, k$에 대한 귀납이다. $[Dg(x)]$는 $[Df(z)_y]^{-1}$과 $[Df(z)_x]$의 곱의 $-1$배이고, 두 행렬의 성분은 $f$의 편도함수를 $z = x \frown g(x)$에서 본 값이므로, 규칙 항목의 이어 붙이기·합성·역행렬의 성분·곱과 합의 규칙으로 $g$의 편도함수가 $g$보다 한 차수 낮게 따라온다. (2)는 음함수 정리의 (1), (3)이 (1)의 조건을 준다는 것이다.
:::

:::hint
[[linear-implicit-function-theorem|선형 음함수 정리]]의 (1)에 의해 $[A_y]$는 $[A]$의 뒤 $m$개 열이다. $[Df(z)]$의 $(p, n + r)$ 성분이 무엇인지 야코비 행렬로 읽는다.
:::

:::hint
$x$에서의 값이 $x \frown g(x)$인 사상은 항등 사상과 $g$를 이어 붙인 것이다. $g$가 $j$번이면 이것도 $j$번이다.
:::

:::proof
"$k$번 (n)"은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 번호, "규칙 (n)"은 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 번호, "야코비 (n)"은 [[jacobian-matrix|야코비 행렬]]의 번호이다.

**먼저 하나.** (ㄱ) $T \in L(\mathbb{R}^m, \mathbb{R}^m)$이 가역이면 $[T]$는 가역이고 $[T^{-1}] = [T]^{-1}$이다. 가역 선형사상의 정의에 의해 $T \circ T^{-1}$과 $T^{-1} \circ T$는 항등함수이므로, [[matrix-product|행렬의 곱]]의 (3)과 [[matrix-of-a-linear-map|선형사상의 행렬]]의 (5)에 의해 $[T][T^{-1}] = [T^{-1}][T] = I_m$이고, [[invertible-matrix|가역행렬과 역행렬]]의 (1)에 의해 $[T]$는 가역이고 $[T]^{-1} = [T^{-1}]$이다.

**(1).** $f$는 $k$번 (2)의 (iii)에 의해 연속미분가능하므로 $U$의 모든 점에서 미분가능하다. $x \in W$이고 $z = x \frown g(x)$라 하자. 야코비 (2)에 의해 $[Df(z)]$의 $(p, t)$ 성분은 $\partial_t f_p(z)$이고, [[linear-implicit-function-theorem|선형 음함수 정리]]의 (1)에 의해 $[Df(z)_x]$는 $[Df(z)]$의 처음 $n$개 열이고 $[Df(z)_y]$는 나머지 $m$개 열이다. 곧 $p, r \in \{1, \dots, m\}$와 $s \in \{1, \dots, n\}$에서 $[Df(z)_y]$의 $(p, r)$ 성분은 $\partial_{n+r} f_p(z)$이고 $[Df(z)_x]$의 $(p, s)$ 성분은 $\partial_s f_p(z)$이다. $Df(z)_y$가 가역이므로 (ㄱ)에 의해 $[Df(z)_y]$는 가역이고 $[Df(z)_y^{-1}] = [Df(z)_y]^{-1}$이며, [[determinant-and-invertibility|행렬식과 가역성]]의 (1)에 의해 그 행렬식은 $0$이 아니다. 가정의 식과 행렬의 곱의 (3), 선형사상의 행렬의 (4)에 의해

$$
\begin{aligned}
&[Dg(x)] \\
&\quad = (-1)\bigl([Df(z)_y]^{-1}[Df(z)_x]\bigr)
\end{aligned}
$$

이다. $g$가 $x$에서 미분가능하므로 야코비 (2)에 의해 $l \in \{1, \dots, m\}$, $s \in \{1, \dots, n\}$에서 $\partial_s g_l(x)$가 있고 그것은 $[Dg(x)]$의 $(l, s)$ 성분이다. $[Df(z)_y]^{-1}$의 $(l, r)$ 성분을 $c_{l,r}(x)$로 쓰면 행렬의 곱의 (2)에 의해

$$
\begin{aligned}
&\partial_s g_l(x) = (-1)\bigl(c_{l,1}(x)\,\partial_s f_1(z) + \cdots \\
&\qquad + c_{l,m}(x)\,\partial_s f_m(z)\bigr)
\end{aligned}
$$

이다(곧 $\partial_s g_l(x)$는 $r$번째 항이 $c_{l,r}(x)\,\partial_s f_r(z)$인 길이 $m$인 실수의 열의 합의 $-1$배이다). 이것을 (ㄴ)이라 부른다.

$x$에서의 값이 $x \frown g(x)$인 사상을 $\zeta : W \to \mathbb{R}^{n+m}$이라 하자. 가정에 의해 $\zeta$의 값은 모두 $U$에 든다. $f_p$가 $k$번이므로 $k$번 (2)의 (i)에 의해 모든 $\partial_t f_p : U \to \mathbb{R}$는 $k - 1$번이다.

$j \in \{0, 1, \dots, k\}$에 대하여 "$g$가 $j$번 연속미분가능하다"를 $j$에 대한 귀납으로 보인다. $j = 0$: [[differentiable-implies-continuous-in-rn|전미분가능하면 연속]]의 (2)에 의해 $g$는 연속이고, $k$번 (1)의 (i)에 의해 $0$번이다.

$j$에서 $j + 1$로($j < k$): $g$가 $j$번이라 하자. $x$에서의 값이 $x$인 사상 $W \to \mathbb{R}^n$은 항등 선형사상을 $W$로 제한한 것이므로 규칙 (1)에 의해 $j$번이고, $\zeta$는 이것과 $g$를 이어 붙인 사상이므로 규칙 (4)에 의해 $j$번이다. $j \le k - 1$이므로 $k$번 (2)의 (ii)에 의해 $\partial_t f_p$는 $j$번이고, 규칙 (5)의 실숫값 함수의 문장에 의해 $x$에서의 값이 $\partial_t f_p(\zeta(x))$인 함수는 $W$ 위의 $j$번 연속미분가능한 함수이다. 특히 $[Df(\zeta(x))_y]$의 성분인 함수들, 곧 $x$에서의 값이 $\partial_{n+r} f_p(\zeta(x))$인 함수들은 $j$번이고 그 행렬식은 $0$이 되지 않으므로, 규칙 (8)을 $U$ 대신 $W$에 쓰면 $c_{l,r}$은 $j$번이다. (ㄴ)과 규칙 (2)의 곱, 유한 합, 상수배의 규칙에 의해 $\partial_s g_l$은 $W$ 위의 $j$번 연속미분가능한 함수이고, $k$번 (2)의 (iii)에 의해 연속이다. 모든 $l$, $s$에서 $\partial_s g_l$이 $W$의 모든 점에서 있고 연속이므로 [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 $g$는 연속미분가능하다. [[partial-derivative|편도함수와 방향 미분계수]]의 $\mathbb{R}^m$ 값 사상의 정의에 의해 함수 $\partial_s g : W \to \mathbb{R}^m$의 성분 함수는 $\partial_s g_1, \dots, \partial_s g_m$이므로 $\partial_s g$는 $j$번이고, $k$번 (2)의 (i)에 의해 $g$는 $j + 1$번이다. $j = k$에 이르면 결론이다.

**(2).** 음함수 정리의 (1)의 결론에 의해 $W$는 $\mathbb{R}^n$의 열린집합이고 모든 $x \in W$에서 $g(x) \in W'$이며 $\{x \frown y : x \in W,\ y \in W'\} \subseteq U$이므로 $x \frown g(x) \in U$이다. 같은 (1)에 의해 $g$는 연속미분가능하므로 $W$의 모든 점에서 미분가능하다. 그 정리의 (3)의 결론에 의해 모든 $x \in W$에서 $z = x \frown g(x)$의 $Df(z)_y$는 가역이고 $Dg(x) = (-1)(Df(z)_y^{-1} \circ Df(z)_x)$이다. 따라서 (1)의 조건이 모두 성립하고, (1)에 의해 $g$는 $k$번이다.
:::

## 예시와 반례

:::example[$y\exp y = x$의 음함수]
[[implicit-function-theorem-examples|음함수 정리의 예]]의 (1)의 사상 $f(z) = \bigl(z_2 \exp(z_2) - z_1\bigr)e_1$, $f : \mathbb{R}^2 \to \mathbb{R}^1$을 봅니다($n = m = 1$). 그 성분 $f_1(z) = z_2 \exp(z_2) + (-1)z_1$은 모든 $k$에서 $k$번 연속미분가능합니다. [[exponential-function|지수함수]]의 (2), (3)과 [[higher-derivative|고계 도함수]]의 (9)에 의해 $\exp$는 모든 $k$에서 $k$번 미분가능하고 $\exp^{(k)} = \exp$는 연속함수이므로, [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)의 좌표 함수 $z_2$에 그 규칙의 (6)을 쓰면 $z$에서의 값이 $\exp(z_2)$인 함수가 그렇고, 그 규칙의 (2)의 곱, 상수배, 합의 규칙에 의해 $f_1$이 그렇습니다.

그 항목의 (1)의 (ii)에 의해 $p = q = 0_{\mathbb{R}^1}$에서 음함수 정리가 쓰이므로, (2)에 의해 음함수 정리의 $g$는 모든 $k$에서 $k$번 연속미분가능합니다. 그래서 이계 편도함수도 계산할 수 있습니다. 같은 (1)의 (ii)에 의해 모든 $x \in W$에서 $\partial_1 g_1(x) = \varphi(x)^{-1}$이고, 여기서 $\varphi(x) = (1 + g_1(x))\exp(g_1(x))$입니다. 역수가 있으므로 $\varphi$는 $0$이 되지 않고, 규칙의 (1), (2), (6)에 의해 $\varphi$는 연속미분가능합니다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)의 (i)과 규칙의 (6)의 식($\exp' = \exp$는 지수함수의 (3))에 의해

$$
\begin{aligned}
&\partial_1 \varphi(x) = \partial_1 g_1(x)\exp(g_1(x)) \\
&\quad + (1 + g_1(x))\exp(g_1(x))\,\partial_1 g_1(x)
\end{aligned}
$$

이고, [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (7)에 의해 $\partial_1(\partial_1 g_1)(x) = -\partial_1\varphi(x)\bigl(\varphi(x)^2\bigr)^{-1}$입니다. $x = p$에서는 음함수 정리의 (1)에 의해 $g(p) = q$, 곧 $g_1(p) = 0$이고, 그 항목의 (1)의 (ii)에 의해 $\partial_1 g_1(p) = 1$이며, 지수함수의 (1)에 의해 $\exp(0) = 1$입니다. 따라서 $\varphi(p) = 1$, $\partial_1\varphi(p) = 1 + 1 = 2$이고, [[second-partial-derivatives|이계 편도함수]]의 기호로 $\partial_1 \partial_1 g_1(p) = \partial_1(\partial_1 g_1)(p) = -2$입니다.
:::

## 확인 질문

:::check[$f$가 연속미분가능하기만 할 때($k = 1$), (2)는 음함수 정리가 이미 말한 것보다 더 말하는 것이 있는가?]
없습니다. [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (1)의 (ii)에 의해 $1$번 연속미분가능은 연속미분가능과 같고, [[implicit-function-theorem|음함수 정리]]의 (1)이 이미 $g$가 연속미분가능하다고 말합니다. 이 항목이 새로 말하는 것은 $k \ge 2$일 때입니다.
:::

:::check[$m = 1$이고 $f$가 3번 연속미분가능하면, (2)의 $g$의 편도함수 $\partial_j g_1$은 몇 번 연속미분가능한가?]
$2$번입니다. (2)에 의해 $g$는 $3$번 연속미분가능하므로 성분 $g_1$도 그렇고, [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (i)에 의해 $\partial_j g_1$은 $2$번 연속미분가능합니다.
:::
