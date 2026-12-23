---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "21.5절 Exercises, 연습문제 1 (c) (p.275) — 문제 '제곱근과 i 의 합의 켤레'와 같은 종류(제곱근과 i 로 만든 합의 최소다항식을 구한다); 연습문제 27 (p.277) — 문제 '초월수의 일차식의 비'와 같은 발상(초월적인 α 를 붙인 체 F(α) 의 원소 가운데 F 에 속하지 않는 것은 모두 초월적이다)"
added: 2026-12-23
---

:::exercise[차수를 바꾸지 않는 계산]
$z$가 차수 $d$인 대수적 수라 하자.

1. $r$, $s$가 유리수이고 $r \ne 0$이면 $\iota(r) z + \iota(s)$는 차수가 $d$인 대수적 수임을 보여라.
2. $z \ne 0$이면 $\dfrac{1}{z}$은 차수가 $d$인 대수적 수임을 보여라.
3. $z^2$의 차수가 $d$보다 작은 $z$의 예를 들어라.
:::

:::solution
[[algebraic-number|대수적 수와 초월수]]의 (4)의 (ii)에 의해 $f^{\iota}(z) = 0$이고 $\deg f = d$인 $f = \sum_{k=0}^{d} c_k X^k \in \mathbb{Z}[X]$가 있다. $c_d \ne 0$이다.

**1.** $w = \iota(r) z + \iota(s)$로 두고
$$
g = \sum_{k=0}^{d} c_k r^{-k} (X - s)^k \in \mathbb{Q}[X]
$$
라 하자. $r^{-k}$은 $r^k$의 역수이다. $(X - s)^k$은 차수가 $k$인 모닉 다항식이므로([[degree-of-a-polynomial|다항식의 차수]]의 (5)) $g$의 $d$차 계수는 $c_d r^{-d} \ne 0$이고 $d$보다 높은 차수의 계수는 $0$이다. 곧 $g \ne 0$이고 $\deg g = d$이다. $w - \iota(s) = \iota(r) z$이므로
$$
\begin{aligned}
g^{\iota}(w) &= \sum_{k=0}^{d} \iota(c_k r^{-k})\, \iota(r)^k z^k \\
&= f^{\iota}(z) = 0
\end{aligned}
$$
이다. 대수적 수와 초월수의 (1)에 의해 $w$는 대수적 수이고, (4)의 (iii)에 의해 $w$의 차수는 $d$ 이하이다.

방금 보인 것을 $w$와 유리수 $\dfrac{1}{r}$, $-\dfrac{s}{r}$에 쓰면, $z = \iota\Bigl(\dfrac{1}{r}\Bigr) w + \iota\Bigl(-\dfrac{s}{r}\Bigr)$의 차수 $d$는 $w$의 차수 이하이다. 따라서 $w$의 차수는 $d$이다.

**2.** 계수의 순서를 뒤집은 $h = \sum_{k=0}^{d} c_{d-k} X^k$를 생각하자. $h$의 상수항은 $c_d \ne 0$이므로 $h \ne 0$이고 $\deg h \le d$이다. 또
$$
\begin{aligned}
h^{\iota}\Bigl(\frac{1}{z}\Bigr) &= \sum_{k=0}^{d} \iota(c_{d-k}) \frac{1}{z^k} \\
&= \frac{1}{z^d} \sum_{k=0}^{d} \iota(c_{d-k})\, z^{d-k} \\
&= \frac{f^{\iota}(z)}{z^d} = 0
\end{aligned}
$$
이다. 1에서와 같이 $\dfrac{1}{z}$은 대수적 수이고 그 차수는 $d$ 이하이다. 같은 것을 $\dfrac{1}{z}$에 쓰면 $z$의 차수 $d$는 $\dfrac{1}{z}$의 차수 이하이다. 따라서 두 차수는 같다.

**3.** $z = i$는 $X^2 + 1$의 근이고 $\iota(\mathbb{Q})$의 원소가 아니므로, 대수적 수와 초월수의 (4)의 (i)과 (iii)에 의해 차수가 $2$이다. $z^2 = -1$은 $\iota(\mathbb{Q})$의 원소이므로 차수가 $1$이다.
:::

:::exercise[세제곱근의 분모]
$x = \sqrt[3]{\dfrac{5}{4}}$라 하자.

