---
title: S-다항식
title_en: S-Polynomials
aliases: [S-polynomial, syzygy polynomial, 에스 다항식, Spol]
kind: definition
field: ring-theory
msc: ["13P10"]
level: undergrad
summary: 영이 아닌 두 다항식에 단항식과 상수를 곱해 선두항을 똑같이 맞춘 뒤 뺀 것을 두 다항식의 S-다항식이라 한다. 그 선두 지수가 두 선두 지수의 성분별 최댓값보다 작다는 것, 두 다항식이 생성한 아이디얼에 속한다는 것, 선두항이 지워지는 뺄셈은 모두 S-다항식의 단항식배로 쓰인다는 것을 증명한다.
requires: [field, ideal, ideal-generated-by-finitely-many-elements, exponent-vectors, polynomial-ring-in-several-variables, monomial-order, standard-monomial-orders, leading-exponent, multivariate-division]
sources:
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "6.3.2 The case of arbitrary ideals, Definition 6.3.6 (pp.498–499), Example 6.3.7 (p.499)"
    checked: original
    note: "진술의 정의는 출처의 것과 같다. 출처는 선두계수가 가역원인 가환환 위의 다항식에서 정하고, 두 지수의 성분마다 큰 쪽을 잡은 단항식을 m 으로 쓴다. 출처는 이것이 선두항을 지우는 가장 간단한 일차결합이라고 설명한다. Example 6.3.7 의 셋째 예는 전체 차수가 2 인 두 다항식에서 전체 차수가 3 인 것이 나오는 예이고, 예시 '두 순서로 계산한 S-다항식'에도 차수가 커지는 계산이 있다. p.499 는 두 선두 단항식의 곱 pq 가 아니라 최소공배 단항식을 잡는 까닭이 곱하는 단항식의 차수를 낮게 하려는 것이라고 적는다. 첫 확인 질문이 곱에 맞춘 식과 S-다항식의 관계를 묻는다."
  - ref: bigatti-et-al-solving-polynomial-systems
    loc: "1.3 Buchberger's Algorithm, Definition 1.21과 그 뒤의 문단 (p.14), Theorem 1.22 증명의 (1.3) (p.15)"
    checked: original
    note: "출처는 두 선두항을 최대공약 단항식으로 나눈 것을 서로 엇갈려 곱해서 정한다. Theorem 1.22 에서는 선두계수가 1 인 다항식에만 쓰고, 그때 이 항목의 정의와 같다. (1.3)은 S-다항식의 선두항이 최소공배 단항식 이하라는 부등식이고, 이 항목의 (1)은 엄격한 부등식이다. 출처는 f 와 g 가 다르고 적어도 하나가 단항식이 아니면 S-다항식이 0 이 아니라고 적지만, f = X² + X 와 g = X + 1 에서는 S-다항식이 0 이다. 반례 '서로 다르지만 S-다항식이 0인 두 다항식'이 이런 예이다."
  - ref: guo-et-al-groebner-lean
    loc: "3.4 Buchberger Criteria, Definition 8 (p.9)"
    checked: original
    note: "출처는 선두계수의 역원을 곱하는 대신 상대의 선두계수를 곱하고, 역원을 곱하는 꼴과는 영이 아닌 상수배만큼 다르다고 적는다. 이어 선두 지수가 같은 두 다항식의 S-다항식은 선두 지수가 더 작다는 보조정리를 말한다."
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4 Elementary computational algebraic geometry methods, Buchberger's Algorithm, Definition 2.17 (p.30)"
    checked: original
    note: "출처는 한 변수의 유클리드 호제법에서 선두항을 지우는 단계가 S-다항식의 동기라고 설명한다. 직관의 설명과 (6)의 (iii)이 같은 내용이다."
  - ref: mathlib4-multivariate-polynomials
    loc: "Mathlib/RingTheory/MvPolynomial/MonomialOrder.lean:1150–1162 (sPolynomial, sPolynomial_def), 1231–1246 (sPolynomial_antisymm, sPolynomial_self), 1268–1286 (degree_sPolynomial, degree_sPolynomial_lt_sup_degree); Mathlib/RingTheory/MvPolynomial/Ideal.lean:223–226 (sPolynomial_mem_ideal)"
    checked: original
    note: "출처의 정의는 상대의 선두계수를 곱하는 꼴이다. degree_sPolynomial 이 (1)의 둘째 문장, sPolynomial_antisymm 과 sPolynomial_self 가 (3)의 앞의 두 등식에 해당한다. sPolynomial_mem_ideal 은 두 다항식이 한 아이디얼에 속하면 S-다항식도 거기 속한다는 것이고, (2)가 말하는 사실이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수, $F$는 [[field|체]]이고 $P = F[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이다. $\mathbb{Z}_{\ge 0}^n$ 위의 [[monomial-order|단항식 순서]] $\preceq$를 하나 정해 두고, $\operatorname{lead}$와 $\operatorname{lc}$는 이 순서에 관한 [[leading-exponent|선두 지수와 선두계수]]의 것으로 한다. 성분별 순서 $\le$, 지수의 차, 성분별 최댓값 $\alpha \vee \beta$는 [[exponent-vectors|지수 벡터]]의 것이다.

