---
written_by: Claude
status: reviewed
sources:
  - ref: popescu-lindemann-weierstrass
    loc: "3절 Lindemann-Weierstrass Theorem, Theorem 3.2 (p.14–16) — 문제 '지수가 서로 다른 유리수인 관계' 1의 결론을 품는 정리(지수가 서로 다른 대수적 수일 때를 말한다)"
added: 2026-12-23
---

:::exercise[e 의 제곱에 가까운 분수]
$f = X^3 (X - 2)^3$이라 하자.

1. $\mathsf{H}(f; 0)$과 $\mathsf{H}(f; 2)$를 구하고, 둘 다 $3!$로 나누어떨어짐을 확인하라.
2. $\dfrac{\mathsf{H}(f; 2)}{\mathsf{H}(f; 0)}$를 $e^2 = 7.389\dots$와 견주어라.
3. [[exponential-estimate-for-hermite-sums|에르미트 합과 지수함수의 어림]]의 (2)가 $\Bigl|e^2 - \dfrac{\mathsf{H}(f; 2)}{\mathsf{H}(f; 0)}\Bigr|$에 대해 말하는 것을 써라. 이 어림만으로 두 수가 가깝다는 것을 알 수 있는가?
:::

:::solution
**1.** $(X - 2)^3 = X^3 - 6X^2 + 12X - 8$이므로
$$
f = X^6 - 6X^5 + 12X^4 - 8X^3
$$
이다. [[hermite-sum|에르미트 합]]의 (2), (3)에 의해
$$
\begin{aligned}
\mathsf{H}(f; 0) &= 720 - 6 \cdot 120 \\
&\quad + 12 \cdot 24 - 8 \cdot 6 \\
&= 240
\end{aligned}
$$
이다. 또 $f(X + 2) = (X + 2)^3 X^3 = X^6 + 6X^5 + 12X^4 + 8X^3$이므로 에르미트 합의 정의에 의해
$$
\begin{aligned}
\mathsf{H}(f; 2) &= 720 + 6 \cdot 120 \\
&\quad + 12 \cdot 24 + 8 \cdot 6 \\
&= 1776
\end{aligned}
$$
이다. $240 = 6 \cdot 40$, $1776 = 6 \cdot 296$이므로 둘 다 $3! = 6$으로 나누어떨어진다. $0$과 $2$가 $f$의 근으로 세 번씩 겹치므로 [[divisibility-of-hermite-sums|에르미트 합의 나누어떨어짐]]의 (1)이 말하는 대로이다.

**2.** $\dfrac{1776}{240} = \dfrac{37}{5} = 7.4$이고, $e^2$과의 차는 $0.011$보다 작다.

**3.** $\operatorname{cs}_f(2) = 64 + 6 \cdot 32 + 12 \cdot 16 + 8 \cdot 8 = 512$이다. 어림의 (2)를 $\beta = 2$에 쓰고 $240$으로 나누면
$$
\begin{aligned}
\Bigl|e^2 - \frac{37}{5}\Bigr| &\le (e^2 - 1) \cdot \frac{512}{240} \\
&= (e^2 - 1) \cdot \frac{32}{15}
\end{aligned}
$$
이다. $e > 2$이므로 오른쪽은 $3 \cdot \dfrac{32}{15} > 6$이다. 차가 $6$보다 큰 어떤 수 이하라는 말이므로, 이것만으로는 두 수가 가깝다는 것을 알 수 없다. 이 어림은 $f$의 지수를 크게 할 때 힘을 낸다. 어림의 오른쪽은 지수를 따라 거듭제곱처럼 커지고, 에르미트 합을 나누는 계승은 [[primes-beating-exponentials|거듭제곱보다 큰 계승을 갖는 소수]]에 의해 결국 그보다 커진다.
:::

