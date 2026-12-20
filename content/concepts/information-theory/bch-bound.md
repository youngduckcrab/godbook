---
title: BCH 한계
title_en: BCH Bound
aliases: [BCH 한계, 연속한 근과 최소 거리, BCH bound, consecutive roots bound]
kind: theorem
proof: full
field: information-theory
msc: ["94B15", "94B65"]
level: undergrad
summary: 위수가 n 인 원소 ω 의 연속한 거듭제곱 ω^b, …, ω^{b+δ−2} 이 모두 단어의 다항식의 근이면, 그 단어가 0 이 아닌 한 해밍 무게가 δ 이상이라는 것을 보인다. 증명은 0 이 아닌 좌표가 δ − 1 개 이하라면 방데르몽드 행렬에 열마다 0 이 아닌 수를 곱한 행렬이 영이 아닌 벡터를 0 으로 보내게 되어 모순이라는 것이고, 행렬식을 쓰지 않는다. 생성 다항식이 그 근을 갖는 순환 부호가 영부호가 아니면 최소 거리가 δ 이상이다.
requires: [set, function, injective-surjective-bijective, ring, field, ring-homomorphism, integral-domain, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, evaluation-homomorphism, order-of-a-finite-field, element-of-order-n-in-extension-of-finite-field, matrix-over-a-ring, matrix-product-over-a-ring, invertibility-of-vandermonde-matrix, vector-space-over-a-field, hamming-weight, block-code-and-minimum-distance, linear-code, minimum-distance-of-linear-code, information-set, minimum-distance-from-columns-of-parity-check-matrix, cyclic-shift-and-cyclic-code, vectors-as-residues-mod-xn-minus-one, generator-polynomial-of-cyclic-code, roots-of-cyclic-code, dimension-of-cyclic-code, cyclic-code-examples, integers-modulo-n, finite-integral-domain-is-a-field]
sources:
  - ref: judson-abstract-algebra
    loc: "22장 Finite Fields, 22.2절 Polynomial Codes 의 Lemma 22.20, p.286, Theorem 22.21 과 그 증명, pp.286–287; 같은 절 BCH Codes 소절의 정의 문단, p.287; 22.2절 Example 22.17, p.284"
    checked: original
    note: "출처 Theorem 22.21 은 C = ⟨g(t)⟩ 가 R_n 의 (이진) 순환 부호이고 ω 가 'primitive nth root of unity over Z2' 일 때 'If s consecutive powers of ω are roots of g(x), then the minimum distance of C is at least s + 1' 이라고 진술한다. 출처의 증명은 근을 g(ω^r) = ⋯ = g(ω^{r+s−1}) = 0 으로 놓는다(r 의 범위는 적지 않는다). 이 항목의 (2)는 이것을 아무 유한체 F 와 확대 ι : F → E 로, 연속한 거듭제곱을 ω^b, …, ω^{b+δ−2}(b ≥ 0)로 쓴 것이고 s = δ − 1, r = b 이다. 출처는 C = {0} 인 경우를 따로 말하지 않는다. 이 항목은 (1)을 영이 아닌 단어마다의 무게로 진술하고, (2)는 C ≠ {0} 일 때만 최소 거리를 말하며, (3)은 δ ≥ n + 1 이면 C = {0} 이라는 것이다. 출처의 증명은 0 이 아닌 계수가 s 개 이하인 f(x) = a_{i0}x^{i0} + ⋯ + a_{i(s−1)}x^{i(s−1)} 을 잡아, (ω^{ik})^{r+j} 를 성분으로 하는 s × s 행렬의 행렬식이 Lemma 22.20(방데르몽드 행렬식)과 행렬식의 성질로 0 이 아니라고 하고 그 계산은 '(Exercise)' 로 미룬다. 이 항목의 증명은 행렬식 대신 방데르몽드 행렬의 열마다 0 이 아닌 수를 곱하고 행을 늘인 행렬의 열이 일차독립이라는 사실(invertibility-of-vandermonde-matrix (5))을 쓴다. 출처의 첫 연립방정식 둘째 줄은 a_{i1}(ω^{r+1})^{i2} 로, 둘째 연립방정식의 마지막 미지수는 x_{n−1} 로 적혀 있는데(p.287), 앞뒤로 보아 각각 지수 i1 과 미지수 x_{s−1} 이다. 같은 절의 BCH 부호 정의 문단(p.287)은 'By Theorem 22.21, the minimum distance of C is at least d' 라고 이 정리를 쓴다. 예시 '길이 7인 이진 순환 부호'의 순환 부호는 Example 22.17(p.284)에서 1 + t + t³ 이 생성하는 (7, 4)-block code 와 같은 부호이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$F$와 $E$는 [[order-of-a-finite-field|유한체]]이고 $\iota : F \to E$는 $\iota(1) = 1$인 단사인 [[ring-homomorphism|환 준동형]]이며($E = F$, $\iota$가 항등함수인 경우도 허락한다), $n$은 자연수이고 $\omega$는 $E$의 위수가 $n$인 원소([[element-of-order-n-in-extension-of-finite-field|유한체의 확대에서 위수가 n인 원소]])라 하자. $b$는 $0$ 이상인 정수이고 $\delta$는 $\delta \ge 2$인 정수이다. 계수를 옮긴 다항식 $f^{\iota}$와 대입한 값은 [[evaluation-homomorphism|대입 준동형]]의 것이고, $\operatorname{pol}$은 [[vectors-as-residues-mod-xn-minus-one|단어와 Xⁿ − 1 로 나눈 나머지의 대응]]의 것이며, 해밍 무게 $\operatorname{wt}$는 [[hamming-weight|해밍 무게]]의 것, 최소 거리 $d_{\min}$은 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것이다. 순환 부호와 생성 다항식은 [[generator-polynomial-of-cyclic-code|순환 부호의 생성 다항식]]의 것이다.

