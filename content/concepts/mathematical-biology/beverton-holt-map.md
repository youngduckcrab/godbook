---
title: 베버턴–홀트 사상
title_en: The Beverton–Holt Map
aliases: [베버턴-홀트 모형, 베버턴–홀트 방정식, Beverton-Holt model, Beverton-Holt equation]
kind: theorem
field: mathematical-biology
msc: ["92D25", "39A30", "37E05"]
level: undergrad
summary: 분수식 사상 Rx/(1 + x/M) 의 모든 반복을 식으로 구한다. R ≤ 1 이면 모든 점이 0 으로, R > 1 이면 양수인 모든 점이 (R − 1)M 으로 한 방향으로 수렴한다. 로지스틱 방정식의 해를 시각 1 마다 읽은 것이 바로 R > 1 인 이 사상이다.
requires: [real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, mathematical-induction, sequence, limit-of-sequence, iterates-of-a-map, exponential-function, logistic-growth-equation, continuity-of-sum-and-product, monotone-interval-maps, geometric-sequence-limit, squeeze-lemma, limit-of-sum-and-product, laws-of-exponential-function, real-power, maps-that-approach-a-fixed-point, attracting-and-repelling-fixed-points]
sources:
  - ref: luis-rodrigues-discrete-population
    loc: "4.2절 Generalized Beverton-Holt model, (4.2) (pp.11–13)"
    checked: original
    note: "출처의 사상은 μx/(1 + (μ − 1)xᶜ) (μ > 1, 0 < c ≤ 2)이고, c = 1 인 것을 고전적인 베버턴–홀트 모형이라 부른다. 이 항목의 사상에서 R > 1 이고 (R − 1)M = 1 이면 출처의 c = 1, μ = R 인 경우이다. 출처는 h(x) = 1/x 이 이 사상을 포락한다는 것으로 고정점 1 이 양수인 모든 점을 끌어들인다고 적는다. 예시 '지수가 든 더 넓은 족'이 그 부등식을 계산하고 고정점에 다가가는 사상의 (4)를 쓴 것이다. 출처는 c > 2 일 때의 국소 안정 조건 μ(c − 2) ≤ c 도 적는다(p.12). 반례 '지수가 2 보다 크면 수렴하지 않을 수 있다' 의 μ = 3, c = 4 는 이 조건을 만족하지 않는 경우이다."
  - ref: teschl-ode-dynamical-systems
    loc: "1.6절 Qualitative analysis of first-order periodic equations, (1.83) (p.30), (1.84) 와 그 증명 (p.31)"
    checked: original
    note: "출처 (1.83)은 수확이 없을 때의 시각 1 사상을 ex/(1 + (e − 1)x) 로 적고 고정점이 0 과 1 이라 한다. (4)에서 r = K = 1 인 경우이다. 출처 p.31 은 순증가하고 오목한 사상의 반복이 단조수열이라는 것으로 극한을 구한다. 이 항목은 (2)의 식에서 극한을 바로 읽는다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 한 점 구간의 경우와 반복의 식의 꼴을 고치고 리커 사상의 수렴 진술을 강하게 했다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
proof: full
---

:::statement
반복 $f^n$, 고정점, 구간 사상은 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이고, $\exp$는 [[exponential-function|지수함수]]의 것이다. $R$와 $M$은 양의 실수이고 $I$는 $0$ 이상인 실수 전체의 집합이라 하자. $x \in I$에서
$$
f(x) = \frac{Rx}{1 + x/M}
$$
로 정한 함수 $f : I \to I$를 **베버턴–홀트 사상**(Beverton–Holt map)이라 한다. $p = (R - 1)M$으로 둔다. $x \in I$이고 $n$은 $0$ 이상인 정수이다.

1. (모양과 고정점) $f$는 순증가인 연속함수이고 모든 $x$에서 $f(x) < RM$이다. $R \le 1$이면 고정점은 $0$뿐이고, $1 < R$이면 고정점은 $0$과 $p$ 둘이며 $0 < p$이다.
2. (반복의 식) $R \ne 1$이면 $s_n = \dfrac{R^n - 1}{R - 1}$로, $R = 1$이면 $s_n = n$으로 두자. 그러면 $0 \le s_n$이고
   $$
   f^n(x) = \frac{R^n x}{1 + s_n x/M}
   $$
   이다. $1 < R$이면 이것은
   $$
   f^n(x) = \frac{px}{x + (p - x)(R^{-1})^n}
   $$
   와 같다.
