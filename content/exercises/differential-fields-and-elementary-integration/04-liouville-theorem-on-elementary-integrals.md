---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[붙인 원소가 정말 새로운가]
$K = \mathbb{C}(z)$에 $\mathbb{C}$의 원소가 상수이고 $z' = 1$인 미분을 준다. $L$이 $K$의 미분 확대체이고 $t \in L$이 $t \ne 0$이며 다음을 만족한다고 하자. 각 경우에 "$t$가 $K$ 위에서 초월적이고 $K(t)$에 새 상수가 없다"가 성립하는가?

1. $t' = \dfrac{1}{z^2 + 1}$
2. $t' = \dfrac{1}{z^2}$
3. $\dfrac{t'}{t} = z$
4. $\dfrac{t'}{t} = \dfrac{\sqrt{2}}{z}$
5. $\dfrac{t'}{t} = \dfrac{3}{2z}$
:::

:::solution
[[logarithmic-and-exponential-elements|로그형 원소와 지수형 원소]]의 (3)의 (i)과 (ii)로 판정한다. 유수는 [[rational-functions-with-elementary-form|유리함수의 유수와 로그 미분의 합]]의 것이고, 아래의 (1)은 그 항목의 (1)이다.

**1.** 성립한다. $i$에서의 유수는 (1)의 (iv)에 의해 $\dfrac{1}{2i} \ne 0$이고, $a \in K$이면 (1)의 (ii)에 의해 $\operatorname{res}_i(a') = 0$이다. 따라서 $a' = \dfrac{1}{z^2 + 1}$인 $a \in K$가 없다.

**2.** 성립하지 않는다. $a = -\dfrac{1}{z} \in K$가 $a' = \dfrac{1}{z^2}$을 만족한다. 실제로 $t + \dfrac{1}{z}$은 상수이다.

**3.** 성립한다. 정수 $n \ge 1$과 $a \in K$, $a \ne 0$이 $\dfrac{a'}{a} = nz$를 만족한다고 하자. $nz$는 극이 없으므로 (1)의 (i)과 (iii)에 의해 모든 $\alpha \in \mathbb{C}$에서 $\operatorname{ord}_\alpha(a) = 0$이다. $\mathbb{C}$가 대수적으로 닫혀 있어 $\mathbb{C}[z]$의 모닉 기약인 원소는 $z - \alpha$의 꼴뿐이므로, [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]]의 (2)의 (ii)에 의해 $a \in \mathbb{C}$이다. 그러면 $\dfrac{a'}{a} = 0 \ne nz$가 되어 모순이다.

**4.** 성립한다. $\dfrac{a'}{a} = \dfrac{n\sqrt{2}}{z}$, $n \ge 1$이면 $0$에서의 유수를 비교하여 (1)의 (iii)에 의해 $\operatorname{ord}_0(a) = n\sqrt{2}$이다. 왼쪽은 정수이므로 $\sqrt{2}$가 유리수가 되어 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)에 어긋난다.

**5.** 성립하지 않는다. $n = 2$, $a = z^3$이면 $\dfrac{a'}{a} = \dfrac{3}{z} = 2 \cdot \dfrac{3}{2z}$이다. 실제로 $\dfrac{t^2}{z^3}$의 로그 미분은 $\dfrac{3}{z} - \dfrac{3}{z} = 0$이므로 이것은 $K(t)$의 상수이다. 이 상수가 $\mathbb{C}$에 속하면 $t$는 $K$ 위에서 대수적이고, 속하지 않으면 새 상수이다.
:::

:::exercise[로그의 거듭제곱의 원시함수]
$K = \mathbb{C}(z)$, $z' = 1$이고 $t$가 $K$의 미분 확대체의 원소로서 $t' = \dfrac{1}{z}$이라 하자. $P_0 = 1$이고, $n \ge 1$이면
$$
P_n = t^n - nP_{n-1}
$$
로 $P_n \in \mathbb{Q}[t]$를 정한다.

1. $0$ 이상인 모든 정수 $n$에서 $(zP_n)' = t^n$임을 보여라.
2. $g \in K(t)$이고 $g' = t^n$이면 $g = zP_n + c$인 $c \in \mathbb{C}$가 있음을 보여라.
3. 양의 실수 $x$에서 $(\ln x)^3$의 원시함수를 하나 적어라.
:::

:::solution
**1.** $n$에 대한 귀납법을 쓴다. $n = 0$이면 $z' = 1 = t^0$이다. $n \ge 1$이고 $(zP_{n-1})' = t^{n-1}$이라 하자. $(zt^n)' = t^n + z \cdot nt^{n-1} \cdot \dfrac{1}{z} = t^n + nt^{n-1}$이므로
$$
\begin{aligned}
(zP_n)' &= (zt^n)' - n(zP_{n-1})' \\
&= t^n + nt^{n-1} - nt^{n-1} = t^n
\end{aligned}
$$
이다.

**2.** $\dfrac{1}{z}$의 $0$에서의 유수는 $1$이고 $K$의 원소의 미분의 유수는 $0$이므로([[rational-functions-with-elementary-form|유리함수의 유수와 로그 미분의 합]]의 (1)의 (ii)), $a' = \dfrac{1}{z}$인 $a \in K$가 없다. [[logarithmic-and-exponential-elements|로그형 원소와 지수형 원소]]의 (3)의 (i)에 의해 $K(t)$에 새 상수가 없다. 곧 $\operatorname{Const}(K(t)) = \mathbb{C}$이다. $(g - zP_n)' = 0$이므로 $g - zP_n \in \mathbb{C}$이다.

**3.** $P_1 = t - 1$, $P_2 = t^2 - 2t + 2$, $P_3 = t^3 - 3t^2 + 6t - 6$이다. 실함수
$$
\begin{aligned}
&x\bigl((\ln x)^3 - 3(\ln x)^2 \\
&\qquad + 6\ln x - 6\bigr)
\end{aligned}
$$
을 미분할 때 쓰는 것은 $\ln'(x) = \dfrac{1}{x}$과 합·곱의 법칙뿐이므로 1과 같은 계산으로 도함수는 $(\ln x)^3$이다.
:::

:::exercise[계수를 유리수 위에서 독립으로 바꾸기]
$K = \mathbb{R}(z)$, $z' = 1$이고 $\mathbb{R}$의 원소는 상수라 하자.
$$
f = \frac{1/2}{z} + \frac{\sqrt{2}}{z + 1} + \frac{1 + \sqrt{2}/2}{z - 1}
$$
로 둔다.

1. 유리수 위에서 일차독립인 실수 $d_1$, $d_2$와 $0$이 아닌 $w_1, w_2 \in K$로 $f = d_1\dfrac{w_1'}{w_1} + d_2\dfrac{w_2'}{w_2}$로 써라.
2. $f = d\,\dfrac{w'}{w}$인 $d \in \mathbb{R}$와 $0$이 아닌 $w \in K$는 없음을 보여라.
:::

:::solution
**1.** $d_1 = \dfrac{1}{2}$, $d_2 = \dfrac{\sqrt{2}}{2}$로 둔다. 정수 $m_1$, $m_2$가 $m_1d_1 + m_2d_2 = 0$을 만족하면 $m_1 + m_2\sqrt{2} = 0$이다. $m_2 \ne 0$이면 $\sqrt{2}$가 유리수가 되어 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)에 어긋나므로 $m_2 = 0$이고, 따라서 $m_1 = 0$이다. 곧 $d_1$, $d_2$는 유리수 위에서 일차독립이다. 세 계수는
$$
\begin{gathered}
\frac{1}{2} = d_1, \quad \sqrt{2} = 2d_2, \\
1 + \frac{\sqrt{2}}{2} = 2d_1 + d_2
\end{gathered}
$$
이다. [[rationally-independent-coefficients|로그 미분의 합의 계수를 고르기]]의 (2)의 (ii)처럼
$$
\begin{aligned}
w_1 &= z(z - 1)^2, \\
w_2 &= (z + 1)^2(z - 1)
\end{aligned}
$$
로 두면 [[derivation-of-a-ring|환의 미분]]의 (3)에 의해
$$
\begin{aligned}
&d_1\frac{w_1'}{w_1} + d_2\frac{w_2'}{w_2} \\
&= d_1\Bigl(\frac{1}{z} + \frac{2}{z - 1}\Bigr) \\
&\quad + d_2\Bigl(\frac{2}{z + 1} + \frac{1}{z - 1}\Bigr) = f
\end{aligned}
$$
이다.

**2.** 그런 $d$, $w$가 있다고 하자. [[rational-functions-with-elementary-form|유리함수의 유수와 로그 미분의 합]]의 (3)에 의해 $0$과 $-1$에서의 유수는 각각 $\operatorname{ord}_0(w)\,d$와 $\operatorname{ord}_{-1}(w)\,d$이다. 따라서 정수 $m$, $n$이 있어 $\dfrac{1}{2} = md$, $\sqrt{2} = nd$이다. $m \ne 0$이고 $d \ne 0$이므로
$$
2\sqrt{2} = \frac{\sqrt{2}}{1/2} = \frac{n}{m}
$$
은 유리수이고, $\sqrt{2}$도 유리수가 되어 모순이다. 로그 하나로는 부족하고 둘이 필요하다.
:::

:::exercise[도함수가 유리함수인 대수적 함수]
$G$가 비어 있지 않은 영역이고 $g \in \operatorname{Mer}(G)$가 $\mathbb{C}(z)$ 위에서 대수적이라 하자.

1. $g' \in \mathbb{C}(z)$이면 $g \in \mathbb{C}(z)$임을 보여라.
2. 1을 써서, $\ell \in \operatorname{Mer}(G)$가 $\ell' = \dfrac{1}{z}$을 만족하면 $\ell$이 $\mathbb{C}(z)$ 위에서 초월적임을 보여라.
3. $g \ne 0$일 때 1의 가정 $g' \in \mathbb{C}(z)$를 $\dfrac{g'}{g} \in \mathbb{C}(z)$로 바꾸면 결론이 거짓일 수 있음을 보여라.
:::

:::solution
**1.** $L = \mathbb{C}(z)(g)$로 두면 $g$가 대수적이므로 $L$은 $\mathbb{C}(z)$의 유한 확대이다. $g' \in \mathbb{C}(z) \subseteq L$이므로 [[derivations-on-a-rational-function-field|유리함수체의 미분]]의 (5)의 (ii)에 의해 $L$은 $\operatorname{Mer}(G)$의 미분 부분체이고, 따라서 $\mathbb{C}(z)$의 미분 확대체이다. $f = g'$은 $\mathbb{C}(z)$의 원소이고 $L$의 원소 $g$의 미분이다. [[averaging-over-a-finite-extension|유한 확대에서의 평균]]의 (2)에 의해 $f = v'$인 $v \in \mathbb{C}(z)$가 있다. $(g - v)' = 0$이고 $\operatorname{Const}(\operatorname{Mer}(G)) = \mathbb{C}$이므로([[field-of-meromorphic-functions|유리형 함수의 체]]의 (2)) $g - v \in \mathbb{C}$이다. 따라서 $g \in \mathbb{C}(z)$이다.

**2.** $\ell$이 대수적이면 $\ell' = \dfrac{1}{z} \in \mathbb{C}(z)$이므로 1에 의해 $\ell \in \mathbb{C}(z)$이다. 그러면 [[rational-functions-with-elementary-form|유리함수의 유수와 로그 미분의 합]]의 (1)의 (ii)에 의해 $\ell'$의 $0$에서의 유수가 $0$이어야 하는데 $\dfrac{1}{z}$의 유수는 $1$이다. 모순이다.

**3.** $G = B(1, 1)$이라 하자. $z \in G$이면 $\operatorname{Re} z > 0$이므로 [[principal-logarithm|주 로그]]의 (1)의 (i)에 의해 $G \subseteq \Omega$이고, $g(z) = \exp\bigl(\tfrac{1}{2}\operatorname{Log} z\bigr)$로 정한 정칙함수 $g$는 $g^2 = z$를 만족하므로 대수적이다. $2gg' = 1$에서 $\dfrac{g'}{g} = \dfrac{1}{2g^2} = \dfrac{1}{2z} \in \mathbb{C}(z)$이다. 그러나 $g \notin \mathbb{C}(z)$이다. $g \in \mathbb{C}(z)$이면 $g^2 = z$에서 $2\operatorname{ord}_0(g) = \operatorname{ord}_0(z) = 1$이 되는데 $\operatorname{ord}_0(g)$는 정수이다.
:::

:::exercise[지수함수의 유리함수는 언제나 적분된다]
$L$이 표수가 $0$이고 $\operatorname{Const}(L) = \mathbb{C}$인 미분체이고 $t \in L$이 $t \ne 0$, $t' = t$를 만족한다고 하자.

1. $\mathbb{C}(t)$는 $\mathbb{C}$ 위의 $t$의 유리함수체이고 $L$의 미분 부분체이며, $\mathbb{C}(t)$의 모든 원소가 $\mathbb{C}(t)$에서 초등적으로 적분됨을 보여라.
2. $\dfrac{1}{1 + \exp(x)}$과 $\dfrac{1}{\exp(x) + \exp(-x)}$으로 정한 함수 $\mathbb{R} \to \mathbb{R}$의 원시함수를 하나씩 구하라.
:::

:::solution
**1.** $t' = t \ne 0$이므로 $t$는 상수가 아니고, [[differential-constants|미분 상수]]의 (2)에 의해 $\mathbb{C}$ 위에서 대수적이 아니다. 따라서 $\mathbb{C}(t)$는 $\mathbb{C}$ 위의 $t$의 유리함수체이고, $t' \in \mathbb{C}(t)$이므로 [[derivations-on-a-rational-function-field|유리함수체의 미분]]의 (5)의 (ii)에 의해 미분 부분체이다. 상수체는 $\mathbb{C}$이다.

$\mathbb{C}(t)$에는 $\mathbb{C}$의 원소를 $0$으로, $t$를 $1$로 보내는 미분 $\partial$도 있다(같은 항목의 (4)). $x$를 $t\,\partial(x)$로 보내는 함수는 덧셈을 보존하고 곱의 법칙을 만족하므로 $\mathbb{C}(t)$의 미분이고, $\mathbb{C}$의 원소를 $0$으로, $t$를 $t$로 보낸다. 같은 항목의 (4)의 유일성에 의해 모든 $x \in \mathbb{C}(t)$에서
$$
x' = t\,\partial(x)
$$
이다.

$f \in \mathbb{C}(t)$라 하자. $\dfrac{f}{t}$에 미분 $\partial$로 [[rothstein-trager-theorem|로트슈타인–트레거 정리]]의 (4)를 $k = F = \mathbb{C}$로 쓴다. $\mathbb{C}$가 대수적으로 닫혀 있어 종결식은 $\mathbb{C}$에서 분해되므로, $c_1, \dots, c_r \in \mathbb{C}$와 $v, u_1, \dots, u_r \in \mathbb{C}(t)$(모든 $u_i \ne 0$)가 있어
$$
\frac{f}{t} = \partial(v) + \sum_{i=1}^{r} c_i\frac{\partial(u_i)}{u_i}
$$
이다. 양변에 $t$를 곱하면 $f = v' + \sum_{i=1}^{r} c_i\dfrac{u_i'}{u_i}$이다.

**2.** 1의 길을 따라간다. $f = \dfrac{1}{1 + t}$이면 $\dfrac{f}{t} = \dfrac{1}{t} - \dfrac{1}{1 + t}$이므로 $f = \dfrac{t'}{t} - \dfrac{(1 + t)'}{1 + t}$이다. 이것이 가리키는 함수는
$$
x - \ln(1 + \exp(x))
$$
이고, 도함수는 $1 - \dfrac{\exp(x)}{1 + \exp(x)} = \dfrac{1}{1 + \exp(x)}$이다.

$f = \dfrac{1}{t + t^{-1}} = \dfrac{t}{t^2 + 1}$이면 $\dfrac{f}{t} = \dfrac{1}{t^2 + 1}$이다. 이것이 가리키는 함수는 $\arctan(\exp(x))$이고, [[integrals-of-real-rational-functions|아크탄젠트와 실계수 유리함수의 원시함수]]의 (1)의 (iii)과 [[chain-rule|연쇄 법칙]]의 (2)에 의해 도함수는
$$
\frac{\exp(x)}{1 + \exp(x)^2} = \frac{1}{\exp(x) + \exp(-x)}
$$
이다.
:::

:::exercise[로그의 로그와 지수의 지수]
$K = \mathbb{C}(z)$, $z' = 1$이라 하자. 다음을 보여라.

1. $t$가 $K$의 어떤 미분 확대체의 원소이고 $t' = \dfrac{1}{z}$이며, $\lambda$가 $K(t)$의 미분 확대체의 원소이고 $\lambda' = \dfrac{t'}{t}$이면, $\lambda$는 $K(t)$ 위의 로그형 원소이고 $K(t)(\lambda)$에 새 상수가 없다.
2. $t$가 $K$ 위의 지수형 원소이고 $t' = t$이며 $K(t)$에 새 상수가 없다고 하자. $s \ne 0$이 $K(t)$의 미분 확대체의 원소이고 $\dfrac{s'}{s} = t'$이면, $s$는 $K(t)$ 위의 지수형 원소이고 $K(t)(s)$에 새 상수가 없다.
:::

:::solution
**1.** $\dfrac{1}{z}$의 $0$에서의 유수는 $1$이므로 [[rational-functions-with-elementary-form|유리함수의 유수와 로그 미분의 합]]의 (1)의 (ii)에 의해 $a' = \dfrac{1}{z}$인 $a \in K$가 없고, [[logarithmic-and-exponential-elements|로그형 원소와 지수형 원소]]의 (3)의 (i)에 의해 $t$는 로그형 원소이다. 같은 (3)의 (i)을 밑체 $K(t)$와 $\lambda$에 쓰면, 보일 것은 $a' = \dfrac{t'}{t} = \dfrac{1}{zt}$인 $a \in K(t)$가 없다는 것이다.

그런 $a$가 있다고 하자. $p = t \in K[t]$는 모닉 기약이고 $p' = \dfrac{1}{z}$은 $0$이 아닌 $K$의 원소이므로 $p \nmid p'$이다. $\operatorname{ord}_p\Bigl(\dfrac{1}{zt}\Bigr) = -1$이다. 그런데 [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]]의 (3)에 의해, $a$가 $p$에서 극이 없으면 $a'$도 극이 없고((i)), $a$가 $p$에서 극이 있으면 $\operatorname{ord}_p(a') \le -2$이다((ii)). 어느 경우에도 $\operatorname{ord}_p(a') = -1$일 수 없으므로 모순이다.

**2.** 로그형 원소와 지수형 원소의 (3)의 (ii)를 밑체 $K(t)$와 $s$에 쓰면, 보일 것은 $\dfrac{a'}{a} = nt$인 정수 $n \ge 1$과 $a \in K(t)$, $a \ne 0$이 없다는 것이다.

그런 $n$, $a$가 있다고 하자. $q \in K[t]$가 $t$가 아닌 모닉 기약이면 로그형 원소와 지수형 원소의 (2)의 (iii)에 의해 $q \nmid q'$이다. $nt \in K[t]$는 $q$에서 극이 없으므로 기약 다항식에서의 차수와 로그 미분의 (4)를 $r = 1$, $c_1 = 1$에 쓰면 $\operatorname{ord}_q(a) = 0$이다. 같은 항목의 (2)의 (iii)에 의해 $a = ct^m$인 $c \in K$, $c \ne 0$과 정수 $m$이 있다. 그러면 [[derivation-of-a-ring|환의 미분]]의 (3)에 의해
$$
nt = \frac{a'}{a} = \frac{c'}{c} + m \in K
$$
이다. $n \ne 0$이므로 $t \in K$가 되어, $t$가 $K$ 위에서 초월적이라는 것에 어긋난다.
:::

:::exercise[상수가 모자라 적분되지 않는 로그의 식]
$t$가 $\mathbb{C}(z)$의 미분 확대체의 원소이고 $t' = \dfrac{1}{z}$이라 하자. $z' = 1$이고 $\mathbb{C}$의 원소는 상수이다. $\mathbb{R}(z)(t) \subseteq \mathbb{C}(z)(t)$로 보고
$$
f = \frac{1}{z(t^2 + 1)}
$$
로 둔다.

1. $t$가 $\mathbb{R}(z)$ 위의 로그형 원소이고 $\operatorname{Const}(\mathbb{R}(z)(t)) = \mathbb{R}$임을 보여라. $f$가 $\mathbb{R}(z)(t)$에서 초등적으로 적분되지 않음을 보여라.
2. $f$가 $\mathbb{C}(z)(t)$에서 초등적으로 적분됨을 보여라.
3. 양의 실수 $x$에서 $\dfrac{1}{x\bigl((\ln x)^2 + 1\bigr)}$의 원시함수를 하나 구하라.
:::

:::solution
**1.** $K = \mathbb{R}(z)$라 하자. [[differential-field-examples|미분체의 예]]의 (1)에 의해 $\operatorname{Const}(K) = \mathbb{R}$이다. $\dfrac{1}{z}$의 $0$에서의 유수는 $1$이므로 [[rational-functions-with-elementary-form|유리함수의 유수와 로그 미분의 합]]의 (1)의 (ii)에 의해 $a' = \dfrac{1}{z}$인 $a \in K$가 없다. [[logarithmic-and-exponential-elements|로그형 원소와 지수형 원소]]의 (3)의 (i)에 의해 $t$는 $K$ 위에서 초월적이고 $K(t)$에 새 상수가 없다.

$p = t^2 + 1 \in K[t]$는 기약이다. 아니면 [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 $a^2 = -1$인 $a \in K$가 있다. $a$는 $\mathbb{R}$ 위에서 대수적이므로 [[differential-constants|미분 상수]]의 (2)에 의해 $a \in \mathbb{R}$이고, $a^2 = -1$일 수 없다. 또 $p' = \dfrac{2t}{z}$는 $0$이 아니고 차수가 $1$이므로 $p \nmid p'$이다.

$f$가 $K(t)$에서 초등적으로 적분된다고 하자. 곧 $f = \sum_{i=1}^{r} c_i\dfrac{u_i'}{u_i} + v'$이고 $c_i \in \mathbb{R}$, $u_i, v \in K(t)$, $u_i \ne 0$이다. $\operatorname{ord}_p(f) = -1$이므로 [[logarithmic-derivatives-in-a-transcendental-extension|초월 원소를 붙인 체의 로그 미분]]의 (1)의 (ii)에 의해 $e = \sum_{i=1}^{r} \operatorname{ord}_p(u_i) \cdot c_i \in \mathbb{R}$이고
$$
f - e\,\frac{p'}{p} = \frac{1 - 2et}{z\,(t^2 + 1)}
$$
은 $p$에서 극이 없다. 그러면 $p \mid 1 - 2et$이다. 그런데 $1 - 2et$는 상수항이 $1$이므로 $0$이 아니고 차수가 $1$ 이하이므로 차수가 $2$인 $p$로 나누어떨어지지 않는다. 모순이다.

**2.** $\dfrac{1}{t^2 + 1} = \dfrac{1}{2i}\Bigl(\dfrac{1}{t - i} - \dfrac{1}{t + i}\Bigr)$이고 $(t - i)' = (t + i)' = \dfrac{1}{z}$이므로
$$
f = \frac{1}{2i} \cdot \frac{(t - i)'}{t - i} - \frac{1}{2i} \cdot \frac{(t + i)'}{t + i}
$$
이다. $\dfrac{1}{2i}$과 $-\dfrac{1}{2i}$은 $\mathbb{C}(z)(t)$의 상수이다.

**3.** $\arctan(\ln x)$이다. [[integrals-of-real-rational-functions|아크탄젠트와 실계수 유리함수의 원시함수]]의 (1)의 (iii)과 [[chain-rule|연쇄 법칙]]의 (2)에 의해 도함수는 $\dfrac{1}{1 + (\ln x)^2} \cdot \dfrac{1}{x}$이다. 실수에서 아크탄젠트가 나오는 것과 상수 $i$가 필요한 것은 같은 사정이다.
:::
