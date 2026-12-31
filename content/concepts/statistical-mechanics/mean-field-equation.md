---
title: 평균장 방정식
title_en: The Mean-Field Equation
aliases: [퀴리–바이스 모형의 상전이, 퀴리–바이스 모형의 자발 자화, Curie–Weiss phase transition]
kind: theorem
field: statistical-mechanics
msc: ["82B26", "82B20"]
level: undergrad
summary: 방정식 m = tanh(βm + h)의 해를 모두 센다. 외부장이 0일 때 역온도가 1 이하이면 해는 0뿐이고, 1보다 크면 부호가 다른 두 해가 더 생긴다. 어느 해가 압력의 최댓값을 주는지 정하고, 역온도가 1로 내려갈 때 양의 해가 역온도에서 1을 뺀 것의 제곱근에 비례해 0으로 간다는 것과 압력이 외부장 0에서 꺾인다는 것을 보인다.
requires: [set, function, order-properties-of-reals, square-root-exists, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, continuous-function, intermediate-value-theorem, inverse-of-strictly-monotone-function, derivative, derivative-rules, chain-rule, derivative-and-monotonicity, convex-function, convexity-by-derivatives, limit-of-a-function, limit-at-infinity, one-sided-limit, limits-of-monotone-functions, sequences-and-continuity, one-sided-derivative, curie-weiss-free-energy]
proof: full
sources:
  - ref: hohm-statistical-physics-notes
    loc: "2.4절, 식 (2.55)–(2.60) (p.12)"
    checked: original
    note: "출처는 쌍곡탄젠트를 0에서 셋째 차수까지 전개해 방정식의 해를 어림하고, 역온도 1에서 상전이가 있다고 적는다. 출처의 (2.59)가 (4)의 제곱근 꼴이다. 이 항목은 해의 개수를 세고 (4)의 극한을 부등식으로 증명하며, 최댓값을 주는 해를 가려내고 압력의 미분계수를 구한다. PDF의 쪽은 인쇄된 쪽보다 하나 크다."
  - ref: levin-luczak-peres-curie-weiss
    loc: "초록 (p.1), 5절의 Lemma 5.1 (p.30)"
    checked: original
    note: "출처는 이 모형의 동역학에서 역온도 1이 경계가 된다는 것을 다룬다. 이 항목은 그 정적인 쪽이다. Lemma 5.1은 역온도가 1보다 클 때 외부장이 0인 방정식의 양수인 해가 하나라는 것을 증명 없이 쓴다. 이것이 (1)의 뒷부분이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$\psi^{\mathrm{cw}}(\beta, h)$와 $\mathcal{M}(\beta, h)$는 [[curie-weiss-free-energy|퀴리–바이스 모형의 압력]]의 것이다. $\mathcal{M}(\beta, h)$는 그 항목의 함수 $I$가 최댓값을 갖는 $[-1, 1]$의 점 전체의 집합이다. $\beta$는 $0$ 이상인 실수, $h$는 실수이다. 실수 $m$에 대한 방정식
$$
m = \tanh(\beta m + h)
$$
를 **평균장 방정식**(mean-field equation)이라 한다. $h$를 $-h$로 바꾸면 해의 부호가 바뀐다. 다음이 성립한다.

