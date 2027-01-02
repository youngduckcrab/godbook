---
title: 스톤–바이어슈트라스 정리
title_en: The Stone–Weierstrass Theorem
aliases: [스톤–바이어슈트라스 정리, 스톤-바이어슈트라스 정리, 점을 가르는 함수의 집합, Stone–Weierstrass theorem, separating points]
kind: theorem
field: functional-analysis
msc: ["46E25", "41A10"]
level: grad
summary: 콤팩트 공간 위의 연속함수들의 부분공간이 곱에 닫혀 있고 점을 가르며 모든 점에서 함께 영이 되지는 않으면 고른 노름에 대하여 조밀하다는 정리. 복소수값 함수에서는 켤레에도 닫혀 있어야 한다. 다항식으로 절댓값을 근사하여 최댓값과 최솟값을 만들고 덮개를 두 번 쓴다.
requires: [normed-space, compact-space, space-of-bounded-functions-is-banach, dense-subset, bernoulli-inequality]
proof: full
sources:
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "Mathlib/Topology/ContinuousMap/StoneWeierstrass.lean:116 abs_mem_subalgebra_closure, :164 sublattice_closure_eq_top, :264 subalgebra_topologicalClosure_eq_top_of_separatesPoints, :401 ContinuousMap.starSubalgebra_topologicalClosure_eq_top_of_separatesPoints"
    checked: original
    note: "(2)의 절댓값, (3)의 증명의 두 단계, (3)과 (4)에 해당한다. 출처의 부분대수는 상수함수를 원소로 갖는다. 이 항목은 그 대신 공통 영점이 없다고 가정하고, 덮개를 만들 때 점마다 함수를 고르지 않고 가능한 함수를 모두 쓴다."
  - ref: thill-normed-star-algebras
    loc: "(45.5) (p.192)"
    checked: original
    note: "국소콤팩트 하우스도르프 공간에서 무한대에서 영이 되는 연속함수에 대한 정리로, 공통 영점이 없고 켤레에 닫혀 있다고 가정한다. (4)를 포함한다. 진술이 있고 증명은 다른 책을 가리킨다."
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "2.3.5 (p.8), 6.1.3 (p.28)"
    checked: original
    note: "이 정리의 증명에 선택 공리가 필요하지 않다고 적고 문헌을 가리킨다. 증명은 싣지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라 $\mathbb{K}$는 [[normed-space|노름공간]]의 것이고, 콤팩트 공간은 [[compact-space|열린 덮개와 콤팩트 공간]]의 것이다. $K$가 콤팩트 공간일 때 연속함수 $K \to \mathbb{K}$ 전체의 바나흐 공간 $C(K, \mathbb{K})$와 고른 노름 $\lVert \cdot \rVert_\infty$는 [[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]의 것이다. 조밀하다는 것은 [[dense-subset|조밀한 부분집합]]의 것이고, $\max(f, g)$와 $\min(f, g)$는 점마다 큰 값과 작은 값을 갖는 함수이다.

$\mathcal{A} \subseteq C(K, \mathbb{K})$라 하자.

- $\mathcal{A}$가 부분공간이고 모든 $f, g \in \mathcal{A}$에서 $fg \in \mathcal{A}$일 때 $\mathcal{A}$가 **곱에 닫힌 부분공간**이라 한다. 상수함수 $1$이 $\mathcal{A}$의 원소라고 가정하지 않는다.
- $x \ne y$인 $K$의 모든 점 $x$, $y$에 대하여 $f(x) \ne f(y)$인 $f \in \mathcal{A}$가 있을 때 $\mathcal{A}$가 **점을 가른다**(separates points)고 한다.
- $K$의 모든 점 $x$에 대하여 $f(x) \ne 0$인 $f \in \mathcal{A}$가 있을 때 $\mathcal{A}$에 **공통 영점이 없다**고 한다. $1 \in \mathcal{A}$이면 그렇다.