3. (극한) $R \le 1$이면 $f^{n+1}(x) \le f^n(x)$이고 $f^n(x)$는 $0$으로 수렴한다. $1 < R$이고 $0 < x$이면 $f^n(x)$는 $p$로 수렴한다. 이때 모든 $n$에서 $x \le p$이면 $f^n(x) \le f^{n+1}(x) \le p$이고, $p \le x$이면 $p \le f^{n+1}(x) \le f^n(x)$이다.
4. (로지스틱 방정식의 시각 $1$ 사상) $r$와 $K$가 양의 실수이고 $R = \exp(r)$, $M = \dfrac{K}{R - 1}$이라 하자. [[logistic-growth-equation|로지스틱 방정식]] $y' = ry\left(1 - \dfrac yK\right)$, $y(0) = x$의 최대 해를 $u_x$라 하면, 모든 $x \in I$와 $0$ 이상인 모든 정수 $n$에서 $f^n(x) = u_x(n)$이다. 특히 $f(x) = u_x(1)$이고 $p = K$이다.
:::

:::english
The iterates $f^n$, fixed points and interval maps are as in the entry on iterates and orbits of a map, and $\exp$ is the exponential function. Let $R$ and $M$ be positive real numbers and let $I$ be the set of all real numbers that are at least $0$. The function $f : I \to I$ defined for $x \in I$ by
$$
f(x) = \frac{Rx}{1 + x/M}
$$
is called the **Beverton–Holt map**. Put $p = (R - 1)M$. Let $x \in I$ and let $n$ be an integer that is at least $0$.

1. (Shape and fixed points) The function $f$ is strictly increasing and continuous, and $f(x) < RM$ for every $x$. If $R \le 1$, the only fixed point is $0$; if $1 < R$, the fixed points are $0$ and $p$, and $0 < p$.
2. (Formula for the iterates) Put $s_n = \dfrac{R^n - 1}{R - 1}$ if $R \ne 1$ and $s_n = n$ if $R = 1$. Then $0 \le s_n$ and
   $$
   f^n(x) = \frac{R^n x}{1 + s_n x/M}.
   $$
   If $1 < R$, this equals
   $$
   f^n(x) = \frac{px}{x + (p - x)(R^{-1})^n}.
   $$
3. (Limits) If $R \le 1$, then $f^{n+1}(x) \le f^n(x)$ and $f^n(x)$ converges to $0$. If $1 < R$ and $0 < x$, then $f^n(x)$ converges to $p$. In this case, for every $n$, we have $f^n(x) \le f^{n+1}(x) \le p$ if $x \le p$, and $p \le f^{n+1}(x) \le f^n(x)$ if $p \le x$.
4. (The time-$1$ map of the logistic equation) Let $r$ and $K$ be positive real numbers, and let $R = \exp(r)$ and $M = \dfrac{K}{R - 1}$. Let $u_x$ be the maximal solution of the logistic equation $y' = ry\left(1 - \dfrac yK\right)$, $y(0) = x$. Then $f^n(x) = u_x(n)$ for every $x \in I$ and every integer $n \ge 0$. In particular $f(x) = u_x(1)$ and $p = K$.
:::

## 직관

한 해에 한 번씩 세는 종을 생각해 봅시다. 수가 적을 때는 해마다 $R$배가 되고, 수가 많아지면 다음 해의 수가 어떤 한계 $RM$을 넘지 못한다고 가정합니다. 이 두 가지를 담은 간단한 식이 $\frac{Rx}{1 + x/M}$입니다. $x$가 $M$에 견주어 작으면 거의 $Rx$이고, 아주 크면 $RM$에 가깝습니다.

이 사상은 역수를 취하면 정체가 드러납니다. $x > 0$일 때
$$
\frac{1}{f(x)} = \frac1R \cdot \frac1x + \frac{1}{RM}
$$
이므로, 역수는 "일정한 수를 곱하고 일정한 수를 더하는" 규칙을 따릅니다. 이런 규칙은 [[first-order-linear-recurrence|일계 선형 점화식]]이고 $n$번 반복한 결과를 식으로 쓸 수 있습니다. 그래서 (2)와 같은 정확한 식이 나옵니다. 반복의 식을 이렇게 쓸 수 있는 사상은 드뭅니다.

[[logistic-growth-equation|로지스틱 방정식]]을 풀 때에도 역수를 취하면 식이 간단해졌습니다. 우연이 아닙니다. (4)는 로지스틱 방정식의 해를 시각 $0, 1, 2, \dots$에서만 읽으면 베버턴–홀트 사상의 반복이 된다고 말합니다. 그러므로 로지스틱 방정식을 한 걸음씩 세는 꼴로 충실하게 옮긴 것은 [[logistic-map|로지스틱 사상]]이 아니라 이 사상입니다. 로지스틱 사상은 매개변수에 따라 점들이 오르내리지만, 이 사상의 점들은 언제나 한 방향으로 움직입니다.