1. (외부장이 $0$) $h = 0$이라 하자. $\beta \le 1$이면 해는 $0$ 하나뿐이다. $\beta > 1$이면 $0 < m_0 < 1$인 실수 $m_0$이 있어 해는 정확히 $-m_0$, $0$, $m_0$ 셋이다. 이 $m_0$을 $m_0(\beta)$로 쓰고, $\beta \le 1$이면 $m_0(\beta) = 0$으로 둔다.
2. (외부장이 양수) $h > 0$이면 $0$ 이상인 해가 정확히 하나 있고, 그 해는 $0$보다 크고 $1$보다 작다. 이것을 $\bar{m}(\beta, h)$로 쓴다.
3. (최댓값을 주는 해) $h = 0$이면 $\mathcal{M}(\beta, 0) = \{-m_0(\beta), m_0(\beta)\}$이고, $\beta \le 1$이면 이것은 $\{0\}$이다. $h > 0$이면 $\mathcal{M}(\beta, h) = \{\bar{m}(\beta, h)\}$이고 $\mathcal{M}(\beta, -h) = \{-\bar{m}(\beta, h)\}$이다.
4. (임계점 가까이와 먼 곳) $m_0$은 $[1, \infty)$에서 순증가이고, $\beta$가 $1$로 오른쪽에서 가면 $m_0(\beta)$는 $0$으로, $\infty$로 가면 $1$로 수렴한다. 또 $\beta$가 $1$로 오른쪽에서 가면
   $$
   \frac{m_0(\beta)}{\sqrt{3(\beta - 1)}}
   $$
   은 $1$로 수렴한다.
5. (압력의 미분계수) $\beta$를 고정하자. $\bar{m}(\beta, \cdot)$는 $(0, \infty)$에서 순증가인 연속함수이고, $h$가 $0$으로 오른쪽에서 가면 $\bar{m}(\beta, h)$는 $m_0(\beta)$로 수렴한다. $\psi^{\mathrm{cw}}(\beta, \cdot)$는 $h > 0$인 $h$에서 미분가능하고 미분계수는 $\bar{m}(\beta, h)$이며, $-h$에서의 미분계수는 $-\bar{m}(\beta, h)$이다. $0$에서의 [[one-sided-derivative|오른쪽 미분계수]]는 $m_0(\beta)$, 왼쪽 미분계수는 $-m_0(\beta)$이다. 따라서 $\psi^{\mathrm{cw}}(\beta, \cdot)$가 $0$에서 미분가능한 것은 정확히 $\beta \le 1$일 때이다.
:::

:::english
Let $\beta \ge 0$ and let $h$ be real. $\psi^{\mathrm{cw}}(\beta, h)$ is the pressure of the Curie–Weiss model, and $\mathcal{M}(\beta, h)$ is the set of all points of $[-1, 1]$ where the function $I$ (energy plus entropy) attains its maximum. The equation $m = \tanh(\beta m + h)$ for a real number $m$ is called the **mean-field equation**. Replacing $h$ by $-h$ changes the signs of its solutions. The following hold.

1. (Zero field) Let $h = 0$. If $\beta \le 1$, the only solution is $0$. If $\beta > 1$, there is a real number $m_0$ with $0 < m_0 < 1$ such that the solutions are exactly $-m_0$, $0$, $m_0$. We write $m_0(\beta)$ for this number and put $m_0(\beta) = 0$ for $\beta \le 1$.
2. (Positive field) If $h > 0$, there is exactly one nonnegative solution, and it lies strictly between $0$ and $1$. It is written $\bar{m}(\beta, h)$.
3. (Solutions giving the maximum) For $h = 0$, $\mathcal{M}(\beta, 0) = \{-m_0(\beta), m_0(\beta)\}$, which is $\{0\}$ if $\beta \le 1$. If $h > 0$, then $\mathcal{M}(\beta, h) = \{\bar{m}(\beta, h)\}$ and $\mathcal{M}(\beta, -h) = \{-\bar{m}(\beta, h)\}$.
4. (Near and far from the critical point) $m_0$ is strictly increasing on $[1, \infty)$; $m_0(\beta) \to 0$ as $\beta \to 1^+$ and $m_0(\beta) \to 1$ as $\beta \to \infty$. Moreover $m_0(\beta)/\sqrt{3(\beta - 1)} \to 1$ as $\beta \to 1^+$.
5. (Derivative of the pressure) Fix $\beta$. $\bar{m}(\beta, \cdot)$ is a strictly increasing continuous function on $(0, \infty)$, and $\bar{m}(\beta, h) \to m_0(\beta)$ as $h \to 0^+$. For $h > 0$, $\psi^{\mathrm{cw}}(\beta, \cdot)$ is differentiable at $h$ with derivative $\bar{m}(\beta, h)$ and at $-h$ with derivative $-\bar{m}(\beta, h)$. At $0$ its right-hand derivative is $m_0(\beta)$ and its left-hand derivative is $-m_0(\beta)$. Hence $\psi^{\mathrm{cw}}(\beta, \cdot)$ is differentiable at $0$ exactly when $\beta \le 1$.
:::

