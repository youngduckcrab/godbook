---
title: 매끄러운 이음 다항식
title_en: Smooth Transition Polynomial
aliases: [이음 함수, 매끄러운 이음 함수, 0 과 1 을 잇는 7차식, smooth transition function, transition polynomial, smoothstep]
kind: lemma
field: real-analysis
msc: ["26A24"]
level: undergrad
summary: "u ≤ 0 에서 0, u ≥ 1 에서 1 이고 그 사이에서 35u⁴ − 84u⁵ + 70u⁶ − 20u⁷ 인 함수 p 는 세 번 미분가능하고 셋째 도함수까지 연속이다. p 는 단조증가이고 0 ≤ p ≤ 1 이며 p(1 − u) = 1 − p(u) 이다. 도함수의 크기는 차례로 35/16, 84/(5√5), 105/2 이하이고, 0 부터 1 까지의 적분은 1/2 이다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, interval, real-valued-function, continuous-function, derivative, differentiable-implies-continuous, derivative-rules, derivative-of-power, chain-rule, one-sided-limit, limit-and-one-sided-limits, one-sided-derivative, derivative-and-monotonicity, higher-derivative, riemann-integral, oriented-integral, antiderivative-and-integral-of-power]
proof: full
sources:
  - ref: chin-clt-individual-swapping
    loc: "2. Proof of Theorem 1, Lemma 2 (p.2)와 그 증명 (p.2–3)"
    checked: original
    note: "출처는 Lemma 2 의 증명에서 t ≤ x − η 이면 f(t) = 1, t ≥ x 이면 f(t) = 0 이고 처음 세 도함수가 유계인 세 번 미분가능한 함수 f : ℝ → [0, 1] 를 쓰고, 이런 함수를 때로 'smooth transition functions' 라 부른다고 적는다(p.3, 112–115줄). 그런 함수의 식은 적지 않는다. 이 항목은 0 에서 1 로 올라가는 함수 하나를 7차식으로 적고, 출처가 유계라고만 한 세 도함수의 상한을 수로 계산한다. 식과 상한의 계산은 이 사이트가 썼다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
구간은 [[interval]]의 것이고, 단조증가는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이며, 세 번 미분가능과 $k$계 도함수는 [[higher-derivative|고계 도함수]]의 것이다. $f^{(1)}$, $f^{(2)}$, $f^{(3)}$을 $f'$, $f''$, $f'''$으로 쓴다. 방향 있는 적분은 [[oriented-integral]]의 것이고, 제곱근은 [[square-root-exists|제곱근의 존재]]의 것이다.

**이음 함수.** 실수 $u$에 대하여
$$
\begin{aligned}
&u \le 0 \text{이면 } p(u) = 0, \\
&0 < u < 1 \text{이면} \\
&\quad p(u) = 35u^4 - 84u^5 \\
&\qquad\qquad + 70u^6 - 20u^7, \\
&1 \le u \text{이면 } p(u) = 1
\end{aligned}
$$
로 정한 함수를 $p : \mathbb{R} \to \mathbb{R}$라 하자. $u = 0$과 $u = 1$에서 가운데 식의 값은 각각 $0$과 $1$이므로, 가운데 식은 $0 \le u \le 1$인 모든 $u$에서 $p(u)$와 같다.

다음이 성립한다.

1. (도함수의 식) $p$는 세 번 미분가능하고 $p$, $p'$, $p''$, $p'''$은 모두 연속함수이다. $0 \le u \le 1$이면
   $$
   \begin{aligned}
   p'(u) &= 140u^3(1 - u)^3, \\
   p''(u) &= 420u^2(1 - u)^2(1 - 2u), \\
   p'''(u) &= 840u(1 - u) \\
   &\qquad \cdot (1 - 5u + 5u^2)
   \end{aligned}
   $$
   이고, $u \le 0$이거나 $1 \le u$이면 $p'(u) = p''(u) = p'''(u) = 0$이다.
