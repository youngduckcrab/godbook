---
title: 평면곡선의 매끄러운 점과 이산 값매김환
title_en: Nonsingular Points of Plane Curves and Discrete Valuation Rings
aliases: [매끄러운 점의 국소환, 곡선의 점의 국소환, local ring of a smooth point on a plane curve]
kind: theorem
field: algebraic-geometry
msc: ["14H20", "13F30"]
level: undergrad
summary: 기약 다항식 f 가 정하는 평면곡선의 점에서, 그 점의 극대 아이디얼에서의 분수환이 이산 값매김환인 것은 f 의 두 편도함수가 그 점에서 모두 0 은 아닌 것과 같다. 체가 대수적으로 닫혀 있으면 곡선의 환이 데데킨트 정역인 것은 특이점이 없는 것과 같다.
requires: [field, integral-domain, quotient-ring, polynomial-ring-in-several-variables, maximal-and-prime-ideals, ideals-of-a-quotient-ring, divisibility-in-integral-domains, second-and-third-isomorphism-theorems-for-modules, dimension-over-a-field, total-degree-and-homogeneous-polynomials, formal-partial-derivatives, multiplicity-of-a-point-on-a-curve, maximal-condition-on-submodules, ring-of-fractions, ideals-of-a-ring-of-fractions, exactness-of-fractions, module-of-fractions, local-ring, minimal-generators-over-a-local-ring, weak-nullstellensatz-over-an-arbitrary-field, dimension-of-a-hypersurface, discrete-valuation-ring, characterizations-of-discrete-valuation-rings, dedekind-domain]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Around Krull-Akizuki, Lemma 00PD, algebra.tex:29121–29176; 절 Factorization, Lemma 034X, algebra.tex:29703–29766; 절 Smooth algebras over fields, Lemma 00TR, algebra.tex:38502–38530; Lemma 00TS, algebra.tex:38532–38634"
    checked: original
    note: "Lemma 00PD 와 034X 는 이산 값매김환과 데데킨트 정역의 판정이고, 이 항목은 그것을 평면곡선의 환에 쓴 것이다. (1)과 (4)는 Lemma 00TS 와 겹친다. 그 보조정리는 대수적으로 닫힌 체 위의 유한형 대수 S 와 극대 아이디얼 𝔪 에서 S_𝔪 이 정칙 국소환인 것과 S 가 𝔪 에서 매끄러운 것이 같다는 것이고, 미분가군의 차원이 𝔪/𝔪² 의 차원과 같다는 Lemma 00TR 을 쓴다. 다항식환의 극대 아이디얼 M 에서 M/M² 을 관계식의 일차 부분으로 나누어 𝔪/𝔪² 을 얻는 것은 Lemma 00TS 의 증명에 나오는 완전열과 같은 발상이다. 이 항목은 미분가군을 쓰지 않고 형식적 편도함수의 값으로 셈하며, (1)에서 체가 대수적으로 닫혔다고 가정하지 않고 좌표가 k 에 있는 점을 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 차원을 말하던 설명을 높이의 말로 고치고 반례를 보완. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $B = k[X, Y]$가 부정원이 둘인 [[polynomial-ring-in-several-variables|다항식환]]이며 $f \in B$가 [[divisibility-in-integral-domains|기약원]]이라 하자. $A = B/fB$이고 $x$, $y$는 $X$, $Y$의 [[quotient-ring|잉여류]]이다. [[dimension-of-a-hypersurface|초곡면의 크룰 차원과 평면의 소 아이디얼]]의 (4)에 의해 $A$는 극대 조건을 갖고 체가 아닌 [[integral-domain|정역]]이다. $(a, b) \in k^2$이 $f(a, b) = 0$을 만족한다고 하고
$$
\mathfrak{m} = (x - a)A + (y - b)A
$$
로 쓴다. 이것은 $A$의 [[maximal-and-prime-ideals|극대 아이디얼]]이다. $\partial_Xf$, $\partial_Yf$는 [[formal-partial-derivatives|형식적 편도함수]]이고, $A_{\mathfrak{m}}$은 [[ring-of-fractions|분수환]]이다. 다음이 성립한다.

