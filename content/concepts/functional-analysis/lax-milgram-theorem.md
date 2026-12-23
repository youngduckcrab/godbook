---
title: 랙스–밀그램 정리
title_en: Lax–Milgram Theorem
aliases: [반쌍선형 형식, 유계 반쌍선형 형식, 강압적 형식, 락스–밀그람 정리, Lax-Milgram theorem, sesquilinear form, coercive form]
kind: theorem
field: functional-analysis
msc: ["46C05", "47A07", "47A05"]
level: undergrad
summary: 힐베르트 공간 위의 유계인 반쌍선형 형식은 유계 작용소 하나로 쓰이고, 형식이 강압적이면 그 작용소는 역이 유계인 전단사이다. 따라서 유계 범함수마다 그것을 형식으로 나타내는 벡터가 정확히 하나 있다. 대칭인 경우에는 그 벡터가 이차식의 최솟값을 준다.
requires: [normed-space, hilbert-space, riesz-representation-in-hilbert-space, orthogonal-decomposition-of-a-hilbert-space, operators-bounded-below, bounded-linear-operator, space-of-bounded-operators, linear-maps-over-a-field, norms-on-finite-dimensional-spaces, inner-product-space, complex-inner-product-space, cauchy-schwarz-inequality, complex-cauchy-schwarz-inequality, dense-subset, injective-surjective-bijective, lp-space-on-a-set, absolutely-summable-scalar-function, extreme-value-theorem-for-compact-spaces]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.8 Sesquilinear forms on Hilbert spaces, Proposition 3.8 과 증명 (p.82), 식 (3.8.3)과 Theorem 3.19 와 증명 (pp.83–84)"
    checked: original
    note: "Proposition 3.8 이 (1)이고 Theorem 3.19 가 (3)이다. 출처의 형식은 첫째 자리가 켤레선형이고 둘째 자리가 선형이다. 출처의 강압적이라는 조건은 [x, x] ≥ c‖x‖² 이고, 이 항목은 절댓값을 써서 |a(x, x)| ≥ c‖x‖² 로 둔다. 출처도 단사, 닫힌 상, 상의 직교 여공간의 차례로 작용소가 전단사임을 보인다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/InnerProductSpace/LaxMilgram.lean, bounded_below :52, isClosed_range :78, range_eq_top :82, continuousLinearEquivOfBilin :104; Mathlib/Analysis/InnerProductSpace/Dual.lean, continuousLinearMapOfBilin :192, unique_continuousLinearMapOfBilin :207"
    checked: original
    note: "앞 파일은 실힐베르트 공간의 쌍선형형식에서, 형식이 정하는 작용소가 아래에서 어림되고 상이 닫혀 있으며 전체라는 차례로 (2)를 증명한다. 이 항목의 증명도 같은 차례이다. 뒤 파일의 둘은 형식이 정하는 작용소와 그 유일성으로 (1)에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$는 [[normed-space|노름공간]]의 것이고, $H$는 $\mathbb{K}$ 위의 [[hilbert-space|힐베르트 공간]]이다. $\mathscr{L}(H)$와 $\mathscr{L}(H, \mathbb{K})$는 [[space-of-bounded-operators|유계 작용소의 공간]]의 것이고 $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 것이다.

**반쌍선형 형식.** 함수 $a : H \times H \to \mathbb{K}$가 $H$ 위의 **반쌍선형 형식**(sesquilinear form)인 것은 정확히 모든 $x, x', y, y' \in H$와 $\alpha \in \mathbb{K}$에서
$$
\begin{aligned}
a(\alpha x + x', y) &= \alpha\, a(x, y) + a(x', y), \\
a(x, \alpha y + y') &= \overline{\alpha}\, a(x, y) + a(x, y')
\end{aligned}
$$
일 때이다. 내적처럼 첫째 자리에 대하여 선형이고 둘째 자리에 대하여 켤레선형이다. $\mathbb{K} = \mathbb{R}$이면 두 자리 각각에 대하여 선형이라는 뜻이다. 두 자리를 바꾸어도 값이 같다는 것은 요구하지 않는다.

