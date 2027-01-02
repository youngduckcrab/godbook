---
title: 티호노프의 유일성 정리
title_en: Tychonoff's Uniqueness Theorem
aliases: [열방정식의 티호노프 유일성, 실수 전체에서 열방정식의 최대 원리, 열방정식의 초깃값 문제의 유일성, Tychonoff uniqueness, Tikhonov uniqueness theorem, maximum principle for the heat equation on the line]
kind: theorem
field: partial-differential-equations
msc: ["35K05", "35A02", "35B50"]
level: undergrad
summary: "실수 전체에서 열방정식의 해가 닫힌 시간 구간에서 A·exp(ax²) 이하로 자라면, 처음의 상한이 끝까지 상한이다. 따라서 두 쪽으로 이렇게 어림되는 해는 초깃값으로 정해지고, 열핵 적분이 그 하나뿐인 해이다. A 와 a 의 크기에는 제한이 없다."
requires: [euclidean-metric-on-rn, continuous-map, partial-differential-equation, initial-value-problem-for-the-heat-equation, laws-of-exponential-function, maximum-principle-for-the-heat-equation, archimedean-property, linear-change-of-variables-in-pde]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, One Dimensional Heat (Diffusion) Equation 소절의 비고 (heat.tex:191–197); Higher Dimensional Heat Equation 소절의 비고 3 (heat.tex:525–547), Proposition 과 증명 (heat.tex:551–752)"
    checked: original
    note: "비고 3 은 해가 무한대에서 얼마나 자라는지 제한하지 않으면 초깃값 문제의 해가 하나가 아니라고 적고, g(t) = exp(−1/t²)(g(0) = 0)의 도함수로 만든 급수 Σ g^(k)(t)x^(2k)/(2k)! 를 초깃값이 0 이고 영함수가 아닌 해로 든다. 이어지는 Proposition 의 가정은 이 항목과 다르다. 모든 ε > 0 에 대하여 상수 C 가 있어 |u| 와 x 에 대한 그래디언트의 크기가 모두 C exp(ε|x|²) 이하라고 두고, 발산 정리와 우세 수렴 정리로 u = 0 을 보인다. 이 항목은 그래디언트에 대한 가정 없이 어떤 a 하나에서의 상한만 두고, 직사각형 위의 최대 원리와 비교함수로 증명한다. 191–197행은 x 를 고정한 극한은 (x, 0)에 한 방향으로만 다가가는 것이라 연속을 보이기에 모자란다고 적는다. 반례 '점마다의 극한만 0 인 해'가 그 차이를 보여 주는 함수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고 점을 $(x, t)$로 쓴다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이고, 열방정식 $\partial_2 u = \partial_1\partial_1 u$의 해는 [[partial-differential-equation|편미분방정식과 고전적 해]], 열핵 적분은 [[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]]의 것이다.

$T > 0$이라 하고
$$
\begin{aligned}
G &= \{(x, t) \in \mathbb{R}^2 : 0 < t < T\}, \\
E &= \{(x, t) \in \mathbb{R}^2 : 0 \le t \le T\}
\end{aligned}
$$
로 쓴다. (1), (2)와 (3)의 (i)에서 $u, v : E \to \mathbb{R}$는 $E$에서 연속이고 $G$에서 열방정식의 해이며, $A$, $a$는 $0$ 이상인 실수이다. $t = T$에서는 방정식을 요구하지 않는다.

