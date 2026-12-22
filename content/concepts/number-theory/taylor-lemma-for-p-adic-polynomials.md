---
title: 다항식의 이차 어림
title_en: Quadratic Approximation Lemma for Polynomials over the p-adic Integers
aliases: [p진 정수 계수 다항식의 이차 어림, p진 정수 계수 다항식의 테일러 어림, Taylor lemma for p-adic polynomials]
kind: lemma
field: number-theory
msc: ["11S05", "12J25"]
level: undergrad
summary: 계수가 p진 정수인 다항식 f 에서 x 를 h 만큼 옮기면 값의 변화가 f′(x)h 와 h² 의 p진 정수 배만큼만 다르다는 것을 증명한다. 여기서 f 의 두 값의 거리가 두 점의 거리를 넘지 않는다는 것, 가까운 점에서 도함수의 크기가 변하지 않는다는 것, 서로 다른 두 근의 거리가 도함수의 크기 이상이라는 것이 나온다.
requires: [prime-number, p-adic-integers, p-adic-numbers, polynomial-ring, evaluation-homomorphism, formal-derivative, mathematical-induction, non-archimedean-absolute-value]
proof: full
sources:
  - ref: caruso-p-adic-computations
    loc: "1.2.1절 Hensel's Lemma, Lemma 1.7과 그 증명 (p.10), Theorem 1.6의 증명 (p.11)"
    checked: original
    note: "(1)의 부등식과 (2)의 부등식이 Lemma 1.7 의 (ii)와 (i)이다. 출처는 고계 도함수를 계승으로 나눈 다항식의 계수가 p진 정수라는 것과 테일러 공식으로 증명한다. 이 항목은 다항식에 X 를 곱하고 더하는 귀납으로 (1)의 등식을 얻는다. p.11 에서 뉴턴 수열을 따라 도함수의 크기가 그대로라는 것을 보이는 부분은 (3)과, 유일성을 보이는 부분은 (4)와 같은 논법이다."
  - ref: semmes-p-adic-numbers
    loc: "p.8, 식 (47)–(51); p.9, 식 (52)"
    checked: original
    note: "식 (48)이 (2), 식 (52)가 (1)의 부등식이다. 출처는 (48)을 한 점이 0 인 경우로 옮기거나 x^n − y^n 을 x − y 로 묶는 식 (49)로 증명하고, (52)는 두 방법을 말로만 적는다. 식 (51)은 (2)를 도함수에 쓴 것이고, (3)의 증명도 그것을 쓴다."
  - ref: mathlib4-p-adic-numbers
    loc: "padic_polynomial_dist, NumberTheory/Padics/Hensel.lean:44; a_soln_is_unique, NumberTheory/Padics/Hensel.lean:103"
    checked: original
    note: "padic_polynomial_dist 가 (2)이다. a_soln_is_unique 는 근 a 와의 거리가 a 에서의 도함수의 크기보다 작은 근은 a 뿐이라는 것이고, (4)와 같은 내용이다. 증명도 근의 차로 묶어 내는 같은 방법이고, 그 안에서 쓰는 binom_expansion 이 (1)의 등식에 대응한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $p$진 정수환 $\widehat{\mathbb{Z}}_p$와 합동 $x \equiv y \pmod{p^n}$은 [[p-adic-integers|p진 정수환]]의 것이고, $|\cdot|_p$는 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$의 $p$진 절댓값이다. $f$는 [[polynomial-ring|다항식환]] $\widehat{\mathbb{Z}}_p[X]$의 원소이고, $f(x)$는 [[evaluation-homomorphism|대입한 값]], $f'$는 [[formal-derivative|형식적 도함수]]이다. $f' \in \widehat{\mathbb{Z}}_p[X]$이므로 $x \in \widehat{\mathbb{Z}}_p$이면 $f(x)$와 $f'(x)$는 $\widehat{\mathbb{Z}}_p$의 원소이다. $f$를 $\mathbb{Q}_p[X]$의 원소로 보아도 이 값들은 같다.

다음이 성립한다. 아래에서 $x, y, h \in \widehat{\mathbb{Z}}_p$이다.