1. (편도함수로 판정) $A_{\mathfrak{m}}$이 [[discrete-valuation-ring|이산 값매김환]]인 것은 정확히
   $$
   (\partial_Xf(a, b),\ \partial_Yf(a, b)) \ne (0, 0)
   $$
   일 때이다. 이때 $\dim_k \mathfrak{m}/\mathfrak{m}^2 = 1$이고, 그렇지 않으면 $\dim_k \mathfrak{m}/\mathfrak{m}^2 = 2$이다.
2. (균등화원) $\partial_Yf(a, b) \ne 0$이면 $\frac{x - a}{1}$이 $A_{\mathfrak{m}}$의 균등화원이고, $\partial_Xf(a, b) \ne 0$이면 $\frac{y - b}{1}$가 균등화원이다.
3. (단순점) $F \in k[X, Y, Z]$가 $0$이 아닌 [[total-degree-and-homogeneous-polynomials|동차다항식]]이고 $F(X, Y, 1) = f$이면, $[a : b : 1]$이 $F$의 단순점인 것은 정확히 $A_{\mathfrak{m}}$이 이산 값매김환일 때이다. 단순점과 특이점은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]]의 것이다.
4. (대수적으로 닫힌 체) $k$가 대수적으로 닫혀 있다고 하자([[weak-nullstellensatz-over-an-arbitrary-field|임의의 체 위의 약한 영점정리]]의 (4)의 뜻). $A$가 [[dedekind-domain|데데킨트 정역]]인 것은 정확히 $f(c, d) = \partial_Xf(c, d) = \partial_Yf(c, d) = 0$인 $(c, d) \in k^2$이 없을 때이다.
:::

:::english
Let $k$ be a field, $B = k[X, Y]$ the polynomial ring in two variables, and $f \in B$ an irreducible element. Let $A = B/fB$, and let $x$, $y$ be the classes of $X$, $Y$. By (4) of the item on hypersurfaces and prime ideals of the plane, $A$ is an integral domain satisfying the maximal condition and is not a field. Let $(a, b) \in k^2$ satisfy $f(a, b) = 0$ and write
$$
\mathfrak{m} = (x - a)A + (y - b)A.
$$
This is a maximal ideal of $A$. $\partial_Xf$ and $\partial_Yf$ are the formal partial derivatives, and $A_{\mathfrak{m}}$ is the ring of fractions. The following hold.

1. (Test by partial derivatives) $A_{\mathfrak{m}}$ is a discrete valuation ring exactly when
   $$
   (\partial_Xf(a, b),\ \partial_Yf(a, b)) \ne (0, 0).
   $$
   In that case $\dim_k \mathfrak{m}/\mathfrak{m}^2 = 1$, and otherwise $\dim_k \mathfrak{m}/\mathfrak{m}^2 = 2$.
2. (Uniformizers) If $\partial_Yf(a, b) \ne 0$ then $\frac{x - a}{1}$ is a uniformizer of $A_{\mathfrak{m}}$, and if $\partial_Xf(a, b) \ne 0$ then $\frac{y - b}{1}$ is a uniformizer.
3. (Simple points) If $F \in k[X, Y, Z]$ is a nonzero homogeneous polynomial with $F(X, Y, 1) = f$, then $[a : b : 1]$ is a simple point of $F$ exactly when $A_{\mathfrak{m}}$ is a discrete valuation ring. Simple and singular points are those of the item on multiplicities of points on curves.
4. (Algebraically closed fields) Let $k$ be algebraically closed (in the sense of (4) of the weak Nullstellensatz over an arbitrary field). $A$ is a Dedekind domain exactly when there is no $(c, d) \in k^2$ with $f(c, d) = \partial_Xf(c, d) = \partial_Yf(c, d) = 0$.
:::

## 직관

$A$의 원소는 곡선 위의 다항식 함수이고, $A_{\mathfrak{m}}$의 원소는 점 $(a, b)$에서 분모가 $0$이 되지 않는 유리함수입니다. 이산 값매김환이라는 말은 이 점에서 $0$이 되는 함수마다 영점의 차수를 잴 수 있고, 차수가 $1$인 함수 하나가 자 노릇을 한다는 뜻입니다.

