---
title: 위너 보조정리
title_en: "Wiener's Lemma"
aliases: [위너 보조정리, 위너 정리, 위너–레비 정리, 절대수렴하는 삼각급수의 역수, "Wiener's lemma", "Wiener's theorem on absolutely convergent Fourier series", "Wiener–Lévy theorem"]
kind: theorem
field: functional-analysis
msc: ["42A20", "46J10"]
level: grad
summary: 절대수렴하는 삼각급수의 합이 0 을 값으로 갖지 않으면 그 역수도 절대수렴하는 삼각급수의 합이라는 정리. 계수에 합성곱을 준 바나흐 대수의 곱셈적 범함수가 단위원의 점에서 값을 읽는 것뿐임을 보여 증명하고, 역수 대신 정칙함수를 합성해도 같은 결론을 얻는다. 아무 가정도 더하지 않는다.
requires: [character-of-a-commutative-banach-algebra, gelfand-transform, banach-algebra, spectral-radius-in-a-banach-algebra, holomorphic-functional-calculus, cycle-around-a-compact-set, complex-derivative, normed-space, lp-space-on-a-set, finitely-supported-and-null-functions, absolutely-summable-scalar-function, absolutely-convergent-trigonometric-series, fourier-coefficients, complex-exponential-is-onto, addition-law-of-complex-exponential, homeomorphism]
proof: full
sources:
  - ref: thill-normed-star-algebras
    loc: "(14.11) (p.45), (14.23) (pp.47–48), (14.24) (p.48)"
    checked: original
    note: "(14.23)은 (1)의 곱셈적 범함수의 계산, (14.24)는 (4)의 역수가 있다는 부분이다. 출처도 이 대수의 곱셈적 범함수를 모두 구해서 증명한다. 출처는 점마다의 값이 곱을 보존한다는 것을 급수의 곱으로 보이고, 이 항목은 한 점의 함수들에서 확인한 뒤 연속으로 넓힌다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\ell^1(\mathbb{Z})$와 그 노름, 한 점의 함수 $e_k$는 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 것이고 스칼라는 복소수이다. 합성곱 $\ast$을 곱, $e_0$을 단위원으로 하여 $\ell^1(\mathbb{Z})$는 가환 바나흐 대수이다([[banach-algebra|바나흐 대수]]의 (4)의 (iv)). 곱셈적 범함수의 공간 $\operatorname{Mult}$는 [[character-of-a-commutative-banach-algebra|곱셈적 범함수]], 스펙트럼 반지름은 [[spectral-radius-in-a-banach-algebra|바나흐 대수의 스펙트럼 반지름]], 절대합가능한 함수의 합은 [[absolutely-summable-scalar-function|절대합가능한 스칼라값 함수]]의 것이다. 정칙함수 $F$에 대수의 원소를 대입한 $F(a)$는 [[holomorphic-functional-calculus|정칙 함수 계산]]의 것이다.

$\mathbb{T} = \{z \in \mathbb{C} : |z| = 1\}$로 쓴다. $a \in \ell^1(\mathbb{Z})$와 $z \in \mathbb{T}$에 대하여
$$
f_a(z) = \sum_{k \in \mathbb{Z}} a(k)\, z^k
$$
로 둔다. $|a(k)z^k| = |a(k)|$이므로 오른쪽은 절대합가능한 함수의 합이다. 다음이 성립한다.

1. (곱셈적 범함수) $z \in \mathbb{T}$마다 $\chi_z(a) = f_a(z)$는 $\ell^1(\mathbb{Z})$의 곱셈적 범함수이고, $z$를 $\chi_z$로 보내는 함수는 $\mathbb{T}$에서 $\operatorname{Mult}(\ell^1(\mathbb{Z}))$로 가는 위상동형사상이다. 따라서 모든 $a \in \ell^1(\mathbb{Z})$에서 $f_a$는 연속이고
   $$
   \begin{aligned}
   &\operatorname{Sp}_{\ell^1(\mathbb{Z})}(a) \\
   &\quad = \{f_a(z) : z \in \mathbb{T}\}, \\
   &\operatorname{spr}(a) \\
   &\quad = \max\{|f_a(z)| : z \in \mathbb{T}\}
   \end{aligned}
   $$
   이다.