## 직관

$h = 0$일 때 방정식의 해는 직선 $y = m$과 곡선 $y = \tanh(\beta m)$이 만나는 점입니다. 곡선은 원점을 기울기 $\beta$로 지나고, 오른쪽으로 갈수록 눕습니다. $\beta \le 1$이면 곡선이 처음부터 직선보다 가파르지 않으므로 다시 만나지 않습니다. $\beta > 1$이면 처음에는 직선 위로 올라갔다가 $1$보다 낮은 곳에 갇히므로 한 번 더 만납니다. 온도를 낮추다가 $\beta$가 $1$을 넘는 순간 새 해가 생기는 것입니다.

새 해가 생기면 $0$은 더 이상 최댓값을 주지 않습니다. 스핀이 고르게 섞인 상태가 아니라 한쪽으로 기운 두 상태가 이깁니다. (4)는 그 기운 정도가 $\beta - 1$의 제곱근에 비례해 $0$에서 자라난다는 것을 말합니다. 갑자기 뛰지는 않지만, $\beta = 1$에서 접선이 세로로 서는 빠른 시작입니다.

(5)는 같은 일을 외부장의 눈으로 봅니다. $\beta > 1$이면 외부장을 양쪽에서 $0$으로 보낼 때 스핀의 평균의 극한이 $m_0$과 $-m_0$으로 다릅니다. 압력의 그래프는 $h = 0$에서 꺾입니다. 유한한 $n$에서는 결코 꺾이지 않는 함수의 극한이 꺾이는 것이고, 1차원 이징 모형에서는 볼 수 없던 일입니다.

## 증명

:::idea
$h = 0$, $m > 0$이면 $x = \beta m$으로 두어 방정식을 $\beta = x/\tanh x$로 바꾼다. 오른쪽은 $x$의 순증가함수이므로 $\beta$마다 해가 많아야 하나이고, 임계점 가까이의 모습도 이 식에서 바로 읽힌다. (5)는 압력이 $\mathcal{M}$의 점을 기울기로 하는 직선보다 위에 있다는 부등식에서 나온다.
:::

:::hint
$h > 0$일 때 $\tanh(\beta m + h) - m$은 $m \ge 0$에서 오목하고 $m = 0$에서 양수이다. 이런 함수가 $0$을 두 번 지날 수 있는가?
:::

:::hint
(4)에서는 $x > 0$에서 $x - \frac{x^3}{3} < \tanh x < x - \frac{x^3}{3} + \frac{2x^5}{15}$를 도함수를 비교해 보여 보자.
:::

:::hint
(5)에서는 압력 항목의 (4)의 마지막 부등식을 $h$와 $h'$의 자리를 바꾸어 두 번 써 보자.
:::

:::proof
[[hyperbolic-tangent-and-inverses|쌍곡탄젠트]]의 (3)에서 $\tanh$는 홀함수이고 $|\tanh x| < 1$이며 $\tanh' = 1 - (\tanh)^2$이다. 따라서 $\tanh$는 순증가이고, $m$이 $h$에 대한 해인 것은 정확히 $-m$이 $-h$에 대한 해일 때이다.