## 증명

:::idea
반복의 식은 귀납법으로 확인한다. 극한은 식에서 읽고, 방향은 $f$가 순증가라는 것에서 나온다. (4)는 두 식을 견주면 된다.
:::

:::hint
$f$를 $\dfrac{R^nx}{1 + s_nx/M}$에 적용하면 분모가 $1 + (s_n + R^n)x/M$이 된다.
:::

:::proof
$x \in I$이면 $1 + x/M \ge 1$이므로 $f(x)$가 정해지고 $0 \le f(x)$이다.

**(1)** $f$는 분모가 $0$이 아닌 분수식이므로 연속이다([[continuity-of-sum-and-product|연속함수의 연산]]). $1 + x/M = (M + x)/M$이므로
$$
f(x) = \frac{RMx}{M + x} = RM - \frac{RM^2}{M + x}
$$
이다. $M + x$는 양수이고 순증가하므로 $f$는 순증가이고, $f(x) < RM$이다. 또
$$
\begin{aligned}
f(x) - x &= \frac{x\bigl(R - 1 - x/M\bigr)}{1 + x/M} \\
&= \frac{x(p - x)}{M + x}
\end{aligned}
$$
이다. 이 등식을 ($\ast$)라 한다. 따라서 고정점은 $0$과, $p \in I$일 때의 $p$이다. $R < 1$이면 $p < 0$이고, $R = 1$이면 $p = 0$이며, $1 < R$이면 $0 < p$이다.

**(2)** $R > 1$이면 $R^n \ge 1$이고 $R < 1$이면 $R^n \le 1$이므로 $0 \le s_n$이다. $s_0 = 0$이고, $R \ne 1$이면
$$
\begin{aligned}
s_n + R^n &= \frac{R^n - 1 + R^{n+1} - R^n}{R - 1} \\
&= s_{n+1}
\end{aligned}
$$
이며 $R = 1$이면 $s_n + 1 = s_{n+1}$이다. $n = 0$이면 첫 식은 $f^0(x) = x$이다. $n$에서 첫 식이 성립하고 $D = 1 + s_nx/M$이라 하면 $D \ge 1$이고
$$
\begin{aligned}
f^{n+1}(x) &= \frac{R \cdot R^nx/D}{1 + R^nx/(DM)} \\
&= \frac{R^{n+1}x}{D + R^nx/M} \\
&= \frac{R^{n+1}x}{1 + s_{n+1}x/M}
\end{aligned}
$$
이다. 귀납법에 의해 첫 식이 성립한다.

$1 < R$이라 하자. $s_n/M = (R^n - 1)/p$이므로 첫 식의 분자와 분모에 양수 $p(R^{-1})^n$을 곱하면 분자는 $px$이고 분모는
$$
\begin{aligned}
&p(R^{-1})^n + \bigl(1 - (R^{-1})^n\bigr)x \\
&\quad = x + (p - x)(R^{-1})^n
\end{aligned}
$$
이다. 이것이 둘째 식이다.

**(3)** $f$는 순증가이므로 [[monotone-interval-maps|단조인 함수의 반복]]의 (2)의 (i)에 의해, $x \le f(x)$이면 모든 $n$에서 $f^n(x) \le f^{n+1}(x)$이고 $f(x) \le x$이면 모든 $n$에서 $f^{n+1}(x) \le f^n(x)$이다.

$R \le 1$이면 $p \le 0 \le x$이므로 ($\ast$)에 의해 $f(x) \le x$이고, $f^n(x)$는 $n$에 대하여 줄어들기만 한다. $R < 1$이면 (2)에 의해 $0 \le f^n(x) \le R^nx$이고 $R^n$은 $0$으로 수렴하므로([[geometric-sequence-limit|등비수열의 극한]]) $f^n(x)$는 $0$으로 수렴한다. $R = 1$이면 $n \ge 1$에서 $0 \le f^n(x) = \frac{x}{1 + nx/M} \le \frac Mn$이므로 $f^n(x)$는 $0$으로 수렴한다([[squeeze-lemma|조임 정리]]).

$1 < R$이고 $0 < x$라 하자. $0 < R^{-1} < 1$이므로 $(R^{-1})^n$은 $0$으로 수렴하고, (2)의 둘째 식의 분모는 $x \ne 0$으로 수렴한다. [[limit-of-sum-and-product|극한의 연산]]에 의해 $f^n(x)$는 $\frac{px}{x} = p$로 수렴한다. $x \le p$이면 ($\ast$)에 의해 $x \le f(x)$이므로 $f^n(x) \le f^{n+1}(x)$이고, $f$가 순증가이고 $f(p) = p$이므로 귀납법에 의해 모든 $n$에서 $f^n(x) \le p$이다. $p \le x$이면 부등호의 방향을 모두 바꾼 것이 성립한다.