1. (이차 어림) $f(x + h) = f(x) + f'(x)h + h^2 g$인 $g \in \widehat{\mathbb{Z}}_p$가 있다. 따라서
   $$
   \begin{aligned}
   &|f(x + h) - f(x) - f'(x)h|_p \\
   &\quad \le |h|_p^2
   \end{aligned}
   $$
   이다.
2. (값의 거리) $|f(x) - f(y)|_p \le |x - y|_p$이다. 따라서 $n$이 $0$ 이상인 정수이고 $x \equiv y \pmod{p^n}$이면 $f(x) \equiv f(y) \pmod{p^n}$이다.
3. (도함수의 크기) $|x - y|_p < |f'(x)|_p$이면 $|f'(y)|_p = |f'(x)|_p$이다.
4. (두 근의 거리) $x$와 $y$가 $f$의 서로 다른 근이면 $|f'(x)|_p \le |x - y|_p$이다.
:::

:::english
Let $p$ be a prime number. The ring of $p$-adic integers $\widehat{\mathbb{Z}}_p$ and the congruence $x \equiv y \pmod{p^n}$ are those of the entry on $p$-adic integers, and $|\cdot|_p$ is the $p$-adic absolute value on the field $\mathbb{Q}_p$ of $p$-adic numbers. Let $f$ be an element of the polynomial ring $\widehat{\mathbb{Z}}_p[X]$, let $f(x)$ be its value at $x$ and let $f'$ be its formal derivative. Since $f' \in \widehat{\mathbb{Z}}_p[X]$, both $f(x)$ and $f'(x)$ lie in $\widehat{\mathbb{Z}}_p$ whenever $x \in \widehat{\mathbb{Z}}_p$. These values do not change if $f$ is regarded as an element of $\mathbb{Q}_p[X]$.

The following hold, where $x, y, h \in \widehat{\mathbb{Z}}_p$.

1. (Quadratic approximation) There is $g \in \widehat{\mathbb{Z}}_p$ with $f(x + h) = f(x) + f'(x)h + h^2 g$. Hence
   $$
   \begin{aligned}
   &|f(x + h) - f(x) - f'(x)h|_p \\
   &\quad \le |h|_p^2.
   \end{aligned}
   $$
2. (Distance between values) $|f(x) - f(y)|_p \le |x - y|_p$. Hence if $n$ is a nonnegative integer and $x \equiv y \pmod{p^n}$, then $f(x) \equiv f(y) \pmod{p^n}$.
3. (Size of the derivative) If $|x - y|_p < |f'(x)|_p$, then $|f'(y)|_p = |f'(x)|_p$.
4. (Distance between two roots) If $x$ and $y$ are distinct roots of $f$, then $|f'(x)|_p \le |x - y|_p$.
:::

## 직관

$(x + h)^k$을 전개하면 $x^k + k x^{k-1}h$ 뒤의 항에는 모두 $h^2$이 들어 있습니다. 다항식은 이런 거듭제곱에 계수를 곱해 더한 것이므로, 값의 변화는 $f'(x)h$와 $h^2$의 배수로 나뉩니다. 여기까지는 어느 가환환에서나 되는 계산입니다.

$p$진 정수에서 특별한 것은 남는 $g$의 크기입니다. 실수에서 같은 식을 쓰면 $g$가 얼마나 큰지 따로 어림해야 하지만, $p$진 정수는 모두 절댓값이 $1$ 이하이므로 오차가 $|h|_p^2$ 이하라는 것이 거저 나옵니다. $|h|_p < 1$이면 $|h|_p^2$은 $|h|_p$보다 작으므로, $f'(x)$가 너무 작지만 않으면 일차식 $f(x) + f'(x)h$가 $f(x + h)$를 잘 대신합니다.