- $a$가 **유계**라는 것은 모든 $x, y \in H$에서 $|a(x, y)| \le C\, \lVert x \rVert\, \lVert y \rVert$인 실수 $C \ge 0$이 있다는 뜻이다. 이때 $a$가 상수 $C$로 유계라고 한다.
- $a$가 **강압적**(coercive)이라는 것은 모든 $x \in H$에서 $c\, \lVert x \rVert^2 \le |a(x, x)|$인 실수 $c > 0$이 있다는 뜻이다. 이때 $a$가 상수 $c$로 강압적이라고 한다.

다음이 성립한다. $a$는 $H$ 위의 반쌍선형 형식이다.

1. (형식이 정하는 작용소) $a$가 상수 $C$로 유계이면, 모든 $x, y \in H$에서
   $$
   a(x, y) = \langle x, By \rangle
   $$
   인 함수 $B : H \to H$가 정확히 하나 있다. $B \in \mathscr{L}(H)$이고 $\lVert B \rVert_{\mathrm{op}} \le C$이다. 거꾸로 $B \in \mathscr{L}(H)$이면 $(x, y)$를 $\langle x, By \rangle$로 보내는 함수는 상수 $\lVert B \rVert_{\mathrm{op}}$로 유계인 반쌍선형 형식이다.
2. (강압적인 형식의 작용소) $a$가 유계이고 상수 $c$로 강압적이면, (1)의 $B$는 상수 $c$로 아래에서 어림되고 전단사이다. 역함수는 유계 작용소이고 $\lVert B^{-1} \rVert_{\mathrm{op}} \le c^{-1}$이다.
3. (랙스–밀그램 정리) $a$가 유계이고 상수 $c$로 강압적이라 하자. $\varphi \in \mathscr{L}(H, \mathbb{K})$이면 모든 $x \in H$에서
   $$
   a(x, u) = \varphi(x)
   $$
   인 $u \in H$가 정확히 하나 있고, $\lVert u \rVert \le c^{-1} \lVert \varphi \rVert_{\mathrm{op}}$이다.
4. (대칭인 경우와 최솟값) (3)의 가정에 더해 모든 $x, y \in H$에서 $a(y, x) = \overline{a(x, y)}$이고 실수 $a(x, x)$가 $c\, \lVert x \rVert^2$ 이상이라 하자. $x \in H$에 대하여
   $$
   Q(x) = \tfrac{1}{2}\, a(x, x) - \operatorname{Re} \varphi(x)
   $$
   로 두면 모든 $x \in H$에서 $Q(x) \ge Q(u) + \frac{c}{2} \lVert x - u \rVert^2$이다. 따라서 (3)의 $u$는 $Q$의 값을 가장 작게 하는 하나뿐인 벡터이다.
:::

:::english
The convention on scalars $\mathbb{K}$ is as in the entry on normed spaces, and $H$ is a Hilbert space over $\mathbb{K}$. $\mathscr{L}(H)$ and $\mathscr{L}(H, \mathbb{K})$ are as in the entry on the space of bounded operators, and $\lVert \cdot \rVert_{\mathrm{op}}$ is as in the entry on bounded operators and the operator norm.

**Sesquilinear forms.** A function $a : H \times H \to \mathbb{K}$ is a **sesquilinear form** on $H$ exactly when, for all $x, x', y, y' \in H$ and $\alpha \in \mathbb{K}$,
$$
\begin{aligned}
a(\alpha x + x', y) &= \alpha\, a(x, y) + a(x', y), \\
a(x, \alpha y + y') &= \overline{\alpha}\, a(x, y) + a(x, y').
\end{aligned}
$$
Like an inner product, it is linear in the first slot and conjugate-linear in the second. If $\mathbb{K} = \mathbb{R}$, this means that it is linear in each slot. We do not require that the value be unchanged when the two slots are exchanged.