1. (연속한 근을 갖는 단어) $x \in F^n$이고 $x \ne 0$이며, $b \le i \le b + \delta - 2$인 모든 정수 $i$에서 $\operatorname{pol}(x)^{\iota}(\omega^i) = 0$이라 하자. 그러면 $\operatorname{wt}(x) \ge \delta$이다.
2. (순환 부호의 최소 거리) $C$가 $F$ 위의 길이 $n$인 순환 부호이고 그 생성 다항식 $g$가 $b \le i \le b + \delta - 2$인 모든 정수 $i$에서 $g^{\iota}(\omega^i) = 0$을 만족한다고 하자. 그러면 $C$의 $0$이 아닌 모든 부호어 $c$에서 $\operatorname{wt}(c) \ge \delta$이다. 특히 $C \ne \{0\}$이면 $\delta \le n$이고 $d_{\min}(C) \ge \delta$이다.
3. (설계한 값이 길이보다 크면) (2)의 가정 아래 $\delta \ge n + 1$이면 $C = \{0\}$이다.
:::

:::english
Let $F$ and $E$ be finite fields, $\iota : F \to E$ an injective ring homomorphism with $\iota(1) = 1$ (possibly $E = F$ and $\iota$ the identity), $n$ a natural number, $\omega$ an element of order $n$ of $E$, $b \ge 0$ an integer and $\delta \ge 2$ an integer. $f^{\iota}$, values, $\operatorname{pol}$, $\operatorname{wt}$, $d_{\min}$, cyclic codes and generator polynomials are those of the cited entries.

1. (Words with consecutive roots) If $x \in F^n$, $x \ne 0$, and $\operatorname{pol}(x)^{\iota}(\omega^i) = 0$ for every integer $i$ with $b \le i \le b + \delta - 2$, then $\operatorname{wt}(x) \ge \delta$.
2. (Minimum distance of cyclic codes) Let $C$ be a cyclic code of length $n$ over $F$ whose generator polynomial $g$ satisfies $g^{\iota}(\omega^i) = 0$ for every integer $i$ with $b \le i \le b + \delta - 2$. Then every nonzero codeword $c$ of $C$ has $\operatorname{wt}(c) \ge \delta$. In particular, if $C \ne \{0\}$ then $\delta \le n$ and $d_{\min}(C) \ge \delta$.
3. (When the designed value exceeds the length) Under the hypotheses of (2), if $\delta \ge n + 1$ then $C = \{0\}$.
:::

## 직관

단어 $x$의 다항식에 $\gamma$를 넣은 값은 $\sum_k \iota(x_k)\gamma^{k-1}$이므로([[roots-of-cyclic-code|근으로 정한 순환 부호]]의 (2)의 (i)), "$\omega^b, \dots, \omega^{b+\delta-2}$가 모두 근"이라는 것은 $x$의 좌표에 관한 일차방정식 $\delta - 1$개입니다. $x$의 $0$이 아닌 좌표가 $w$개뿐이면 이 방정식들은 그 $w$개의 미지수에 관한 연립방정식이 되고, 그 계수 행렬은 서로 다른 $\beta_i = \omega^{s(i) - 1}$에 대한 방데르몽드 행렬의 열마다 $\beta_i^b$를 곱한 모양입니다. 방정식이 미지수보다 적지 않으면($\delta - 1 \ge w$) 이런 행렬의 열은 일차독립이어서 해가 $0$뿐입니다. 그런데 그 $w$개의 좌표는 $0$이 아니라고 했으니 어긋납니다. 그래서 $0$이 아닌 좌표는 $\delta$개 이상이어야 합니다.