2. (단조와 대칭) $p$는 단조증가이고, 모든 실수 $u$에서 $0 \le p(u) \le 1$이고 $p(1 - u) = 1 - p(u)$이다. 특히 $p(1/2) = 1/2$이다.
3. (도함수의 상한) 모든 실수 $u$에서
   $$
   \begin{gathered}
   |p'(u)| \le \frac{35}{16}, \\
   |p''(u)| \le \frac{84}{5\sqrt{5}}, \\
   |p'''(u)| \le \frac{105}{2}
   \end{gathered}
   $$
   이다. 세 부등식 모두 등호가 성립하는 $u$가 있다. 또 $\dfrac{84}{5\sqrt{5}} < \dfrac{188}{25} = 7.52$이다.
4. (적분) $\displaystyle\int_0^1 p(u)\,du = \frac{1}{2}$이다.
:::

:::english
Intervals are those of the entry on intervals, increasing functions those of the entry on derivatives and monotonicity, and three times differentiable functions and $k$th derivatives those of the entry on higher derivatives. We write $f'$, $f''$, $f'''$ for $f^{(1)}$, $f^{(2)}$, $f^{(3)}$. Oriented integrals are those of the entry on oriented integrals, and square roots those of the entry on the existence of square roots.

**Transition function.** Let $p : \mathbb{R} \to \mathbb{R}$ be the function given for real $u$ by
$$
\begin{aligned}
&p(u) = 0 \text{ if } u \le 0, \\
&p(u) = 35u^4 - 84u^5 \\
&\qquad\quad + 70u^6 - 20u^7 \\
&\quad \text{if } 0 < u < 1, \\
&p(u) = 1 \text{ if } 1 \le u.
\end{aligned}
$$
At $u = 0$ and $u = 1$ the middle formula has the values $0$ and $1$, so it equals $p(u)$ for every $u$ with $0 \le u \le 1$.

The following hold.

1. (Formulas for the derivatives) $p$ is three times differentiable, and $p$, $p'$, $p''$, $p'''$ are all continuous. If $0 \le u \le 1$, then
   $$
   \begin{aligned}
   p'(u) &= 140u^3(1 - u)^3, \\
   p''(u) &= 420u^2(1 - u)^2(1 - 2u), \\
   p'''(u) &= 840u(1 - u) \\
   &\qquad \cdot (1 - 5u + 5u^2),
   \end{aligned}
   $$
   and if $u \le 0$ or $1 \le u$, then $p'(u) = p''(u) = p'''(u) = 0$.
2. (Monotonicity and symmetry) $p$ is increasing, and for every real $u$, $0 \le p(u) \le 1$ and $p(1 - u) = 1 - p(u)$. In particular $p(1/2) = 1/2$.
3. (Bounds on the derivatives) For every real $u$,
   $$
   \begin{gathered}
   |p'(u)| \le \frac{35}{16}, \\
   |p''(u)| \le \frac{84}{5\sqrt{5}}, \\
   |p'''(u)| \le \frac{105}{2}.
   \end{gathered}
   $$
   In each of the three inequalities there is a $u$ for which equality holds. Moreover $\dfrac{84}{5\sqrt{5}} < \dfrac{188}{25} = 7.52$.
4. (Integral) $\displaystyle\int_0^1 p(u)\,du = \frac{1}{2}$.
:::

## 직관

값이 $0$에서 $1$로 올라가는 가장 간단한 길은 한 점에서 뛰는 것이지만, 그런 함수는 그 점에서 연속도 아닙니다. 직선으로 이으면 연속이지만 꺾이는 두 점에서 미분가능하지 않습니다. $p$는 길이 $1$인 구간에서 $0$부터 $1$까지 올라가면서 셋째 도함수까지 끊기지 않게 만든 함수입니다.

식은 도함수에서 거꾸로 얻습니다. $u = 0$과 $u = 1$에서 바깥의 상수와 셋째 도함수까지 맞으려면 $p'$이 두 점에서 충분히 빠르게 $0$이 되어야 합니다. $u^3(1 - u)^3$이 그런 식입니다. 이것을 적분하면 7차식이 나오고, 앞의 수 $140$은 $u = 1$에서 값이 $1$이 되게 맞춘 것입니다. $u^3(1 - u)^3$은 $u$를 $1 - u$로 바꾸어도 같으므로 올라가는 모양이 가운데 점 $u = 1/2$에 대하여 대칭이고, 그래서 (2)의 등식과 (4)의 값 $1/2$이 나옵니다.

(3)의 상한은 $v = u(1 - u)$를 쓰면 한 변수의 간단한 식이 됩니다. $u$가 $0$부터 $1$까지 움직이는 동안 $v$는 $0$과 $1/4$ 사이에 있고 $(1 - 2u)^2 = 1 - 4v$입니다.

## 증명

:::idea
이음점에서 두 조각의 값과 미분계수가 맞으면 이은 함수가 미분가능하다는 것을 먼저 보이고, 그것을 $p$, $p'$, $p''$에 차례로 쓴다. 상한은 $v = u(1 - u)$에 관한 부등식으로 바꾸어 완전제곱으로 정리한다.
:::

:::hint
이음점의 왼쪽과 오른쪽에서 따로 차분몫의 극한을 구해 보세요. 한쪽에서는 이은 함수가 다항함수 하나와 같습니다.
:::

:::hint
$|p''(u)|$는 제곱하면 $420^2 v^4(1 - 4v)$입니다. $v = 1/5$에서 가장 크리라고 보고 $1/3125 - v^4(1 - 4v)$를 인수분해해 보세요.
:::

:::proof
$P(u) = 35u^4 - 84u^5 + 70u^6 - 20u^7$로 정한 함수를 $P : \mathbb{R} \to \mathbb{R}$라 하자. [[derivative-of-power|거듭제곱 함수의 미분]]의 (1)과 [[derivative-rules|미분법]]의 (6)에 의해 $P$는 미분가능하고, 도함수도 거듭제곱의 상수배의 합이므로 다시 미분할 수 있다. 계산하면 모든 실수 $u$에서
$$
\begin{aligned}
P'(u) &= 140u^3 - 420u^4 \\
&\quad + 420u^5 - 140u^6 \\
&= 140u^3(1 - u)^3, \\
P''(u) &= 420u^2 - 1680u^3 \\
&\quad + 2100u^4 - 840u^5 \\
&= 420u^2(1 - u)^2(1 - 2u), \\
P'''(u) &= 840u - 5040u^2 \\
&\quad + 8400u^3 - 4200u^4 \\
&= 840u(1 - u) \\
&\qquad \cdot (1 - 5u + 5u^2)
\end{aligned}
$$
이다. 오른쪽의 인수분해는 펼쳐서 확인한다. 특히 $P(0) = 0$, $P(1) = 35 - 84 + 70 - 20 = 1$이고, $P'$, $P''$, $P'''$은 $0$과 $1$에서 모두 $0$이다.