$f, g \in P$가 모두 영다항식이 아니라 하고 $\lambda = \operatorname{lead}(f)$, $\mu = \operatorname{lead}(g)$, $\nu = \lambda \vee \mu$라 하자. $\lambda \le \nu$이고 $\mu \le \nu$이다. $P$의 원소
$$
\begin{aligned}
&\operatorname{Spol}(f, g) \\
&\quad = \operatorname{lc}(f)^{-1} X^{\nu - \lambda} f \\
&\qquad - \operatorname{lc}(g)^{-1} X^{\nu - \mu} g
\end{aligned}
$$
를 $f$와 $g$의 **S-다항식**(S-polynomial)이라 한다. $f$나 $g$가 영다항식이면 정의하지 않는다. $\operatorname{Spol}(f, g)$는 $\preceq$에 따라 다르다. 다음이 성립한다.

1. (선두항이 지워진다) $\operatorname{lc}(f)^{-1} X^{\nu - \lambda} f$와 $\operatorname{lc}(g)^{-1} X^{\nu - \mu} g$는 둘 다 $0$이 아니고 선두 지수가 $\nu$, 선두계수가 $1$이다. $\operatorname{Spol}(f, g) = 0$이거나 $\operatorname{lead}(\operatorname{Spol}(f, g)) \prec \nu$이다.
2. (생성한 아이디얼에 속한다) $\operatorname{Spol}(f, g)$는 [[ideal-generated-by-finitely-many-elements|아이디얼]] $fP + gP$에 속한다. 따라서 $f$와 $g$를 품는 $P$의 모든 [[ideal|아이디얼]]에 속한다.
3. (차례와 상수배) $\operatorname{Spol}(g, f) = -\operatorname{Spol}(f, g)$이고 $\operatorname{Spol}(f, f) = 0$이다. $a, b \in F$가 $0$이 아니면 $\operatorname{Spol}(af, bg) = \operatorname{Spol}(f, g)$이다.
4. (선두항을 바꾸는 등식) $\delta \in \mathbb{Z}_{\ge 0}^n$이 $\lambda \le \delta$, $\mu \le \delta$를 만족하면 $\nu \le \delta$이고
   $$
   \begin{aligned}
   &\operatorname{lc}(f)^{-1} X^{\delta - \lambda} f \\
   &\quad = \operatorname{lc}(g)^{-1} X^{\delta - \mu} g \\
   &\qquad + X^{\delta - \nu} \operatorname{Spol}(f, g)
   \end{aligned}
   $$
   이다.