1. (**실수 전체에서의 최대 원리**) $M$이 실수라 하자. $E$의 모든 점에서 $u(x, t) \le A\exp(ax^2)$이고 모든 실수 $x$에서 $u(x, 0) \le M$이면, $E$의 모든 점에서 $u \le M$이다. $E$의 모든 점에서 $u(x, t) \ge -A\exp(ax^2)$이고 모든 $x$에서 $u(x, 0) \ge M$이면, $E$의 모든 점에서 $u \ge M$이다.
2. (**유일성과 안정성**) $E$의 모든 점에서 $|u(x, t)| \le A\exp(ax^2)$이고 $|v(x, t)| \le A\exp(ax^2)$이라 하자. 실수 $\eta$가 모든 $x$에서 $|u(x, 0) - v(x, 0)| \le \eta$를 만족하면, $E$의 모든 점에서 $|u - v| \le \eta$이다. 특히 모든 $x$에서 $u(x, 0) = v(x, 0)$이면 $u = v$이다.
3. (열핵 적분이 하나뿐인 해이다)
   - (i) $f : \mathbb{R} \to \mathbb{R}$가 연속이고, $0$ 이상인 실수 $B$, $b$가 모든 $y$에서 $|f(y)| \le B\exp(by^2)$을 만족하며 $4bT < 1$이라 하자. 모든 $x$에서 $u(x, 0) = f(x)$이고 $E$에서 $|u(x, t)| \le A\exp(ax^2)$이면, $E$에서 $u$는 $f$의 열핵 적분과 같다. $a$는 $b$보다 커도 된다.
   - (ii) $f : \mathbb{R} \to \mathbb{R}$가 연속이고 유계이며, $w : \mathbb{R} \times [0, \infty) \to \mathbb{R}$가 연속이고 유계이고 $\mathbb{R} \times (0, \infty)$에서 열방정식의 해이며 모든 $x$에서 $w(x, 0) = f(x)$이면, $w$는 $f$의 열핵 적분이다.
:::

:::english
Write points of $\mathbb{R}^2$ as $(x, t)$. Let $T > 0$, $G = \{0 < t < T\}$ and $E = \{0 \le t \le T\}$. In (1), (2) and (3)(i), $u, v : E \to \mathbb{R}$ are continuous on $E$ and solve the heat equation in $G$, and $A, a \ge 0$ are reals. The equation is not required at $t = T$.

1. (Maximum principle on the line) Let $M$ be real. If $u(x, t) \le A\exp(ax^2)$ on $E$ and $u(x, 0) \le M$ for all $x$, then $u \le M$ on $E$. If $u(x, t) \ge -A\exp(ax^2)$ on $E$ and $u(x, 0) \ge M$ for all $x$, then $u \ge M$ on $E$.
2. (Uniqueness and stability) Suppose $|u(x, t)| \le A\exp(ax^2)$ and $|v(x, t)| \le A\exp(ax^2)$ on $E$. If a real $\eta$ satisfies $|u(x, 0) - v(x, 0)| \le \eta$ for all $x$, then $|u - v| \le \eta$ on $E$. In particular, if $u(x, 0) = v(x, 0)$ for all $x$, then $u = v$.
3. (The heat kernel integral is the only solution)
   - (i) Let $f : \mathbb{R} \to \mathbb{R}$ be continuous and let $B, b \ge 0$ be reals with $|f(y)| \le B\exp(by^2)$ for all $y$ and $4bT < 1$. If $u(x, 0) = f(x)$ for all $x$ and $|u(x, t)| \le A\exp(ax^2)$ on $E$, then $u$ equals the heat kernel integral of $f$ on $E$. Here $a$ may be larger than $b$.
   - (ii) Let $f : \mathbb{R} \to \mathbb{R}$ be continuous and bounded, and let $w : \mathbb{R} \times [0, \infty) \to \mathbb{R}$ be continuous and bounded, solve the heat equation in $\mathbb{R} \times (0, \infty)$, and satisfy $w(x, 0) = f(x)$ for all $x$. Then $w$ is the heat kernel integral of $f$.
:::

## 직관

유한한 막대에서는 온도의 최댓값이 처음 시각이나 양 끝에서 나왔습니다. 막대가 양쪽으로 끝없이 길면 끝이 없으니, 처음 시각만 보면 될 것 같습니다. 그런데 정말 그럴까요? 무한히 먼 곳에서 열이 갑자기 밀려올 수는 없을까요?

아무 제한도 두지 않으면 그런 일이 있을 수 있습니다. 처음 온도가 $0$인데 영함수가 아닌 해를 급수로 만들 수 있고, 그 증명은 [[tychonoff-nonuniqueness-example|티호노프의 유일하지 않은 해]]에 있습니다. 이 정리가 말하는 것은, 해가 $\exp(ax^2)$의 상수배보다 크지 않다는 것만 알면 그런 일이 없다는 것입니다. $a$는 아무리 커도 됩니다.