**이어 붙이기.** $q_1$, $q_2$, $q_3 : \mathbb{R} \to \mathbb{R}$가 $q_1(0) = q_2(0)$, $q_2(1) = q_3(1)$을 만족한다고 하자. $u \le 0$이면 $q_1(u)$, $0 \le u \le 1$이면 $q_2(u)$, $1 \le u$이면 $q_3(u)$를 값으로 하는 함수를 $w : \mathbb{R} \to \mathbb{R}$라 하자. 가정에 의해 $u = 0$과 $u = 1$에서 두 줄의 값이 같으므로 $w$는 잘 정해진다. 다음 둘을 보인다.

- (가) $q_1$, $q_2$, $q_3$이 연속함수이면 $w$는 연속함수이다.
- (나) $q_1$, $q_2$, $q_3$이 미분가능하고 $q_1'(0) = q_2'(0)$, $q_2'(1) = q_3'(1)$이면 $w$는 미분가능하고, $w'$은 $q_1'$, $q_2'$, $q_3'$을 같은 방법으로 이은 함수이다.

실수 $c$를 하나 잡는다. $c \le 0$이면 $l = q_1$, $0 < c \le 1$이면 $l = q_2$, $1 < c$이면 $l = q_3$으로 두고, $c < 0$이면 $r = q_1$, $0 \le c < 1$이면 $r = q_2$, $1 \le c$이면 $r = q_3$으로 둔다. 그러면 양의 실수 $\delta$가 있어
$$
\begin{aligned}
&c - \delta < x \le c \text{이면 } w(x) = l(x), \\
&c \le x < c + \delta \text{이면 } w(x) = r(x)
\end{aligned}
$$
이다. 실제로 $c \notin \{0, 1\}$이면 $\delta$를 $|c|$와 $|c - 1|$ 가운데 작은 것으로, $c \in \{0, 1\}$이면 $\delta = 1$로 두면 된다.