5. (선두항을 뗀 꼴) $f' = \operatorname{lc}(f)^{-1} f - X^\lambda$, $g' = \operatorname{lc}(g)^{-1} g - X^\mu$라 하면
   $$
   \begin{aligned}
   &\operatorname{Spol}(f, g) \\
   &\quad = X^{\nu - \lambda} f' - X^{\nu - \mu} g'
   \end{aligned}
   $$
   이다. $f' = 0$이거나 $\operatorname{lead}(f') \prec \lambda$이고, $g' = 0$이거나 $\operatorname{lead}(g') \prec \mu$이다.
6. (특별한 경우)
   - (i) $f$와 $g$가 둘 다 항이면, 곧 $0$이 아닌 상수와 단항식의 곱이면 $\operatorname{Spol}(f, g) = 0$이다.
   - (ii) $f$가 $0$이 아닌 상수 다항식이면 $\operatorname{Spol}(f, g) = X^\mu - \operatorname{lc}(g)^{-1} g$이다. $n = 0$이면 늘 $\operatorname{Spol}(f, g) = 0$이다.
   - (iii) $\mu \le \lambda$이면 $\nu = \lambda$이고 $\operatorname{Spol}(f, g) = \operatorname{lc}(f)^{-1} h$이다. 여기서 $h = f - \operatorname{lc}(f)\operatorname{lc}(g)^{-1} X^{\lambda - \mu} g$는 $f$를 길이 $1$인 열 $(g)$로 나눌 때 [[multivariate-division|여러 다항식으로 나누는 나눗셈]]의 (6)의 (i)이 주는 다항식이다.
:::

:::english
Let $n \ge 0$ be an integer, $F$ a field and $P = F[X_1, \dots, X_n]$ the polynomial ring in several variables. Fix a monomial order $\preceq$ on $\mathbb{Z}_{\ge 0}^n$; $\operatorname{lead}$ and $\operatorname{lc}$ are the leading exponent and the leading coefficient with respect to this order. The componentwise order $\le$, the difference of exponents and the componentwise maximum $\alpha \vee \beta$ are those of the entry on exponent vectors.

Let $f, g \in P$ both be nonzero, and put $\lambda = \operatorname{lead}(f)$, $\mu = \operatorname{lead}(g)$ and $\nu = \lambda \vee \mu$. Then $\lambda \le \nu$ and $\mu \le \nu$. The element
$$
\begin{aligned}
&\operatorname{Spol}(f, g) \\
&\quad = \operatorname{lc}(f)^{-1} X^{\nu - \lambda} f \\
&\qquad - \operatorname{lc}(g)^{-1} X^{\nu - \mu} g
\end{aligned}
$$
of $P$ is called the **S-polynomial** of $f$ and $g$. It is not defined if $f$ or $g$ is the zero polynomial. It depends on $\preceq$. The following hold.

1. (The leading terms cancel) Both $\operatorname{lc}(f)^{-1} X^{\nu - \lambda} f$ and $\operatorname{lc}(g)^{-1} X^{\nu - \mu} g$ are nonzero, with leading exponent $\nu$ and leading coefficient $1$. Either $\operatorname{Spol}(f, g) = 0$ or $\operatorname{lead}(\operatorname{Spol}(f, g)) \prec \nu$.
2. (Membership in the generated ideal) $\operatorname{Spol}(f, g)$ belongs to the ideal $fP + gP$. Hence it belongs to every ideal of $P$ containing $f$ and $g$.
3. (Order and scaling) $\operatorname{Spol}(g, f) = -\operatorname{Spol}(f, g)$ and $\operatorname{Spol}(f, f) = 0$. If $a, b \in F$ are nonzero, then $\operatorname{Spol}(af, bg) = \operatorname{Spol}(f, g)$.
4. (Exchanging leading terms) If $\delta \in \mathbb{Z}_{\ge 0}^n$ satisfies $\lambda \le \delta$ and $\mu \le \delta$, then $\nu \le \delta$ and
   $$
   \begin{aligned}
   &\operatorname{lc}(f)^{-1} X^{\delta - \lambda} f \\
   &\quad = \operatorname{lc}(g)^{-1} X^{\delta - \mu} g \\
   &\qquad + X^{\delta - \nu} \operatorname{Spol}(f, g).
   \end{aligned}
   $$