다음이 성립한다.

1. (절댓값의 근사) $p_0 = 0$이고 $p_{n+1} = p_n + \frac{1}{2}(X^2 - p_n^2)$으로 정한 실계수 다항식 $p_n$은 모두 $p_n(0) = 0$이고, $|t| \le 1$인 실수 $t$와 자연수 $n$에서
   $$
   0 \le |t| - p_n(t) \le \frac{2}{n}
   $$
   이다.
2. (최댓값과 최솟값) $\mathcal{A}$가 $C(K, \mathbb{R})$의 곱에 닫힌 부분공간이면 그 폐포 $\overline{\mathcal{A}}$도 곱에 닫힌 부분공간이고, $f, g \in \overline{\mathcal{A}}$이면 $|f|$, $\max(f, g)$, $\min(f, g)$는 $\overline{\mathcal{A}}$의 원소이다.
3. (**스톤–바이어슈트라스 정리**, 실수값) $\mathcal{A}$가 $C(K, \mathbb{R})$의 곱에 닫힌 부분공간이고 점을 가르며 공통 영점이 없으면, $\mathcal{A}$는 $C(K, \mathbb{R})$에서 조밀하다.
4. (**스톤–바이어슈트라스 정리**, 복소수값) $\mathcal{A}$가 $C(K, \mathbb{C})$의 곱에 닫힌 부분공간이고 점을 가르며 공통 영점이 없고, 모든 $f \in \mathcal{A}$에서 켤레 $\overline{f} \in \mathcal{A}$이면, $\mathcal{A}$는 $C(K, \mathbb{C})$에서 조밀하다.
5. (한 점에서 모두 $0$인 경우) $\mathcal{A}$가 $C(K, \mathbb{K})$의 곱에 닫힌 부분공간이고 점을 가르며, $\mathbb{K} = \mathbb{C}$이면 켤레에도 닫혀 있다고 하자. $x_0 \in K$이고 모든 $f \in \mathcal{A}$에서 $f(x_0) = 0$이면, $\mathcal{A}$의 폐포는 $\{f \in C(K, \mathbb{K}) : f(x_0) = 0\}$이다.
6. (다항식)
   - (i) $n$이 자연수이고 $K$가 $\mathbb{R}^n$의 콤팩트 부분집합이면, 좌표함수들의 거듭제곱의 곱 $t_1^{k_1} \cdots t_n^{k_n}$(지수는 $0$ 이상의 정수이고 $t_j^0 = 1$이다)을 $K$로 제한한 함수들의 일차결합 전체는 $C(K, \mathbb{K})$에서 조밀하다. 특히 $K$가 $\mathbb{R}$의 콤팩트 부분집합이면 계수가 $\mathbb{K}$의 원소인 다항식의 함수는 $C(K, \mathbb{K})$에서 조밀하다.
   - (ii) $K$가 $\mathbb{C}$의 콤팩트 부분집합이면, $z^k\,\overline{z}^{\,l}$($k, l \ge 0$)을 $K$로 제한한 함수들의 일차결합 전체는 $C(K, \mathbb{C})$에서 조밀하다.
:::

:::english
Scalars $\mathbb{K}$ are as in the entry on normed spaces. For a compact space $K$, $C(K, \mathbb{K})$ is the Banach space of continuous functions with the uniform norm, and $\max(f, g)$, $\min(f, g)$ are taken pointwise. Let $\mathcal{A} \subseteq C(K, \mathbb{K})$. We say that $\mathcal{A}$ is a subspace closed under products when it is a linear subspace with $fg \in \mathcal{A}$ for $f, g \in \mathcal{A}$ (the constant $1$ need not belong to it); that it separates points when any $x \ne y$ in $K$ admit $f \in \mathcal{A}$ with $f(x) \ne f(y)$; and that it has no common zero when every $x \in K$ admits $f \in \mathcal{A}$ with $f(x) \ne 0$.