- $a$ is **bounded** if there is a real number $C \ge 0$ with $|a(x, y)| \le C\, \lVert x \rVert\, \lVert y \rVert$ for all $x, y \in H$. We then say that $a$ is bounded with constant $C$.
- $a$ is **coercive** if there is a real number $c > 0$ with $c\, \lVert x \rVert^2 \le |a(x, x)|$ for all $x \in H$. We then say that $a$ is coercive with constant $c$.

The following hold. Here $a$ is a sesquilinear form on $H$.

1. (The operator determined by a form) If $a$ is bounded with constant $C$, then there is exactly one function $B : H \to H$ with
   $$
   a(x, y) = \langle x, By \rangle
   $$
   for all $x, y \in H$. We have $B \in \mathscr{L}(H)$ and $\lVert B \rVert_{\mathrm{op}} \le C$. Conversely, if $B \in \mathscr{L}(H)$, then the function sending $(x, y)$ to $\langle x, By \rangle$ is a sesquilinear form bounded with constant $\lVert B \rVert_{\mathrm{op}}$.
2. (The operator of a coercive form) If $a$ is bounded and coercive with constant $c$, then the operator $B$ of (1) is bounded below with constant $c$ and is a bijection. Its inverse is a bounded operator with $\lVert B^{-1} \rVert_{\mathrm{op}} \le c^{-1}$.
3. (Lax–Milgram theorem) Let $a$ be bounded and coercive with constant $c$. If $\varphi \in \mathscr{L}(H, \mathbb{K})$, then there is exactly one $u \in H$ with
   $$
   a(x, u) = \varphi(x)
   $$
   for all $x \in H$, and $\lVert u \rVert \le c^{-1} \lVert \varphi \rVert_{\mathrm{op}}$.
4. (The symmetric case and minimization) In addition to the assumptions of (3), suppose that $a(y, x) = \overline{a(x, y)}$ for all $x, y \in H$ and that the real number $a(x, x)$ is at least $c\, \lVert x \rVert^2$. For $x \in H$ put
   $$
   Q(x) = \tfrac{1}{2}\, a(x, x) - \operatorname{Re} \varphi(x).
   $$
   Then $Q(x) \ge Q(u) + \frac{c}{2} \lVert x - u \rVert^2$ for all $x \in H$. Hence the $u$ of (3) is the only vector minimizing the value of $Q$.
:::

## 직관

리스 표현 정리는 방정식의 해가 있다는 정리로도 읽을 수 있습니다. "모든 $x$에서 $\langle x, u \rangle = \varphi(x)$"라는 무한히 많은 조건을 한꺼번에 만족하는 $u$가 하나 있다는 것입니다. 랙스–밀그램 정리는 내적 자리에 다른 형식 $a$를 넣어도 같은 결론이 남는다고 말합니다. $a$는 대칭이 아니어도 됩니다.

형식에 요구하는 것은 둘입니다. 유계는 $a$가 너무 커지지 않는다는 것이고, 강압적은 $a(x, x)$가 너무 작아지지 않는다는 것입니다. 앞의 것이 있으면 $a$는 작용소 $B$로 옮겨지고, 뒤의 것이 있으면 $B$는 어떤 방향도 납작하게 누르지 않습니다. 누르지 않으면 $B$의 상에 구멍이 없고, 상에 직교하는 방향도 남지 않습니다.

대칭이고 $a(x, x)$가 늘 양의 쪽인 형식에서는 다른 그림도 있습니다. $Q$는 그릇 모양의 이차식이고, 방정식의 해 $u$는 그릇의 바닥입니다.

## 증명

:::idea
$y$를 고정하면 $x$를 $a(x, y)$로 보내는 것은 유계 범함수이므로 리스 표현 정리가 $By$를 준다. 강압적이라는 조건에서 $B$가 아래에서 어림되고, $B$의 상에 직교하는 벡터는 $0$뿐이므로 상이 조밀하다. 두 가지를 합하면 전단사이다.
:::

:::hint
강압적이라는 부등식의 $a(y, y)$를 $\langle y, By \rangle$로 쓰고 코시–슈바르츠 부등식을 써 보라.
:::

:::hint
$z$가 $B$의 상의 모든 벡터와 직교하면 $a(z, z)$는 얼마인가?
:::