**두 부등식.** $x > 0$이면
$$
\begin{aligned}
x - \frac{x^3}{3} &< \tanh x < x, \\
\tanh x &< x - \frac{x^3}{3} + \frac{2x^5}{15}
\end{aligned}
$$
이다. $x > 0$에서 $x - \tanh x$의 도함수는 $(\tanh x)^2 > 0$이고 $0$에서의 값이 $0$이므로 $\tanh x < x$이다. $(0, \infty)$에서 순증가이고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)) $[0, \infty)$에서 연속이기 때문이다. 아래에서도 이렇게 쓴다. 그러면 $\tanh x - x + x^3/3$의 도함수는 $x^2 - (\tanh x)^2 > 0$이므로 왼쪽 부등식이 나온다. 마지막으로 $x - x^3/3 + 2x^5/15 - \tanh x$의 도함수는
$$
(\tanh x)^2 - x^2 + \frac{2x^4}{3}
$$
이다. $x^2 < 3$이면 $\tanh x > x - x^3/3 > 0$이므로 이 수는 $(x - x^3/3)^2 - x^2 + 2x^4/3 = x^6/9 > 0$보다 크다. $x^2 \ge 3$이면 $2x^4/3 \ge 2x^2$이므로 역시 양수이다.

**함수 $k$.** $x > 0$에서 $k(x) = x/\tanh x$로 두자. 그 도함수의 분자는
$$
\begin{aligned}
&\tanh x - x\bigl(1 - (\tanh x)^2\bigr) \\
&\quad = \frac{\sinh x\cosh x - x}{(\cosh x)^2}
\end{aligned}
$$
이다. $\sinh x\cosh x - x$는 $0$에서 $0$이고 도함수가 $(\cosh x)^2 + (\sinh x)^2 - 1 = 2(\sinh x)^2$이므로 $x > 0$에서 양수이다. 따라서 $k$는 연속이고 순증가이다. 앞의 부등식에서 $x^2 < 3$이면 $1 < k(x) < 1/(1 - x^2/3)$이므로 $x$가 $0$으로 갈 때 $k(x)$는 $1$로 수렴한다. $\tanh x < 1$이므로 $k(x) > x$이고, $k$는 위로 유계가 아니다. 사잇값 정리에 의해 $k$는 $(0, \infty)$에서 $(1, \infty)$로의 전단사이다. 그 역함수를 $x(\beta)$로 쓰면 $x(\beta)$는 순증가인 연속함수이다([[inverse-of-strictly-monotone-function|순증가함수의 역함수]]).

**(1)의 증명.** $m = 0$은 해이다. $m > 0$이고 $m = \tanh(\beta m)$이면 $\beta > 0$이고, $x = \beta m > 0$은 $k(x) = \beta m/\tanh(\beta m) = \beta$를 만족한다. 따라서 $\beta > 1$이고 $x = x(\beta)$, $m = \tanh x(\beta)$이다. 거꾸로 $\beta > 1$이고 $m = \tanh x(\beta)$이면 $\beta m = k(x(\beta))\tanh x(\beta) = x(\beta)$이므로 $m = \tanh(\beta m)$이다. 음의 해는 양의 해의 부호를 바꾼 것이다. $m_0(\beta) = \tanh x(\beta)$이고 이 수는 $0$과 $1$ 사이에 있다.

