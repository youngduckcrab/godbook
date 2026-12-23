---
title: 수열공간의 유계 범함수
title_en: Bounded Functionals on Sequence Spaces
aliases: ["ℓᵖ 의 쌍대공간", "ℓ¹ 의 쌍대공간", "c₀ 의 쌍대공간", 횔더 부등식의 역, duals of sequence spaces, converse of Hölder's inequality, dual of c0]
kind: theorem
field: functional-analysis
msc: ["46B45", "46B10", "46C05"]
level: undergrad
summary: 켤레 지수의 두 수열공간을 좌표마다 곱해 더하는 식으로 짝지으면, 지수가 유한한 수열공간의 유계 범함수는 모두 짝이 되는 공간의 벡터 하나가 준다. 0 으로 가는 함수의 공간에서도 같은 일이 일어난다. 유한 부분집합 위의 시험 벡터로 노름을 되찾는다.
requires: [set, subset, function, lp-space-on-a-set, finitely-supported-and-null-functions, absolutely-summable-scalar-function, sum-of-nonnegative-terms-over-a-set, sum-over-a-finite-set, normed-space, bounded-linear-operator, space-of-bounded-operators, linear-maps-over-a-field, function-space-on-a-finite-set, finite-set, real-power, inner-product-space, complex-inner-product-space, injective-surjective-bijective, complex-conjugate, geometric-series, limit-of-sequence]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.3 The dual of a Banach space, Exercise 3.7, p.62–63"
    checked: original
    note: "복소수 스칼라와 번호 집합 ℕ(0 부터)에서 ℓ¹ 의 유계 범함수가 ℓ^∞ 의 벡터와 노름을 지키며 짝지어짐을 보이라는 문제이고, 한 점의 함수에서의 값을 'building blocks' 로 쓰라는 힌트가 있다. (3)에서 p = 1 인 경우이다. 출처 (i)의 식은 φ(n) 에 ψ(n) 의 켤레를 곱하는데, 켤레가 범함수의 변수 ψ 에 붙어 있으면 스칼라배에 대하여 켤레선형이다. 이 항목은 켤레 없이 곱해 두 변수 모두에 대하여 선형이다. 출처 (ii)는 φ ∈ ℓ¹ 이 있다고 적었으나 이어지는 노름과 결론은 ℓ^∞ 의 것이다. 출처 (iii), (iv)는 수렴하는 수열의 공간에서 극한을 대응시키는 범함수가 ℓ¹ 의 벡터와의 짝으로 쓰이지 않는다는 것이고, 반례 '수렴하는 수열의 극한'이 같은 범함수이다."
  - ref: karagila-zornian-functional-analysis
    loc: "1.2 Some basic results related to the axiom of choice, 목록의 8 (p.7); 3.2 Every set of reals has the Baire property (p.15); 3.3 Strange consequences, Theorem 36 과 증명 (p.17)"
    checked: original
    note: "Theorem 36 은 ℓ^∞ 의 쌍대가 ℓ¹ 보다 큰 것이, ℕ 의 모든 부분집합에서 정해지고 유한집합에서 0 인 유한 가법 확률측도가 있는 것과 같다는 정리이다. 그런 측도가 주는 범함수가 한 점의 함수마다 0 이어서 ℓ¹ 에서 오지 않는다는 논법은 (6)에서 y 를 한 점의 함수에서의 값으로 정하는 것과 이어진다. p.7 은 선택 공리가 없을 때 일어날 수 있는 일의 목록에 '(ℓ^∞)* = ℓ¹' 을 넣고, p.15 는 의존 선택과 모든 실수 집합의 베르 성질을 함께 놓으면 그렇게 된다고 적는다."
  - ref: lebl-basic-analysis-2
    loc: "8.2.4 Exercises, Exercise 8.2.6 b) (p.32)"
    checked: original
    note: "ℝⁿ 에서 벡터 b 와의 내적을 대응시키는 범함수의 작용소 노름이 b 의 유클리드 노름임을 보이라는 문제이다. (1)에서 I 가 유한집합이고 p = 2, 𝕂 = ℝ 인 경우이다."
  - ref: treil-linear-algebra-done-wrong
    loc: "8장 1절, 1.1 Linear functionals and the dual space (pp.217–218)"
    checked: original
    note: "유한차원 벡터공간의 쌍대를 정하고 ℝⁿ 의 쌍대가 1 × n 행렬을 거쳐 ℝⁿ 자신과 동형임을 적는다. 노름을 보지 않은 채 I 가 유한집합인 경우의 (3)이다. 각주는 무한차원이면 쌍대를 유계인 범함수로만 만든다고 적는다."
  - ref: sandoval-romero-measure-and-integration
    loc: "7.4 Exercises, Exercise 7.13 (p.217)"
    checked: original
    note: "Lᵖ 의 함수에 켤레 지수의 공간의 함수 g 를 곱해 적분하는 사상이 선형이고 연속임을 보이라는 문제이다. (1)의 앞부분을 측도공간에서 적은 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{K}$, 켤레 $\overline{z}$, 단위벡터는 [[normed-space|노름공간]]의 것이고, $\ell^p(I)$와 그 노름, 켤레 지수, 한 점의 함수 $e_s$, 거듭제곱의 약속은 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 것이다. $\mathrm{c}_{00}(I)$, $\mathrm{c}_0(I)$는 [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 것이고, 절대합가능한 함수의 합은 [[absolutely-summable-scalar-function|절대합가능한 스칼라값 함수]]의 것이다. $\mathscr{L}(X, \mathbb{K})$는 $X$에서 $\mathbb{K}$로의 유계 작용소 전체의 [[space-of-bounded-operators|노름공간]]이다. $\mathscr{L}(X, \mathbb{K})$의 원소를 $X$ 위의 **유계 범함수**(bounded functional)라 한다. 아래에서 $I$는 아무 집합이고, $1 \le p \le \infty$이며, $p$와 $q$는 켤레 지수이다.

**짝짓기.** $y \in \ell^q(I)$일 때, 모든 $x \in \ell^p(I)$에서
$$
\varphi_y(x) = \sum_{s \in I} x(s)\,y(s)
$$
인 함수를 $\varphi_y : \ell^p(I) \to \mathbb{K}$로 쓴다. 횔더 부등식에 의해 오른쪽의 함수는 절대합가능하다.

다음이 성립한다.

1. (짝짓기의 노름) $y \in \ell^q(I)$이면 $\varphi_y \in \mathscr{L}(\ell^p(I), \mathbb{K})$이고 $\lVert \varphi_y \rVert_{\mathrm{op}} = \lVert y \rVert_{\ell^q}$이며, 모든 $s \in I$에서 $\varphi_y(e_s) = y(s)$이다. $y$를 $\varphi_y$로 보내는 사상 $\ell^q(I) \to \mathscr{L}(\ell^p(I), \mathbb{K})$는 노름을 보존하는 선형사상이다.
2. (횔더 부등식의 역) $y \in \mathbb{K}^I$이고 $c \ge 0$이 실수라 하자. 모든 $x \in \mathrm{c}_{00}(I)$에서 $\bigl| \sum_{s \in I} x(s)\,y(s) \bigr| \le c\, \lVert x \rVert_{\ell^p}$이면, $y \in \ell^q(I)$이고 $\lVert y \rVert_{\ell^q} \le c$이다.
3. ($p$가 유한한 경우) $1 \le p < \infty$이면 (1)의 사상은 전단사이다. 곧 $\varphi \in \mathscr{L}(\ell^p(I), \mathbb{K})$마다 $\varphi = \varphi_y$인 $y \in \ell^q(I)$가 정확히 하나 있고, 모든 $s \in I$에서 $y(s) = \varphi(e_s)$이다.
4. ($\mathrm{c}_0(I)$의 경우) $y \in \ell^1(I)$에 대하여 $\varphi_y : \ell^\infty(I) \to \mathbb{K}$를 $\mathrm{c}_0(I)$로 제한한 것을 $\psi_y$라 하자. $y$를 $\psi_y$로 보내는 사상 $\ell^1(I) \to \mathscr{L}(\mathrm{c}_0(I), \mathbb{K})$는 노름을 보존하는 전단사 선형사상이다. $\psi = \psi_y$이면 모든 $s \in I$에서 $y(s) = \psi(e_s)$이다.
5. (노름이 이루어지는 벡터) $I \ne \emptyset$이고 $1 < p \le \infty$라 하자. $y \in \ell^q(I)$이면 $\varphi_y(x) = \lVert y \rVert_{\ell^q}$인 단위벡터 $x \in \ell^p(I)$가 있다.
6. ($p = \infty$인 경우) $\varphi \in \mathscr{L}(\ell^\infty(I), \mathbb{K})$라 하고 $y(s) = \varphi(e_s)$로 $y \in \mathbb{K}^I$를 정하자. 그러면 $y \in \ell^1(I)$이고 $\lVert y \rVert_{\ell^1} \le \lVert \varphi \rVert_{\mathrm{op}}$이며, 모든 $x \in \mathrm{c}_0(I)$에서 $\varphi(x) = \varphi_y(x)$이다. $\varphi$가 (1)의 사상의 상에 드는 것은 정확히 모든 $x \in \ell^\infty(I)$에서 $\varphi(x) = \varphi_y(x)$일 때이다. $I$가 유한집합이면 늘 그렇다.
7. ($p = 2$인 경우) $\ell^2(I)$에 내적 $\langle x, u \rangle = \sum_{s \in I} x(s)\,\overline{u(s)}$를 주면, $\varphi \in \mathscr{L}(\ell^2(I), \mathbb{K})$마다 모든 $x \in \ell^2(I)$에서 $\varphi(x) = \langle x, u \rangle$인 $u \in \ell^2(I)$가 정확히 하나 있다. $u(s) = \overline{\varphi(e_s)}$이고 $\lVert u \rVert_{\ell^2} = \lVert \varphi \rVert_{\mathrm{op}}$이다.
:::

:::english
$\mathbb{K}$, the conjugate $\overline{z}$ and unit vectors are those of the entry on normed spaces, and $\ell^p(I)$ and its norm, conjugate exponents, the functions $e_s$ of one point and the convention on powers are those of the entry on the space $\ell^p$ on a set. $\mathrm{c}_{00}(I)$ and $\mathrm{c}_0(I)$ are those of the entry on finitely supported functions and null functions, and sums of absolutely summable functions are those of the corresponding entry. $\mathscr{L}(X, \mathbb{K})$ is the normed space of all bounded operators from $X$ to $\mathbb{K}$. The elements of $\mathscr{L}(X, \mathbb{K})$ are called **bounded functionals** on $X$. Below, $I$ is any set, $1 \le p \le \infty$, and $p$ and $q$ are conjugate exponents.

**The pairing.** For $y \in \ell^q(I)$ we write $\varphi_y : \ell^p(I) \to \mathbb{K}$ for the function with
$$
\varphi_y(x) = \sum_{s \in I} x(s)\,y(s)
$$
for all $x \in \ell^p(I)$. By Hölder's inequality the function on the right is absolutely summable.

The following hold.

1. (Norm of the pairing) If $y \in \ell^q(I)$, then $\varphi_y \in \mathscr{L}(\ell^p(I), \mathbb{K})$, $\lVert \varphi_y \rVert_{\mathrm{op}} = \lVert y \rVert_{\ell^q}$, and $\varphi_y(e_s) = y(s)$ for all $s \in I$. The map $\ell^q(I) \to \mathscr{L}(\ell^p(I), \mathbb{K})$ sending $y$ to $\varphi_y$ is a norm-preserving linear map.
2. (Converse of Hölder's inequality) Let $y \in \mathbb{K}^I$ and let $c \ge 0$ be a real number. If $\bigl| \sum_{s \in I} x(s)\,y(s) \bigr| \le c\, \lVert x \rVert_{\ell^p}$ for all $x \in \mathrm{c}_{00}(I)$, then $y \in \ell^q(I)$ and $\lVert y \rVert_{\ell^q} \le c$.
3. (The case of finite $p$) If $1 \le p < \infty$, the map in (1) is a bijection. That is, for each $\varphi \in \mathscr{L}(\ell^p(I), \mathbb{K})$ there is exactly one $y \in \ell^q(I)$ with $\varphi = \varphi_y$, and $y(s) = \varphi(e_s)$ for all $s \in I$.
4. (The case of $\mathrm{c}_0(I)$) For $y \in \ell^1(I)$ let $\psi_y$ be the restriction of $\varphi_y : \ell^\infty(I) \to \mathbb{K}$ to $\mathrm{c}_0(I)$. The map $\ell^1(I) \to \mathscr{L}(\mathrm{c}_0(I), \mathbb{K})$ sending $y$ to $\psi_y$ is a norm-preserving bijective linear map. If $\psi = \psi_y$, then $y(s) = \psi(e_s)$ for all $s \in I$.
5. (Vectors at which the norm is attained) Let $I \ne \emptyset$ and $1 < p \le \infty$. If $y \in \ell^q(I)$, there is a unit vector $x \in \ell^p(I)$ with $\varphi_y(x) = \lVert y \rVert_{\ell^q}$.
6. (The case $p = \infty$) Let $\varphi \in \mathscr{L}(\ell^\infty(I), \mathbb{K})$ and define $y \in \mathbb{K}^I$ by $y(s) = \varphi(e_s)$. Then $y \in \ell^1(I)$, $\lVert y \rVert_{\ell^1} \le \lVert \varphi \rVert_{\mathrm{op}}$, and $\varphi(x) = \varphi_y(x)$ for all $x \in \mathrm{c}_0(I)$. The functional $\varphi$ is in the image of the map in (1) if and only if $\varphi(x) = \varphi_y(x)$ for all $x \in \ell^\infty(I)$. If $I$ is finite, this is always so.
7. (The case $p = 2$) Give $\ell^2(I)$ the inner product $\langle x, u \rangle = \sum_{s \in I} x(s)\,\overline{u(s)}$. For each $\varphi \in \mathscr{L}(\ell^2(I), \mathbb{K})$ there is exactly one $u \in \ell^2(I)$ with $\varphi(x) = \langle x, u \rangle$ for all $x \in \ell^2(I)$. We have $u(s) = \overline{\varphi(e_s)}$ and $\lVert u \rVert_{\ell^2} = \lVert \varphi \rVert_{\mathrm{op}}$.
:::

## 직관

$\mathbb{K}^n$에서 스칼라로 가는 선형사상은 행이 하나인 행렬입니다. 벡터 $x$의 좌표에 정해진 수를 하나씩 곱해 더합니다. 좌표가 무한히 많아도 그럴까요? 유계 범함수 $\varphi$가 $e_s$에서 갖는 값 $y(s) = \varphi(e_s)$를 모으면 곱할 수의 후보는 바로 나옵니다. 남는 물음은 두 가지입니다. $y$는 어떤 벡터인가, 그리고 $y$가 $\varphi$를 정말로 정하는가 하는 것입니다.

첫 물음에는 시험 벡터로 답합니다. $\varphi$가 유계이면 어떤 $x$를 넣어도 $|\varphi(x)|$는 $x$의 크기의 상수 배를 넘지 못합니다. 그러니 $y$에 가장 불리한 $x$를 넣어 봅니다. 모든 항 $x(s)\,y(s)$의 방향을 맞추어 서로 지워지지 않게 하고, $y(s)$가 큰 곳에 $x(s)$도 크게 줍니다. 가장 알맞은 비율이 $|x(s)| = |y(s)|^{q-1}$이고, 여기서 $y$의 $q$ 노름이 나옵니다. $y$가 $\ell^q(I)$에 드는지는 아직 모르므로 유한 개의 좌표에서만 이렇게 합니다.

둘째 물음의 답은 공간에 달려 있습니다. $p$가 유한하거나 $\mathrm{c}_0(I)$이면 모든 벡터가 유한 개의 좌표만 $0$이 아닌 벡터로 어림되므로 $e_s$에서의 값이 전부를 정합니다. $\ell^\infty(I)$에서는 이 어림을 모든 벡터에 쓸 수 있는 것이 $I$가 유한할 때뿐입니다. 그래서 $p = \infty$일 때는 $\mathrm{c}_0(I)$ 위에서만 $y$로 정해진다고 말합니다.

## 증명

:::idea
유한 부분집합 $F$ 밖에서 $0$이고 $F$에서 항 $x(s)\,y(s)$가 $|y(s)|^q$이 되는 시험 벡터 $x$를 넣는다. 전사는 $e_s$에서 같은 두 유계 작용소가 같다는 것에서 나온다.
:::

:::hint
$y(s) \ne 0$이면 $\overline{y(s)}$를 곱해 $|y(s)|^2$을 만들 수 있다. $|y(s)|$의 몇 제곱을 더 곱해야 $x(s)\,y(s) = |y(s)|^q$이 되는가?
:::

:::hint
$1 < q < \infty$이고 $p$가 $q$의 켤레 지수이면 $(q - 1)p = q$이다. (2)에서 $A = \sum_{s \in F} |y(s)|^q$에 대하여 $A \le c A^{1/p}$을 얻어 보라.
:::

:::proof
"ℓᵖ (n)"은 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]], "합 (n)"은 [[absolutely-summable-scalar-function|절대합가능한 스칼라값 함수]], "c₀ (n)"은 [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 번호이고, "작용소 노름"은 [[bounded-linear-operator|유계 작용소와 작용소 노름]]이다.

**(2).** $q = \infty$, 곧 $p = 1$이면 $x = e_s$를 넣어 모든 $s \in I$에서 $|y(s)| \le c$를 얻고 ℓᵖ (4)의 (iii)을 쓴다. $q < \infty$라 하고 $I$의 유한 부분집합 $F$를 잡자.

*$q = 1$, 곧 $p = \infty$인 경우.* $s \in F$이고 $y(s) \ne 0$이면 $x(s) = |y(s)|^{-1}\,\overline{y(s)}$로, 다른 $s$에서는 $x(s) = 0$으로 둔다. $x \in \mathrm{c}_{00}(I)$이고 $\lVert x \rVert_{\ell^\infty} \le 1$이며 $\sum_{s \in I} x(s)\,y(s) = \sum_{s \in F} |y(s)|$이다. 가정에 의해 이 수는 $c$ 이하이다.

*$1 < q < \infty$인 경우.* $s \in F$이고 $y(s) \ne 0$이면 $x(s) = |y(s)|^{q-2}\,\overline{y(s)}$로, 다른 $s$에서는 $x(s) = 0$으로 둔다. $A = \sum_{s \in F} |y(s)|^q$이라 하자. $s \in F$이면 $x(s)\,y(s) = |y(s)|^q$이다. 또 $q = (q - 1)p$이므로 $|x(s)|^p = |y(s)|^{(q-1)p} = |y(s)|^q$이다. 따라서 가정은 $A \le c A^{1/p}$이라는 말이다. $A = 0$이면 $A \le c^q$이다. $A > 0$이면 $A^{1/p}$으로 나누어 $A^{1/q} = A^{1 - 1/p} \le c$, 곧 $A \le c^q$이다.

두 경우 모두 $I$의 모든 유한 부분집합 $F$에서 $\sum_{s \in F} |y(s)|^q \le c^q$이므로 ℓᵖ (4)의 (iii)에 의해 $y \in \ell^q(I)$이고 $\lVert y \rVert_{\ell^q} \le c$이다.

**(1).** 합 (2)의 (i)에 의해 $\varphi_y$는 선형이고, $y$를 $\varphi_y$로 보내는 사상도 선형이다. 횔더 부등식 ℓᵖ (2)에 의해 $|\varphi_y(x)| \le \lVert y \rVert_{\ell^q} \lVert x \rVert_{\ell^p}$이므로, $\varphi_y$는 유계 작용소이고 작용소 노름의 (2)의 (ii)에 의해 $\lVert \varphi_y \rVert_{\mathrm{op}} \le \lVert y \rVert_{\ell^q}$이다. $\mathrm{c}_{00}(I) \subseteq \ell^p(I)$이므로 $c = \lVert \varphi_y \rVert_{\mathrm{op}}$로 (2)를 쓰면 거꾸로의 부등식이 나온다. 합 (3)의 (ii)를 $E = \{s\}$에 쓰면 $\varphi_y(e_s) = y(s)$이다.

**(3).** $\varphi \in \mathscr{L}(\ell^p(I), \mathbb{K})$라 하고 $y(s) = \varphi(e_s)$로 둔다. $x \in \mathrm{c}_{00}(I)$이고 $F = \{s : x(s) \ne 0\}$이면 c₀ (2)에 의해
$$
\begin{aligned}
\varphi(x) &= \sum_{s \in F} x(s)\,\varphi(e_s) \\
&= \sum_{s \in I} x(s)\,y(s)
\end{aligned}
$$
이다. 왼쪽의 절댓값은 $\lVert \varphi \rVert_{\mathrm{op}} \lVert x \rVert_{\ell^p}$ 이하이므로 (2)에 의해 $y \in \ell^q(I)$이다. $\varphi$와 $\varphi_y$는 모든 $e_s$에서 같으므로 $p < \infty$와 c₀ (5)의 (i)에 의해 $\varphi = \varphi_y$이다. $\varphi = \varphi_{y'}$이면 (1)에 의해 $y'(s) = \varphi(e_s)$이므로 $y$는 하나뿐이다.

**(4).** 작용소 노름의 (6)에 의해 제한 $\psi_y$는 유계 작용소이고 $\lVert \psi_y \rVert_{\mathrm{op}} \le \lVert \varphi_y \rVert_{\mathrm{op}} = \lVert y \rVert_{\ell^1}$이다. $\mathrm{c}_{00}(I) \subseteq \mathrm{c}_0(I)$이므로 $p = \infty$, $c = \lVert \psi_y \rVert_{\mathrm{op}}$로 (2)를 쓰면 거꾸로의 부등식이 나온다. $\psi \in \mathscr{L}(\mathrm{c}_0(I), \mathbb{K})$이면 $y(s) = \psi(e_s)$로 두고 (3)의 논법을 $p = \infty$로 되풀이한다. (2)에 의해 $y \in \ell^1(I)$이고, $\psi$와 $\psi_y$는 모든 $e_s$에서 같으므로 c₀ (5)의 (i)에 의해 $\psi = \psi_y$이다. 유일성도 같다.

**(5).** $y = 0$이면 $s \in I$를 하나 잡아 $x = e_s$로 둔다. $y \ne 0$이라 하자. $p = \infty$이면 $y(s) \ne 0$인 $s$에서 $x(s) = |y(s)|^{-1}\,\overline{y(s)}$, 다른 $s$에서 $x(s) = 0$으로 둔다. $\lVert x \rVert_{\ell^\infty} = 1$이고 $\varphi_y(x) = \sum_{s \in I} |y(s)| = \lVert y \rVert_{\ell^1}$이다.

$1 < p < \infty$이면 $A = \sum_{s \in I} |y(s)|^q > 0$으로 두고, $y(s) \ne 0$인 $s$에서 $x(s) = A^{-1/p}\,|y(s)|^{q-2}\,\overline{y(s)}$, 다른 $s$에서 $x(s) = 0$으로 둔다. (2)의 계산에서처럼 $|x(s)|^p = A^{-1} |y(s)|^q$이므로 $\sum_{s \in I} |x(s)|^p = 1$이고, $\varphi_y(x) = A^{-1/p} A = A^{1/q} = \lVert y \rVert_{\ell^q}$이다.

**(6).** $\varphi$를 $\mathrm{c}_0(I)$로 제한한 것을 $\psi$라 하자. 작용소 노름의 (6)에 의해 $\lVert \psi \rVert_{\mathrm{op}} \le \lVert \varphi \rVert_{\mathrm{op}}$이고, (4)에 의해 $\psi = \psi_y$이며 $\lVert y \rVert_{\ell^1} = \lVert \psi \rVert_{\mathrm{op}}$이다. 이것이 첫 부분이다. $\varphi = \varphi_{y'}$인 $y' \in \ell^1(I)$가 있으면 (1)에 의해 $y' = y$이므로 둘째 부분이 성립한다. $I$가 유한집합이면 c₀ (1)에 의해 $\mathrm{c}_0(I) = \ell^\infty(I)$이다.

**(7).** $2$의 켤레 지수는 $2$이다. (3)의 $y$에 대하여 $u(s) = \overline{y(s)}$로 두면 ℓᵖ (4)의 (ii)에 의해 $u \in \ell^2(I)$이고 $\lVert u \rVert_{\ell^2} = \lVert y \rVert_{\ell^2} = \lVert \varphi \rVert_{\mathrm{op}}$이며, $\varphi(x) = \sum_{s \in I} x(s)\,y(s) = \langle x, u \rangle$이다. $u$가 이런 벡터이면 $\overline{u}$가 (3)의 $y$이므로 $u$는 하나뿐이다.
:::

## 예시와 반례

:::example[두 좌표만 보는 범함수의 세 가지 노름]
$\mathbb{K} = \mathbb{C}$이고 $y = e_1 + 2i\,e_2$라 하면 $\varphi_y(x) = x(1) + 2i\,x(2)$입니다. 같은 식이지만 어느 공간에서 보느냐에 따라 노름이 다릅니다.

- $\ell^1(\mathbb{N})$에서는 $\lVert y \rVert_{\ell^\infty} = 2$이고, $x = e_2$에서 $|\varphi_y(x)| = 2$입니다.
- $\ell^2(\mathbb{N})$에서는 $\lVert y \rVert_{\ell^2} = \sqrt{5}$이고, $x = 5^{-1/2}(e_1 - 2i\,e_2)$에서 $\varphi_y(x) = (1 + 4)/\sqrt{5} = \sqrt{5}$입니다.
- $\ell^\infty(\mathbb{N})$에서는 $\lVert y \rVert_{\ell^1} = 3$이고, $x = e_1 - i\,e_2$에서 $\varphi_y(x) = 1 + 2 = 3$입니다.
:::

:::counterexample[ℓ¹ 에서 이루어지지 않는 노름]
$y(n) = 1 - 1/n$이면 $\lVert y \rVert_{\ell^\infty} = 1$이고, $\ell^1(\mathbb{N})$ 위의 $\varphi_y$의 노름은 $1$입니다. 그러나 $\ell^1(\mathbb{N})$의 단위벡터 $x$에는 $x(m) \ne 0$인 $m$이 있으므로
$$
\begin{aligned}
|\varphi_y(x)| &\le \sum_{n=1}^{\infty} |x(n)| \Bigl(1 - \frac{1}{n}\Bigr) \\
&\le 1 - \frac{|x(m)|}{m} < 1
\end{aligned}
$$
입니다. (5)에서 $p = 1$이 빠진 까닭입니다.
:::

:::counterexample[c₀ 에서 이루어지지 않는 노름]
$y(n) = 2^{-n}$이면 $\lVert y \rVert_{\ell^1} = 1$이고 $\mathrm{c}_0(\mathbb{N})$ 위의 $\psi_y$의 노름도 $1$입니다. $\ell^\infty(\mathbb{N})$에서는 값이 모두 $1$인 벡터에서 $1$이 나오지만 이 벡터는 $\mathrm{c}_0(\mathbb{N})$에 없습니다. $\mathrm{c}_0(\mathbb{N})$의 단위벡터 $x$에는 $|x(m)| \le 1/2$인 $m$이 있으므로 $|\psi_y(x)| \le 1 - 2^{-m}/2 < 1$입니다.
:::

:::counterexample[수렴하는 수열의 극한]
수렴하는 $\mathbb{K}$의 수열 전체를 $C$라 하면 $C$는 $\ell^\infty(\mathbb{N})$의 부분공간이고 $\mathrm{c}_0(\mathbb{N}) \subseteq C$입니다. 고른 노름을 준 $C$에서 $x$를 극한 $L(x)$로 보내는 사상은 선형이고 $|L(x)| \le \lVert x \rVert_{\ell^\infty}$이므로 유계 범함수입니다. 모든 $n$에서 $L(e_n) = 0$인데, 값이 모두 $1$인 벡터에서 $L$의 값은 $1$입니다. $L$이 어떤 $y \in \ell^1(\mathbb{N})$에 대한 $\varphi_y$의 $C$로의 제한이라면 $y(n) = L(e_n) = 0$이어서 $L = 0$이어야 합니다. 그러므로 $\mathrm{c}_0(\mathbb{N})$에서 성립하는 (4)를 조금 더 큰 $C$로 넓힐 수 없습니다.
:::

## 확인 질문

:::check[$y = 3e_1 + 4e_2$가 $\ell^2(\mathbb{N})$ 위에서 주는 범함수를 $\ell^1(\mathbb{N})$으로 제한해 노름 $\lVert \cdot \rVert_{\ell^1}$로 재면 작용소 노름은 얼마인가?]
$4$입니다. $\ell^2(\mathbb{N})$ 위에서의 작용소 노름은 $\lVert y \rVert_{\ell^2} = 5$입니다. $\ell^1(\mathbb{N}) \subseteq \ell^2(\mathbb{N})$이고 제한한 범함수는 같은 식으로 정해지므로, $p = 1$일 때의 (1)에 의해 노름은 $\lVert y \rVert_{\ell^\infty} = 4$입니다. $\lVert x \rVert_{\ell^1} \le 1$이면 $\lVert x \rVert_{\ell^2} \le 1$이므로 노름이 커질 수는 없습니다.
:::

:::check[$\mathbb{K} = \mathbb{C}$일 때 $\varphi_y$의 식을 $\sum_{s \in I} x(s)\,\overline{y(s)}$로 바꾸면 (1)의 어느 말이 틀려지는가?]
$I \ne \emptyset$이면 $y$를 범함수로 보내는 사상이 선형이 아닙니다. $y$를 $iy$로 바꾸면 값에 $-i$가 곱해지기 때문입니다. $x$에 대해서는 여전히 선형이고 노름도 같습니다. (7)에서 $u$가 $\varphi(e_s)$의 켤레로 정해지는 것이 이 차이입니다. $\mathbb{K} = \mathbb{R}$이면 두 식이 같습니다.
:::