점의 둘레가 곧은 선처럼 보이면 좌표 하나로 충분합니다. $\partial_Yf(a, b) \ne 0$이면 음함수 정리가 말하듯 $y$가 $x$의 함수처럼 움직이므로 $x - a$가 자가 됩니다. 두 편도함수가 모두 $0$이면 $f$에 일차 부분이 없어서 $x - a$와 $y - b$가 $\mathfrak{m}/\mathfrak{m}^2$에서 서로 독립인 채로 남고, 원소 하나로는 $\mathfrak{m}$을 생성하지 못합니다.

이 정리로 편도함수라는 계산과 환의 성질이 이어집니다. 특이점이라는 말을 좌표를 쓰지 않고 할 수 있게 됩니다.

## 증명

:::idea
$f$를 $X - a$와 $Y - b$의 다항식으로 다시 쓰면 일차 부분의 계수가 두 편도함수의 값이다. $\mathfrak{m}/\mathfrak{m}^2$은 $2$차원 공간을 이 일차 부분으로 나눈 것이다. 분수환으로 옮겨도 이 공간은 바뀌지 않는다.
:::

:::hint
$M = (X - a)B + (Y - b)B$일 때 $M/M^2$의 기저는 무엇이고, 그 안에서 $f$의 잉여류는 무엇인가요?
:::

:::hint
$s \in A$, $s \notin \mathfrak{m}$이면 $s$를 곱하는 일은 $\mathfrak{m}/\mathfrak{m}^2$에서 $0$이 아닌 스칼라를 곱하는 일입니다.
:::

:::proof
$M = (X - a)B + (Y - b)B$라 하자. $B$의 원소 $g$에서 $g(a + X', b + Y')$을 전개하는 것처럼 $g$를 $X - a$와 $Y - b$의 다항식으로 쓰면
$$
\begin{aligned}
g &= g(a, b) + \alpha_g(X - a) \\
&\quad + \beta_g(Y - b) + g_2, \quad g_2 \in M^2
\end{aligned}
$$
인 $\alpha_g, \beta_g \in k$가 있다. $M^2$은 $(X - a)^2$, $(X - a)(Y - b)$, $(Y - b)^2$으로 생성되고, 형식적 편도함수의 (2)에 의해 $M^2$의 원소의 두 편도함수는 $M$에 속하므로 $(a, b)$에서의 값이 $0$이다. 따라서 $\alpha_g = \partial_Xg(a, b)$, $\beta_g = \partial_Yg(a, b)$이다. 특히 $g(a, b) = 0$인 것은 $g \in M$인 것이고, 임의의 체 위의 약한 영점정리의 (1)에 의해 $M$은 $B$의 극대 아이디얼이다. $f \in M$이므로 $\mathfrak{m} = M/fB$는 [[ideals-of-a-quotient-ring|몫환의 극대 아이디얼과 소 아이디얼]]의 (3)에 의해 $A$의 극대 아이디얼이고, $A/\mathfrak{m} \cong B/M \cong k$이다. 위의 식에 의해 $M/M^2$은 $X - a$와 $Y - b$의 잉여류로 생성되고, $\alpha(X - a) + \beta(Y - b) \in M^2$이면 편도함수의 값에서 $\alpha = \beta = 0$이므로 이 둘은 $k$ 위의 기저이다.

**1.** $\alpha = \partial_Xf(a, b)$, $\beta = \partial_Yf(a, b)$라 하자.

($\mathfrak{m}/\mathfrak{m}^2$의 차원) $\mathfrak{m}^2 = (M^2 + fB)/fB$이므로 [[second-and-third-isomorphism-theorems-for-modules|가군의 제2·제3 동형 정리]]의 (3)에 의해 $\mathfrak{m}/\mathfrak{m}^2 \cong M/(M^2 + fB)$이다. $g \in B$이면 $fg - g(a, b)f \in M^2$이므로 $M^2 + fB = M^2 + kf$이다. 곧 $\mathfrak{m}/\mathfrak{m}^2$은 $2$차원 공간 $M/M^2$을 $f$의 잉여류 $\alpha(X - a) + \beta(Y - b) + M^2$이 생성하는 부분공간으로 나눈 것이다. [[dimension-over-a-field|차원]]은 $(\alpha, \beta) \ne (0, 0)$이면 $1$이고 $(\alpha, \beta) = (0, 0)$이면 $2$이다.