**(2)의 증명.** $\varphi(m) = \tanh(\beta m + h) - m$으로 두자. $\varphi(0) = \tanh h > 0$이고 $\varphi(1) < 0$이므로 [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 $0 < m_1 < 1$인 해 $m_1$이 있다. $m \ge 0$이면 $\beta m + h > 0$이고, $\varphi'(m) = \beta(1 - (\tanh(\beta m + h))^2) - 1$은 $m \ge 0$에서 단조감소이다. [[convexity-by-derivatives|도함수로 보는 볼록]]의 (2)에 의해 $-\varphi$는 $[0, \infty)$에서 볼록이다. 해가 $0 < m_1 < m_2$ 둘이면 $m_1 = t m_2$, $0 < t < 1$이고
$$
\begin{aligned}
0 &= \varphi(m_1) \\
&\ge (1 - t)\varphi(0) + t\,\varphi(m_2) \\
&= (1 - t)\tanh h > 0
\end{aligned}
$$
이 되어 모순이다. $0$은 해가 아니고, $|\tanh| < 1$이므로 해는 $1$보다 작다.

**(3)의 증명.** 압력 항목의 (3)에 의해 $\mathcal{M}(\beta, h)$는 공집합이 아니고 그 원소는 모두 해이다. $h > 0$이고 $s \in \mathcal{M}(\beta, h)$라 하자. $\eta$는 짝함수이므로 $s < 0$이면 $I(-s) - I(s) = -2hs > 0$이 되어 모순이다. 따라서 $s \ge 0$이고 (2)에 의해 $s = \bar{m}(\beta, h)$이다. 외부장이 $-h$일 때는 $I_{\beta,-h}(s) = I_{\beta,h}(-s)$를 쓴다. $h = 0$이고 $\beta \le 1$이면 해가 $0$뿐이다. $h = 0$이고 $\beta > 1$이라 하자. 압력 항목의 (1)의 함수 $g$의 도함수는 $\beta(\tanh(\beta m) - m)$이고, $0 < m < m_0(\beta)$이면 $x = \beta m < x(\beta)$이므로 $k(x) < \beta$, 곧 $\tanh(\beta m) > m$이다. 따라서 $g(0) < g(m_0(\beta))$이고, 압력 항목의 (3)에 의해 $0 \notin \mathcal{M}(\beta, 0)$이다. $I_{\beta,0}$은 짝함수이므로 $\mathcal{M}(\beta, 0)$은 $m_0(\beta)$와 $-m_0(\beta)$를 모두 갖는다.

**(4)의 증명.** $\beta > 1$에서 $m_0(\beta) = \tanh x(\beta)$는 순증가함수의 합성이므로 순증가이고, $m_0(1) = 0$은 그 값들보다 작다. $x(\beta)$의 값 전체가 $(0, \infty)$이므로 $\beta$가 $1$로 가면 $x(\beta)$는 $0$으로 가고, $\beta$가 $\infty$로 가면 $x(\beta)$는 한없이 커진다([[limits-of-monotone-functions|단조함수의 극한]]의 (2), (3)). 따라서 $m_0(\beta)$는 $0$과 $1$로 수렴한다. $x = x(\beta)$로 쓰면 $\beta - 1 = (x - \tanh x)/\tanh x$이므로
$$
\frac{m_0(\beta)^2}{3(\beta - 1)} = \frac{(\tanh x)^3}{3(x - \tanh x)}
$$
이다. 두 부등식에 의해 $x^2 < 5/2$이면
$$
\frac{x^3}{3}\Bigl(1 - \frac{2x^2}{5}\Bigr) < x - \tanh x < \frac{x^3}{3}
$$
이므로 이 수는 $((\tanh x)/x)^3$보다 크고 그 $1/(1 - 2x^2/5)$배보다 작다. $x$가 $0$으로 가면 $(\tanh x)/x = 1/k(x)$는 $1$로 수렴하므로 이 수도 $1$로 수렴한다. 제곱근을 취하면 된다.

**(5)의 증명.** $h < h'$이고 $s \in \mathcal{M}(\beta, h)$, $s' \in \mathcal{M}(\beta, h')$이라 하자. 압력 항목의 (4)의 마지막 부등식을 $(h, h')$과 $(h', h)$에 쓰면
$$
s \le \frac{\psi^{\mathrm{cw}}(\beta, h') - \psi^{\mathrm{cw}}(\beta, h)}{h' - h} \le s'
$$
이다. 이것을 (★)라 하자.

$0 < h < h'$이면 (★)에 의해 $\bar{m}(\beta, h) \le \bar{m}(\beta, h')$이다. 둘이 같은 수 $m$이면 $\tanh(\beta m + h) = \tanh(\beta m + h')$이 되어 모순이므로 순증가이다. $c \ge 0$이라 하고 $L$을 $h > c$인 $h$에서의 $\bar{m}(\beta, h)$의 하한이라 하자. 단조함수의 극한의 (2)에 의해 $\bar{m}(\beta, h)$는 $h$가 $c$로 오른쪽에서 갈 때 $L$로 수렴한다. $\tanh$가 연속이므로 $\bar{m}(\beta, h) = \tanh(\beta\bar{m}(\beta, h) + h)$에서 $L = \tanh(\beta L + c)$이고 $L \ge 0$이다. $c > 0$이면 (2)에 의해 $L = \bar{m}(\beta, c)$이다. $c = 0$이면 $L$은 $0$이거나 $m_0(\beta)$이고, (★)를 $h = 0$, $s = m_0(\beta)$에 쓰면 $L \ge m_0(\beta)$이므로 $L = m_0(\beta)$이다. $c > 0$이면 $0 < h < c$에서의 상한도 같은 식을 만족하는 양수이므로 왼쪽 극한도 $\bar{m}(\beta, c)$이다. 따라서 $\bar{m}(\beta, \cdot)$는 연속이다.

$h > 0$이라 하자. $h' > h$를 $h$로 보내면 (★)의 양 끝이 모두 $\bar{m}(\beta, h)$로 가고, $h$보다 작은 점을 보낼 때도 같으므로 $h$에서의 미분계수는 $\bar{m}(\beta, h)$이다. $h = 0$이고 $h' > 0$이면 (★)에서 $s = m_0(\beta)$로 두어 오른쪽 미분계수가 $m_0(\beta)$임을 얻는다. $\psi^{\mathrm{cw}}(\beta, \cdot)$는 짝함수이므로 $-h$와 왼쪽의 주장이 나온다. 마지막 문장은 [[one-sided-derivative|한쪽 미분계수]]의 (2)와, $m_0(\beta) = 0$인 것이 정확히 $\beta \le 1$일 때라는 것에서 나온다.
:::

## 예시와 반례

:::example[해를 바로 적을 수 있는 $\beta$]
$x = \ln 3$이면 $\tanh x = (9 - 1)/(9 + 1) = \tfrac{4}{5}$이므로 $\beta = \tfrac{5}{4}\ln 3$, 약 $1.3733$에서 $m_0(\beta) = \tfrac{4}{5}$입니다. $x = \ln 2$이면 $\tanh x = \tfrac{3}{5}$이므로 $\beta = \tfrac{5}{3}\ln 2$, 약 $1.1552$에서 $m_0(\beta) = \tfrac{3}{5}$입니다. 이때 $\sqrt{3(\beta - 1)}$은 약 $0.6824$로 $\tfrac{3}{5}$과 비슷합니다.
:::

:::example[임계점 가까이]
$\beta = 1.01$이면 $m_0(\beta)$는 약 $0.1717$이고 $\sqrt{3(\beta - 1)}$은 약 $0.1732$입니다. $\beta$를 겨우 $1\%$ 넘겼을 뿐인데 스핀의 평균은 이미 $17\%$ 기울어 있습니다.
:::

:::counterexample[해가 여럿인데 외부장이 양수인 경우]
$\beta = 2$, $h = 0.1$이면 $\tanh(2m + 0.1) = m$의 해는 약 $-0.946$, $-0.100$, $0.966$의 셋입니다. (2)가 말하는 것은 $0$ 이상인 해가 하나라는 것이고, 음의 해는 있을 수 있습니다. (3)에 의해 압력을 주는 것은 양의 해뿐입니다.
:::

## 확인 질문

:::check[$h > 0$이고 $\beta = 0$이면 $\bar{m}(\beta, h)$는 무엇인가?]
방정식이 $m = \tanh h$이므로 $\bar{m}(0, h) = \tanh h$입니다. 스핀들이 서로 영향을 주지 않으므로 스핀 하나의 기댓값과 같습니다.
:::

:::check[$\beta = 1$이면 $h$가 작은 양수일 때 $\bar{m}(1, h)$는 대략 얼마인가?]
$m = \bar{m}(1, h)$이고 $y = m + h$이면 $h = y - \tanh y$이고, 이것은 $y$가 작을 때 $y^3/3$에 가깝습니다. 그래서 $m = \tanh y$는 $(3h)^{1/3}$에 가깝습니다. 예를 들어 $h = 0.001$이면 $m$은 약 $0.1436$이고 $(0.003)^{1/3}$은 약 $0.1442$입니다. $h$에 비례하지 않고 훨씬 크게 반응합니다.
:::