증명은 막대를 길이 $2R$로 자르고 앞 단원의 최대 원리를 쓰는 것입니다. 새로 생긴 양 끝에서 $u$가 얼마나 큰지 모르는 것이 문제입니다. 그래서 $u$보다 훨씬 빨리 자라는 양의 해 $V$를 하나 만들어 $\mu V$를 뺍니다. $\mu$가 아무리 작아도 $R$이 크면 끝에서 $\mu V$가 $u$를 이기므로, 끝은 최댓값이 나오는 자리가 되지 못합니다. $R$을 키운 다음 $\mu$를 $0$으로 보내면 끝의 흔적이 사라집니다.

그런 $V$는 열핵에서 시간을 거꾸로 돌린 모양입니다. $V$는 정해진 시각 $S$에서 폭발하므로 $S$를 넘어서 쓸 수 없습니다. $\exp(ax^2)$보다 빨리 자라려면 $S < \frac{1}{4a}$이어야 하고, 그래서 한 번에 다룰 수 있는 시간은 짧습니다. 긴 시간은 짧은 구간을 이어 붙여 다룹니다. 이때 자람의 상수 $A$, $a$가 구간마다 그대로라는 것이 중요합니다. 상한이 $E$ 전체에서 한꺼번에 주어져 있기 때문입니다.

## 증명

:::idea
$0 < T < S$일 때 $V(x, t) = \frac{1}{\sqrt{S - t}}\exp\bigl(\frac{x^2}{4(S - t)}\bigr)$은 $0 \le t \le T$에서 열방정식의 해입니다. $u - M - \mu V$에 직사각형 $[-R, R] \times [0, T]$의 최대 원리를 씁니다. 먼저 $T$가 작을 때 보이고, 시각을 옮겨 가며 이어 붙입니다.
:::

:::hint
$V(x, t) \ge \frac{1}{\sqrt{S}}\exp\bigl(\frac{x^2}{4S}\bigr)$입니다. $\frac{1}{4S} > a$가 되도록 $S$를 고르면 $|x|$가 클 때 $\mu V$가 $A\exp(ax^2)$보다 커집니다.
:::

:::hint
$T \le \frac{1}{8a}$이면 $S$를 $T$와 $\frac{1}{4a}$의 한가운데로 잡을 수 있습니다. $T$가 이보다 크면 $[0, T]$를 길이가 $\frac{1}{8a}$ 이하인 구간으로 나누세요. 다음 구간의 처음 값이 $M$ 이하라는 것은 앞 구간의 결론입니다.
:::

:::proof
**1의 증명.** 둘째 문장은 첫째 문장을 $-u$와 $-M$에 쓴 것이다. 첫째 문장을 보인다. $a = 0$이면 $A \le A\exp(x^2)$이므로 $a$를 $1$로 바꾸어도 가정이 성립한다. 따라서 $a > 0$이라 하자.

*1단계: $T \le \frac{1}{8a}$인 경우.*
$$
S = \frac{1}{2}\Bigl(T + \frac{1}{4a}\Bigr)
$$
로 두자. $T < \frac{1}{4a}$이므로 $T < S$이고, $S \le \frac{1}{2}\bigl(\frac{1}{8a} + \frac{1}{4a}\bigr) = \frac{3}{16a}$이므로
$$
\frac{1}{4S} \ge \frac{4a}{3} > a
$$
이다. $E$에서
$$
V(x, t) = \frac{1}{\sqrt{S - t}}\exp\Bigl(\frac{x^2}{4(S - t)}\Bigr)
$$
로 정한다. $0 < S - T \le S - t \le S$이므로 $V$는 $E$에서 연속이고 값이 양수이며
$$
V(x, t) \ge \frac{1}{\sqrt{S}}\exp\Bigl(\frac{x^2}{4S}\Bigr)
$$
이다. $r = S - t$로 쓰면 $G$에서
$$
\begin{aligned}
\partial_1 V &= \frac{x}{2r}V, \\
\partial_1\partial_1 V &= \Bigl(\frac{1}{2r} + \frac{x^2}{4r^2}\Bigr)V = \partial_2 V
\end{aligned}
$$
이므로 $V$는 열방정식의 해이다. $t$로 미분할 때 $r$의 도함수가 $-1$이라는 것을 썼다.