1. (Approximating the absolute value) The real polynomials $p_0 = 0$, $p_{n+1} = p_n + \frac{1}{2}(X^2 - p_n^2)$ satisfy $p_n(0) = 0$ and $0 \le |t| - p_n(t) \le \frac{2}{n}$ for $|t| \le 1$ and natural $n$.
2. (Maxima and minima) If $\mathcal{A}$ is a subspace of $C(K, \mathbb{R})$ closed under products, so is its closure $\overline{\mathcal{A}}$, and $|f|, \max(f, g), \min(f, g) \in \overline{\mathcal{A}}$ for $f, g \in \overline{\mathcal{A}}$.
3. (Stone–Weierstrass theorem, real case) A subspace of $C(K, \mathbb{R})$ that is closed under products, separates points and has no common zero is dense.
4. (Stone–Weierstrass theorem, complex case) The same holds in $C(K, \mathbb{C})$ when in addition $\overline{f} \in \mathcal{A}$ for every $f \in \mathcal{A}$.
5. (A common zero) Let $\mathcal{A} \subseteq C(K, \mathbb{K})$ be a subspace closed under products that separates points, closed under conjugation when $\mathbb{K} = \mathbb{C}$. If $f(x_0) = 0$ for all $f \in \mathcal{A}$, the closure of $\mathcal{A}$ is $\{f \in C(K, \mathbb{K}) : f(x_0) = 0\}$.
6. (Polynomials) (i) For compact $K \subseteq \mathbb{R}^n$, linear combinations of the restrictions of the monomials $t_1^{k_1} \cdots t_n^{k_n}$ are dense in $C(K, \mathbb{K})$; in particular polynomial functions with coefficients in $\mathbb{K}$ are dense when $K \subseteq \mathbb{R}$. (ii) For compact $K \subseteq \mathbb{C}$, linear combinations of the restrictions of $z^k\,\overline{z}^{\,l}$, $k, l \ge 0$, are dense in $C(K, \mathbb{C})$.
:::

## 직관

닫힌구간의 연속함수를 다항식으로 근사할 수 있다는 정리에서 다항식의 특별한 점은 무엇일까요? 이 정리의 답은 더하고 곱해도 다항식이라는 것, 그리고 서로 다른 두 점을 구별할 수 있다는 것뿐입니다. 정의역이 구간일 필요도 없습니다.

두 점을 구별하지 못하면 안 된다는 것은 분명합니다. $\mathcal{A}$의 모든 함수가 두 점에서 같은 값을 가지면 극한도 그렇습니다. 모든 함수가 한 점에서 $0$이어도 극한이 그렇습니다. 정리는 방해가 되는 것이 이 두 가지밖에 없다고 말합니다.

증명의 핵심은 곱에서 최댓값과 최솟값을 얻는 것입니다. $\max(f, g) = \frac{1}{2}(f + g + |f - g|)$이므로 절댓값만 만들면 되고, 절댓값은 다항식으로 근사할 수 있습니다. 최댓값과 최솟값이 있으면 점마다 맞춘 함수들을 이어 붙여 전체에서 맞는 함수를 만들 수 있습니다.

복소수값 함수에는 크기 순서가 없으므로 실수부와 허수부로 나누어야 하고, 그러려면 켤레가 필요합니다.

## 증명

:::idea
(1)과 (2)로 폐포가 최댓값과 최솟값에 닫힌 것을 본다. 두 점에서 주어진 값을 갖는 함수를 $\mathcal{A}$에서 찾고, 한 점에서 $f$와 같으면서 전체에서 $f + \varepsilon$보다 작은 함수를 최솟값으로 만들고, 다시 최댓값으로 $f - \varepsilon$보다 큰 함수를 만든다.
:::

:::hint
$|t| - p_{n+1}(t) = (|t| - p_n(t))\bigl(1 - \frac{1}{2}(|t| + p_n(t))\bigr)$이다.
:::