2. (계수는 함수로 정해진다) $a, b \in \ell^1(\mathbb{Z})$이고 모든 $z \in \mathbb{T}$에서 $f_a(z) = f_b(z)$이면 $a = b$이다.
3. (**위너 보조정리**) $a \in \ell^1(\mathbb{Z})$이고 모든 $z \in \mathbb{T}$에서 $f_a(z) \ne 0$이면, 모든 $z \in \mathbb{T}$에서
   $$
   f_b(z) = \frac{1}{f_a(z)}
   $$
   인 $b \in \ell^1(\mathbb{Z})$가 정확히 하나 있다. $b$는 $a$의 역이다.
4. (삼각급수의 꼴) $(c_n)_{n \in \mathbb{Z}}$가 정수로 번호가 붙은 복소수열이고 자연수 $k$에서의 값이 $|c_k| + |c_{-k}|$인 급수가 수렴한다고 하자. 그 삼각급수의 합을 $g : \mathbb{R} \to \mathbb{C}$라 하고, 모든 실수 $x$에서 $g(x) \ne 0$이라 하자. 그러면 같은 조건을 만족하는 복소수열 $(d_n)_{n \in \mathbb{Z}}$로서 삼각급수의 합이 모든 실수 $x$에서 $1/g(x)$인 것이 정확히 하나 있다.
5. (**위너–레비 정리**) $a \in \ell^1(\mathbb{Z})$이고 $U$가 모든 $f_a(z)$($z \in \mathbb{T}$)를 원소로 갖는 $\mathbb{C}$의 열린집합이며 $F : U \to \mathbb{C}$가 정칙이라 하자. 모든 $z \in \mathbb{T}$에서 $f_b(z) = F(f_a(z))$인 $b \in \ell^1(\mathbb{Z})$가 정확히 하나 있고, 그것은 $F(a)$이다.
:::

:::english
The space $\ell^1(\mathbb{Z})$, its norm and the functions $e_k$ are as in the entry on $\ell^p$ spaces over a set; the scalars are complex. With convolution $\ast$ as product and $e_0$ as unit, $\ell^1(\mathbb{Z})$ is a commutative Banach algebra. The space of characters $\operatorname{Mult}$, spectral radii, sums of absolutely summable functions and the element $F(a)$ of the holomorphic functional calculus are as in the entries cited.

Write $\mathbb{T} = \{z \in \mathbb{C} : |z| = 1\}$. For $a \in \ell^1(\mathbb{Z})$ and $z \in \mathbb{T}$ put $f_a(z) = \sum_{k \in \mathbb{Z}} a(k) z^k$, the sum of an absolutely summable function.