1. $x$가 $4X^3 - 5$의 근이라는 것에서 [[denominators-of-algebraic-numbers|대수적 수의 분모]]의 (1)이 주는 자연수 $l$을 구하라.
2. 정수 $l$에 대하여 $\iota(lx)$가 대수적 정수인 것은 정확히 $l$이 짝수일 때임을 보여라. 따라서 1의 $l$은 조건을 만족하는 가장 작은 자연수가 아니다.
:::

:::solution
**1.** [[nth-root|n제곱근]]의 정의에 의해 $x^3 = \dfrac{5}{4}$이므로 $4x^3 - 5 = 0$이고, $f = 4X^3 - 5$에 대하여 $f^{\iota}(\iota(x)) = 0$이다. 최고차계수가 $4$이므로 대수적 수의 분모의 (1)에 의해 $\iota(4)\iota(x) = \iota(4x)$는 대수적 정수이다. 곧 $l = 4$이다.

**2.** *$l$이 짝수일 때.* $l = 2m$($m$은 정수)이라 하면
$$
(lx)^3 = 8m^3 \cdot \frac{5}{4} = 10 m^3
$$
이다. 따라서 $\iota(lx)$는 정수 계수의 모닉 다항식 $X^3 - 10m^3$을 $\iota$로 옮긴 다항식의 근이고, [[algebraic-integer|대수적 정수]]의 정의에 의해 대수적 정수이다.