:::hint
두 점 $x$, $y$에서의 값의 쌍 $(f(x), f(y))$ 전체는 $\mathbb{R}^2$의 부분공간이고 좌표마다의 곱에 닫혀 있다. 그런 부분공간을 모두 찾아 보라.
:::

:::proof
**(1).** $p_n(0) = 0$은 귀납법으로 분명하다. $|t| \le 1$이고 $s = |t|$라 하자. $s^2 - p_n(t)^2 = (s - p_n(t))(s + p_n(t))$이므로
$$
\begin{aligned}
&s - p_{n+1}(t) \\
&\quad = (s - p_n(t))\Bigl(1 - \frac{s + p_n(t)}{2}\Bigr)
\end{aligned}
$$
이다. $0 \le p_n(t) \le s$이면 둘째 인수는 $0$과 $1 - \frac{s}{2}$ 사이에 있으므로 $0 \le s - p_{n+1}(t) \le s - p_n(t)$이고, 따라서 $0 \le p_n(t) \le p_{n+1}(t) \le s$이다. $p_0(t) = 0$에서 시작하는 귀납법으로 $0 \le s - p_n(t) \le s\bigl(1 - \frac{s}{2}\bigr)^n$이다. $0 \le u \le 1$이면 $(1 - u)^n(1 + nu) \le (1 - u)^n(1 + u)^n \le 1$이므로([[bernoulli-inequality|베르누이 부등식]]) $u = \frac{s}{2}$로 두면 $s\bigl(1 - \frac{s}{2}\bigr)^n \le \frac{s}{1 + ns/2} \le \frac{2}{n}$이다.

**(2).** 폐포가 부분공간이라는 것은 노름공간의 (5)의 (ii)이고, $\lVert fg - f'g' \rVert_\infty \le \lVert f - f' \rVert_\infty \lVert g \rVert_\infty + \lVert f' \rVert_\infty \lVert g - g' \rVert_\infty$이므로 폐포도 곱에 닫혀 있다. $f \in \overline{\mathcal{A}}$라 하고 $c > \lVert f \rVert_\infty$인 양수 $c$를 잡는다. $p_n$의 상수항은 $0$이므로 $p_n(f/c)$는 $f$의 $1$번 이상의 거듭제곱의 일차결합이고 $\overline{\mathcal{A}}$의 원소이다. (1)에 의해 $\lVert |f| - c\,p_n(f/c) \rVert_\infty \le \frac{2c}{n}$이므로 $|f| \in \overline{\mathcal{A}}$이다. $\max(f, g) = \frac{1}{2}(f + g + |f - g|)$이고 $\min(f, g) = \frac{1}{2}(f + g - |f - g|)$이다.

**(3).** $K = \emptyset$이면 $C(K, \mathbb{R})$의 원소가 하나뿐이므로 분명하다. $K \ne \emptyset$이라 하자.

**두 점에서 맞추기.** $x, y \in K$이고 $\alpha, \beta \in \mathbb{R}$이며 $x = y$이면 $\alpha = \beta$라 하자. $g(x) = \alpha$, $g(y) = \beta$인 $g \in \mathcal{A}$가 있다. $x = y$이면 공통 영점이 없다는 것에서 나온다. $x \ne y$라 하고 $W = \{(g(x), g(y)) : g \in \mathcal{A}\}$라 하자. $W$는 $\mathbb{R}^2$의 부분공간이고 좌표마다의 곱에 닫혀 있다. $\mathcal{A}$가 점을 가르므로 $u_1 \ne u_2$인 $(u_1, u_2) \in W$가 있다. $W \ne \mathbb{R}^2$이라 하면 $W$는 이 벡터의 배수 전체이고, $(u_1^2, u_2^2) \in W$이므로 $u_1^2 = cu_1$, $u_2^2 = cu_2$인 실수 $c$가 있다. $u_1$과 $u_2$가 모두 $0$이 아니면 $u_1 = c = u_2$가 되어 모순이다. 하나가 $0$이면 그 좌표는 $W$ 전체에서 $0$이므로 공통 영점이 없다는 것에 어긋난다. 따라서 $W = \mathbb{R}^2$이다.

