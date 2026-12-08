---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.4.2절 Rouché's theorem, Exercise 5.4.8 (p.141) — 문제 '단위원판 안의 $z^5 + 4z^2 + 1$의 영점'과 같은 종류(출처는 z⁷ − 4z³ − 11 의 영점이 원환 ann(0; 1, 2) 에 몇 개 있는지 루셰 정리로 세게 한다)"
  - ref: beck-first-course-complex-analysis
    loc: "9장 연습문제 ex_9_1, source/exercises-chap9.ptx:406–442 — 문제 '단위원판 안의 $z^5 + 4z^2 + 1$의 영점'과 같은 종류(출처는 닫힌 단위원판 안의 3exp(z) − z, (1/3)exp(z) − z 의 영점과 1 ≤ |z| ≤ 2 의 z⁴ − 5z + 1 의 영점을 세게 한다)"
  - ref: lebl-guide-complex-analysis
    loc: "5.6절 Inverses of holomorphic functions, Lemma 5.6.1 과 증명 (p.146) — 문제 '단사인 정칙함수의 도함수'와 같은 결론과 같은 논법(출처는 열린집합 위의 단사인 정칙함수의 도함수가 0 이 되지 않음을, f′ 의 영점이 고립되어 있다는 것과 루셰 정리로 f − w 가 서로 다른 영점을 둘 갖는다는 것으로 보인다)"
added: 2026-12-08
---

:::exercise[$(z - 1)^3(z^2 + 4)$의 영점 세기와 지수함수를 곱한 적분]
$z$에서의 값이 $f(z) = (z - 1)^3(z^2 + 4)$인 정함수 $f$를 생각한다.