1. (Characters) For each $z \in \mathbb{T}$, $\chi_z(a) = f_a(z)$ is a character of $\ell^1(\mathbb{Z})$, and $z \to \chi_z$ is a homeomorphism from $\mathbb{T}$ onto $\operatorname{Mult}(\ell^1(\mathbb{Z}))$. Hence for every $a \in \ell^1(\mathbb{Z})$ the function $f_a$ is continuous, $\operatorname{Sp}_{\ell^1(\mathbb{Z})}(a) = \{f_a(z) : z \in \mathbb{T}\}$ and $\operatorname{spr}(a) = \max\{|f_a(z)| : z \in \mathbb{T}\}$.
2. (The function determines the coefficients) If $a, b \in \ell^1(\mathbb{Z})$ and $f_a(z) = f_b(z)$ for all $z \in \mathbb{T}$, then $a = b$.
3. (Wiener's lemma) If $a \in \ell^1(\mathbb{Z})$ and $f_a(z) \ne 0$ for all $z \in \mathbb{T}$, there is exactly one $b \in \ell^1(\mathbb{Z})$ with $f_b(z) = 1/f_a(z)$ for all $z \in \mathbb{T}$. It is the inverse of $a$.
4. (In terms of trigonometric series) Let $(c_n)_{n \in \mathbb{Z}}$ be a family of complex numbers such that the series with terms $|c_k| + |c_{-k}|$, $k \in \mathbb{N}$, converges. Let $g : \mathbb{R} \to \mathbb{C}$ be the sum of its trigonometric series and suppose $g(x) \ne 0$ for all real $x$. Then there is exactly one family $(d_n)_{n \in \mathbb{Z}}$ satisfying the same condition whose trigonometric series has the sum $1/g(x)$ for every real $x$.
5. (Wiener–Lévy theorem) Let $a \in \ell^1(\mathbb{Z})$, let $U \subseteq \mathbb{C}$ be open and contain all $f_a(z)$ with $z \in \mathbb{T}$, and let $F : U \to \mathbb{C}$ be holomorphic. There is exactly one $b \in \ell^1(\mathbb{Z})$ with $f_b(z) = F(f_a(z))$ for all $z \in \mathbb{T}$, namely $F(a)$.
:::

## 직관

함수 $g$가 연속이고 $0$을 값으로 갖지 않으면 $1/g$도 연속입니다. 그러나 계수의 절댓값의 합이 유한하다는 것은 연속보다 강한 성질이고, $1/g$의 계수는 $g$의 계수로 간단히 적히지 않습니다. 직접 계산으로는 $1/g$의 계수들이 충분히 빨리 작아지는지 알기 어렵습니다.

계수의 수열을 대수의 원소로 보면 물음이 바뀝니다. 함수의 곱은 계수의 합성곱이므로, $1/g$의 계수가 $\ell^1(\mathbb{Z})$에 있는지는 $g$의 계수가 $\ell^1(\mathbb{Z})$에서 가역인지와 같은 물음입니다. 가역인지는 곱셈적 범함수의 값만 보면 알 수 있고, 이 대수에서 곱셈적 범함수는 단위원의 점에서 값을 읽는 것뿐입니다. 그래서 $0$을 값으로 갖지 않는다는 조건만 남습니다.

곱셈적 범함수가 단위원 밖의 점을 쓰지 못하는 까닭은 $e_1$과 그 역 $e_{-1}$의 노름이 둘 다 $1$이기 때문입니다. 값 $z$와 $z^{-1}$의 절댓값이 모두 $1$ 이하이면 $|z| = 1$입니다.

## 증명

:::idea
$e_1$과 그 역이 $\ell^1(\mathbb{Z})$를 생성하므로 곱셈적 범함수는 $e_1$에서의 값 $z$로 정해지고 $|z| = 1$이다. 거꾸로 $|z| = 1$이면 $f_a(z)$가 곱셈적 범함수이다. 이제 곱셈적 범함수의 (4)를 읽으면 위너 보조정리이다.
:::

:::hint
$\chi_z(a \ast b) = \chi_z(a)\chi_z(b)$를 먼저 $a = e_k$, $b = e_l$에서 확인하라.
:::

:::hint
겔판트 변환의 (5)를 $e_1$에 쓰라. $(0 \cdot e_0 - e_1)^{-1}$은 무엇인가?
:::

:::hint
(5)에서는 정칙 함수 계산의 (6)의 (i)을 $\theta = \chi_z$에 쓰라.
:::

:::proof
$A = \ell^1(\mathbb{Z})$로 쓴다.

**(1).** $z \in \mathbb{T}$라 하자. [[absolutely-summable-scalar-function|절대합가능한 스칼라값 함수]]의 (2)에 의해 $\chi_z$는 선형이고 $|\chi_z(a)| \le \lVert a \rVert_{\ell^1}$이므로 연속이다. $\chi_z(e_0) = 1$이고
$$
\begin{aligned}
\chi_z(e_k \ast e_l) &= \chi_z(e_{k+l}) \\
&= z^{k+l} = \chi_z(e_k)\chi_z(e_l)
\end{aligned}
$$
이다. 양쪽이 각 변수에 대하여 선형이므로 유한 개의 점 밖에서 $0$인 $a$, $b$에서 $\chi_z(a \ast b) = \chi_z(a)\chi_z(b)$이다. [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수]]의 (4)에 의해 이런 함수는 $A$에서 조밀하고, $\chi_z$와 곱은 연속이므로(바나흐 대수의 (2)의 (i)) 모든 $a, b \in A$에서 같은 등식이 성립한다. 따라서 $\chi_z \in \operatorname{Mult}(A)$이다.