**위에서 누르기.** $f \in C(K, \mathbb{R})$와 $\varepsilon > 0$을 정하고 $\mathcal{L} = \overline{\mathcal{A}}$라 하자. $x \in K$라 하자. $h(x) = f(x)$이고 모든 $z \in K$에서 $h(z) < f(z) + \varepsilon$인 $h \in \mathcal{L}$이 있음을 보인다. $g(x) = f(x)$인 모든 $g \in \mathcal{L}$에 대한 열린집합
$$
V_g = \{z \in K : g(z) < f(z) + \varepsilon\}
$$
를 생각한다. $y \in K$이면 $g(x) = f(x)$, $g(y) = f(y)$인 $g \in \mathcal{A}$가 있으므로 이 집합들은 $K$를 덮는다. $K$가 콤팩트이므로 유한 개의 $V_{g_1}, \dots, V_{g_k}$가 $K$를 덮는다. $h = \min(g_1, \dots, g_k)$가 조건을 만족하고 (2)에 의해 $\mathcal{L}$의 원소이다.

**아래에서 받치기.** 모든 $z \in K$에서 $h(z) < f(z) + \varepsilon$인 모든 $h \in \mathcal{L}$에 대한 열린집합 $\{z \in K : h(z) > f(z) - \varepsilon\}$을 생각한다. 앞 문단에 의해 점 $x$마다 $h(x) = f(x)$인 그런 $h$가 있으므로 이 집합들은 $K$를 덮는다. 유한 개의 $h_1, \dots, h_l$에 대한 것이 $K$를 덮고, $q = \max(h_1, \dots, h_l) \in \mathcal{L}$은 모든 점에서 $f - \varepsilon < q < f + \varepsilon$이다. 따라서 $f \in \overline{\mathcal{L}} = \mathcal{L}$이다.

두 단계에서 고른 것은 유한 개의 함수뿐이다. 덮개에는 가능한 함수를 모두 썼으므로 점마다 함수를 하나씩 고르지 않았다.

**(4).** $\mathcal{A}$의 원소 가운데 실수값인 것 전체를 $\mathcal{A}_0$이라 하자. $f \in \mathcal{A}$이면 $\operatorname{Re} f = \frac{1}{2}(f + \overline{f})$와 $\operatorname{Im} f = \frac{1}{2i}(f - \overline{f})$는 $\mathcal{A}_0$의 원소이다. $f(x) \ne f(y)$이면 실수부나 허수부의 값이 다르고, $f(x) \ne 0$이면 실수부나 허수부가 $x$에서 $0$이 아니다. 그래서 $\mathcal{A}_0$은 (3)의 가정을 만족한다. $f \in C(K, \mathbb{C})$의 실수부와 허수부를 $\mathcal{A}_0$의 원소로 근사하면 된다.

**(5).** $\mathcal{B} = \{f + c : f \in \mathcal{A},\ c \in \mathbb{K}\}$는 곱에 닫힌 부분공간이고 $1$을 원소로 가지며 점을 가르고, $\mathbb{K} = \mathbb{C}$이면 켤레에 닫혀 있다. (3)과 (4)에 의해 조밀하다. $g(x_0) = 0$이고 $\varepsilon > 0$이면 $\lVert g - f - c \rVert_\infty < \varepsilon$인 $f \in \mathcal{A}$, $c \in \mathbb{K}$가 있다. $x_0$에서의 값을 보면 $|c| < \varepsilon$이므로 $\lVert g - f \rVert_\infty < 2\varepsilon$이다. 거꾸로 $\mathcal{A}$의 함수들의 고른 극한은 $x_0$에서 $0$이다.