:::exercise[에르미트 합에서 다항식 되찾기]
1. $h \in \mathbb{C}[X]$이고 $f = h - h'$이면, 모든 복소수 $\beta$에서 $\mathsf{H}(f; \beta) = h(\beta)$임을 보여라.
2. $f \in \mathbb{C}[X]$이고 모든 복소수 $\beta$에서 $\mathsf{H}(f; \beta) = h(\beta)$이면 $f = h - h'$임을 보여라.
3. 모든 $\beta$에서 $\mathsf{H}(f; \beta) = \beta^3$인 $f$와, 모든 $\beta$에서 $\mathsf{H}(g; \beta) = (\beta - 1)^2$인 $g$를 구하라.
:::

:::solution
$h$와 $f$가 각각 $0$이거나 차수가 $m$ 이하인 $0$ 이상의 정수 $m$을 잡는다. 형식적 도함수를 한 번 취할 때마다 차수의 한계가 $1$씩 줄고 상수 다항식의 도함수는 $0$이므로([[formal-derivative|형식적 도함수]]의 (1)), $h^{(m+1)} = 0$이고 $f^{(m+1)} = 0$이다.

**1.** $f = h - h'$이면 형식적 도함수의 (2)에 의해 $f^{(j)} = h^{(j)} - h^{(j+1)}$이다. [[hermite-sum|에르미트 합]]의 (1)에 의해 $\mathsf{H}(f; \beta)$는 다음 다항식의 $\beta$에서의 값이다.
$$
\begin{aligned}
\sum_{j=0}^{m} f^{(j)} &= \sum_{j=0}^{m} \bigl(h^{(j)} - h^{(j+1)}\bigr) \\
&= h - h^{(m+1)} = h
\end{aligned}
$$
따라서 $\mathsf{H}(f; \beta) = h(\beta)$이다.