$e_1 \ast e_{-1} = e_0$이므로 $e_1$은 가역원이고 $0 \notin \operatorname{Sp}_A(e_1)$이며 $(0 \cdot e_0 - e_1)^{-1} = -e_{-1}$이다. $k \ge 0$이면 $e_k$는 $e_1$의, $e_{-k}$는 $e_{-1}$의 $k$제곱이므로, $e_1$과 $-e_{-1}$이 생성하는 닫힌 부분대수는 모든 $e_k$를 원소로 갖고 따라서 $A$이다. [[gelfand-transform|겔판트 변환]]의 (5)를 $e_1$에 쓰면 $\chi$를 $\chi(e_1)$로 보내는 함수는 $\operatorname{Mult}(A)$에서 $\operatorname{Sp}_A(e_1)$로 가는 위상동형사상이다.

$\operatorname{Sp}_A(e_1) = \mathbb{T}$임을 보인다. $z \in \mathbb{T}$이면 $z = \chi_z(e_1) \in \operatorname{Sp}_A(e_1)$이다. 거꾸로 $z \in \operatorname{Sp}_A(e_1)$이면 $z = \chi(e_1)$인 $\chi \in \operatorname{Mult}(A)$가 있다. 곱셈적 범함수의 (1)의 (i)에 의해 $|z| \le \lVert e_1 \rVert_{\ell^1} = 1$이고 $|z^{-1}| = |\chi(e_{-1})| \le \lVert e_{-1} \rVert_{\ell^1} = 1$이므로 $|z| = 1$이다. $\chi_z(e_1) = z$이므로 위의 위상동형사상의 역함수는 $z$를 $\chi_z$로 보낸다.

$f_a$는 이 역함수와 $\hat{a}$의 합성이므로 연속이다. 겔판트 변환의 (5)에 의해 $A$는 가분이고, 겔판트 변환의 (1)과 (6)에서 스펙트럼과 스펙트럼 반지름의 식이 나온다.