(가) $l$과 $r$가 $c$에서 연속이므로 [[limit-and-one-sided-limits|극한과 두 한쪽 극한]]의 (5)에 의해 $l$은 $c$에서 왼쪽에서 $l(c) = w(c)$로, $r$는 오른쪽에서 $r(c) = w(c)$로 수렴한다. [[one-sided-limit|한쪽 극한]]의 (6)의 (i)과 (8)에 의해 $w$도 $c$에서 왼쪽과 오른쪽에서 $w(c)$로 수렴하고, 다시 앞 항목의 (5)에 의해 $w$는 $c$에서 연속이다.

(나) $c - \delta < x < c$이면 $w(x) = l(x)$이고 $w(c) = l(c)$이므로 $w$의 $c$에서의 차분몫과 $l$의 $c$에서의 차분몫은 $x$에서 값이 같다. $l$이 $c$에서 미분가능하므로 [[one-sided-derivative|한쪽 미분계수]]의 (4)에 의해 $l$은 $c$에서 왼쪽 미분가능하고 왼쪽 미분계수는 $l'(c)$이다. 한쪽 극한의 (6)의 (i)에 의해 $w$도 $c$에서 왼쪽 미분가능하고 왼쪽 미분계수는 $l'(c)$이다. 같은 까닭으로(한쪽 극한의 (8)) $w$는 $c$에서 오른쪽 미분가능하고 오른쪽 미분계수는 $r'(c)$이다. $c \notin \{0, 1\}$이면 $l = r$이고, $c = 0$이면 $l'(c) = q_1'(0) = q_2'(0) = r'(c)$, $c = 1$이면 $l'(c) = q_2'(1) = q_3'(1) = r'(c)$이다. 한쪽 미분계수의 (2)에 의해 $w$는 $c$에서 미분가능하고 $w'(c) = l'(c)$이다. 이 값은 $q_1'$, $q_2'$, $q_3'$을 이은 함수의 $c$에서의 값이다.