**2.** $k = \sum_{j=0}^{m} f^{(j)}$으로 두면 에르미트 합의 (1)에 의해 모든 $\beta$에서 $k(\beta) = \mathsf{H}(f; \beta) = h(\beta)$이다. $\mathbb{C}$는 무한집합인 체이므로 [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (6)에 의해 $k = h$이다. 그리고
$$
\begin{aligned}
h - h' &= \sum_{j=0}^{m} \bigl(f^{(j)} - f^{(j+1)}\bigr) \\
&= f - f^{(m+1)} = f
\end{aligned}
$$
이다.

**3.** 1과 2에 의해 $f = X^3 - (X^3)' = X^3 - 3X^2$이다. 실제로 $\beta = 0$이면 $\mathsf{H}(f; 0) = 3! - 3 \cdot 2! = 0$으로 $0^3$과 같다.

또 형식적 도함수의 (4)에 의해 $((X - 1)^2)' = 2(X - 1)$이므로
$$
\begin{aligned}
g &= (X - 1)^2 - 2(X - 1) \\
&= (X - 1)(X - 3)
\end{aligned}
$$
이다. 실제로 $\beta = 1$이면 $g(X + 1) = X(X - 2) = X^2 - 2X$이므로 $\mathsf{H}(g; 1) = 2 - 2 = 0$으로 $(1 - 1)^2$과 같다.
:::

:::exercise[전개하지 않고 구하는 나머지]
$f = X^4 (X - 1)^5 (X - 2)^5 (X - 3)^5$이라 하자.

1. $j = 0, 1, 2, 3$에서 $\mathsf{H}(f; j)$는 $4!$의 정수배임을 보이고, 정수 $\dfrac{\mathsf{H}(f; j)}{4!}$를 $5$로 나눈 나머지를 구하라. $f$를 전개하지 않는다.
2. $c_0$, $c_1$, $c_2$, $c_3$이 정수이고 $5 \nmid c_0$이면
   $$
   \sum_{j=0}^{3} c_j\, \mathsf{H}(f; j) \ne 0
   $$
   임을 보여라.
:::

:::solution
정수 $q$와 복소수 $\iota(q)$를 구별하지 않고 쓴다.

**1.** [[divisibility-of-hermite-sums|에르미트 합의 나누어떨어짐]]을 $A = \iota(\mathbb{Z})$에 쓴다(그 항목의 (4)).

*$j = 0$.* $g = (X - 1)^5 (X - 2)^5 (X - 3)^5$으로 두면 $f = X^4 g$이고 $g$의 계수는 정수이다. (3)의 (i)과 (1)을 $\beta = 0$, $m = 4$에 쓰면
$$
\mathsf{H}(f; 0) = 4!\,(g(0) + 5w)
$$
인 정수 $w$가 있다.
$$
\begin{aligned}
g(0) &= (-1)^5 (-2)^5 (-3)^5 \\
&= -6^5 = -7776
\end{aligned}
$$
이고 $-7776 = 5 \cdot (-1556) + 4$이므로 나머지는 $4$이다.

*$j = 1, 2, 3$.* $f = (X - j)^5 g_j$이고 $g_j$는 나머지 인수의 곱이므로 계수가 정수이다. (3)의 (i)과 (1)을 $\beta = j$, $m = 5$에 쓰면 어떤 정수 $w_j$에 대하여
$$
\begin{aligned}
\mathsf{H}(f; j) &= 5!\,(g_j(j) + 6w_j) \\
&= 4! \cdot 5\,(g_j(j) + 6w_j)
\end{aligned}
$$
이다. 따라서 나머지는 모두 $0$이다.

**2.** 왼쪽의 합을 $4!$로 나눈 수는 정수이고, 1에 의해 $5$로 나눈 나머지가 $4c_0$을 $5$로 나눈 나머지와 같다. $5$는 소수이고 $5 \nmid 4$, $5 \nmid c_0$이므로 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $5 \nmid 4c_0$이다. $5$로 나누어떨어지지 않는 정수는 $0$이 아니므로 합도 $0$이 아니다.
:::

:::exercise[계승이 거듭제곱을 앞지르는 자리]
$C = 2$, $K = 3$이라 하자.

1. $2 \cdot 3^n < (n - 1)!$인 자연수 $n$을 모두 구하라.
2. [[primes-beating-exponentials|거듭제곱보다 큰 계승을 갖는 소수]]의 (2)의 $B$가 $2000$보다 큼을 보이고, 1의 답과 견주어라. $e > \dfrac{8}{3}$을 써도 좋다.
:::

:::solution
**1.** 두 수를 표로 견준다.

| $n$ | $2 \cdot 3^n$ | $(n - 1)!$ |
|---|---|---|
| $1$ | $6$ | $1$ |
| $2$ | $18$ | $1$ |
| $3$ | $54$ | $2$ |
| $4$ | $162$ | $6$ |
| $5$ | $486$ | $24$ |
| $6$ | $1458$ | $120$ |
| $7$ | $4374$ | $720$ |
| $8$ | $13122$ | $5040$ |
| $9$ | $39366$ | $40320$ |

$n \le 8$에서는 성립하지 않고 $n = 9$에서 처음 성립한다. $n \ge 9$이고 $2 \cdot 3^n < (n - 1)!$이면
$$
\begin{aligned}
2 \cdot 3^{n+1} &= 3 \cdot (2 \cdot 3^n) < 3\,(n - 1)! \\
&< n \cdot (n - 1)! = n!
\end{aligned}
$$
이므로 $n + 1$에서도 성립한다. 귀납법에 의해 답은 $9$ 이상인 모든 자연수이다.

**2.** $B = CK\exp(2K) = 6e^6$이다. $e > \dfrac{8}{3}$이므로
$$
\begin{aligned}
6e^6 &> 6 \cdot \frac{8^6}{3^6} = \frac{6 \cdot 262144}{729} \\
&= \frac{1572864}{729} > 2000
\end{aligned}
$$
이다($2000 \cdot 729 = 1458000$).

(2)는 $B$보다 큰 $n$에서 부등식이 성립한다고 말한다. 실제로는 $n = 9$부터 성립하므로 $B$는 가장 작은 문턱보다 훨씬 크다. (2)는 문턱이 하나 있다는 것만 말하고 가장 작은 문턱이라고 말하지 않는다. $e$의 초월성의 증명에서는 큰 소수가 얼마든지 있으므로 그것으로 충분하다.
:::

:::exercise[e 로 만든 세 수]
다음 세 수가 초월수임을 보여라.

1. $\sqrt{e} + \sqrt[3]{e}$
2. $\dfrac{e^2 + 1}{e - 3}$
3. $\sqrt{1 + \sqrt{e}}$
:::

:::solution
실수를 복소수 자리에 쓸 때 $\iota$를 줄인다.

**1.** $v = e^{1/6}$으로 두면 [[real-power|양수의 실수 거듭제곱]]의 (3)과 [[nth-root|n제곱근]]의 (3)에 의해 $\sqrt{e} = e^{3/6} = v^3$이고 $\sqrt[3]{e} = e^{2/6} = v^2$이다. 곧 주어진 수는 상수 다항식이 아닌 $f = X^3 + X^2 \in \mathbb{Q}[X]$의 $v$에서의 값이다. [[consequences-of-transcendence-of-e|e 의 초월성의 따름]]의 (2)를 $r = \dfrac{1}{6}$에 쓰면 이 수는 초월수이다.

**2.** $e < 3$이므로(양수의 실수 거듭제곱의 (8)) 분모는 $0$이 아니다. 주어진 수가 대수적 수 $\alpha$라 하면 $e^2 + 1 = \alpha(e - 3)$, 곧
$$
(1 + 3\alpha) - \alpha e + e^2 = 0
$$
이다. $1 + 3\alpha$, $-\alpha$, $1$은 대수적 수이고 $e^2$의 계수 $1$은 $0$이 아니므로, e 의 초월성의 따름의 (4)와 어긋난다. 따라서 주어진 수는 초월수이다.

**3.** e 의 초월성의 따름의 (1)에 의해 $\sqrt{e} = e^{1/2}$은 초월수이고, [[arithmetic-of-transcendental-numbers|초월수의 계산]]의 (1)의 (i)에 의해 $1 + \sqrt{e}$도 초월수이다. 주어진 수는 제곱하여 초월수가 되므로 같은 항목의 (1)의 (iv)에 의해 초월수이다.
:::

:::exercise[지수가 서로 다른 유리수인 관계]
1. $n$이 자연수, $r_1 < r_2 < \cdots < r_n$이 유리수이고 $\alpha_1, \dots, \alpha_n$이 모두 $0$은 아닌 대수적 수이면
   $$
   \alpha_1 e^{r_1} + \cdots + \alpha_n e^{r_n} \ne 0
   $$
   임을 보여라.
2. $a$, $b$, $c$가 대수적 수이고 $a \cosh 1 + b \sinh 2 = c$이면 $a = b = c = 0$임을 보여라.
:::

:::solution
실수를 복소수 자리에 쓸 때 $\iota$를 줄인다.

**1.** [[rational-numbers-field|유리수체]]의 (3)에 의해 모든 $k$에서 $N r_k$가 정수인 자연수 $N$이 있다. $m_k = N(r_k - r_1)$로 두면 $0 = m_1 < m_2 < \cdots < m_n$은 정수이다. $v = e^{1/N}$으로 두면 [[real-power|양수의 실수 거듭제곱]]의 (3)과 (4)에 의해 $e^{r_k} = e^{r_1} v^{m_k}$이고
$$
\begin{gathered}
\sum_{k=1}^{n} \alpha_k e^{r_k} = e^{r_1} f(v), \\
f = \sum_{k=1}^{n} \alpha_k X^{m_k}
\end{gathered}
$$
이다. $f$의 계수는 대수적 수이고, $m_k$가 서로 다르므로 $\alpha_k$들이 그대로 $f$의 계수가 되어 $f \ne 0$이다. $e^{r_1} \ne 0$이므로 $f(v) \ne 0$을 보이면 된다.

$f$가 상수 다항식이면 $f(v)$는 그 상수이고 $0$이 아니다. $f$가 상수 다항식이 아니면 [[consequences-of-transcendence-of-e|e 의 초월성의 따름]]의 (2)를 $r = \dfrac{1}{N}$에 써서 $f(v)$는 초월수이고, 특히 $0$이 아니다.

**2.** [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 정의를 넣으면
$$
\begin{aligned}
-\frac{b}{2} e^{-2} + \frac{a}{2} e^{-1} &- c\,e^{0} \\
&+ \frac{a}{2} e + \frac{b}{2} e^2 = 0
\end{aligned}
$$
이다. 지수 $-2 < -1 < 0 < 1 < 2$는 서로 다른 유리수이고 계수는 대수적 수이므로, 1에 의해 계수가 모두 $0$이다. 따라서 $a = b = c = 0$이다.
:::

:::exercise[지수함수의 그래프와 직선]
$a$, $b$를 실수라 하고, 방정식 $e^x = ax + b$를 생각하자.

1. $a$, $b$가 대수적 수라 하자. 유리수 $x$가 이 방정식을 만족하면 $x = 0$이고 $b = 1$임을 보여라.
2. $e^x = 3x$를 만족하는 실수 $x$가 열린구간 $(0, 1)$과 $(1, 2)$에 하나씩은 있고, 이 방정식을 만족하는 실수는 모두 무리수임을 보여라.
3. 1에서 $a$가 대수적 수라는 가정을 빼면 성립하지 않음을 보여라.
:::

:::solution
**1.** $x$가 유리수이고 $e^x = ax + b$라 하자. [[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (1)에 의해 $ax + b$는 대수적 수이다. $x \ne 0$이면 [[consequences-of-transcendence-of-e|e 의 초월성의 따름]]의 (1)에 의해 $e^x$은 초월수이므로 어긋난다. 따라서 $x = 0$이고, 방정식에서 $b = e^0 = 1$이다.

**2.** $g(x) = e^x - 3x$로 정한 함수 $g : \mathbb{R} \to \mathbb{R}$는 연속함수이다([[exponential-function|지수함수]]의 (2)와 [[continuity-of-sum-and-product|연속함수의 합과 곱]]). $g(0) = 1 > 0$이고, $e < 3$이므로([[real-power|양수의 실수 거듭제곱]]의 (8)) $g(1) = e - 3 < 0$이다. [[irrationality-of-e|e 는 무리수이다]]의 (1)을 $n = 2$에 쓰면 $e > 1 + 1 + \dfrac{1}{2} = \dfrac{5}{2}$이므로
$$
g(2) = e^2 - 6 > \frac{25}{4} - 6 > 0
$$
이다. [[intermediate-value-theorem|사잇값 정리]]의 (1)을 $[0, 1]$과 $[1, 2]$에 쓰면 $g(x) = 0$인 $x$가 $(0, 1)$에도 $(1, 2)$에도 있다.

$a = 3$, $b = 0$은 대수적 수이고 $b \ne 1$이므로, 1에 의해 $e^x = 3x$를 만족하는 유리수 $x$는 없다. 곧 이 방정식을 만족하는 실수는 모두 무리수이다.

**3.** $a = e - 1$, $b = 1$로 두면 유리수 $x = 1$에서 $ax + b = e = e^1$이다. $x \ne 0$이므로 1의 결론이 성립하지 않는다. 이때 $a = e - 1$은 [[transcendence-of-e|e 는 초월수이다]]의 (2)와 [[arithmetic-of-transcendental-numbers|초월수의 계산]]의 (1)의 (i)에 의해 초월수이다.
:::