(2)는 다항식이 점들을 더 멀리 벌려 놓지 않는다는 말입니다. (3)은 도함수에 (2)를 쓴 것입니다. 도함수의 값이 움직이는 양이 원래 크기보다 작으면, 강한 삼각부등식 때문에 크기는 조금도 변하지 않습니다. (4)는 근 $x$에서 거리가 $|f'(x)|_p$보다 작은 곳에는 다른 근이 없다는 말입니다. 다만 $f'(x) = 0$이면 (4)는 아무것도 말해 주지 않습니다.

## 증명

:::idea
(1)을 만족하는 다항식을 더하거나, 상수를 곱하거나, $X$를 곱해도 (1)을 만족한다는 것을 보입니다. 모든 다항식은 상수에서 시작해 이 방법으로 만들 수 있습니다. (2)와 (4)는 (1)의 오른쪽을 $h$로 묶으면 나옵니다.
:::

:::hint
$u$가 $u(x + h) = u(x) + u'(x)h + h^2 g_u$를 만족할 때 양변에 $x + h$를 곱하고 $h$의 차수에 따라 모아 봅니다. $h$의 계수가 $(Xu)'$의 $x$에서의 값과 같은지 봅니다.
:::

:::proof
$\widehat{\mathbb{Z}}_p$는 $1$을 포함하는 $\mathbb{Q}_p$의 부분환이므로([[p-adic-integers|p진 정수환]]의 (1)의 (i)), 값과 형식적 도함수는 $\widehat{\mathbb{Z}}_p[X]$에서 구하나 $\mathbb{Q}_p[X]$에서 구하나 같다([[evaluation-homomorphism|대입 준동형]]의 (8), [[formal-derivative|형식적 도함수]]의 (7)).

**(1)의 증명.** $x$와 $h$를 고정하자. $u \in \widehat{\mathbb{Z}}_p[X]$에 대하여 $u(x + h) = u(x) + u'(x)h + h^2 g_u$인 $g_u \in \widehat{\mathbb{Z}}_p$가 있을 때 $u$가 (T)를 만족한다고 하자. 대입한 값의 계산은 [[evaluation-homomorphism|대입 준동형]]의 (1)과 (2)를, 도함수의 계산은 [[formal-derivative|형식적 도함수]]의 (1), (2), (3)을 쓴다.

상수 다항식 $c$는 값이 언제나 $c$이고 도함수가 $0$이므로 $g = 0$으로 (T)를 만족한다.

$u$와 $v$가 (T)를 만족하고 $c \in \widehat{\mathbb{Z}}_p$이면, $(u + v)' = u' + v'$이고 $(cu)' = cu'$이므로 $u + v$는 $g_u + g_v$로, $cu$는 $c g_u$로 (T)를 만족한다.