:::hint
(4)에서는 $x = u + w$로 두고 $a(x, x)$를 전개하라. 가운데 항에 $a(w, u) = \varphi(w)$를 쓴다.
:::

:::proof
**(1).** $y \in H$를 고정하면 $x$를 $a(x, y)$로 보내는 함수는 선형이고 그 절댓값은 $C \lVert y \rVert\, \lVert x \rVert$ 이하이다. 따라서 유계 범함수이고 노름은 $C \lVert y \rVert$ 이하이다. [[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]의 (2)에 의해 이 범함수를 나타내는 벡터가 정확히 하나 있다. 이 벡터를 $By$라 하면 $a(x, y) = \langle x, By \rangle$이고 $\lVert By \rVert \le C \lVert y \rVert$이다. $B$의 유일성은 $y$마다 나타내는 벡터가 하나뿐이라는 것이다. 모든 $x$에서
$$
\begin{aligned}
&\langle x, B(\alpha y + y') \rangle \\
&\quad = \overline{\alpha}\, a(x, y) + a(x, y') \\
&\quad = \langle x, \alpha By + By' \rangle
\end{aligned}
$$
이므로 $B$는 선형이다. 그러므로 $B \in \mathscr{L}(H)$이고 $\lVert B \rVert_{\mathrm{op}} \le C$이다.

거꾸로 $B \in \mathscr{L}(H)$이면 $\langle x, By \rangle$는 $x$에 대하여 선형이고 $y$에 대하여 켤레선형이며, 코시–슈바르츠 부등식에 의해 $|\langle x, By \rangle| \le \lVert B \rVert_{\mathrm{op}} \lVert x \rVert\, \lVert y \rVert$이다.

**(2).** $y \in H$이면
$$
\begin{aligned}
c\, \lVert y \rVert^2 &\le |a(y, y)| = |\langle y, By \rangle| \\
&\le \lVert y \rVert\, \lVert By \rVert
\end{aligned}
$$
이다. $y \ne 0_H$이면 $\lVert y \rVert$로 나누어, $y = 0_H$이면 당연히 $c\, \lVert y \rVert \le \lVert By \rVert$이다. 곧 $B$는 상수 $c$로 아래에서 어림된다.

$z \in (\operatorname{Ran} B)^\perp$이면 $a(z, z) = \langle z, Bz \rangle = 0$이므로 $c\, \lVert z \rVert^2 \le 0$이고 $z = 0_H$이다. $\operatorname{Ran} B$는 부분공간이므로 자기 자신의 생성이고, [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (5)에 의해 $H$에서 조밀하다. $H$는 바나흐 공간이므로 [[operators-bounded-below|아래에서 어림되는 작용소와 닫힌 상]]의 (4)에 의해 $B$는 전단사이고 $\lVert B^{-1} \rVert_{\mathrm{op}} \le c^{-1}$이다.

**(3).** $w$를 $\varphi$를 나타내는 벡터라 하자. 모든 $x$에서 $a(x, u) = \varphi(x)$라는 것은 모든 $x$에서 $\langle x, Bu \rangle = \langle x, w \rangle$라는 것이고, 이것은 $Bu = w$와 같은 말이다. $B$가 전단사이므로 그런 $u$는 $B^{-1} w$ 하나이다. 또 $\lVert u \rVert \le c^{-1} \lVert w \rVert = c^{-1} \lVert \varphi \rVert_{\mathrm{op}}$이다.

**(4).** $x \in H$이고 $w = x - u$라 하자. $a(u, w) = \overline{a(w, u)}$이므로
$$
\begin{aligned}
&a(x, x) \\
&\quad = a(u, u) + 2 \operatorname{Re} a(w, u) \\
&\qquad + a(w, w) \\
&\quad = a(u, u) + 2 \operatorname{Re} \varphi(w) \\
&\qquad + a(w, w)
\end{aligned}
$$
이다. $\varphi(x) = \varphi(u) + \varphi(w)$이므로 $Q(x) = Q(u) + \frac{1}{2} a(w, w)$이고, $a(w, w) \ge c\, \lVert w \rVert^2$이다. $x \ne u$이면 $Q(x) > Q(u)$이다.
:::

## 예시와 반례

:::example[평면의 대칭이 아닌 형식]
$H = \mathbb{R}^2$이고 $k$가 실수일 때
$$
\begin{aligned}
a(x, y) = {}&x_1y_1 + x_2y_2 \\
&+ k(x_1y_2 - x_2y_1)
\end{aligned}
$$
로 둡시다. $a(x, x) = \lVert x \rVert^2$이므로 상수 $1$로 강압적입니다. $By = (y_1 + ky_2,\ y_2 - ky_1)$이고 $\lVert By \rVert = \sqrt{1 + k^2}\, \lVert y \rVert$입니다. 따라서 $a$는 상수 $\sqrt{1 + k^2}$으로 유계이고, $\lVert B^{-1} \rVert_{\mathrm{op}} = 1/\sqrt{1 + k^2}$은 (2)의 어림 $1$ 이하입니다. $k \ne 0$이면 이 어림은 등호가 아닙니다.
:::

:::example[좌표마다 다른 무게를 주는 형식]
$I$가 집합이고 $m : I \to \mathbb{R}$이 $c \le m(s) \le C$를 만족하는 함수라 합시다($0 < c \le C$). $\ell^2(I)$에서 $a(x, y) = \sum_{s \in I} m(s)\, x(s)\, \overline{y(s)}$는 상수 $C$로 유계이고 상수 $c$로 강압적입니다. $w$가 $\varphi$를 나타내는 벡터이면 (3)의 해는 $u(s) = w(s) / m(s)$입니다. $\lVert u \rVert \le c^{-1} \lVert w \rVert$라는 어림이 좌표마다 보입니다.
:::

:::counterexample[강압적이라는 조건을 양수라는 조건으로 바꾸면]
$\ell^2(\mathbb{N})$에서 $a(x, y) = \sum_{n=1}^{\infty} \frac{1}{n}\, x(n)\, \overline{y(n)}$으로 둡시다. $a$는 상수 $1$로 유계이고 $x \ne 0$이면 $a(x, x) > 0$입니다. 그러나 $a(e_n, e_n) = \frac{1}{n}$이므로 강압적이 아닙니다. $w(n) = \frac{1}{n}$은 $\ell^2(\mathbb{N})$의 원소이고, $\varphi(x) = \langle x, w \rangle$에 대하여 $a(x, u) = \varphi(x)$인 $u$가 있다면 $x = e_n$을 넣어 모든 $n$에서 $u(n) = 1$입니다. 이런 $u$는 $\ell^2(\mathbb{N})$에 없습니다.
:::

## 확인 질문

:::check[$a$가 상수 $C$로 유계이고 상수 $c$로 강압적이면 $c \le C$인가?]
$H \ne \{0_H\}$이면 그렇습니다. 단위벡터 $x$에서 $c \le |a(x, x)| \le C$입니다. $H = \{0_H\}$이면 $a = 0$은 $C = 0$과 모든 $c > 0$에서 두 조건을 만족하므로 그렇지 않습니다. 이때도 정리는 성립하고 $u = 0_H$입니다.
:::

:::check[$H$가 유한차원이고 $a$가 $H$ 위의 반쌍선형 형식이며 $x \ne 0_H$인 모든 $x$에서 $a(x, x) \ne 0$이면, $a$는 강압적인가?]
그렇습니다. $H$가 유한차원이므로 $B$를 정하는 데 쓰인 범함수와 $B$는 모두 유계이고, $a(x, x) = \langle x, Bx \rangle$는 $x$에 대하여 연속입니다. $H \ne \{0_H\}$이면 단위벡터 전체의 집합은 콤팩트이고 공집합이 아니므로 $|a(x, x)|$는 그 위에서 최솟값 $c$를 갖습니다. 가정에 의해 $c > 0$이고, $x$를 정규화하면 $c\, \lVert x \rVert^2 \le |a(x, x)|$입니다. 무한차원에서는 반례에서 보았듯이 이 논법이 되지 않습니다.
:::