$\mu > 0$이라 하고 $z = u - M - \mu V$로 두자. $z$는 $E$에서 연속이고 $G$에서 열방정식의 해이다([[partial-differential-equation|편미분방정식과 고전적 해]]의 (3)의 (i)). $c = \frac{1}{4S} - a > 0$이라 하자. $|x| = R$이면 $\exp(aR^2) \ge 1$이므로
$$
\begin{aligned}
z(x, t) &\le A\exp(aR^2) + |M| \\
&\qquad - \frac{\mu}{\sqrt{S}}\exp\Bigl(\frac{R^2}{4S}\Bigr) \\
&\le \exp(aR^2)\Bigl(A + |M| \\
&\qquad - \frac{\mu}{\sqrt{S}}\exp(cR^2)\Bigr)
\end{aligned}
$$
이다. $\exp(cR^2) \ge cR^2$이므로([[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)) $cR^2 \ge \frac{(A + |M|)\sqrt{S}}{\mu}$이면 $z(x, t) \le 0$이다. $M$이 음수여도 이 어림은 그대로이다.

$E$의 점 $(x_1, t_1)$을 고정하고, $R$을 $R > |x_1|$이면서 앞의 조건을 만족하도록 크게 잡는다. 직사각형 $[-R, R] \times [0, T]$에서 $z$는 연속이고 안쪽에서 열방정식의 해이다. 아랫변에서 $z(x, 0) = u(x, 0) - M - \mu V(x, 0) < 0$이고, 두 옆변에서 $z \le 0$이다. [[maximum-principle-for-the-heat-equation|열방정식의 최대 원리]]의 (1)의 (i)에 의해 직사각형의 모든 점에서 $z \le 0$이다. 특히
$$
u(x_1, t_1) \le M + \mu V(x_1, t_1)
$$
이다. $V(x_1, t_1)$은 $\mu$와 $R$에 무관하고 $\mu$는 아무 양수이므로 $u(x_1, t_1) \le M$이다.

*2단계: 일반의 $T$.* $\frac{T}{n} \le \frac{1}{8a}$인 자연수 $n$을 하나 잡고([[archimedean-property|아르키메데스 성질]]) $\tau = \frac{T}{n}$라 하자. $0 \le k \le n$인 정수 $k$에 대한 귀납으로, $0 \le t \le k\tau$인 모든 점에서 $u \le M$임을 보인다. $k = 0$이면 가정이다. $k < n$이고 $k$에서 성립한다고 하자. $0 \le t \le \tau$에서
$$
u_k(x, t) = u(x, k\tau + t)
$$
로 두면, $u_k$는 $\mathbb{R} \times [0, \tau]$에서 연속이고 $0 < t < \tau$에서 열방정식의 해이다([[linear-change-of-variables-in-pde|편미분방정식의 일차 변수 바꾸기]]의 (3)의 (ii)와 (iii)). 가정이 $E$ 전체에서 주어져 있으므로 같은 $A$, $a$로 $u_k(x, t) \le A\exp(ax^2)$이다. 귀납 가정에 의해 $u_k(x, 0) = u(x, k\tau) \le M$이다. $\tau \le \frac{1}{8a}$이므로 1단계를 $u_k$와 $\tau$에 쓰면 $\mathbb{R} \times [0, \tau]$에서 $u_k \le M$이고, $k + 1$에서도 성립한다. $k = n$이면 (1)이다.

**2의 증명.** $z = u - v$는 $E$에서 연속이고 $G$에서 해이다. $|z(x, t)| \le 2A\exp(ax^2)$이므로 $z \le 2A\exp(ax^2)$이고 $-z \le 2A\exp(ax^2)$이다. $z(x, 0) \le \eta$이고 $-z(x, 0) \le \eta$이므로, (1)의 첫째 문장을 $z$와 $-z$에 각각 $M = \eta$로 쓰면 $z \le \eta$, $-z \le \eta$이다. $\eta = 0$이면 $u = v$이다.

**3의 증명.** (i) $f$의 열핵 적분을 $v$라 하자. $4bT < 1$이므로 [[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]]의 (1)과 (2)에 의해 $v$는 $E$에서 연속이고 $G$에서 해이며, 그 항목의 (3)에 의해 $q = 1 - 4bT$로 두면 $E$에서 $|v(x, t)| \le \frac{B}{\sqrt{q}}\exp\bigl(\frac{b}{q}x^2\bigr)$이다. $A$와 $\frac{B}{\sqrt{q}}$ 가운데 작지 않은 것, $a$와 $\frac{b}{q}$ 가운데 작지 않은 것을 (2)의 두 상수로 쓰면 $u = v$이다.

(ii) $f$가 유계이므로 $b = 0$으로 둘 수 있고, $w$가 유계이므로 $a = 0$으로 둘 수 있다. 모든 $T > 0$에서 (i)을 쓴다.
:::

## 예시와 반례

:::example[지수함수를 초깃값으로 하는 해]
$u(x, t) = \exp(x + t)$는 $\partial_2 u = u = \partial_1\partial_1 u$이므로 $\mathbb{R}^2$에서 열방정식의 해이고 $u(x, 0) = \exp(x)$입니다. $a > 0$이면 $x \le ax^2 + \frac{1}{4a}$이므로, $0 \le t \le T$에서
$$
\begin{aligned}
0 &< u(x, t) \\
&\le \exp\Bigl(T + \frac{1}{4a}\Bigr)\exp(ax^2)
\end{aligned}
$$
입니다. $t = 0$에서의 어림으로 $a$를 얼마든지 작게 잡을 수 있으므로 모든 $T$에서 (3)의 (i)을 쓸 수 있습니다. 따라서 적분을 계산하지 않고도
$$
\begin{aligned}
&\int_{-\infty}^{\infty} \mathsf{K}_{4\pi t}(x - y)\exp(y)\,dy \\
&\quad = \exp(x + t)
\end{aligned}
$$
를 얻습니다.
:::

:::example[아래로는 유계가 아닌 해]
$u(x, t) = -x^2 - 2t$는 열방정식의 해이고 $t \ge 0$에서 $u \le 0$입니다. $A = 0$으로 (1)의 첫째 가정이 성립하고, $u(x, 0) = -x^2 \le 0$에서 $u \le 0$을 얻습니다. (1)의 상한 쪽에는 위쪽 어림만 있으면 되고, $u$가 아래로 얼마나 내려가는지는 묻지 않습니다.
:::

:::counterexample[점마다의 극한만 0 인 해]
$t > 0$에서 $v(x, t) = xt^{-3/2}\exp\bigl(-\frac{x^2}{4t}\bigr)$, $t = 0$에서 $v(x, 0) = 0$이라 합시다. $t > 0$에서
$$
\begin{aligned}
\partial_2 v &= \partial_1\partial_1 v \\
&= \Bigl(\frac{x^2}{4t^2} - \frac{3}{2t}\Bigr)v
\end{aligned}
$$
이므로 $v$는 열방정식의 해입니다. $x$를 고정하면 $t$가 $0$으로 갈 때 $v(x, t)$는 $0$으로 갑니다. 그러나 $v$는 영함수가 아닙니다. (2)에 어긋나지 않는 것은 $v$가 $(0, 0)$에서 연속이 아니기 때문입니다. $v(\sqrt{t}, t) = \frac{1}{t}\exp(-\frac{1}{4})$은 $t$가 $0$에 가까워질 때 끝없이 커집니다. 처음 값에 이어지는 방식을 "각 $x$에서의 극한"으로 바꾸면 유일성이 깨집니다.
:::

## 확인 질문

:::check[처음 온도가 0 이고 한쪽 어림 u ≤ A exp(ax²) 만 알면 무엇을 말할 수 있는가?]
(1)의 첫째 문장으로 $u \le 0$까지입니다. $u \ge 0$을 얻으려면 $-u$에도 같은 어림이 있어야 하므로, 이 정리로 $u = 0$이라고 말하려면 두 쪽의 어림이 모두 필요합니다. (2)의 가정에 절댓값이 들어 있는 까닭입니다.
:::

:::check[1단계를 T = 1/(4a) 에서 바로 쓸 수 없는 까닭은 무엇인가?]
$V$가 $E$에서 정해지려면 $S > T = \frac{1}{4a}$이어야 하는데, 그러면 $\frac{1}{4S} < a$입니다. 이때 $V(x, 0)$은 $\exp(ax^2)$보다 천천히 자라므로 옆변에서 $A\exp(ax^2)$을 이긴다고 말할 수 없습니다. $T$가 $\frac{1}{4a}$보다 작기만 하면 두 조건 $T < S$와 $\frac{1}{4S} > a$를 함께 만족하는 $S$가 있습니다. $\frac{1}{8a}$는 그 가운데 계산하기 쉬운 값입니다.
:::