1. $f$의 영점과 그 중복도를 모두 구하라.
2. $N(f; 1, 2)$, $N(f; 1, 3)$, $N(f; 2i, 1)$을 구하라.
3. 다음 값을 구하라. 여기서 $e = \exp(1)$은 실수이다.
   $$
   \frac{1}{2\pi i} \int_{\gamma_{1,3}} \exp(z) \frac{f'(z)}{f(z)}\,dz
   $$
:::

:::solution
**(1)** $z^2 + 4 = (z - 2i)(z + 2i)$이므로 $f(z) = (z - 1)^3(z - 2i)(z + 2i)$이고, 체에는 영인자가 없으므로 $f$의 영점은 정확히 $1$, $2i$, $-2i$이다. [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (1)의 (나)로 중복도를 읽는다. 아래의 $g$는 모두 복소 다항함수이므로 [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (iii)에 의해 정함수이다.

- $1$: $g(z) = z^2 + 4$이면 $f(z) = (z - 1)^3 g(z)$이고 $g(1) = 5 \ne 0$이므로 중복도 $3$이다.
- $2i$: $g(z) = (z - 1)^3(z + 2i)$이면 $f(z) = (z - 2i)g(z)$이고 $g(2i) = (2i - 1)^3 \cdot 4i \ne 0$이므로 중복도 $1$이다.
- $-2i$: $g(z) = (z - 1)^3(z - 2i)$이면 $g(-2i) = (-2i - 1)^3 \cdot (-4i) \ne 0$이므로 중복도 $1$이다.

**(2)** 모든 영점에서 (나)가 성립하므로 아래의 원판마다 [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 가정이 성립하고($G = \mathbb{C}$), 같은 항목의 (1)에 의해 $N$은 원판 안의 영점의 중복도의 합이다. 중심에서 영점까지의 거리를 [[modulus-of-complex-number|복소수의 절댓값]]의 (1)로 구한다.

- 중심 $1$: $|1 - 1| = 0$, $|2i - 1|^2 = 1 + 4 = 5$, $|-2i - 1|^2 = 5$이므로 $2i$, $-2i$까지의 거리는 $\sqrt{5}$이다. $4 < 5 < 9$이므로 $2 < \sqrt{5} < 3$이다. 따라서 $B(1, 2)$의 영점은 $1$뿐이고 $N(f; 1, 2) = 3$이며, $B(1, 3)$에는 세 영점이 모두 있어 $N(f; 1, 3) = 3 + 1 + 1 = 5$이다.
- 중심 $2i$: $|2i - 2i| = 0$, $|1 - 2i| = \sqrt{5} > 1$, $|-2i - 2i| = 4 > 1$이므로 $B(2i, 1)$의 영점은 $2i$뿐이고 $N(f; 2i, 1) = 1$이다.

**(3)** 원 $|z - 1| = 3$ 위에는 영점이 없다((2)에서 거리는 $0$, $\sqrt{5}$, $\sqrt{5}$이고 모두 $3$이 아니다). $\exp$는 정함수이므로([[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)) [[argument-principle-on-circles|원 위의 편각 원리]]의 (3)을 $h = \exp$로 쓰면
$$
\begin{aligned}
&\frac{1}{2\pi i} \int_{\gamma_{1,3}} \exp(z) \frac{f'(z)}{f(z)}\,dz \\
&\quad = 3\exp(1) + \exp(2i) + \exp(-2i)
\end{aligned}
$$
이다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)에 의해 $\exp(-2i) = \overline{\exp(2i)}$이고, [[complex-conjugate|켤레복소수]]의 (3)에 의해 $\exp(2i) + \overline{\exp(2i)} = 2\operatorname{Re}\exp(2i)$이며, [[cosine-and-sine|코사인과 사인]]의 정의에 의해 $\operatorname{Re}\exp(2i) = \cos 2$이다. [[complex-exponential-function|복소 지수함수]]의 (2)에 의해 $\exp(1)$은 실수 $e$를 $\iota$로 옮긴 것이므로, 값은 실수인 복소수 $3e + 2\cos 2$이다.
:::

:::exercise[곱의 영점의 개수는 영점의 개수의 합]
$G$를 $(\mathbb{C}, d)$의 열린집합, $f$, $g : G \to \mathbb{C}$를 정칙함수, $a$를 복소수, $r$을 양의 실수라 하고 $C(a, r) \subseteq G$라 하자. $|z - a| = r$인 모든 $z$에서 $f(z) \ne 0$이고 $g(z) \ne 0$이라 하자. $fg$는 $z$에서의 값이 $f(z)g(z)$인 함수 $G \to \mathbb{C}$이다.
$$
\begin{aligned}
&N(fg; a, r) \\
&\quad = N(f; a, r) + N(g; a, r)
\end{aligned}
$$
임을 보여라.
:::

:::solution
$fg$는 [[complex-derivative-rules|복소 미분의 법칙]]의 (2)에 의해 정칙함수이고 $(fg)' = f'g + fg'$이다. $|z - a| = r$이면 $f(z)g(z) \ne 0$이다(체에는 영인자가 없다). 따라서 $f$, $g$, $fg$ 각각에 [[argument-principle-on-circles|원 위의 편각 원리]]의 가정이 성립하고, 그 (1)의 (i)에 의해 세 개의 $N$이 정해진다.

$G_f$, $G_g$, $G_{fg}$를 편각 원리의 (1)의 (ii)처럼 두면 $G_{fg} = G_f \cap G_g$이고, 이것은 $\gamma_{a,r}$의 상을 부분집합으로 갖는다. $G_{fg}$의 $z$에서
$$
\begin{aligned}
\frac{(fg)'(z)}{(fg)(z)} &= \frac{f'(z)g(z) + f(z)g'(z)}{f(z)g(z)} \\
&= \frac{f'(z)}{f(z)} + \frac{g'(z)}{g(z)}
\end{aligned}
$$
이다. 경로 적분은 상 위의 값으로 정해지므로 [[path-integral|경로 적분]]의 (1)(선형성)과 편각 원리의 (2)에 의해
$$
\begin{aligned}
&\iota\bigl(N(fg; a, r)\bigr) \\
&\quad = \frac{1}{2\pi i} \int_{\gamma_{a,r}} \frac{(fg)'}{fg} \\
&\quad = \frac{1}{2\pi i} \int_{\gamma_{a,r}} \frac{f'}{f} \\
&\qquad + \frac{1}{2\pi i} \int_{\gamma_{a,r}} \frac{g'}{g} \\
&\quad = \iota\bigl(N(f; a, r)\bigr) + \iota\bigl(N(g; a, r)\bigr)
\end{aligned}
$$
이다. [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 덧셈을 지키는 단사이므로 $N(fg; a, r) = N(f; a, r) + N(g; a, r)$이다.
:::

:::exercise[영점의 개수를 바꾸지 않고 반지름 늘리기]
$G$를 $(\mathbb{C}, d)$의 열린집합, $f : G \to \mathbb{C}$를 정칙함수, $a$를 복소수라 하자. $r < R$인 양의 실수 $r$, $R$에서 $C(a, R) \subseteq G$이고, $|z - a| = r$인 모든 $z$에서 $f(z) \ne 0$이라 하자. 그러면 $r < r' \le R$인 실수 $r'$이 있어, $|z - a| = r'$인 모든 $z$에서 $f(z) \ne 0$이고
$$
N(f; a, r') = N(f; a, r)
$$
임을 보여라.
:::

:::solution
$w = a + r$은 $|w - a| = r$이므로 $f(w) \ne 0$이고, $w \in C(a, s)$인 모든 실수 $s \ge r$에서 [[finitely-many-zeros-in-a-closed-disk|닫힌 원판 안의 영점은 유한 개]]의 (2)의 (ii)에 의해 $C(a, s)$의 모든 영점에서 영점의 분류의 (나)가 성립한다. $r \le s \le R$이면 $C(a, s) \subseteq C(a, R) \subseteq G$이므로 $N(f; a, s)$가 정해진다.

같은 항목의 (1)에 의해 $C(a, R)$의 영점 전체의 집합은 유한집합이고, 그 부분집합
$$
\begin{aligned}
Y = \{z \in C(a, R) :\ &f(z) = 0, \\
&r < |z - a|\}
\end{aligned}
$$
도 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)).

- $Y = \emptyset$이면 $r' = R$로 둔다.
- $Y \ne \emptyset$이면 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 $D = \{|z - a| : z \in Y\}$는 $\mathbb{R}$의 공집합이 아닌 유한 부분집합이고, [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 최솟값 $\delta = \min D$가 있다. $\delta \in D$이므로 $r < \delta \le R$이다. $r' = (r + \delta)/2$로 두면 $r < r' < \delta \le R$이다.

어느 경우든 $r < |z - a| \le r'$인 영점 $z$는 없다. 그런 $z$가 있으면 $|z - a| \le r' \le R$이므로 $z \in Y$인데, $Y = \emptyset$인 경우에 어긋나고, $Y \ne \emptyset$인 경우에는 $\delta$가 $D$의 최솟값이므로 $\delta \le |z - a| \le r' < \delta$가 되어 어긋난다. 특히 $|z - a| = r'$인 영점이 없다. 또 가정에서 $|z - a| = r$인 영점도 없다.

[[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 (3)에 의해 $M(f; a, r') - M(f; a, r)$는 $r \le |z - a| < r'$인 영점 $z$로 된 순서쌍의 집합인데, 위에서 그런 영점은 없으므로 공집합이고 원소를 $0$개 갖는다. 같은 (3)에 의해 그 개수는 $N(f; a, r') - N(f; a, r)$이므로 $N(f; a, r') = N(f; a, r)$이다.
:::

:::exercise[단위원판 안의 $z^5 + 4z^2 + 1$의 영점]
$z$에서의 값이 $p(z) = z^5 + 4z^2 + 1$인 복소 다항함수 $p$를 생각한다.

1. $|z| = 1$인 모든 $z$에서 $p(z) \ne 0$이고 $N(p; 0, 1) = 2$임을 보여라.
2. $B(0, 1)$에 있는 $p$의 영점은 실수인 복소수가 아님을 보여라.
3. $B(0, 1)$에 있는 $p$의 영점은 정확히 두 개이고, 서로 켤레이며, 둘 다 중복도가 $1$임을 보여라.
:::

:::solution
**(1)** $f(z) = 4z^2$, $g(z) = z^5 + 1$로 두면 둘 다 정함수이고([[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (iii)) $f + g = p$이다. $|z| = 1$이면 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (4)와 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)에 의해
$$
\begin{aligned}
|g(z)| &\le |z|^5 + 1 = 2 \\
&< 4 = |4z^2| = |f(z)|
\end{aligned}
$$
이다. [[rouche-theorem|루셰 정리]]의 (2)($G = \mathbb{C}$, $a = 0$, $r = 1$)에 의해 원 위에서 $p(z) \ne 0$이고 $N(p; 0, 1) = N(f; 0, 1)$이다. [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 (4)의 (i)($c = 4$, $b = 0$, $m = 2$, $|0 - 0| < 1$)에 의해 $N(f; 0, 1) = 2$이다.

**(2)** $p$의 계수는 모두 실수인 복소수이므로, [[complex-polynomial-function|복소 다항함수]]의 (7)의 (ii)에 의해 모든 실수 $x$에서 $p(\iota(x)) = \iota(x^5 + 4x^2 + 1)$이다. $\iota(x) \in B(0, 1)$이면 [[modulus-of-complex-number|복소수의 절댓값]]의 (5)에 의해 $|x| < 1$이므로 $|x^5| = |x|^5 < 1$, 곧 $x^5 > -1$이고, $4x^2 \ge 0$이므로 $x^5 + 4x^2 + 1 > 0$이다. 따라서 $p(\iota(x)) \ne 0$이고, $B(0, 1)$의 실수인 복소수는 $p$의 영점이 아니다.

**(3)** $N(p; 0, 1) = 2 \ne 0$이므로 원판 안의 영점의 개수의 (2)의 (i)에 의해 $B(0, 1)$에 $p$의 영점 $z_0$이 있다. 복소 다항함수의 (6)에 의해 $p(\overline{z_0}) = \overline{p(z_0)} = 0$이고, 절댓값의 (2)에 의해 $|\overline{z_0}| = |z_0| < 1$이므로 $\overline{z_0}$도 $B(0, 1)$에 있는 영점이다. (2)에 의해 $z_0$은 실수인 복소수가 아니므로 [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\overline{z_0} \ne z_0$이다.

따라서 $B(0, 1)$의 영점 전체의 집합은 $z_0$, $\overline{z_0}$의 두 원소를 갖고, 원판 안의 영점의 개수의 (2)의 (iii)에 의해 원소의 개수는 $N(p; 0, 1) = 2$ 이하이므로 정확히 $\{z_0, \overline{z_0}\}$이다. 같은 항목의 (1)에 의해 두 중복도의 합은 $2$이고 중복도는 자연수이므로 둘 다 $1$이다.
:::

:::exercise[단사인 정칙함수의 도함수]
$G$를 $(\mathbb{C}, d)$의 열린집합, $f : G \to \mathbb{C}$를 정칙함수, $p \in G$, $\rho$를 양의 실수라 하고 $B(p, \rho) \subseteq G$라 하자. $f$가 $B(p, \rho)$ 위에서 단사이면 $f'(p) \ne 0$임을 보여라.
:::

:::solution
$V = B(p, \rho)$, $f_V = f|_V$로 둔다. [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (ii)에 의해 $V$는 영역이고, [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 $f_V$는 정칙함수이며 $V$의 점에서 $f_V' = f'$이다. $p$와 $p + \rho/2$는 $V$의 서로 다른 점이므로 단사에서 $f_V(p) \ne f_V(p + \rho/2)$이고, $f_V$는 상수함수가 아니다.

$f'(p) = 0$이라 하고 어긋남을 이끌어 낸다.

**$f'$의 영점은 $p$ 근처에서 $p$뿐이다.** [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)에 의해 $f_V'$은 $V$ 위의 정칙함수이다. $f_V'$이 $V$에서 늘 $0$이면 영역과 도함수가 0 인 함수의 (3)에 의해 $f_V$가 상수가 되어 어긋나므로, $f_V'(w) \ne 0$인 $w \in V$가 있다. [[identity-theorem|일치 정리]]의 (4)에 의해 $f_V'$의 영점 $p$에서 영점의 분류의 (나)가 성립하고, [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (2)에 의해 실수 $s > 0$이 있어 $B(p, s) \subseteq V$이고 $0 < |z - p| < s$인 모든 $z$에서 $f'(z) \ne 0$이다.

**열린 사상 정리를 쓴다.** [[open-mapping-theorem|정칙함수의 열린 사상 정리]]의 (3)의 (i)을 $f_V$에 쓰면, $r < s$이고 그 (2)의 가정을 만족하는 양의 실수 $r$이 있다. 곧 $C(p, r) \subseteq V$이고 $0 < |z - p| \le r$인 모든 $z$에서 $f(z) \ne f(p)$이다. (2)에 의해 $h = f_V - f(p)$의 영점 $p$에서 (나)가 성립하고, 그 중복도를 $m$이라 하면 (1)의 (i)의 $\delta$와 $B(f(p), \delta)$의 모든 $w$에서 $N(f_V - w; p, r) = m$이다. $h(p) = 0$이고 $h'(p) = f'(p) = 0$이므로(상수의 미분계수는 $0$, [[complex-derivative-rules|복소 미분의 법칙]]의 (1)), 정칙함수의 영점의 (3)의 (ii)에 의해 $m \ge 2$이다.

**서로 다른 두 점에서 같은 값.** $w = f(p) + \delta/2$로 두면 $w \in B(f(p), \delta)$이고 $w \ne f(p)$이다. $f_V - w$의 $B(p, r)$에 있는 영점 $z$는 $f(z) = w \ne f(p)$이므로 $z \ne p$이고, $0 < |z - p| < r < s$이므로 $(f_V - w)'(z) = f'(z) \ne 0$이다. 정칙함수의 영점의 (3)의 (iii)에 의해 그런 영점마다 중복도는 $1$이다. $B(p, r)$의 영점을 서로 다르게 늘어놓은 열이 $z_1, \dots, z_n$이면 [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 (1)에 의해 $m = N(f_V - w; p, r) = 1 + \cdots + 1 = n$이므로 $n \ge 2$이다. 곧 $z_1 \ne z_2$이고 $f(z_1) = f(z_2) = w$인 $z_1, z_2 \in B(p, r) \subseteq B(p, \rho)$가 있어, $f$가 $B(p, \rho)$ 위에서 단사라는 것과 어긋난다.

따라서 $f'(p) \ne 0$이다.
:::

:::exercise[원 위에서 작은 함수를 더해도 영점이 생기는 경우]
$G = \mathbb{C} - \{0\}$이라 하고, $z$에서의 값이 각각 $f(z) = 1$, $g(z) = 1/(3z)$인 함수 $f$, $g : G \to \mathbb{C}$를 생각한다.

1. $f$, $g$가 정칙함수이고, $|z| = 1$인 모든 $z$에서 $|g(z)| < |f(z)|$임을 보여라.
2. $f$는 $G$에 영점이 없지만, $z$에서의 값이 $f(z) + g(z)$인 함수 $f + g$는 $B(0, 1) \cap G$에 영점을 가짐을 보여라.
3. (1)과 (2)가 [[rouche-theorem|루셰 정리]]의 (2)와 어긋나지 않는 까닭을 밝혀라.
:::

:::solution
**(1)** $G$는 열린집합이다. $f$는 상수함수이므로 [[complex-derivative|복소 미분]]의 (5)에 의해 정칙함수이고, $g$는 [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)에 의해 정칙함수이다. $|z| = 1$이면 [[modulus-of-complex-number|복소수의 절댓값]]의 (3), (4)에 의해 $|g(z)| = 1/(3|z|) = 1/3 < 1 = |f(z)|$이다.

**(2)** $f$의 값은 늘 $1 \ne 0$이므로 영점이 없다. $z = -1/3$이면 $z \in G$이고 $|z| = 1/3 < 1$이며 $f(z) + g(z) = 1 + 1/(-1) = 0$이다.

**(3)** 루셰 정리의 (2)의 결론을 이 경우에 그대로 옮기면, $f$에 영점이 없으므로 $N(f; 0, 1) = 0$이고([[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 (2)의 (i)) $N(f + g; 0, 1) = 0$이 되고, 같은 (2)의 (i)에 의해 $B(0, 1)$에 $f + g$의 영점이 없어야 한다. 이 문제의 (2)는 이것과 어긋난다.

어긋나지 않는 까닭은 루셰 정리의 가정 $C(a, r) \subseteq G$, 여기서는 $C(0, 1) \subseteq G$가 성립하지 않기 때문이다. $0 \in C(0, 1)$이지만 $0 \notin G$이다. 그래서 $N(f; 0, 1)$과 $N(f + g; 0, 1)$은 원판 안의 영점의 개수의 정의대로 정해지지 않고, 정리를 쓸 수 없다. 원 위의 부등식만으로는 원판 안의 영점을 비교할 수 없고, 함수가 닫힌 원판 전체에서 정칙이어야 한다.
:::