**1의 증명.** 값이 $0$인 상수함수를 $o$, 값이 $1$인 상수함수를 $e$라 하자. 둘의 도함수는 $o$이다([[derivative]]의 (1)). $p$는 $o$, $P$, $e$를 이은 함수이고, $P(0) = 0$, $P(1) = 1$, $P'(0) = P'(1) = 0$이므로 (나)에 의해 $p$는 미분가능하고 $p'$은 $o$, $P'$, $o$를 이은 함수이다. $P'(0) = P'(1) = 0$이고 $P''(0) = P''(1) = 0$이므로 다시 (나)에 의해 $p'$은 미분가능하고 $(p')'$은 $o$, $P''$, $o$를 이은 함수이다. $P''(0) = P''(1) = 0$이고 $P'''(0) = P'''(1) = 0$이므로 한 번 더 (나)를 쓰면 $(p')'$은 미분가능하고 그 도함수는 $o$, $P'''$, $o$를 이은 함수이다. [[higher-derivative|고계 도함수]]의 (1), (2)에 의해 $p$는 세 번 미분가능하고 $p'' = (p')'$, $p''' = (p'')'$이다. 위의 식으로 진술의 세 식과 $u \le 0$, $1 \le u$에서의 값이 나온다.

$p$, $p'$, $p''$은 미분가능하므로 [[differentiable-implies-continuous|미분가능하면 연속이다]]의 (2)에 의해 연속함수이다. $P'''$도 미분가능하므로 연속함수이고 $P'''(0) = P'''(1) = 0$이므로, (가)를 $o$, $P'''$, $o$에 쓰면 $p'''$은 연속함수이다.

**2의 증명.** $0 \le u \le 1$이면 $u^3 \ge 0$이고 $(1 - u)^3 \ge 0$이므로 $p'(u) \ge 0$이고, 그 밖의 $u$에서는 $p'(u) = 0$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $p$는 단조증가이다. $u \le 0$이면 $p(u) = 0$이고 $1 \le u$이면 $p(u) = 1$이다. $0 \le u \le 1$이면 단조증가이므로 $0 = p(0) \le p(u) \le p(1) = 1$이다.

대칭. $u \le 0$이면 $1 \le 1 - u$이므로 $p(1 - u) = 1 = 1 - p(u)$이고, $1 \le u$이면 $1 - u \le 0$이므로 $p(1 - u) = 0 = 1 - p(u)$이다. $0 \le u \le 1$인 경우를 위해 $s(u) = P(u) + P(1 - u)$로 정한 다항함수 $s : \mathbb{R} \to \mathbb{R}$를 생각한다. [[chain-rule|연쇄 법칙]]의 (2)에 의해 $u$에서의 값이 $P(1 - u)$인 함수의 도함수는 $u$에서 $-P'(1 - u)$이고, $P'(1 - u) = 140(1 - u)^3u^3 = P'(u)$이므로 $s'(u) = 0$이다. 도함수와 증가·감소의 (1)에 의해 $s$는 상수함수이고 그 값은 $s(0) = P(0) + P(1) = 1$이다. $0 \le u \le 1$이면 $0 \le 1 - u \le 1$이므로 $p(u) + p(1 - u) = s(u) = 1$이다. $u = 1/2$로 두면 $2p(1/2) = 1$이다.

**3의 증명.** $u \le 0$이거나 $1 \le u$이면 세 도함수가 모두 $0$이므로 부등식은 자명하다. $0 \le u \le 1$이라 하고 $v = u(1 - u)$로 두자. $0 \le v$이고 $(1 - 2u)^2 = 1 - 4u + 4u^2 = 1 - 4v$이다. 왼쪽이 $0$ 이상이므로 $v \le 1/4$이다. $u = 1/2$이면 $v = 1/4$이다.

첫째. $|p'(u)| = 140v^3 \le 140/64 = 35/16$이고, $u = 1/2$에서 등호가 성립한다.

둘째. $|p''(u)|^2 = 420^2v^4(1 - 2u)^2 = 420^2v^4(1 - 4v)$이다. 펼치면
$$
\begin{aligned}
&\frac{1}{3125} - v^4(1 - 4v) \\
&= \Bigl(v - \frac{1}{5}\Bigr)^2 \\
&\quad \cdot \Bigl(4v^3 + \frac{3v^2}{5} + \frac{2v}{25} + \frac{1}{125}\Bigr)
\end{aligned}
$$
임을 확인할 수 있고, $0 \le v$이므로 오른쪽은 $0$ 이상이다. 따라서 $|p''(u)|^2 \le 420^2/3125$이다. $3125 = 25^2 \cdot 5$이므로 이 수는 $\bigl(420/(25\sqrt{5})\bigr)^2 = \bigl(84/(5\sqrt{5})\bigr)^2$이고, [[power-of-a-real-number|거듭제곱]]의 (6)의 (iii)에 의해 $|p''(u)| \le 84/(5\sqrt{5})$이다. $u = (1 - 1/\sqrt{5})/2$로 두면 $\sqrt{5} > 1$이므로 $0 < u < 1$이고, $1 - 2u = 1/\sqrt{5}$, $1 - 4v = 1/5$, 곧 $v = 1/5$이어서 $p''(u) = 420 \cdot \dfrac{1}{25} \cdot \dfrac{1}{\sqrt{5}} = \dfrac{84}{5\sqrt{5}}$이다.

셋째. $1 - 5u + 5u^2 = 1 - 5v$이므로 $p'''(u) = 840v(1 - 5v)$이다. 한편으로
$$
\begin{aligned}
&840v(1 - 5v) \\
&\quad = 42 - 4200\Bigl(v - \frac{1}{10}\Bigr)^2 \\
&\quad \le 42
\end{aligned}
$$
이다. 다른 한편으로 $v \le 1/4$이므로 $1 - 5v \ge -1/4$이고, $0 \le v \le 1/4$이므로 $v(1 - 5v) \ge -v/4 \ge -1/16$이어서 $840v(1 - 5v) \ge -105/2$이다. $42 \le 105/2$이므로 $|p'''(u)| \le 105/2$이다. $u = 1/2$이면 $v = 1/4$이고 $p'''(1/2) = 840 \cdot \frac{1}{4} \cdot \bigl(-\frac{1}{4}\bigr) = -\frac{105}{2}$이다.

끝으로 $105^2 = 11025 < 11045 = 5 \cdot 47^2$이므로 $(105/47)^2 < 5 = (\sqrt{5})^2$이고, 거듭제곱의 (6)의 (iii)에 의해 $105/47 < \sqrt{5}$이다. 따라서
$$
\frac{84}{5\sqrt{5}} < \frac{84 \cdot 47}{5 \cdot 105} = \frac{188}{25}
$$
이다.

**4의 증명.** $[0, 1]$에서 $p = P$이므로 [[riemann-integral]]의 (4)에 의해 $\int_0^1 p = \int_0^1 P$이다. $G(u) = 7u^5 - 14u^6 + 10u^7 - \frac{5}{2}u^8$으로 정한 함수의 도함수는 $P$이므로, [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (2)에 의해
$$
\begin{aligned}
\int_0^1 P &= G(1) - G(0) \\
&= 7 - 14 + 10 - \frac{5}{2} = \frac{1}{2}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[몇 점에서의 값]
$p(1/2) = 1/2$이고
$$
\begin{aligned}
p(1/4) &= \frac{35}{4^4} - \frac{84}{4^5} + \frac{70}{4^6} - \frac{20}{4^7} \\
&= \frac{2240 - 1344 + 280 - 20}{4^7} \\
&= \frac{1156}{16384} = \frac{289}{4096}
\end{aligned}
$$
입니다. 이 값은 약 $0.0706$이고, (2)에 의해 $p(3/4) = 3807/4096$, 약 $0.9294$입니다. 직선으로 이은 함수라면 $1/4$과 $3/4$이었을 값입니다. $p$는 양 끝에서 천천히, 가운데에서 빠르게 올라가고, 가장 가파른 기울기는 $p'(1/2) = 35/16$입니다.
:::

:::example[늘이고 옮긴 이음 함수]
$a$가 실수이고 $\delta$가 양의 실수일 때 $g(x) = p\bigl((x - a)/\delta\bigr)$로 정한 함수 $g$는 $x \le a$에서 $0$, $a + \delta \le x$에서 $1$입니다. [[chain-rule|연쇄 법칙]]을 쓸 때마다 $1/\delta$이 하나씩 나오므로 $|g'(x)| \le 35/(16\delta)$, $|g''(x)| \le 84/(5\sqrt{5}\,\delta^2)$, $|g'''(x)| \le 105/(2\delta^3)$입니다. 짧은 구간에서 올라가게 할수록 도함수의 상한은 커집니다. 예를 들어 $\delta = 1/10$이면 셋째 도함수의 상한은 $52500$입니다.
:::

:::counterexample[3u² − 2u³ 으로 이은 함수는 두 번 미분가능하지 않다]
$u \le 0$이면 $0$, $0 \le u \le 1$이면 $3u^2 - 2u^3$, $1 \le u$이면 $1$인 함수를 $w$라 합시다. $3u^2 - 2u^3$의 도함수 $6u - 6u^2$은 $0$과 $1$에서 $0$이므로, 증명의 이어 붙이기 (나)에 의해 $w$는 미분가능합니다. 그러나 $w'$은 $u \le 0$에서 $0$이고 $0 \le u \le 1$에서 $6u - 6u^2$이므로, $0$에서의 왼쪽 미분계수는 $0$이고 오른쪽 미분계수는 $6$입니다. [[one-sided-derivative|한쪽 미분계수]]의 (2)에 의해 $w'$은 $0$에서 미분가능하지 않고, $w$는 두 번 미분가능하지 않습니다.
:::

## 확인 질문

:::check[p 는 네 번 미분가능한가?]
아닙니다. $u \le 0$에서 $p'''(u) = 0$이므로 $p'''$의 $0$에서의 왼쪽 미분계수는 $0$입니다. $0 \le u \le 1$에서는 $p'''(u) = 840u - 5040u^2 + 8400u^3 - 4200u^4$이므로 오른쪽 미분계수는 $840$입니다. 둘이 다르므로 $p'''$은 $0$에서 미분가능하지 않습니다. 네 번까지 미분할 수 있게 하려면 $p'$을 $u^4(1 - u)^4$의 상수배로 잡으면 됩니다.
:::

:::check[둘째 도함수의 부호가 바뀌는 곳은 어디인가?]
$p''(u) = 420u^2(1 - u)^2(1 - 2u)$이므로 $0 < u < 1/2$에서 양수, $1/2 < u < 1$에서 음수이고, $u = 1/2$에서 $0$입니다. 곧 기울기는 $u = 1/2$까지 커지다가 그 뒤로 작아집니다. (3)의 상한 $84/(5\sqrt{5})$은 $u = (1 - 1/\sqrt{5})/2$, 약 $0.276$에서 값으로 나오고, 대칭인 점 $u = (1 + 1/\sqrt{5})/2$에서는 부호만 바뀐 값이 나옵니다.
:::