$u$가 (T)를 만족하면 $Xu$도 (T)를 만족한다. 실제로 $(Xu)' = u + Xu'$이고
$$
\begin{aligned}
&(x + h)\,u(x + h) \\
&\quad = (x + h)\bigl(u(x) + u'(x)h\bigr) \\
&\qquad + h^2 (x + h) g_u \\
&\quad = x u(x) + \bigl(u(x) + x u'(x)\bigr)h \\
&\qquad + h^2\bigl(u'(x) + (x + h) g_u\bigr)
\end{aligned}
$$
이다. 마지막 괄호는 $\widehat{\mathbb{Z}}_p$의 원소이다.

따라서 [[mathematical-induction|귀납]]에 의해 $0$ 이상인 모든 정수 $k$에서 $X^k$은 (T)를 만족하고, 상수배 $c_k X^k$도 그렇다. $f = \sum_{k=0}^{N} c_k X^k$ 꼴이므로([[polynomial-ring|다항식환]]의 (5)의 (ii)) 더한 항의 개수에 대한 귀납으로 $f$가 (T)를 만족한다. $|g|_p \le 1$이므로 부등식도 나온다.

**(2)의 증명.** $h = x - y$라 하고 (1)을 $y$와 $h$에 쓰면 $f(x) - f(y) = h\bigl(f'(y) + hg\bigr)$인 $g \in \widehat{\mathbb{Z}}_p$가 있다. 괄호는 $\widehat{\mathbb{Z}}_p$의 원소이므로 절댓값이 $1$ 이하이고 $|f(x) - f(y)|_p \le |h|_p$이다. $x \equiv y \pmod{p^n}$은 $|x - y|_p \le p^{-n}$이라는 뜻이므로 둘째 문장이 나온다.

**(3)의 증명.** $f' \in \widehat{\mathbb{Z}}_p[X]$에 (2)를 쓰면
$$
\begin{aligned}
|f'(y) - f'(x)|_p &\le |y - x|_p \\
&< |f'(x)|_p
\end{aligned}
$$
이다. [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (2)의 (ii)에 의해 $|f'(y)|_p = |f'(x)|_p$이다.

**(4)의 증명.** $h = y - x$라 하면 $h \ne 0$이다. (1)에 의해 $0 = f'(x)h + h^2 g$인 $g \in \widehat{\mathbb{Z}}_p$가 있다. $\mathbb{Q}_p$는 체이므로 $h$로 나누면 $f'(x) = -hg$이고, $|f'(x)|_p = |h|_p |g|_p \le |h|_p$이다.
:::

## 예시와 반례

:::example[세제곱을 7 만큼 옮기기]
$p = 7$, $f = X^3$, $x = 2$, $h = 7$이라 합시다. $f' = 3X^2$이므로 $f(x) + f'(x)h = 8 + 12 \cdot 7 = 92$이고, $f(9) = 729$입니다. 차이는 $729 - 92 = 637 = 7^2 \cdot 13$이므로 $g = 13$이고, 오차의 크기 $\dfrac{1}{49}$은 $|h|_7^2$과 같습니다.
:::

:::example[두 근의 거리가 도함수의 크기와 같은 경우]
$f = X^2 - pX$의 근은 $0$과 $p$입니다. $f' = 2X - p$이므로 $f'(0) = -p$이고 $|f'(0)|_p = \dfrac{1}{p}$입니다. 두 근의 거리도 $|0 - p|_p = \dfrac{1}{p}$입니다. (4)의 부등식에서 등호가 성립합니다.
:::

:::counterexample[계수에 p 의 역수가 있는 일차식]
$f = \dfrac{1}{p}X$는 $\mathbb{Q}_p[X]$의 원소이지만 $\widehat{\mathbb{Z}}_p[X]$의 원소는 아닙니다. $f(p) - f(0) = 1$이므로 $|f(p) - f(0)|_p = 1$이고 이것은 $|p - 0|_p = \dfrac{1}{p}$보다 큽니다. 계수가 $p$진 정수라는 가정이 없으면 (2)는 깨집니다.
:::

:::counterexample[도함수가 0 인 근 가까이에서 (3)의 결론]
$f = X^2$, $x = 0$이면 $f'(x) = 0$입니다. $p$가 홀수일 때 $y = p^n$이면 $|x - y|_p = p^{-n}$은 $n$을 키워 얼마든지 작게 할 수 있지만 $|f'(y)|_p = |2p^n|_p = p^{-n}$은 $|f'(x)|_p = 0$과 다릅니다. $x \ne y$이면 $|x - y|_p < 0$일 수 없으므로 (3)의 가정이 성립하는 $y$가 없습니다.
:::

## 확인 질문

:::check[f 가 상수 다항식이면 네 문장은 무엇을 말하는가?]
$f = c$이면 $f' = 0$입니다. (1)은 $g = 0$으로, (2)는 $0 \le |x - y|_p$로 성립합니다. (3)은 가정 $|x - y|_p < 0$을 만족하는 $x$, $y$가 없습니다. (4)는 $c \ne 0$이면 근이 없어서, $c = 0$이면 $|f'(x)|_p = 0$이어서 성립합니다.
:::

:::check[(2)의 부등식에서 왼쪽이 오른쪽보다 작을 수 있는가?]
그렇습니다. $p = 5$, $f = X^2$, $x = 1$, $y = -1$이면 $f(x) - f(y) = 0$이지만 $|x - y|_5 = |2|_5 = 1$입니다. 합동으로 말하면 $x \equiv y$에서 $f(x) \equiv f(y)$는 나오지만 거꾸로는 나오지 않습니다.
:::