*$\iota(lx)$가 대수적 정수일 때.* [[algebraic-integers-form-a-ring|대수적 정수의 합과 곱]]에 의해 대수적 정수의 곱은 대수적 정수이므로 그 세제곱
$$
\iota\bigl((lx)^3\bigr) = \iota\Bigl(\frac{5l^3}{4}\Bigr) = \frac{\iota(5l^3)}{\iota(4)}
$$
도 대수적 정수이다. [[rational-algebraic-integers|유리수인 대수적 정수]]의 (2)에 의해 $4 \mid 5l^3$이고, 특히 $5l^3$은 짝수이다. $2$는 소수이고 $5$를 나누지 않으므로 [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 $2 \mid l$이다.

가장 작은 자연수는 $l = 2$이다. 최고차계수를 곱하는 방법은 늘 되는 $l$ 하나를 줄 뿐이고 가장 작은 것을 준다고 말하지 않는다.
:::

:::exercise[초월수의 일차식의 비]
$t$가 초월수이고 $\alpha$, $\beta$, $\gamma$, $\delta$가 대수적 수이며 $\gamma$와 $\delta$가 둘 다 $0$은 아니라 하자.

1. $\gamma t + \delta \ne 0$임을 보여라.
2. $w = \dfrac{\alpha t + \beta}{\gamma t + \delta}$로 두자. $w$가 대수적 수인 것은 정확히 $\alpha\delta = \beta\gamma$일 때임을 보여라.
3. $\dfrac{\alpha t + \sqrt{2}}{\sqrt{2}\, t + 1}$가 대수적 수가 되는 대수적 수 $\alpha$를 모두 구하고, 그때의 값을 구하라.
:::

:::solution
**1.** $\gamma \ne 0$이면 [[arithmetic-of-transcendental-numbers|초월수의 계산]]의 (1)의 (ii)와 (i)에 의해 $\gamma t + \delta$는 초월수이므로 $0$이 아니다. $\gamma = 0$이면 가정에서 $\delta \ne 0$이고 $\gamma t + \delta = \delta \ne 0$이다.

**2.** *$w$가 대수적 수일 때.* $\alpha t + \beta = w(\gamma t + \delta)$이므로
$$
(\alpha - w\gamma)\, t = w\delta - \beta
$$
이다. [[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (1)에 의해 $\alpha - w\gamma$와 $w\delta - \beta$는 대수적 수이다. $\alpha - w\gamma \ne 0$이면 $t = \dfrac{w\delta - \beta}{\alpha - w\gamma}$가 대수적 수가 되어 어긋난다. 따라서 $\alpha = w\gamma$이고, 위의 등식에서 $\beta = w\delta$이다. 그러면 $\alpha\delta = w\gamma\delta = \beta\gamma$이다.

*$\alpha\delta = \beta\gamma$일 때.* $\gamma \ne 0$이면
$$
\begin{aligned}
\alpha(\gamma t + \delta) &= \alpha\gamma t + \beta\gamma \\
&= \gamma(\alpha t + \beta)
\end{aligned}
$$
이므로 $w = \dfrac{\alpha}{\gamma}$이고 대수적 수이다. $\gamma = 0$이면 $\delta \ne 0$이고 $\alpha\delta = 0$이므로 $\alpha = 0$이며, $w = \dfrac{\beta}{\delta}$는 대수적 수이다.

**3.** $\beta = \gamma = \sqrt{2}$, $\delta = 1$은 대수적 수이고 $\gamma \ne 0$이다. 2에 의해 조건은 $\alpha \cdot 1 = \sqrt{2} \cdot \sqrt{2} = 2$이다. 곧 $\alpha = 2$뿐이고, 그때의 값은 $\dfrac{\alpha}{\gamma} = \dfrac{2}{\sqrt{2}} = \sqrt{2}$이다.
:::

:::exercise[두 식이 대수적 수일 때]
$x$, $y$를 복소수라 하자.

1. $x + y$와 $x^2 + y^2$이 대수적 수이면 $x$와 $y$는 모두 대수적 수임을 보여라.
2. $x^2 y$와 $x y^2$이 $0$이 아닌 대수적 수이면 $x$와 $y$는 모두 대수적 수임을 보여라.
3. 2에서 "$0$이 아닌"을 빼면 성립하지 않음을 보여라.
:::

:::solution
**1.** [[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (1)에 의해
$$
xy = \frac{(x + y)^2 - (x^2 + y^2)}{2}
$$
도 대수적 수이다. $x$와 $y$ 가운데 적어도 하나가 초월수라면 [[arithmetic-of-transcendental-numbers|초월수의 계산]]의 (3)에 의해 $x + y$와 $xy$ 가운데 적어도 하나가 초월수가 되어 어긋난다. 따라서 둘 다 대수적 수이다.

**2.** $x^2 y \ne 0$이므로 $x \ne 0$, $y \ne 0$이다. 대수적 수 전체의 체의 (1)에 의해
$$
\begin{aligned}
\frac{(x^2 y)^2}{x y^2} &= \frac{x^4 y^2}{x y^2} = x^3, \\
\frac{(x y^2)^2}{x^2 y} &= \frac{x^2 y^4}{x^2 y} = y^3
\end{aligned}
$$
은 대수적 수이다. 같은 항목의 (2)의 (ii)를 $n = 3$에 쓰면 $x$와 $y$는 대수적 수이다.

**3.** [[existence-of-transcendental-numbers|초월수의 존재]]의 (1)에 의해 초월수 $x$가 있다. $y = 0$으로 두면 $x^2 y = xy^2 = 0$은 대수적 수이지만 $x$는 대수적 수가 아니다.
:::

:::exercise[제곱근과 i 의 합의 켤레]
$z = \sqrt{7} + i$라 하자.

1. $z$는 $f = X^4 - 12X^2 + 64$를 $\iota$로 옮긴 다항식의 근임을 보이고, 그 다항식의 근을 모두 구하라.
2. $z$의 차수가 $4$임을 보이고, $z$의 $\iota(\mathbb{Q})$ 위의 켤레를 모두 구하라.
3. [[lexicographic-order-on-complex-numbers|복소수의 사전식 순서]]로 2의 켤레를 작은 것부터 늘어놓아라.
:::

:::solution
**1.** $z^2 = 7 - 1 + 2\sqrt{7}\,i = 6 + 2\sqrt{7}\,i$이므로 $(z^2 - 6)^2 = -28$이고
$$
\begin{aligned}
0 &= (z^2 - 6)^2 + 28 \\
&= z^4 - 12z^2 + 64
\end{aligned}
$$
이다. 곧 $f^{\iota}(z) = 0$이다. $f^{\iota}$은 $X$의 짝수 차수의 항만 있으므로 $-z$도 근이고, 계수가 실수인 복소수이므로 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (4)의 (i)에 의해 $\overline{z}$와 $-\overline{z}$도 근이다. 네 수
$$
\begin{gathered}
z = \sqrt{7} + i, \quad \overline{z} = \sqrt{7} - i, \\
-\overline{z} = -\sqrt{7} + i, \quad -z = -\sqrt{7} - i
\end{gathered}
$$
는 서로 다르다. [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)에 의해 차수가 $4$인 $f^{\iota}$의 근은 $4$개 이하이므로 이 넷이 근의 전부이다.

**2.** $m$을 $z$의 $\iota(\mathbb{Q})$ 위의 최소다항식, $d$를 그 차수라 하자. $f^{\iota}(z) = 0$이므로 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (4)에 의해 $\iota(\mathbb{Q})[X]$에서 $m \mid f^{\iota}$이고, $d \le 4$이다. 또 [[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (4)의 (ii)에 의해 $\overline{z}$는 $m$의 근이다. $d$가 $1$, $2$, $3$이 아님을 보인다.

- *$d = 1$이 아니다.* $z$는 실수인 복소수가 아니므로 $\iota(\mathbb{Q})$의 원소가 아니다. [[algebraic-number|대수적 수와 초월수]]의 (4)의 (i)에 의해 $d \ne 1$이다.
- *$d = 2$가 아니다.* $d = 2$이면 $m$은 차수가 $2$인 모닉 다항식이고 서로 다른 $z$, $\overline{z}$를 근으로 갖는다. $m$과 $(X - z)(X - \overline{z})$는 둘 다 모닉이고 차수가 $2$이므로 그 차는 $0$이거나 차수가 $1$ 이하인데, 서로 다른 두 근을 가지므로 인수 정리와 근의 개수의 (4)에 의해 $0$이다. 곧
  $$
  \begin{aligned}
  m &= (X - z)(X - \overline{z}) \\
  &= X^2 - 2\sqrt{7}\,X + 8
  \end{aligned}
  $$
  이다. $7$은 제곱수가 아니므로 $\sqrt{7}$은 무리수이고([[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)) $2\sqrt{7}$도 무리수이다. 이것은 $m \in \iota(\mathbb{Q})[X]$와 어긋난다.
- *$d = 3$이 아니다.* $d = 3$이면 $f^{\iota} = mg$인 $g \in \iota(\mathbb{Q})[X]$는 차수가 $1$이고 $\iota(\mathbb{Q})$에 근을 갖는다. 그 근은 $f^{\iota}$의 근이면서 실수인 복소수이다. 그런데 1의 네 근은 모두 허수부가 $1$이거나 $-1$이다.

따라서 $d = 4$이다. $m \mid f^{\iota}$이고 둘 다 차수가 $4$인 모닉이므로 $m = f^{\iota}$이다. $z$의 $\iota(\mathbb{Q})$ 위의 켤레는 $m$의 근 전체, 곧 1의 네 수이다.

**3.** 먼저 실수부를 견주고, 실수부가 같으면 허수부를 견준다. $-\sqrt{7} < \sqrt{7}$이고 $-1 < 1$이므로
$$
\begin{aligned}
-\sqrt{7} - i &\prec_{\mathrm{lex}} -\sqrt{7} + i \\
&\prec_{\mathrm{lex}} \sqrt{7} - i \\
&\prec_{\mathrm{lex}} \sqrt{7} + i
\end{aligned}
$$
이다.
:::

:::exercise[단위원 위의 초월수]
$|z| = 1$인 복소수 $z$ 전체의 집합을 $U$라 하자.

1. $z \in U$에 대하여, $z$가 대수적 수인 것은 정확히 실수 $\operatorname{Re} z$가 대수적 수일 때임을 보여라.
2. $t$가 초월수인 실수이면 $\dfrac{t - i}{t + i}$는 $U$에 속하는 초월수임을 보여라.
3. $U$에 속하는 초월수 전체의 집합은 비가산임을 보여라.
:::

:::solution
**1.** $x = \operatorname{Re} z$, $y = \operatorname{Im} z$로 두자. $z$가 대수적 수이면 [[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (3)의 (i)에 의해 $x$는 대수적 수이다.

거꾸로 $x$가 대수적 수라 하자. [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $x^2 + y^2 = 1$이므로 $y^2 = 1 - x^2$은 대수적 수이고, 대수적 수 전체의 체의 (2)의 (ii)에 의해 $y$도 대수적 수이다. 다시 (3)의 (i)에 의해 $z$는 대수적 수이다.

**2.** $t$는 실수이므로 $t + i \ne 0$이고 $\overline{t + i} = t - i$이다. 복소수의 절댓값의 (2)와 (4)에 의해
$$
\Bigl|\frac{t - i}{t + i}\Bigr| = \frac{|t - i|}{|t + i|} = 1
$$
이다. 이 수를 $w$라 하자. $w$가 대수적 수라 하면 $t - i = w(t + i)$에서
$$
(1 - w)\, t = i(1 + w)
$$
이다. $w = 1$이면 $0 = 2i$가 되어 어긋나므로 $w \ne 1$이고 $t = \dfrac{i(1 + w)}{1 - w}$이다. $i$와 $w$가 대수적 수이므로 대수적 수 전체의 체의 (1)에 의해 $t$도 대수적 수가 되어 어긋난다. 따라서 $w$는 초월수이다.

**3.** 초월수인 실수 전체의 집합을 $T$, $U$에 속하는 초월수 전체의 집합을 $V$라 하자. 2에 의해 $t$에서의 값이 $\dfrac{t - i}{t + i}$인 함수 $T \to V$가 있다. 2의 계산에서 값 $w$는 $1$이 아니고 $\iota(t) = \dfrac{i(1 + w)}{1 - w}$는 $w$로 정해지므로 이 함수는 단사이다. $V$가 가산이라면 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (2)의 (ii)에 의해 $T$도 가산이다. 그런데 [[existence-of-transcendental-numbers|초월수의 존재]]의 (1)에 의해 $T$는 비가산이다. 따라서 $V$는 비가산이다.
:::

:::exercise[대수적 수를 한꺼번에 피하기]
$A$를 $\mathbb{R}$의 가산 부분집합이라 하자.

1. 모든 $a \in A$에서 $a + t$가 초월수인 실수 $t$가 있음을 보여라.
2. 1의 $t$를, $0$이 아닌 모든 $a \in A$에서 $at$도 초월수이도록 잡을 수 있음을 보여라.
3. $A = \mathbb{R}$이면 1을 만족하는 $t$가 없음을 보여라.
:::

:::solution
실수인 대수적 수 전체의 집합을 $R$로 쓴다. [[algebraic-numbers-are-countable|대수적 수 전체는 가산 무한 집합이다]]의 (3)에 의해 $R$은 가산이다. 1과 2를 함께 보인다.

**1, 2.** [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (3)에 의해 $R \times A$는 가산이다. $(\alpha, a)$에서의 값이 $\alpha - a$인 함수 $R \times A \to \mathbb{R}$의 상
$$
B_1 = \{\alpha - a : \alpha \in R,\ a \in A\}
$$
는 같은 항목의 (2)의 (i)에 의해 가산이다. $A - \{0\}$은 $A$의 부분집합이므로 (1)에 의해 가산이고, 마찬가지로
$$
B_2 = \Bigl\{\frac{\alpha}{a} : \alpha \in R,\ a \in A - \{0\}\Bigr\}
$$
도 가산이다. (5)에 의해 $B_1 \cup B_2$는 가산이다.

[[existence-of-transcendental-numbers|초월수의 존재]]의 (1)에 의해 $\mathbb{R}$은 비가산인 부분집합을 가지므로, 가산집합의 부분집합·상·곱집합의 (1)에 의해 $\mathbb{R}$은 가산이 아니다. 따라서 $B_1 \cup B_2 \ne \mathbb{R}$이고, $B_1 \cup B_2$에 속하지 않는 실수 $t$가 있다.

$a \in A$라 하자. $a + t$가 대수적 수라면 $\alpha = a + t \in R$이고 $t = \alpha - a \in B_1$이 되어 어긋난다. 따라서 $a + t$는 초월수이다. $a \in A$이고 $a \ne 0$일 때 $at$가 대수적 수라면 $\alpha = at \in R$이고 $t = \dfrac{\alpha}{a} \in B_2$가 되어 어긋난다. 따라서 $at$는 초월수이다.

**3.** $t$를 아무 실수라 하자. $a = -t$는 $A = \mathbb{R}$의 원소이고 $a + t = 0$은 대수적 수이다. 곧 어떤 $t$도 1을 만족하지 않는다. 1에서 $A$가 가산이라는 가정을 뺄 수 없다.
:::
