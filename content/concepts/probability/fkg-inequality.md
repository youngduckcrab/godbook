---
title: FKG 부등식
title_en: FKG Inequality
aliases: [포르타윈–카스텔레인–지니브르 부등식, 양의 상관, FKG 조건, 격자 조건, Fortuin–Kasteleyn–Ginibre inequality, FKG lattice condition, positive association]
kind: theorem
field: probability
msc: ["60E15", "82B20"]
level: undergrad
summary: 두 값만 갖는 배열 위의 확률이 최소와 최대에 대한 곱의 부등식을 만족하면, 증가함수 두 개는 음의 상관을 갖지 않는다. 자리마다 독립인 확률은 이 조건을 등호로 만족한다.
requires: [four-functions-theorem, holley-inequality, discrete-probability-space, conditional-probability, expectation, linearity-of-expectation, product-probability-space, number-of-functions, finite-set, sum-over-a-finite-set, product-over-a-finite-set-in-a-commutative-ring, order-properties-of-reals, mathematical-induction, indicator-function]
proof: full
sources:
  - ref: mathlib4-four-functions
    loc: "보조정리 fkg (FourFunctions.lean:372)"
    checked: original
    note: "출처는 분배격자 위의 값이 0 이상인 함수와, 값이 0 이상인 증가함수 둘에 대하여 (1)의 첫 부등식을 증명한다. 네 함수 정리에 넣는 함수의 선택이 이 항목과 같다."
  - ref: duminil-copin-ising-potts-lectures
    loc: "1.3.1 소절, Theorem 1.6 (p.11), 그 가운데 (FKG)와 증명 (p.12), Exercise 11의 2번 (p.13)"
    checked: original
    note: "Theorem 1.6은 무작위 덩어리 모형에서 증가사건 둘의 부등식을 증명한다. 조건부 확률과 처음 확률을 한 자리의 조건으로 비교하는 증명이라 이 항목과 다르다. Exercise 11의 2번은 (3)의 조건에서 증가사건의 부등식을 얻으라는 문제이다."
  - ref: bollobas-riordan-harris-kesten
    loc: "2절, Lemma 1과 그 아래의 문단 (p.3)"
    checked: original
    note: "출처의 Lemma 1은 자리마다 독립인 확률에서 증가사건 둘의 부등식이고, 해리스의 결과라고 적는다. (4)의 분포에 (2)의 (i)을 쓴 것이다. 출처는 자리의 개수에 대한 귀납으로 증명하며, 감소사건 둘의 경우와 증가사건과 감소사건의 경우도 적는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$S$는 유한집합이고 $D = \{a, b\}$, $a < b$이다($a$, $b$는 실수). $\omega \le \omega'$, $\omega \wedge \omega'$, $\omega \vee \omega'$은 [[four-functions-theorem|네 함수 정리]]의 (3)의 것이고, $D^S$ 위의 확률 질량 함수, 증가함수와 감소함수, 증가사건과 감소사건, $\omega^{s+}$, $\omega^{s-}$는 [[holley-inequality|홀리 부등식]]의 것이다.