**(6).** 두 경우 모두 일차결합 전체는 곱에 닫힌 부분공간이고 $1$을 원소로 가지며 켤레에 닫혀 있다($\mathbb{K} = \mathbb{R}$이면 켤레는 필요하지 않다). (i)에서는 서로 다른 두 점의 좌표 가운데 다른 것이 있고, (ii)에서는 함수 $z$가 두 점을 가른다.
:::

## 예시와 반례

:::example[절댓값을 근사하는 처음 몇 다항식]
$p_1(t) = \frac{1}{2}t^2$이고 $p_2(t) = t^2 - \frac{1}{8}t^4$입니다. $t = 1$에서 $p_1$, $p_2$, $p_3$의 값은 $\frac{1}{2}$, $\frac{7}{8}$, $\frac{127}{128}$로 빨리 $1$에 다가갑니다. $t = \frac{1}{10}$에서는 값이 $0.005$, 약 $0.00999$로 천천히 커집니다. 어림 $\frac{2}{n}$은 $0$ 근처의 느린 점까지 한꺼번에 재는 것입니다.
:::

:::example[두 변수 함수를 한 변수 함수들로 근사하기]
$K = [0, 1] \times [0, 1]$에서 $f(s)g(t)$ 꼴의 함수들의 유한 합 전체를 $\mathcal{A}$라 합시다($f$, $g$는 $[0, 1]$ 위의 연속함수). $\mathcal{A}$는 곱에 닫힌 부분공간이고 $1$을 원소로 가지며 점을 가르므로 $C(K, \mathbb{R})$에서 조밀합니다. $|s - t|$도 이런 유한 합으로 고르게 근사됩니다.
:::

:::counterexample[켤레에 닫혀 있지 않은 경우]
$K = \{z \in \mathbb{C} : |z| = 1\}$이고 $\mathcal{A}$가 $z$의 다항식을 $K$로 제한한 것 전체라 합시다. $1$을 원소로 갖고 점을 가르지만 $\overline{z}$는 $\mathcal{A}$의 폐포에 들지 않습니다. 다항식 $p$마다 $\int_0^{2\pi} p(e^{it})\,e^{it}\,dt = 0$이고 이 적분은 고른 극한에서도 $0$인데, $\overline{z}$에서는 $\int_0^{2\pi} e^{-it}e^{it}\,dt = 2\pi$입니다.
:::

:::counterexample[점을 가르지 않는 경우]
$K = [-1, 1]$에서 $t^2$의 다항식 전체는 곱에 닫혀 있고 $1$을 원소로 갖지만 $t$와 $-t$를 가르지 않습니다. 극한은 모두 $f(-t) = f(t)$를 만족하므로 함수 $t$를 근사할 수 없습니다. $[0, 1]$에서는 같은 함수들이 점을 가르므로 조밀합니다.
:::

## 확인 질문

:::check[$K$가 점 두 개로 된 공간이면 정리는 무엇을 말하는가?]
$C(K, \mathbb{R})$는 $\mathbb{R}^2$입니다. 좌표마다의 곱에 닫힌 부분공간은 $\{0\}$, 두 좌표축, 대각선 $\{(c, c)\}$, $\mathbb{R}^2$뿐입니다. 점을 가르지 않는 것이 $\{0\}$과 대각선이고 공통 영점이 있는 것이 $\{0\}$과 두 축입니다.
:::

:::check[$[0, 1]$에서 $t^2$, $t^3$, $t^4$, …의 일차결합 전체의 폐포는 무엇인가?]
곱에 닫힌 부분공간이고 $t^2$이 점을 가르며 모두 $0$에서 $0$입니다. (5)에 의해 폐포는 $f(0) = 0$인 연속함수 전체입니다. 함수 $t$도 여기에 듭니다.
:::