근이 **연속한** 거듭제곱이라는 것이 이 행렬을 방데르몽드 모양으로 만듭니다. 지수 $b, b + 1, \dots, b + \delta - 2$에서 $(\omega^{b+j-1})^{s-1} = \beta^b \beta^{j-1}$이 되어 $j$번째 행이 $\beta$의 $j - 1$제곱이 되기 때문입니다. 연속하지 않은 거듭제곱이면 이 모양이 깨지고, 아래 반례처럼 근의 개수만큼의 무게를 보장하지 못합니다.

$b$가 달라도 행렬에 곱하는 $\beta_i^b$만 다릅니다. 이 정리는 최소 거리를 아래에서 누를 뿐이고, 실제 최소 거리는 $\delta$보다 클 수 있습니다.

## 증명

:::idea
무게 $w$가 $\delta - 1$ 이하인 영이 아닌 단어가 있다면, 근의 조건 $\delta - 1$개를 행렬로 쓴 것이 그 단어의 $0$이 아닌 좌표 $w$개에 관한 연립방정식이 되고, 그 계수 행렬은 열마다 $0$이 아닌 수를 곱하고 행을 늘인 방데르몽드 행렬이다. 그 열이 일차독립이어서 좌표가 모두 $0$이어야 하므로 모순이다.
:::

:::hint[1]
$t = \delta - 1$이라 하고 $(j, l)$ 성분이 $(\omega^{b+j-1})^{l-1}$인 $t \times n$ 행렬 $H$를 $E$ 위에서 잡는다. $y_l = \iota(x_l)$인 $y \in E^n$에서 $Hy$의 $j$번째 성분은 $\operatorname{pol}(x)^{\iota}(\omega^{b+j-1})$이다.
:::

:::hint[2]
$x$의 $0$이 아닌 좌표의 번호를 순증가 함수 $s$로 늘어놓으면 $Hy$는 $s$가 고른 열의 일차결합이고, $s(i)$번째 열의 $j$번째 성분은 $\beta_i^{\,b}\beta_i^{\,j-1}$이다($\beta_i = \omega^{s(i)-1}$).
:::