**FKG 조건.** 값이 $0$ 이상인 함수 $w : D^S \to \mathbb{R}$가 **FKG 조건**(FKG lattice condition)을 만족한다는 것은 정확히 모든 $\omega$, $\omega' \in D^S$에서
$$
w(\omega)\,w(\omega') \le w(\omega \wedge \omega')\,w(\omega \vee \omega')
$$
일 때이다. $c$가 양수이면 $w$가 FKG 조건을 만족하는 것과 $cw$가 만족하는 것은 같은 말이다.

$\mu$가 $D^S$ 위의 확률 질량 함수이고 $P$, $\mathbb{E}$가 그 확률과 [[expectation|기댓값]]이라 하자. 다음이 성립한다.

1. (FKG 부등식) $\mu$가 FKG 조건을 만족하고 $f$, $g : D^S \to \mathbb{R}$가 둘 다 증가함수이거나 둘 다 감소함수이면
   $$
   \mathbb{E}(f)\,\mathbb{E}(g) \le \mathbb{E}(fg)
   $$
   이다. 하나가 증가함수이고 다른 하나가 감소함수이면 $\mathbb{E}(fg) \le \mathbb{E}(f)\,\mathbb{E}(g)$이다.
2. (사건, 여러 개, 조건부) $\mu$가 FKG 조건을 만족한다고 하자.
   - (i) $\mathcal{A}$, $\mathcal{B}$가 둘 다 증가사건이거나 둘 다 감소사건이면 $P(\mathcal{A})P(\mathcal{B}) \le P(\mathcal{A} \cap \mathcal{B})$이고, 하나가 증가사건이고 다른 하나가 감소사건이면 $P(\mathcal{A} \cap \mathcal{B}) \le P(\mathcal{A})P(\mathcal{B})$이다.
   - (ii) $n$이 자연수이고 $f_1, \dots, f_n$이 값이 $0$ 이상인 증가함수이면 $\mathbb{E}(f_1)\cdots\mathbb{E}(f_n) \le \mathbb{E}(f_1\cdots f_n)$이다. 값이 $0$ 이상인 감소함수 $n$개에서도 같다. 특히 증가사건 $n$개의 교집합의 확률은 확률들의 곱 이상이고, 감소사건 $n$개도 그렇다.
   - (iii) $\mathcal{B}$가 증가사건이고 $P(\mathcal{B}) > 0$이면 모든 증가사건 $\mathcal{A}$에서 [[conditional-probability|조건부 확률]] $P(\mathcal{A} \mid \mathcal{B})$는 $P(\mathcal{A})$ 이상이다.
3. (두 자리의 조건) $w : D^S \to \mathbb{R}$의 값이 모두 양수라 하자. $s \ne t$인 모든 $s$, $t \in S$와 모든 $\omega \in D^S$에서
   $$
   \begin{aligned}
   &w\bigl((\omega^{s+})^{t-}\bigr)\,w\bigl((\omega^{s-})^{t+}\bigr) \\
   &\quad \le w\bigl((\omega^{s+})^{t+}\bigr)\,w\bigl((\omega^{s-})^{t-}\bigr)
   \end{aligned}
   $$
   이면 $w$는 FKG 조건을 만족한다. 거꾸로 FKG 조건을 만족하면 이 부등식이 성립한다. $|S| \le 1$이면 늘 만족한다.
4. (자리마다 독립인 확률) $s \in S$마다 $D$ 위의 확률 질량 함수 $m_s$가 정해져 있고 모든 $\omega$에서 $\mu(\omega) = \prod_{s \in S} m_s(\omega(s))$이면, $\mu$는 FKG 조건을 등호로 만족한다. $S = \{1, \dots, n\}$, $n \ge 1$이면 이것은 [[product-probability-space|곱 확률공간]]의 확률이다.
:::

:::english
Let $S$ be a finite set, $a < b$ real numbers and $D = \{a, b\}$. A nonnegative function $w : D^S \to \mathbb{R}$ satisfies the **FKG lattice condition** if $w(\omega)w(\omega') \le w(\omega \wedge \omega')w(\omega \vee \omega')$ for all $\omega, \omega' \in D^S$. For $c > 0$, $w$ satisfies it if and only if $cw$ does. Let $\mu$ be a probability mass function on $D^S$ with probability $P$ and expectation $\mathbb{E}$. The following hold.

1. (**FKG inequality**) If $\mu$ satisfies the FKG lattice condition and $f, g : D^S \to \mathbb{R}$ are both increasing or both decreasing, then $\mathbb{E}(fg) \ge \mathbb{E}(f)\mathbb{E}(g)$. If one is increasing and the other is decreasing, then $\mathbb{E}(fg) \le \mathbb{E}(f)\mathbb{E}(g)$.
2. (Events, several functions, conditioning) Let $\mu$ satisfy the FKG lattice condition.
   - (i) If $\mathcal{A}, \mathcal{B}$ are both increasing events or both decreasing events, then $P(\mathcal{A} \cap \mathcal{B}) \ge P(\mathcal{A})P(\mathcal{B})$; if one is increasing and the other is decreasing, then $P(\mathcal{A} \cap \mathcal{B}) \le P(\mathcal{A})P(\mathcal{B})$.
   - (ii) If $n$ is a natural number and $f_1, \dots, f_n$ are nonnegative increasing functions, then $\mathbb{E}(f_1 \cdots f_n) \ge \mathbb{E}(f_1)\cdots\mathbb{E}(f_n)$, and the same holds for $n$ nonnegative decreasing functions. In particular the probability of the intersection of $n$ increasing events, or of $n$ decreasing events, is at least the product of their probabilities.
   - (iii) If $\mathcal{B}$ is an increasing event with $P(\mathcal{B}) > 0$, then $P(\mathcal{A} \mid \mathcal{B}) \ge P(\mathcal{A})$ for every increasing event $\mathcal{A}$.
3. (Two-site condition) Let all values of $w : D^S \to \mathbb{R}$ be positive. If $w((\omega^{s+})^{t-})w((\omega^{s-})^{t+}) \le w((\omega^{s+})^{t+})w((\omega^{s-})^{t-})$ for all $s \ne t$ in $S$ and all $\omega \in D^S$, then $w$ satisfies the FKG lattice condition. Conversely the FKG lattice condition implies this inequality. If $|S| \le 1$, the condition always holds.
4. (Independent sites) If $m_s$ is a probability mass function on $D$ for each $s \in S$ and $\mu(\omega) = \prod_{s \in S} m_s(\omega(s))$ for all $\omega$, then $\mu$ satisfies the FKG lattice condition with equality. For $S = \{1, \dots, n\}$, $n \ge 1$, this is the probability of the product probability space.
:::

## 직관

증가하는 두 양은 같은 쪽을 좋아합니다. 자리의 값이 높을수록 둘 다 커지거나 그대로이니, 하나가 크다는 소식은 다른 하나도 작지 않으리라는 짐작을 돕습니다. 자리가 하나뿐이고 확률이 무엇이든 이 짐작은 맞습니다. 자리가 여럿이면 자리끼리 서로 밀어내는 확률에서는 틀릴 수 있습니다. 한 자리가 높으면 다른 자리가 낮아지기 때문입니다. FKG 조건은 그런 밀어냄이 없다는 것을 식으로 적은 것입니다.

(3)은 그 조건을 두 자리에서만 확인해도 된다고 말합니다. 나머지를 고정하고 두 자리 $s$, $t$를 보았을 때, 둘이 같은 값인 두 배열의 가중치의 곱이 다른 값인 두 배열의 곱보다 작지 않으면 됩니다. 이징 모형에서 $s$와 $t$ 사이의 상호작용이 $0$ 이상이면 바로 그렇습니다.

(4)의 경우를 스며들기에서 해리스 부등식이라 부릅니다. 자리마다 독립이라고 해서 증가함수 둘이 독립인 것은 아니라는 점에 주의합니다. 같은 자리를 함께 쓰면 음이 아닌 상관이 생깁니다.

## 증명

:::idea
네 함수 정리에 $\mu f$, $\mu g$, $\mu$, $\mu fg$를 넣는다. 두 자리의 조건은 "한 자리의 조건부 확률이 둘레에 대하여 증가한다"는 말이고, 홀리 부등식의 (2)를 $\mu_1 = \mu_2$에 쓰면 FKG 조건이 된다.
:::

:::hint
$f$와 $g$에 상수를 더해도 $\mathbb{E}(fg) - \mathbb{E}(f)\mathbb{E}(g)$는 변하지 않는다.
:::

:::hint
(3)에서는 $w(\omega^{s+})/w(\omega^{s-})$가 $\omega$의 $t$에서의 값을 올릴 때 줄지 않는다는 것을 보라.
:::

:::proof
**(1)** 실수 $c$, $c'$에서 [[linearity-of-expectation|기댓값의 선형성]]의 (2)에 의해
$$
\begin{aligned}
&\mathbb{E}\bigl((f + c)(g + c')\bigr) \\
&\qquad - \mathbb{E}(f + c)\,\mathbb{E}(g + c') \\
&\quad = \mathbb{E}(fg) - \mathbb{E}(f)\,\mathbb{E}(g)
\end{aligned}
$$
이다. $f$, $g$가 증가함수라 하자. $D^S$가 유한집합이므로 상수를 더해 $f$, $g$의 값이 모두 $0$ 이상이라고 해도 된다. $\omega \le \omega \vee \omega'$이고 $\omega' \le \omega \vee \omega'$이므로 $f(\omega)g(\omega') \le (fg)(\omega \vee \omega')$이고, FKG 조건과 곱하면
$$
\begin{aligned}
&\mu(\omega)f(\omega) \cdot \mu(\omega')g(\omega') \\
&\quad \le \mu(\omega \wedge \omega') \\
&\qquad \cdot \mu(\omega \vee \omega')\,(fg)(\omega \vee \omega')
\end{aligned}
$$
이다. 네 함수 정리의 (3)에 의해 $\mathbb{E}(f)\mathbb{E}(g) \le 1 \cdot \mathbb{E}(fg)$이다.

$f$, $g$가 감소함수이면 $-f$, $-g$에 쓴다. $f$가 증가함수이고 $g$가 감소함수이면 $f$, $-g$에 쓰면 $-\mathbb{E}(f)\mathbb{E}(g) \le -\mathbb{E}(fg)$이다.

**(2)** (i) 지시함수에 (1)을 쓴다. 두 지시함수의 곱은 교집합의 지시함수이다.

(ii) $n = 1$이면 등식이다. $n$에서 성립한다고 하자. $f_1\cdots f_n$은 $0$ 이상인 증가함수들의 곱이므로 증가함수이다. (1)과 $0 \le \mathbb{E}(f_{n+1})$에 의해
$$
\begin{aligned}
&\mathbb{E}(f_1\cdots f_nf_{n+1}) \\
&\quad \ge \mathbb{E}(f_1\cdots f_n)\,\mathbb{E}(f_{n+1}) \\
&\quad \ge \mathbb{E}(f_1)\cdots\mathbb{E}(f_{n+1})
\end{aligned}
$$
이다. 감소함수도 $0$ 이상이면 곱이 감소함수이므로 같은 귀납이 된다. 지시함수의 값은 $0$ 이상이다.

(iii) (i)의 부등식을 $P(\mathcal{B})$로 나눈다.

**(3)** 부등식이 성립한다고 하자. $r(s, \omega) = w(\omega^{s+})/w(\omega^{s-})$로 두면, 이 값은 $\omega(s)$에 따라 달라지지 않는다. $s \ne t$이면 $(\omega^{s+})^{t-} = (\omega^{t-})^{s+}$처럼 두 자리를 바꾸는 순서는 상관없으므로 가정은
$$
r(s, \omega^{t-}) \le r(s, \omega^{t+})
$$
이라는 것과 같다. $\omega \le \omega'$이면 $\omega(t) = a$이고 $\omega'(t) = b$인 자리 $t$를 하나씩 올려 $\omega$에서 $\omega'$에 이를 수 있다. $t = s$를 올릴 때 $r(s, \cdot)$는 변하지 않고 $t \ne s$를 올릴 때는 줄지 않으므로 $r(s, \omega) \le r(s, \omega')$이다.

$w$를 그 합으로 나눈 $\mu_0$은 값이 모두 양수인 확률 질량 함수이고 $w$와 같은 $r$를 갖는다. 홀리 부등식의 (2)의 $q$는 $r/(1 + r) = 1 - 1/(1 + r)$이므로 $r$가 줄지 않으면 $q$도 줄지 않는다. 그래서 $\mu_1 = \mu_2 = \mu_0$으로 둔 홀리 부등식의 (2)의 가정이 성립하고, 홀리의 조건은 $\mu_0$의 FKG 조건이다. 합을 곱하면 $w$도 만족한다.

거꾸로 FKG 조건에 $(\omega^{s+})^{t-}$와 $(\omega^{s-})^{t+}$를 넣으면 최소는 $(\omega^{s-})^{t-}$, 최대는 $(\omega^{s+})^{t+}$이다. $|S| \le 1$이면 두 배열은 늘 $\omega \le \omega'$이거나 $\omega' \le \omega$이므로 최소와 최대가 두 배열 자신이고 등호가 성립한다.

**(4)** 자리마다 $\omega(s)$, $\omega'(s)$ 둘은 순서를 빼면 그 최소와 최대이다. 따라서 $m_s(\omega(s))\,m_s(\omega'(s)) = m_s\bigl((\omega \wedge \omega')(s)\bigr)\,m_s\bigl((\omega \vee \omega')(s)\bigr)$이고, [[product-over-a-finite-set-in-a-commutative-ring|유한집합 위의 곱]]의 (4)의 (i)에 의해 모든 $s$에서 곱하면 등식이 나온다. $S = \{1, \dots, n\}$이면 $\mu$는 곱 확률공간의 확률 질량 함수의 정의와 같다.
:::

## 예시와 반례

:::example[동전 세 번에서 앞면이 많다는 두 사건]
$S = \{1, 2, 3\}$, $D = \{0, 1\}$이고 자리마다 독립으로 $1$이 나올 확률이 $\frac{1}{2}$이라 합시다. $\mathcal{A}$를 "$1$번이나 $2$번이 $1$", $\mathcal{B}$를 "$2$번이나 $3$번이 $1$"이라 하면 둘 다 증가사건이고 확률은 $\frac{3}{4}$입니다. $\mathcal{A} \cap \mathcal{B}$는 "$2$번이 $1$이거나, $1$번과 $3$번이 둘 다 $1$"이므로 확률이 $\frac{1}{2} + \frac{1}{8} = \frac{5}{8}$이고, $\frac{9}{16} \le \frac{5}{8}$입니다.
:::

:::counterexample[서로 밀어내는 두 자리]
$S = \{1, 2\}$이고 $\mu$가 $(1, 0)$과 $(0, 1)$에서 $\frac{1}{2}$, 나머지 두 배열에서 $0$이라 합시다. $\omega = (1, 0)$, $\omega' = (0, 1)$에서 FKG 조건의 왼쪽은 $\frac{1}{4}$이고 오른쪽은 $0$이라 조건이 깨집니다. "$1$번이 $1$"과 "$2$번이 $1$"은 증가사건이고 확률이 $\frac{1}{2}$씩이지만, 둘이 함께 일어날 확률은 $0$입니다.
:::

:::counterexample[값이 0인 배열이 있을 때의 두 자리 조건]
(3)에서 값이 모두 양수라는 가정을 빼면 결론이 깨질 수 있습니다. $S = \{1, 2, 3, 4\}$, $D = \{0, 1\}$이고 $w$가 $(1, 1, 0, 0)$과 $(0, 0, 1, 1)$에서 $1$, 나머지에서 $0$이라 합시다. 두 자리에서만 다른 배열의 쌍에서는 부등식의 왼쪽이 늘 $0$입니다. 값이 양수인 두 배열은 네 자리에서 모두 다르기 때문입니다. 그러나 이 두 배열을 FKG 조건에 넣으면 왼쪽은 $1$이고 오른쪽은 $w(0, 0, 0, 0)\,w(1, 1, 1, 1) = 0$입니다.
:::

## 확인 질문

:::check[증가함수 f의 분산이 0 이상이라는 것도 FKG 부등식에서 나오는가?]
$g = f$로 두면 $\mathbb{E}(f)^2 \le \mathbb{E}(f^2)$입니다. 다만 이것은 FKG 조건이나 증가함수라는 가정이 없어도 성립합니다. FKG 부등식의 힘은 서로 다른 두 함수를 비교하는 데 있습니다.
:::

:::check[독립인 확률에서 서로 다른 자리만 보는 두 증가사건의 부등식은 어떻게 되는가?]
$\mathcal{A}$가 자리의 집합 $S_1$의 값만으로, $\mathcal{B}$가 $S_1$과 서로소인 $S_2$의 값만으로 정해지면 두 사건은 독립이고 (2)의 (i)은 등식입니다. 위의 동전 예에서는 두 사건이 $2$번 자리를 함께 보아서 부등식이 진짜로 벌어졌습니다.
:::