(분수환으로 옮기기) $\mathfrak{n} = \mathfrak{m}A_{\mathfrak{m}}$이라 하자. $(A_{\mathfrak{m}}, \mathfrak{n})$은 [[local-ring|국소환]]이고 $A_{\mathfrak{m}}/\mathfrak{n} \cong A/\mathfrak{m} \cong k$이다((4)). [[ideals-of-a-ring-of-fractions|분수환의 아이디얼과 소 아이디얼]]의 (5)에 의해 $\mathfrak{n}^2 = \mathfrak{m}^2A_{\mathfrak{m}}$이고, [[exactness-of-fractions|분수가군과 부분가군·몫가군]]의 (2)의 (iii)에 의해 $\mathfrak{n}/\mathfrak{n}^2$은 $V = \mathfrak{m}/\mathfrak{m}^2$의 [[module-of-fractions|분수가군]] $V_{\mathfrak{m}}$과 동형이다. $s \in A$, $s \notin \mathfrak{m}$이면 $s = c + s'$인 $0$이 아닌 $c \in k$와 $s' \in \mathfrak{m}$이 있고, $s'V = \{0\}$이므로 $V$에서 $s$를 곱하는 것은 $c$를 곱하는 것이다. 이것은 전단사이므로, $w \in V$를 $\frac{w}{1}$로 보내는 $k$-선형사상 $V \to V_{\mathfrak{m}}$은 단사이고($\frac{w}{1} = 0$이면 $sw = 0$인 $s \notin \mathfrak{m}$이 있다) 전사이다($\frac{w}{s} = \frac{c^{-1}w}{1}$이다). 따라서 $\dim_{A_{\mathfrak{m}}/\mathfrak{n}} \mathfrak{n}/\mathfrak{n}^2 = \dim_k V$이다.

(결론) $A_{\mathfrak{m}}$은 [[maximal-condition-on-submodules|극대 조건]]을 갖는 국소 정역이다. $A$가 체가 아니므로 $\mathfrak{m} \ne \{0\}$이고, 따라서 $A_{\mathfrak{m}}$은 체가 아니다. [[characterizations-of-discrete-valuation-rings|이산 값매김환의 특징짓기]]의 (바)에 의해 $A_{\mathfrak{m}}$이 이산 값매김환인 것은 $\dim_k V = 1$인 것, 곧 $(\alpha, \beta) \ne (0, 0)$인 것이다.

**2.** $\beta \ne 0$이라 하자. $V$에서 $\alpha(x - a) + \beta(y - b)$의 잉여류가 $0$이므로 $V$는 $x - a$의 잉여류로 생성된다. 곧 $\mathfrak{m} = (x - a)A + \mathfrak{m}^2$이고, 분수환으로 옮기면 $\mathfrak{n} = \frac{x - a}{1}A_{\mathfrak{m}} + \mathfrak{n}^2$이다. [[minimal-generators-over-a-local-ring|국소환 위의 최소 생성계]]의 (5)에 의해 $\mathfrak{n} = \frac{x - a}{1}A_{\mathfrak{m}}$이고, 이산 값매김환의 특징짓기의 끝 문장에 의해 $\frac{x - a}{1}$은 균등화원이다. $\alpha \ne 0$일 때는 두 부정원을 바꾸면 된다.

**3.** 점에서 곡선의 중복도, 특이점과 접선의 (6)의 (iii)에 의해 $[a : b : 1]$이 단순점인 것은 $(\alpha, \beta) \ne (0, 0)$인 것이다. (1)과 합치면 된다.