:::proof
[[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]을 "거듭제곱 항목", [[minimum-distance-from-columns-of-parity-check-matrix|검사 행렬의 열과 최소 거리]]를 "열 항목", [[invertibility-of-vandermonde-matrix|방데르몽드 행렬의 가역성]]을 "방데르몽드 항목"으로 줄여 부르고 그 번호로 인용한다.

**(1).** $w = \operatorname{wt}(x)$라 하자. $x \ne 0$이므로 [[hamming-weight|해밍 무게]]의 (2)에 의해 $w \ge 1$이다. $w \le \delta - 1$이라 가정하고 모순을 끌어낸다. $t = \delta - 1$이라 하면 $t$는 자연수이고 $w \le t$이다.

*좌표의 번호.* 해밍 무게의 정의에 의해 $J = \{l \in \{1, \dots, n\} : x_l \ne 0\}$은 원소를 $w$개 갖는다. [[information-set|정보 자리]]의 (1)의 (i)에 의해 순증가인 $s : \{1, \dots, w\} \to \{1, \dots, n\}$가 있어 $J = \{s(1), \dots, s(w)\}$이다. $i \in \{1, \dots, w\}$마다
$$
\begin{gathered}
a_i = \iota(x_{s(i)}), \qquad \beta_i = \omega^{s(i)-1}, \\
\gamma_i = \beta_i^{\,b}
\end{gathered}
$$
로 둔다. $x_{s(i)} \ne 0$이고 $\iota$가 단사이며 $\iota(0) = 0$이므로 $a_i \ne 0$이다. $\omega \ne 0$이고 체는 [[integral-domain|정역]]이므로 거듭제곱 항목의 (7)에 의해 $\beta_i \ne 0$, $\gamma_i \ne 0$이다. $s$가 단사이므로 $i \ne i'$이면 $0 \le s(i) - 1$, $s(i') - 1 \le n - 1$은 서로 다르고, [[element-of-order-n-in-extension-of-finite-field|위수 항목]]의 (2)의 (i)에 의해 $\beta_i \ne \beta_{i'}$이다.

*근의 조건을 행렬로.* $H \in M_{t \times n}(E)$를 $(j, l)$ 성분이 $(\omega^{b+j-1})^{l-1}$인 행렬로 두고([[matrix-over-a-ring|환 위의 행렬]]), $y \in E^n$을 $y_l = \iota(x_l)$로 둔다. $j \in \{1, \dots, t\}$이면 $b \le b + j - 1 \le b + \delta - 2$이므로, [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 곱의 정의와 [[roots-of-cyclic-code|근으로 정한 순환 부호]]의 (2)의 (i)에 의해
$$
\begin{aligned}
(Hy)_j &= \sum_{l=1}^{n} \iota(x_l)\,(\omega^{b+j-1})^{l-1} \\
&= \operatorname{pol}(x)^{\iota}(\omega^{b+j-1}) = 0
\end{aligned}
$$
이다. 곧 $Hy = 0$이다.

*열로 본 곱.* $l \notin J$이면 $x_l = 0$이므로 $y_l = 0$이고, $y_{s(i)} = a_i$이다. 따라서 $y$는 열 항목의 (1)의 (ii)를 체 $E$, 행렬 $H$, $s$, $a = (a_1, \dots, a_w) \in E^w$에 쓴 하나뿐인 원소이고(열 항목은 유한체 위의 행렬에 관한 것이며 $E$는 유한체이다),
$$
0 = Hy = \sum_{i=1}^{w} a_i\, \mathbf{h}_{s(i)}
$$
이다. 여기서 $\mathbf{h}_l$은 $H$의 $l$번째 열이다. $\mathbf{h}_{s(i)}$의 $j$번째 성분은, 지수가 모두 $0$ 이상이므로 거듭제곱 항목의 (6)의 (ii), (iii)에 의해
$$
\begin{aligned}
&(\omega^{b+j-1})^{s(i)-1} \\
&\quad= \omega^{(s(i)-1)b + (s(i)-1)(j-1)} = \gamma_i\, \beta_i^{\,j-1}
\end{aligned}
$$
이다.

*방데르몽드.* $(j, i)$ 성분이 $\gamma_i \beta_i^{\,j-1}$인 $t \times w$ 행렬을 $N$이라 하면 $N$의 $i$번째 열은 $\mathbf{h}_{s(i)}$이므로, 환 위의 행렬의 곱과 전치의 (1)에 의해 $Na = \sum_{i=1}^{w} a_i \mathbf{h}_{s(i)} = 0$이다. $\beta_1, \dots, \beta_w$는 서로 다르고 $\gamma_1, \dots, \gamma_w$는 모두 $0$이 아니며 $t \ge w$이므로, 방데르몽드 항목의 (5)(그 항목의 $s$를 $w$로 바꿔 쓴 것)에 의해 $a = 0$이다. 그런데 $w \ge 1$이고 $a_1 \ne 0$이므로 모순이다. 따라서 $w \ge \delta$이다.

**(2).** $c \in C$이고 $c \ne 0$이라 하자. [[generator-polynomial-of-cyclic-code|순환 부호의 생성 다항식]]의 (2)의 (ii)에 의해 $g \mid \operatorname{pol}(c)$이므로 $\operatorname{pol}(c) = gu$인 $u \in F[X]$가 있다. [[evaluation-homomorphism|대입 준동형]]의 (6)에 의해 $f$에 $f^{\iota}(\omega^i)$를 대응시키는 함수는 환 준동형이므로 $b \le i \le b + \delta - 2$에서 $\operatorname{pol}(c)^{\iota}(\omega^i) = g^{\iota}(\omega^i)\,u^{\iota}(\omega^i) = 0$이다. (1)에 의해 $\operatorname{wt}(c) \ge \delta$이다.

$C \ne \{0\}$이면 $0$이 아닌 $c \in C$가 있고, 해밍 무게의 (2)에 의해 $\delta \le \operatorname{wt}(c) \le n$이다. 또 [[linear-code|선형 부호]]의 (1)의 (iv)에 의해 $C$의 차원은 $1$ 이상이어서 $d_{\min}(C)$가 정해지고, [[minimum-distance-of-linear-code|선형 부호의 최소 거리]]의 (2)의 (i)에 의해 $d_{\min}(C) \ge \delta$이다.

**(3).** $C \ne \{0\}$이면 (2)에 의해 $\delta \le n$이어야 하므로, $\delta \ge n + 1$이면 $C = \{0\}$이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[원소가 다섯인 체 위의 길이 4인 순환 부호]
$F = E = \mathbb{Z}_5$, $\iota$는 항등함수이고 $\omega = 2$(위수 $4$)라 합시다. [[roots-of-cyclic-code|근으로 정한 순환 부호]]의 (3)을 $A = \{0, 1\}$에 쓰면 $g = (X - 1)(X - 2) = X^2 + 2X + 2$이고, $g$는 $\omega^0 = 1$, $\omega^1 = 2$를 근으로 가집니다. $b = 0$, $\delta = 3$에 (2)를 쓰면, $g$가 생성하는 길이 $4$인 순환 부호 $C$의 $0$이 아닌 부호어는 모두 해밍 무게가 $3$ 이상입니다. $C$의 차원은 $4 - 2 = 2$이고 부호어가 $25$개입니다([[dimension-of-cyclic-code|순환 부호의 차원]]의 (3)). 부호어 $0113$은 $1 + 1 + 3 = 5 = 0$, $2 + 4 + 3 \cdot 8 = 30 = 0$이므로 $C$에 들고 무게가 $3$이어서, 이 경우 $d_{\min}(C) = 3$으로 한계가 그대로 이뤄집니다.
:::

:::example[길이 7인 이진 순환 부호]
[[roots-of-cyclic-code|근으로 정한 순환 부호]]의 (4)에 의해 $\mathbb{Z}_2$를 넓힌 유한체에 $m_\omega = X^3 + X + 1$인 위수가 $7$인 원소 $\omega$가 있고, 같은 항목의 (4)의 (ii)에 의해 $X^3 + X + 1$은 $\omega$와 $\omega^2$를 근으로 가집니다. $b = 1$, $\delta = 3$에 (2)를 쓰면 $X^3 + X + 1$이 생성하는 길이 $7$인 이진 순환 부호의 최소 거리는 $3$ 이상입니다. [[cyclic-code-examples|순환 부호의 예]]의 (2)의 (iii)에 의해 실제로 $3$입니다. 근 $\omega^4$도 있지만 $\omega^0 = 1$과 $\omega^3$은 근이 아니어서($m_{\omega^0} = X + 1$, $m_{\omega^3} \ne m_\omega$이고 같은 항목의 (1)의 (iii)) 지수 $0$부터 $6$ 사이에서 연속한 근은 $\omega, \omega^2$ 둘뿐입니다.
:::

:::counterexample[연속하지 않은 두 근으로는 무게 3을 보장하지 못한다]
첫째 예시의 $\mathbb{Z}_5$, $\omega = 2$에서 $A = \{0, 2\}$로 근을 $\omega^0 = 1$과 $\omega^2 = 4$로 잡으면 $g = (X - 1)(X - 4) = X^2 - 1$입니다. 단어 $x = 1040$은 $\operatorname{pol}(x) = 1 + 4X^2 = 1 - X^2$이어서 $1$과 $4$에서 값이 $1 - 1 = 0$, $1 - 16 = -15 = 0$이므로 $g$가 생성하는 순환 부호에 들지만, 해밍 무게는 $2$입니다. 근은 둘이지만 지수 $0$, $2$가 연속하지 않아 (1)의 가정을 만족하는 $b$, $\delta$는 $\delta = 2$까지뿐이고, (1)은 무게 $2$ 이상만 보장합니다.
:::

## 확인 질문

:::check[$\delta = 2$이면 (1)은 무엇을 말하는가?]
근의 조건은 $i = b$ 하나이고, $\operatorname{pol}(x)^{\iota}(\omega^b) = 0$인 영이 아닌 단어는 무게가 $2$ 이상이라는 것이다. 무게가 $1$인 단어 $x$는 $\operatorname{pol}(x) = aX^{k-1}$($a \ne 0$)이고 그 값 $\iota(a)(\omega^b)^{k-1}$은 $0$이 아니므로 직접 보아도 맞다.
:::

:::check[(2)에서 $C = \{0\}$인 경우를 따로 다루는 까닭은?]
영부호에는 $0$이 아닌 부호어가 없어서 첫 문장은 저절로 참이지만, 원소가 하나뿐이라 최소 거리가 정해지지 않는다([[block-code-and-minimum-distance|블록 부호와 최소 거리]]). 그래서 최소 거리에 관한 문장은 $C \ne \{0\}$일 때만 말한다. (3)처럼 $\delta$가 $n$보다 크면 가정을 만족하는 순환 부호는 영부호뿐이다.
:::