**(2).** $x$에서의 값이 $f_a(\exp(ix))$인 함수 $g : \mathbb{R} \to \mathbb{C}$를 생각한다. $(a(n))_{n \in \mathbb{Z}}$는 [[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]의 가정을 만족한다. 절대합가능한 스칼라값 함수의 (4)의 (ii)에 의해 대칭 부분합 $\sum_{n=-N}^{N} a(n)\exp(inx)$는 $f_a(\exp(ix))$로 수렴하므로 $g$는 그 삼각급수의 합이다. 절대수렴하는 삼각급수의 (4)에 의해 모든 정수 $n$에서 $a(n) = \hat{g}(n)$이다. 여기서 $\hat{g}(n)$은 $g$의 [[fourier-coefficients|푸리에 계수]]이다. 따라서 $a$는 $f_a$로 정해진다.

**(3).** $0$은 $f_a$의 값이 아니므로 (1)에 의해 $0 \notin \operatorname{Sp}_A(a)$이고 $a$는 가역원이다. $b = a^{-1}$이라 하면 $f_a(z)f_b(z) = \chi_z(a \ast b) = \chi_z(e_0) = 1$이다. 유일성은 (2)이다.

**(4).** $a(n) = c_n$으로 두면 가정에 의해 $a \in A$이고, (2)의 증명에서 본 대로 $g(x) = f_a(\exp(ix))$이다. [[complex-exponential-is-onto|복소 지수함수의 상]]에 의해 $\mathbb{T}$의 모든 점은 $\exp(ix)$ 꼴이므로 $f_a$는 $0$을 값으로 갖지 않는다. (3)의 $b$로 $d_n = b(n)$을 정하면 된다. 조건을 만족하는 $(d_n)$은 $A$의 원소이므로 유일성은 (3)의 것이다.

**(5).** (1)에 의해 $\operatorname{Sp}_A(a) \subseteq U$이므로 $F(a) \in A$가 정해진다. $z \in \mathbb{T}$이면 $\chi_z$는 바나흐 대수 $\mathbb{C}$로 가는 연속인 대수 준동형이므로, 정칙 함수 계산의 (6)의 (i)에 의해 $\chi_z(F(a))$는 대수 $\mathbb{C}$에서 수 $w = \chi_z(a)$를 $F$에 대입한 것이다. 그것은 $\{w\}$를 $U$ 안에서 한 번 감는 $\boldsymbol{\Gamma}$에 대한
$$
\frac{1}{2\pi i}\int_{\boldsymbol{\Gamma}} \frac{F(\zeta)}{\zeta - w}\, d\zeta
$$
이고, [[cycle-around-a-compact-set|콤팩트 집합을 한 번 감는 닫힌 경로열]]의 (3)에 의해 $F(w)$이다. 곧 $f_{F(a)}(z) = F(f_a(z))$이다. 유일성은 (2)이다.
:::

## 예시와 반례

:::example[코사인이 든 분모]
$g(x) = 2 + \cos x$는 계수가 $c_0 = 2$, $c_1 = c_{-1} = \frac{1}{2}$이고 나머지가 $0$인 삼각급수의 합입니다. 값은 $1$ 이상입니다. $r = 2 - \sqrt{3}$이라 하면 $r^2 - 4r + 1 = 0$이고
$$
\frac{1}{2 + \cos x} = \sum_{n \in \mathbb{Z}} \frac{(-r)^{|n|}}{\sqrt{3}}\, \exp(inx)
$$
입니다. 계수의 절댓값의 합은
$$
\frac{1}{\sqrt{3}} \cdot \frac{1 + r}{1 - r} = 1
$$
이어서 유한합니다. 위너 보조정리는 이런 식을 찾지 않고도 합이 유한하다는 것을 알려 줍니다.
:::

:::counterexample[$0$을 값으로 갖는 경우]
$a = e_0 - e_1$이면 $f_a(z) = 1 - z$이고 $f_a(1) = 0$입니다. $z \ne 1$에서 $1/(1 - z)$는 유계가 아니지만, $b \in \ell^1(\mathbb{Z})$이면 $|f_b(z)| \le \lVert b \rVert_{\ell^1}$입니다. 그래서 $z \ne 1$에서만 $f_b(z) = 1/f_a(z)$이기를 요구해도 그런 $b$가 없습니다.
:::

:::counterexample[음의 번호를 쓰지 않는 계수]
$a = e_0 - 2e_1$의 $f_a(z) = 1 - 2z$는 $\mathbb{T}$에서 $0$이 아니므로 $\ell^1(\mathbb{Z})$에 역이 있습니다. $|z| = 1$이면
$$
\begin{aligned}
\frac{1}{1 - 2z} &= -\frac{1}{2z} \cdot \frac{1}{1 - \frac{1}{2z}} \\
&= -\sum_{n=1}^{\infty} 2^{-n} z^{-n}
\end{aligned}
$$
이므로 역은 음의 번호에서만 $0$이 아닙니다. 계수가 번호 $0$ 이상에만 있는 원소들의 닫힌 부분대수에서 $a$는 가역이 아닙니다. 그 대수에는 $z = \frac{1}{2}$에서 값을 읽는 곱셈적 범함수가 있고 거기서 $a$의 값이 $0$입니다.
:::

## 확인 질문

:::check[$a \in \ell^1(\mathbb{Z})$이고 모든 $z \in \mathbb{T}$에서 $f_a(z)$가 양의 실수이면, $f_b(z) = \sqrt{f_a(z)}$인 $b \in \ell^1(\mathbb{Z})$가 있는가?]
있습니다. $U = \{w \in \mathbb{C} : \operatorname{Re} w > 0\}$에는 양의 실수에서 양의 제곱근과 같은 정칙함수 $F(w) = \exp(\frac{1}{2}\operatorname{Log} w)$가 있습니다. (5)에 의해 $b = F(a)$입니다.
:::

:::check[(3)에서 $|f_a(z)| \ge 1$이 모든 $z$에서 성립하면 $b$의 노름도 $1$ 이하인가?]
아닙니다. (1)이 알려 주는 것은 $\operatorname{spr}(b) \le 1$뿐입니다. $b = \frac{1}{\sqrt{5}}(e_0 + e_1 - e_2)$이면 $z = \cos\theta + i\sin\theta$에서 $|f_b(z)| = \frac{1}{\sqrt{5}}|1 - 2i\sin\theta|$이므로 $0 < |f_b(z)| \le 1$입니다. $a = b^{-1}$은 가정을 만족하지만 $\lVert b \rVert_{\ell^1} = \frac{3}{\sqrt{5}} > 1$입니다.
:::