**4.** 초곡면의 크룰 차원과 평면의 소 아이디얼의 (4)에 의해 $\{0\}$이 아닌 $A$의 소 아이디얼은 정확히 $f$를 원소로 갖는 $B$의 극대 아이디얼에서 온다. 임의의 체 위의 약한 영점정리의 (4)의 (ii)에 의해 그것은 $f(c, d) = 0$인 $(c, d) \in k^2$에 대한 $(x - c)A + (y - d)A$이다. 데데킨트 정역의 (1)에 의해 $A$가 데데킨트 정역인 것은 이런 모든 점에서 분수환이 이산 값매김환인 것이고, (1)에 의해 그것은 이런 모든 점에서 두 편도함수가 모두 $0$은 아닌 것이다.
:::

## 예시와 반례

:::example[원 위의 점과 접선]
$k = \mathbb{R}$이고 $f = X^2 + Y^2 - 1$, 점은 $(0, 1)$이라 합시다. $\partial_Yf(0, 1) = 2 \ne 0$이므로 $x$가 균등화원입니다. $x^2 = 1 - y^2 = (1 - y)(1 + y)$이고 $1 + y$는 이 점에서 값이 $2$여서 가역원이므로, $1 - y = \frac{x^2}{1 + y}$의 값매김은 $2$입니다. 직선 $Y = 1$은 이 점에서 원의 접선이고, 값매김 $2$는 직선이 원과 두 겹으로 만난다는 뜻입니다. 점 $(0, 1)$에서 $1 - y$는 균등화원이 아닙니다.
:::

:::example[복소 원의 환은 데데킨트 정역]
$k = \mathbb{C}$이고 $f = X^2 + Y^2 - 1$이면 두 편도함수 $2X$, $2Y$가 모두 $0$인 점은 $(0, 0)$뿐이고 곡선 위에 있지 않습니다. (4)에 의해 $\mathbb{C}[X, Y]/(X^2 + Y^2 - 1)$은 데데킨트 정역입니다.
:::

:::counterexample[뾰족한 점과 스스로 만나는 점]
$f = Y^2 - X^3$과 $f = Y^2 - X^3 - X^2$은 어느 체에서나 원점에서 두 편도함수가 모두 $0$입니다. 일차인 항이 없기 때문입니다. (1)에 의해 원점에서의 분수환은 이산 값매김환이 아니고 $\mathfrak{m}/\mathfrak{m}^2$은 $2$차원입니다. 앞의 곡선에서 $\frac{y}{x}$는 $T^2 - x$의 근이고, 뒤의 곡선에서 $\frac{y}{x}$는 $T^2 - (x + 1)$의 근이어서, 두 환은 정수적으로 닫혀 있지 않습니다.
:::

:::counterexample[대수적으로 닫혀 있지 않은 체에서 (4)]
$k = \mathbb{R}$이고 $f = Y^2 - X(X^2 + 1)^2$이라 합시다. 곡선 $f = 0$ 위의 실수점 가운데 $\partial_Yf = 2Y$가 $0$인 것은 $(0, 0)$뿐이고 그곳에서 $\partial_Xf = -1$이므로, 두 편도함수가 함께 $0$이 되는 실수점은 곡선 위에 없습니다. 그러나 $\frac{y}{x^2 + 1}$는 $T^2 - x$의 근이면서 $A$에 속하지 않으므로 $A$는 정수적으로 닫혀 있지 않고 데데킨트 정역이 아닙니다. 특이점은 $X^2 + 1$의 근이 있는 $\mathbb{C}$에 숨어 있습니다.
:::

## 확인 질문

:::check[y = x² 의 원점에서 y 의 값매김은 얼마인가?]
$f = Y - X^2$이고 $\partial_Yf = 1$이므로 $x$가 균등화원입니다. $y = x^2$이므로 $y$의 값매김은 $2$입니다. $X$축이 원점에서 포물선의 접선이라는 것과 맞습니다.
:::

:::check[f 가 기약이 아니면 무엇이 달라지는가?]
$A$가 정역이 아닐 수 있습니다. $f = XY$이면 원점에서의 분수환도 정역이 아니므로 이산 값매김환일 수 없고, 두 편도함수도 원점에서 모두 $0$입니다. 점 $(1, 0)$에서는 $\partial_Yf = 1$이고, 그곳에서의 분수환에서는 $x$가 가역원이 되어 $y = 0$이므로 직선 $Y = 0$만 남습니다.
:::