5. (With the leading terms removed) Put $f' = \operatorname{lc}(f)^{-1} f - X^\lambda$ and $g' = \operatorname{lc}(g)^{-1} g - X^\mu$. Then
   $$
   \begin{aligned}
   &\operatorname{Spol}(f, g) \\
   &\quad = X^{\nu - \lambda} f' - X^{\nu - \mu} g'.
   \end{aligned}
   $$
   Either $f' = 0$ or $\operatorname{lead}(f') \prec \lambda$, and either $g' = 0$ or $\operatorname{lead}(g') \prec \mu$.
6. (Special cases)
   - (i) If $f$ and $g$ are both terms, that is, products of a nonzero constant and a monomial, then $\operatorname{Spol}(f, g) = 0$.
   - (ii) If $f$ is a nonzero constant polynomial, then $\operatorname{Spol}(f, g) = X^\mu - \operatorname{lc}(g)^{-1} g$. If $n = 0$, then always $\operatorname{Spol}(f, g) = 0$.
   - (iii) If $\mu \le \lambda$, then $\nu = \lambda$ and $\operatorname{Spol}(f, g) = \operatorname{lc}(f)^{-1} h$, where $h = f - \operatorname{lc}(f)\operatorname{lc}(g)^{-1} X^{\lambda - \mu} g$ is the polynomial given by part (i) of (6) of the entry on division by several polynomials when $f$ is divided by the sequence $(g)$ of length $1$.
:::

## 직관

$f$와 $g$에 다항식을 곱해 더할 때 선두항끼리 지워지면, 두 선두항만 보아서는 짐작할 수 없는 선두항이 나올 수 있습니다. 나눗셈이 잘못되는 까닭이 여기에 있었습니다. 아이디얼에는 들어 있는데 그 선두항을 $f$로도 $g$로도 지울 수 없는 다항식은, 선두항끼리 지워지는 계산에서 생깁니다.

S-다항식은 그런 지움 가운데 가장 작은 것입니다. $X^\nu$는 두 선두 단항식 $X^\lambda$와 $X^\mu$가 모두 나누는 단항식 가운데 지수가 성분별로 가장 작은 것입니다. 두 다항식을 상수배해서 선두계수를 $1$로 만들고, 단항식을 곱해서 선두 지수를 $\nu$로 올린 뒤 뺍니다. 더 높은 지수 $\delta$에서 선두항을 맞추어 빼더라도 새로운 것은 나오지 않습니다. (4)에 의하면 그 결과는 S-다항식의 $X^{\delta - \nu}$배입니다.

한 변수에서는 한쪽 선두 단항식이 다른 쪽을 나누므로 S-다항식은 상수배를 빼면 나눗셈의 한 단계입니다. 유클리드 호제법에서 차수가 높은 쪽의 최고차항을 낮은 쪽으로 지우는 일이 이것입니다. 변수가 둘 이상이면 어느 쪽 선두 단항식도 다른 쪽을 나누지 않을 수 있어서 양쪽에 단항식을 곱해야 합니다.

## 증명

:::idea
두 항의 선두 지수와 선두계수가 같으므로 빼면 그 항이 사라진다. 나머지 등식은 정의에 단항식을 곱하거나 선두항을 갈라 적으면 나온다.
:::

:::hint
(4)에서는 정의의 등식에 $X^{\delta - \nu}$를 곱하고 $(\delta - \nu) + (\nu - \lambda) = \delta - \lambda$를 쓰세요.
:::

:::proof
$F$는 체이므로 $\operatorname{lc}(f)$, $\operatorname{lc}(g)$는 가역원이다. “선두 (4)”처럼 쓴 것은 [[leading-exponent|선두 지수와 선두계수]]의 번호이다. $\lambda \le \nu$, $\mu \le \nu$는 [[exponent-vectors|지수 벡터]]의 (5)의 (i)이다.