**(4)** $0 < r$이므로 $1 < R$이고 $M > 0$이며 $p = (R - 1)M = K$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (3)에 의해 $(R^{-1})^n = \exp(-rn)$이므로, (2)의 둘째 식은
$$
f^n(x) = \frac{Kx}{x + (K - x)\exp(-rn)}
$$
이다. $0 \le x$이므로 [[logistic-growth-equation|로지스틱 방정식과 그 해]]의 (1)에 의해 $0$ 이상인 모든 실수가 $u_x$의 최대 구간에 들고, 오른쪽 변은 $u_x(n)$이다.
:::

## 예시와 반례

:::example[R = 2, M = 10 인 반복]
수는 만든 것입니다. $p = 10$이고 $f(x) = \frac{2x}{1 + x/10} = \frac{20x}{10 + x}$입니다. $x = 2$에서 출발하면 $f(2) = \frac{40}{12} = \frac{10}{3}$, $f^2(2) = \frac{200/3}{40/3} = 5$, $f^3(2) = \frac{100}{15} = \frac{20}{3}$입니다. (2)의 둘째 식은 $f^n(2) = \frac{20}{2 + 8 \cdot 2^{-n}}$이고, $n = 1, 2, 3$에서 $\frac{20}{6}$, $\frac{20}{4}$, $\frac{20}{3}$으로 같은 값을 줍니다.
:::

:::example[지수가 든 더 넓은 족]
$R > 1$이고 $0 < c \le 2$일 때 양의 실수 $x$에 $F(x) = \dfrac{Rx}{1 + (R - 1)x^c}$를 대응시키는 함수를 봅시다. $x^c$는 [[real-power|실수 거듭제곱]]입니다. $c = 1$이면 $M = \frac{1}{R - 1}$인 베버턴–홀트 사상이고 $F(1) = 1$입니다. 이때 모든 $x > 0$에서 $F^n(x)$는 $1$로 수렴합니다.

$x > 1$이면 $1 < x^c \le x^2$입니다. $1 + (R - 1)x^c > R$이므로 $F(x) < x$이고, $1 + (R - 1)x^c \le 1 + (R - 1)x^2 < Rx^2$이므로 $F(x) > \frac1x$입니다. $0 < x < 1$이면 $x^2 \le x^c < 1$이므로 부등호가 모두 뒤집혀 $x < F(x) < \frac1x$입니다. 어느 쪽이든 $|\ln F(x)| < |\ln x|$이고, [[maps-that-approach-a-fixed-point|고정점에 다가가는 사상]]의 (4)를 $p = 1$로 쓸 수 있습니다. $c > 1$이면 $F$가 순증가가 아닐 수 있어서 (3)처럼 한 방향으로 움직인다는 것은 쓸 수 없습니다.
:::

:::counterexample[지수가 2 보다 크면 수렴하지 않을 수 있다]
위의 족에서 $R = 3$, $c = 4$이면 $F(x) = \dfrac{3x}{1 + 2x^4}$이고
$$
F'(1) = \frac{3 \cdot 3 - 3 \cdot 8}{9} = -\frac53
$$
입니다. $|F'(1)| > 1$이므로 [[attracting-and-repelling-fixed-points|끌어당기는 고정점과 밀어내는 고정점]]의 (2)에 의해 $1$은 밀어내는 고정점이고 끌어당기는 고정점이 아닙니다. 그래서 모든 $x > 0$에서 $1$로 수렴할 수는 없습니다.
:::

## 확인 질문

:::check[R > 1 일 때 0 에서 출발하면 어떻게 될까요?]
$f(0) = 0$이므로 계속 $0$입니다. (3)에서 $0 < x$라는 조건을 뺄 수 없는 까닭입니다. $0$보다 조금이라도 크면 결국 $p$로 갑니다.
:::

:::check[시각 1 대신 시각 1/2 마다 로지스틱 방정식의 해를 읽으면 어떤 사상이 나올까요?]
역시 베버턴–홀트 사상입니다. [[logistic-growth-equation|로지스틱 방정식과 그 해]]의 (1)의 식에 $t = \frac12$을 넣은 것은 (4)에서 $r$를 $\frac r2$로 바꾼 것과 같으므로, $R = \exp\left(\frac r2\right)$, $M = \frac{K}{R - 1}$인 사상입니다. 그 사상을 두 번 반복하면 시각 $1$ 사상이 됩니다.
:::