**1의 증명.** 선두 (4)에 의해 $X^{\nu - \lambda} f$는 $0$이 아니고 선두 지수는 $(\nu - \lambda) + \lambda = \nu$, 선두계수는 $\operatorname{lc}(f)$이다. $\operatorname{lc}(f)^{-1}$을 곱하면 선두 지수는 그대로이고 선두계수는 $1$이다. $g$에 대해서도 같다. 두 다항식의 $\nu$에서의 계수가 모두 $1$이므로 $\operatorname{coef}_\nu(\operatorname{Spol}(f, g)) = 0$이다. 선두 (2)의 (i)에 의해 $\operatorname{Spol}(f, g)$는 $0$이거나 선두 지수가 $\preceq \nu$이고, 선두 지수에서의 계수는 $0$이 아니므로 그 선두 지수는 $\nu$가 아니다.

**2의 증명.** $\operatorname{Spol}(f, g)$는 $f$의 배수와 $g$의 배수의 합이므로 $fP + gP$에 속한다. [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (1)에 의해 $f$와 $g$를 품는 아이디얼은 $fP + gP$를 포함한다.

**3의 증명.** $\lambda \vee \mu = \mu \vee \lambda$이므로 정의에서 두 항의 자리만 바뀐다. $f = g$이면 두 항이 같다. $a \ne 0$이면 선두 (4)에 의해 $\operatorname{lead}(af) = \lambda$, $\operatorname{lc}(af) = a \operatorname{lc}(f)$이므로 $\operatorname{lc}(af)^{-1} af = \operatorname{lc}(f)^{-1} f$이다. $bg$도 같다.

**4의 증명.** 지수 벡터의 (5)의 (i)에 의해 $\nu \le \delta$이다. $(\delta - \nu) + (\nu - \lambda) + \lambda = \delta$이므로 지수 벡터의 (2)의 (ii)의 유일성에 의해 $(\delta - \nu) + (\nu - \lambda) = \delta - \lambda$이고, $\mu$에 대해서도 같다. 정의의 등식에 $X^{\delta - \nu}$를 곱하고 $X^\alpha X^\beta = X^{\alpha + \beta}$를 쓰면
$$
\begin{aligned}
&X^{\delta - \nu} \operatorname{Spol}(f, g) \\
&\quad = \operatorname{lc}(f)^{-1} X^{\delta - \lambda} f \\
&\qquad - \operatorname{lc}(g)^{-1} X^{\delta - \mu} g
\end{aligned}
$$
이다.

**5의 증명.** $\operatorname{lc}(f)^{-1} f = X^\lambda + f'$과 $\operatorname{lc}(g)^{-1} g = X^\mu + g'$을 정의에 넣으면 $X^{\nu - \lambda} X^\lambda = X^\nu = X^{\nu - \mu} X^\mu$가 지워진다. $\operatorname{lc}(f)^{-1} f$는 선두 지수가 $\lambda$, 선두계수가 $1$이므로 $f'$에 대한 문장은 선두 (6)이고, $g'$에 대해서도 같다.

**6의 증명.** (i) $f$와 $g$가 항이면 (5)에서 $f' = g' = 0$이다. (ii) $f$가 $0$이 아닌 상수 다항식이면 선두 (1)에 의해 $\lambda = \mathbf{0}$이므로 $\nu = \mu$이고 $f' = 0$이다. (5)에서 $\operatorname{Spol}(f, g) = -g'$이다. $n = 0$이면 영이 아닌 다항식은 모두 상수 다항식이므로 (i)이 적용된다. (iii) $\mu \le \lambda$이면 지수 벡터의 (5)의 (ii)에 의해 $\nu = \lambda$이다. 정의에서 $\operatorname{lc}(f)^{-1}$을 묶어 내면 된다. $\mu \le \lambda$는 열 $(g)$에서 $\lambda \in \Delta_1$이라는 뜻이다.
:::

## 예시와 반례

:::example[선두계수가 1이 아닌 두 다항식]
$P = \mathbb{Q}[X, Y]$에 [[standard-monomial-orders|차수 사전식 순서]]를 주고 $f = 2X^2Y + X$, $g = 3XY^2 - 1$이라 합시다. $\lambda = (2, 1)$, $\mu = (1, 2)$이고 $\nu = (2, 2)$입니다.
$$
\begin{aligned}
&\operatorname{Spol}(f, g) \\
&\quad = \tfrac{1}{2} Y f - \tfrac{1}{3} X g \\
&\quad = \bigl(X^2Y^2 + \tfrac{1}{2} XY\bigr) \\
&\qquad - \bigl(X^2Y^2 - \tfrac{1}{3} X\bigr) \\
&\quad = \tfrac{1}{2} XY + \tfrac{1}{3} X
\end{aligned}
$$
입니다. 선두 지수 $(1, 1)$은 $(2, 2)$보다 작습니다.
:::

:::example[두 순서로 계산한 S-다항식]
$f = X^2 - Y^3$, $g = XY - 1$이라 합시다.

사전식 순서에서는 $f$의 선두항이 $X^2$이므로 $\nu = (2, 1)$이고
$$
\begin{aligned}
&\operatorname{Spol}(f, g) = Yf - Xg \\
&\quad = X - Y^4
\end{aligned}
$$
입니다. 차수 사전식 순서에서는 $f$의 선두항이 $-Y^3$이므로 $\nu = (1, 3)$이고
$$
\begin{aligned}
&\operatorname{Spol}(f, g) = -Xf - Y^2 g \\
&\quad = -X^3 + Y^2
\end{aligned}
$$
입니다. 사전식 순서의 결과에는 $f$와 $g$에 없던 전체 차수 $4$인 항이 있습니다. (1)이 말하는 것은 $\preceq$로 비교한 크기이고 전체 차수가 아닙니다. 사전식 순서에서 $\operatorname{Spol}(f, g)$의 선두 지수는 $(1, 0)$입니다.
:::

:::counterexample[서로 다르지만 S-다항식이 0인 두 다항식]
$f = X^2 + XY = X(X + Y)$, $g = XY + Y^2 = Y(X + Y)$라 합시다. 차수 사전식 순서에서 선두 지수는 $(2, 0)$, $(1, 1)$이고 $\nu = (2, 1)$이므로
$$
\begin{aligned}
&\operatorname{Spol}(f, g) = Yf - Xg \\
&\quad = XY(X + Y) \\
&\qquad - XY(X + Y) = 0
\end{aligned}
$$
입니다. $f$와 $g$는 서로의 상수배가 아니고 항도 아닙니다. (3)의 $\operatorname{Spol}(f, f) = 0$이나 (6)의 (i)이 S-다항식이 $0$인 경우의 전부는 아닙니다.
:::

## 확인 질문

:::check[$X^\nu$ 대신 $X^{\lambda + \mu}$에 맞추어 $\operatorname{lc}(f)^{-1}X^\mu f - \operatorname{lc}(g)^{-1}X^\lambda g$를 만들면 S-다항식과 어떤 관계인가?]
$\lambda \le \lambda + \mu$이고 $\mu \le \lambda + \mu$이므로 (4)를 $\delta = \lambda + \mu$로 쓸 수 있습니다. $\delta - \lambda = \mu$, $\delta - \mu = \lambda$이므로 이 식은 $X^{(\lambda + \mu) - \nu} \operatorname{Spol}(f, g)$입니다. $\lambda$와 $\mu$에 함께 $0$이 아닌 성분이 있으면 쓸데없는 단항식이 곱해져 있고, 없으면 $\nu = \lambda + \mu$라서 S-다항식과 같습니다.
:::

:::check[사전식 순서에서 $f = X + Y^2$과 $g = Y^2 - 1$의 S-다항식은?]
선두 지수는 $(1, 0)$, $(0, 2)$이고 $\nu = (1, 2)$입니다. (5)를 쓰면 $f' = Y^2$, $g' = -1$이므로 $\operatorname{Spol}(f, g) = Y^2 \cdot Y^2 - X \cdot (-1) = X + Y^4$입니다.
:::
