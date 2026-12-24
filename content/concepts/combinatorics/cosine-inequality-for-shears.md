---
title: 전단 사상과 코사인 부등식
title_en: A Cosine Inequality for Shears
aliases: [전단 사상의 코사인 부등식, 가장 가까운 정수까지의 거리로 정한 무게, 전단 사상의 합의 어림, cosine inequality for shears, Gabber–Galil estimate]
kind: lemma
field: combinatorics
msc: ["05C48", "05C50"]
level: undergrad
summary: "가장 가까운 정수까지의 거리를 견주어 세 값 가운데 하나를 갖는 무게를 정하고, 코사인의 절댓값에 이 무게를 곱한 합이 원점이 아닌 곳에서 5√2/2 이하임을 보인다. 그로부터 합이 0 인 함수를 전단 사상 넷으로 옮긴 것과 자신의 곱의 합이 제곱의 합의 5√2/2 배를 넘지 않음을 얻는다."
requires: [finite-fourier-transform-on-zn-squared, function, integers-modulo-n, floor-function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, square-root-exists, power-of-a-real-number, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, trigonometric-addition-formulas, trigonometric-values-and-pi-estimates, complex-conjugate, complex-field, modulus-of-complex-number, complex-finite-sum, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group]
proof: full
sources:
  - ref: afp-expander-graphs
    loc: "무게 γ 와 γ', φ 의 정의, Expander_Graphs_MGG.thy:510–546; fun_bound_real_3, Expander_Graphs_MGG.thy:617–801; fun_bound_real_2, fun_bound_real_1, fun_bound_real, fun_bound, Expander_Graphs_MGG.thy:805–991; hoory_8_8, Expander_Graphs_MGG.thy:995–1084; hoory_8_7, Expander_Graphs_MGG.thy:1086–1134; hoory_8_3, Expander_Graphs_MGG.thy:1136–1194"
    checked: original
    note: "fun_bound_real 이 (4), hoory_8_8 이 (5), hoory_8_3 이 (6)에 해당한다. hoory_8_3 의 f 는 실숫값이고 (6)의 f 는 복소숫값이어도 된다. 출처의 γ' 은 정수에서 떨어진 거리 대신 소수 부분과 1/2 의 차를 견주는데 같은 비교이고, φ 가 이 항목의 W 이다. 대칭으로 0 ≤ x ≤ y ≤ 1/2 로 줄이고 x + y 를 1/2 과 견주어 나누는 것도 출처와 같다. 출처는 √2 와 코사인이 든 수의 어림에 approximation 방법을 쓰고, 이 항목은 cos(πY) 를 sin(πX) 와 견주어 두 제곱의 합으로 어림한다. 출처 :516–518 은 Hoory 등의 원래 증명이 73/80 만 주고 자신은 더 나은 상수 (5/8)√2 를 세운다고 적는다. 그 상수는 차수 8 로 나눈 것이다. 출처의 hoory_8_8 은 합을 1.25√2 로 어림하며, 이 항목의 |1 + ex_n(A)| 는 출처의 τ 의 2배이다. 출처 머리글(:3–10)은 어림을 처음 얻은 것이 가버와 갈릴이고 푸리에 해석을 쓰는 증명이 짐보와 마루오카의 것이라고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
절댓값과 $\min$은 [[absolute-value|절댓값]], $\sqrt{2}$는 [[square-root-exists|제곱근의 존재]], 바닥 $\lfloor t \rfloor$는 [[floor-function|바닥 함수]], $\cos$과 $\pi$는 [[cosine-and-sine|코사인과 사인]]과 [[definition-of-pi|원주율]]의 것이다. 법 $n$의 정수는 [[integers-modulo-n|법 n의 정수]]의 것이고, $Z = \mathbb{Z}_n \times \mathbb{Z}_n$, 함수 $\operatorname{ex}_n$, 유한 푸리에 변환 $\mathsf{DF}f$는 [[finite-fourier-transform-on-zn-squared|유한 푸리에 변환과 전단 사상]]의 것이다. 합은 [[sum-over-a-finite-set|유한집합 위의 합]]과 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

**가장 가까운 정수까지의 거리.** 실수 $t$에 대하여 $s = t - \lfloor t \rfloor$로 두고
$$
\delta_{\mathbb{Z}}(t) = \min\{s, 1 - s\}
$$
로 정한다.

**무게.** 실수 $u$, $v$에 대하여
$$
\gamma(u, v) = \begin{cases} \sqrt{2} & (\delta_{\mathbb{Z}}(u) > \delta_{\mathbb{Z}}(v)) \\ 1 & (\delta_{\mathbb{Z}}(u) = \delta_{\mathbb{Z}}(v)) \\ \frac{1}{\sqrt{2}} & (\delta_{\mathbb{Z}}(u) < \delta_{\mathbb{Z}}(v)) \end{cases}
$$
로 정하고, 실수 $x$, $y$에 대하여
$$
\begin{aligned}
W(x, y) &= \gamma(y, y - 2x) \\
&\qquad + \gamma(y, y + 2x), \\
R(x, y) &= |\cos \pi x|\,W(x, y) \\
&\qquad + |\cos \pi y|\,W(y, x)
\end{aligned}
$$
로 정한다.

다음이 성립한다.

1. (거리의 특징) $t$가 실수이면 $0 \le \delta_{\mathbb{Z}}(t) \le \frac{1}{2}$이고, $t = k + \delta_{\mathbb{Z}}(t)$이거나 $t = k - \delta_{\mathbb{Z}}(t)$인 정수 $k$가 있다. 거꾸로 $k$가 정수이고 $0 \le s \le \frac{1}{2}$이면 $\delta_{\mathbb{Z}}(k + s) = \delta_{\mathbb{Z}}(k - s) = s$이다. 따라서 모든 정수 $k$에서 $\delta_{\mathbb{Z}}(t + k) = \delta_{\mathbb{Z}}(t) = \delta_{\mathbb{Z}}(-t)$이고, $\delta_{\mathbb{Z}}(t) = 0$인 것은 정확히 $t$가 정수일 때이다.
2. (무게) $\gamma(u, v)$는 $\delta_{\mathbb{Z}}(u)$와 $\delta_{\mathbb{Z}}(v)$로 정해지는 양수이고 $\gamma(u, v)\gamma(v, u) = 1$이다.
3. (대칭) $R(x, y) = R(y, x) = R(\delta_{\mathbb{Z}}(x), \delta_{\mathbb{Z}}(y))$이다.
4. (코사인 부등식) $x$와 $y$가 모두 정수인 경우가 아니면
   $$
   R(x, y) \le \frac{5\sqrt{2}}{2}
   $$
   이다.
5. (무게를 단 합의 어림) $n$이 자연수이고, 함수 $p : Z \to \mathbb{R}$의 값이 모두 $0$ 이상이며 $p([0], [0]) = 0$이면
   $$
   \begin{aligned}
   &\sum_{(A, B) \in Z} p(A, B)\,|1 + \operatorname{ex}_n(A)| \\
   &\qquad\qquad \cdot p(A, B - 2A) \\
   &\ + \sum_{(A, B) \in Z} p(A, B)\,|1 + \operatorname{ex}_n(B)| \\
   &\qquad\qquad \cdot p(A - 2B, B) \\
   &\quad \le \frac{5\sqrt{2}}{2} \sum_{(A, B) \in Z} p(A, B)^2
   \end{aligned}
   $$
   이다.
6. (전단 넷의 합의 어림) $n$이 자연수이고 $f : Z \to \mathbb{C}$가 $\sum_{(P, Q) \in Z} f(P, Q) = 0$인 함수라 하자. $(P, Q)$에서의 값이
   $$
   \begin{aligned}
   &f(P + 2Q, Q) \\
   &\ + f(P + 2Q + [1], Q) \\
   &\ + f(P, Q + 2P) \\
   &\ + f(P, Q + 2P + [1])
   \end{aligned}
   $$
   인 함수를 $h$라 하면
   $$
   \begin{aligned}
   &\Bigl| \sum_{(P, Q) \in Z} h(P, Q)\,\overline{f(P, Q)} \Bigr| \\
   &\quad \le \frac{5\sqrt{2}}{2} \sum_{(P, Q) \in Z} |f(P, Q)|^2
   \end{aligned}
   $$
   이다.
:::

:::english
Absolute values, minima, $\sqrt{2}$, the floor $\lfloor t \rfloor$, the cosine, $\pi$, the integers modulo $n$, and sums over finite sets are as in the corresponding entries. The set $Z = \mathbb{Z}_n \times \mathbb{Z}_n$, the function $\operatorname{ex}_n$, and the finite Fourier transform $\mathsf{DF}f$ are those of the entry on the finite Fourier transform and shears.

**Distance to the nearest integer.** For a real number $t$ put $s = t - \lfloor t \rfloor$ and define
$$
\delta_{\mathbb{Z}}(t) = \min\{s, 1 - s\}.
$$

**Weights.** For real numbers $u$, $v$ define
$$
\gamma(u, v) = \begin{cases} \sqrt{2} & (\delta_{\mathbb{Z}}(u) > \delta_{\mathbb{Z}}(v)) \\ 1 & (\delta_{\mathbb{Z}}(u) = \delta_{\mathbb{Z}}(v)) \\ \frac{1}{\sqrt{2}} & (\delta_{\mathbb{Z}}(u) < \delta_{\mathbb{Z}}(v)) \end{cases}
$$
and for real numbers $x$, $y$ define
$$
\begin{aligned}
W(x, y) &= \gamma(y, y - 2x) \\
&\qquad + \gamma(y, y + 2x), \\
R(x, y) &= |\cos \pi x|\,W(x, y) \\
&\qquad + |\cos \pi y|\,W(y, x).
\end{aligned}
$$

The following hold.

1. (Characterization of the distance) If $t$ is a real number, then $0 \le \delta_{\mathbb{Z}}(t) \le \frac{1}{2}$, and there is an integer $k$ with $t = k + \delta_{\mathbb{Z}}(t)$ or $t = k - \delta_{\mathbb{Z}}(t)$. Conversely, if $k$ is an integer and $0 \le s \le \frac{1}{2}$, then $\delta_{\mathbb{Z}}(k + s) = \delta_{\mathbb{Z}}(k - s) = s$. Hence $\delta_{\mathbb{Z}}(t + k) = \delta_{\mathbb{Z}}(t) = \delta_{\mathbb{Z}}(-t)$ for all integers $k$, and $\delta_{\mathbb{Z}}(t) = 0$ exactly when $t$ is an integer.
2. (Weights) $\gamma(u, v)$ is a positive number determined by $\delta_{\mathbb{Z}}(u)$ and $\delta_{\mathbb{Z}}(v)$, and $\gamma(u, v)\gamma(v, u) = 1$.
3. (Symmetry) $R(x, y) = R(y, x) = R(\delta_{\mathbb{Z}}(x), \delta_{\mathbb{Z}}(y))$.
4. (Cosine inequality) Unless $x$ and $y$ are both integers,
   $$
   R(x, y) \le \frac{5\sqrt{2}}{2}.
   $$
5. (Estimate of a weighted sum) Let $n$ be a natural number and $p : Z \to \mathbb{R}$ a function whose values are all at least $0$, with $p([0], [0]) = 0$. Then
   $$
   \begin{aligned}
   &\sum_{(A, B) \in Z} p(A, B)\,|1 + \operatorname{ex}_n(A)| \\
   &\qquad\qquad \cdot p(A, B - 2A) \\
   &\ + \sum_{(A, B) \in Z} p(A, B)\,|1 + \operatorname{ex}_n(B)| \\
   &\qquad\qquad \cdot p(A - 2B, B) \\
   &\quad \le \frac{5\sqrt{2}}{2} \sum_{(A, B) \in Z} p(A, B)^2.
   \end{aligned}
   $$
6. (Estimate for the sum of four shears) Let $n$ be a natural number and $f : Z \to \mathbb{C}$ a function with $\sum_{(P, Q) \in Z} f(P, Q) = 0$. If $h$ is the function whose value at $(P, Q)$ is
   $$
   \begin{aligned}
   &f(P + 2Q, Q) \\
   &\ + f(P + 2Q + [1], Q) \\
   &\ + f(P, Q + 2P) \\
   &\ + f(P, Q + 2P + [1]),
   \end{aligned}
   $$
   then
   $$
   \begin{aligned}
   &\Bigl| \sum_{(P, Q) \in Z} h(P, Q)\,\overline{f(P, Q)} \Bigr| \\
   &\quad \le \frac{5\sqrt{2}}{2} \sum_{(P, Q) \in Z} |f(P, Q)|^2.
   \end{aligned}
   $$
:::

## 직관

(6)의 $h$는 함수 $f$를 전단 사상 넷으로 옮겨 더한 것입니다. $h$와 $f$의 켤레를 곱해 더한 값의 크기는, 가장 간단한 어림으로도 $|f|^2$의 합의 $4$배를 넘지 않습니다. 옮긴 함수 하나하나의 크기가 $f$와 같기 때문입니다. $f$가 상수함수이면 정말로 $4$배가 됩니다. (6)은 합이 $0$인 $f$에서는 $4$가 $\frac{5\sqrt{2}}{2} = 3.53\ldots$으로 줄어든다는 말입니다. 줄어드는 양이 $n$에 따라 달라지지 않는다는 것이 요점입니다.

유한 푸리에 변환을 하면 조건 "합이 $0$이다"는 "원점에서 $0$이다"가 되고, 전단 사상 둘의 합에는 인수 $|1 + \operatorname{ex}_n(A)| = 2|\cos(\pi a/n)|$가 붙습니다. 원점에서 먼 곳에서는 두 좌표의 코사인 가운데 적어도 하나가 작아 어림에 여유가 생깁니다. 문제는 원점에 가까운 곳입니다. 거기서는 코사인이 거의 $1$이라 얻는 것이 없습니다.

무게 $\gamma$가 그 일을 맡습니다. $2pq \le p^2 + q^2$ 대신 $2pq \le \gamma p^2 + \gamma^{-1}q^2$을 쓰되, 두 점 가운데 원점에서 먼 쪽의 제곱에 $\sqrt{2}$를, 가까운 쪽에 $\frac{1}{\sqrt{2}}$을 줍니다. 여기서 멀고 가까움은 전단이 바꾸는 그 좌표만 보고 정합니다. 원점 가까이의 점을 네 방향으로 밀면, 셋은 멀어지고 하나는 가까워지거나, 둘은 멀어지고 둘은 그대로입니다. 어느 쪽이든 무게 넷을 더한 값이 $4$보다 작습니다. 곧 원점 가까이에서는 무게가, 먼 곳에서는 코사인이 여유를 만들고, (4)는 둘을 합치면 원점 말고는 어디에서나 모자라지 않는다는 진술입니다.

## 증명

:::idea
(3)의 대칭으로 $0 \le X \le Y \le \frac{1}{2}$인 경우만 보면 됩니다. 네 비교의 결과는 $X + Y$를 $\frac{1}{2}$과 견주면 모두 정해집니다. $X + Y < \frac{1}{2}$이면 무게의 합만으로 되고, 아니면 $\cos \pi Y \le \sin \pi X$를 써서 $\alpha\cos\pi X + \beta\sin\pi X \le \sqrt{\alpha^2 + \beta^2}$으로 어림합니다. (5)는 $2pq \le \gamma p^2 + \gamma^{-1}q^2$을 더한 것이고, (6)은 (5)를 $p = |\mathsf{DF}f|$에 쓴 것입니다.
:::

:::hint
$0 < X \le Y \le \frac{1}{2}$일 때 $Y + 2X$에서 가장 가까운 정수까지의 거리는 $Y + 2X$이거나 $|1 - Y - 2X|$입니다. 이것이 $Y$보다 큰 것은 언제인가요?
:::

:::hint
(5)에서 둘째 제곱의 합은 $(A, B - 2A)$에서의 값의 합입니다. $B$를 $B + 2A$로 바꾸어 $(A, B)$에서의 값의 합으로 고쳐 보세요.
:::

:::proof
**(1)** $s = t - \lfloor t \rfloor$는 바닥 함수의 (3)에 의해 $0 \le s < 1$이다. $s \le \frac{1}{2}$이면 $\delta_{\mathbb{Z}}(t) = s$이고 $t = \lfloor t \rfloor + s$이다. $s > \frac{1}{2}$이면 $\delta_{\mathbb{Z}}(t) = 1 - s < \frac{1}{2}$이고 $t = (\lfloor t \rfloor + 1) - (1 - s)$이다. 어느 경우에나 첫 문장이 성립한다.

$k$가 정수이고 $0 \le s \le \frac{1}{2}$이라 하자. 바닥 함수의 (1)에 의해 $\lfloor k + s \rfloor = k$이므로 $\delta_{\mathbb{Z}}(k + s) = \min\{s, 1 - s\} = s$이다. $s = 0$이면 $k - s = k + s$이다. $s > 0$이면 $k - 1 \le k - s < k$이므로 $\lfloor k - s \rfloor = k - 1$이고 $\delta_{\mathbb{Z}}(k - s) = \min\{1 - s, s\} = s$이다.

$s = \delta_{\mathbb{Z}}(t)$로 두면 $t = m + s$이거나 $t = m - s$인 정수 $m$이 있다. $t + k$는 $(m + k) + s$이거나 $(m + k) - s$이고 $-t$는 $-m - s$이거나 $-m + s$이므로, 앞의 결과에 의해 두 수의 거리도 $s$이다. $s = 0$이면 $t = m$은 정수이고, $t$가 정수이면 $t = t + 0$이므로 $\delta_{\mathbb{Z}}(t) = 0$이다.

**(2)** 정의에서 바로 나온다. $\sqrt{2} \cdot \frac{1}{\sqrt{2}} = 1$이고 $1 \cdot 1 = 1$이다.

**(3)** 정의에서 $R(x, y) = R(y, x)$이다. $k$, $l$이 정수이면 $(y + l) \pm 2(x + k)$와 $y \pm 2x$는 정수만큼 다르므로 (1), (2)에 의해 $W(x + k, y + l) = W(x, y)$이다. $W(-x, y)$는 $W(x, y)$의 두 항을 바꾸어 더한 것이다. $-y \mp 2x = -(y \pm 2x)$이므로 (1)에 의해 $W(x, -y) = \gamma(y, y + 2x) + \gamma(y, y - 2x) = W(x, y)$이다. 또 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $\cos(\pi x + \pi) = -\cos \pi x$이므로 $|\cos \pi(x + 1)| = |\cos \pi x|$이고, 이것을 되풀이하면 모든 정수 $k$에서 $|\cos \pi(x + k)| = |\cos \pi x|$이다. $\cos$은 짝함수이다(코사인과 사인의 (3)). 따라서 $x$나 $y$에 정수를 더하거나 부호를 바꾸어도 $R$의 값이 같다. (1)에 의해 $x$는 정수에 $\delta_{\mathbb{Z}}(x)$를 더하거나 뺀 수이고 $y$도 그러하므로 $R(x, y) = R(\delta_{\mathbb{Z}}(x), \delta_{\mathbb{Z}}(y))$이다.

**(4)** (1)에 의해 $\delta_{\mathbb{Z}}(x)$와 $\delta_{\mathbb{Z}}(y)$ 가운데 $0$이 아닌 것이 있다. (3)에 의해 두 거리 가운데 작은 쪽을 $X$, 큰 쪽을 $Y$로 두고 $R(X, Y)$를 어림하면 된다. 곧
$$
0 \le X \le Y \le \tfrac{1}{2}, \qquad Y > 0
$$
이다. (1)에 의해 $\delta_{\mathbb{Z}}(X) = X$, $\delta_{\mathbb{Z}}(Y) = Y$이다. 네 무게를 차례로 구한다.

**(가) $\gamma(Y, Y - 2X)$.** $-Y \le Y - 2X \le Y$이므로 $\delta_{\mathbb{Z}}(Y - 2X) = |Y - 2X| \le Y$이고, 등호는 $X = 0$이거나 $X = Y$일 때만 성립한다. 따라서 이 무게는 $0 < X < Y$이면 $\sqrt{2}$, $X = 0$이거나 $X = Y$이면 $1$이다.

**(나) $\gamma(Y, Y + 2X)$.** $X = 0$이면 $1$이다. $X > 0$이라 하자. $Y + 2X \le \frac{1}{2}$이면 $\delta_{\mathbb{Z}}(Y + 2X) = Y + 2X > Y$이고, 이때 $X + Y < \frac{1}{2}$이다. $Y + 2X > \frac{1}{2}$이면 $Y + 2X \le \frac{3}{2}$이므로 $\delta_{\mathbb{Z}}(Y + 2X) = |1 - Y - 2X|$이다. $1 - Y - 2X$가 $Y$보다 큰 것, 같은 것, 작은 것은 각각 $X + Y$가 $\frac{1}{2}$보다 작은 것, 같은 것, 큰 것과 같다. 또 $-(1 - Y - 2X) = Y + 2X - 1 \le Y$이고 등호는 $X = \frac{1}{2}$일 때만 성립한다. 그러므로 $X > 0$일 때 이 무게는
- $X + Y < \frac{1}{2}$이면 $\frac{1}{\sqrt{2}}$,
- $X + Y = \frac{1}{2}$이면 $1$,
- $X + Y > \frac{1}{2}$이고 $X < \frac{1}{2}$이면 $\sqrt{2}$

이다.

**(다) $\gamma(X, X - 2Y)$.** $\delta_{\mathbb{Z}}(X - 2Y) = \delta_{\mathbb{Z}}(2Y - X)$이고 $0 < Y \le 2Y - X \le 1$이다. $2Y - X \le \frac{1}{2}$이면 이 거리는 $2Y - X \ge X$이고 등호는 $X = Y$일 때만 성립한다. $2Y - X > \frac{1}{2}$이면 이 거리는 $1 - 2Y + X \ge X$이고 등호는 $Y = \frac{1}{2}$일 때만 성립한다. 어느 경우에나 이 무게는 $1$ 이하이고, $X < Y < \frac{1}{2}$이면 $\frac{1}{\sqrt{2}}$이다.

**(라) $\gamma(X, X + 2Y)$.** $X + 2Y \le \frac{1}{2}$이면 거리는 $X + 2Y > X$이고, 이때 $X + Y < \frac{1}{2}$이다. $X + 2Y > \frac{1}{2}$이면 $X + 2Y \le \frac{3}{2}$이므로 거리는 $|1 - X - 2Y|$이다. $1 - X - 2Y$를 $X$와 견준 결과는 (나)에서처럼 $\frac{1}{2}$을 $X + Y$와 견준 결과와 같고, $-(1 - X - 2Y) \le X$이며 등호는 $Y = \frac{1}{2}$일 때만 성립한다. 그러므로 이 무게는 $X + Y < \frac{1}{2}$이면 $\frac{1}{\sqrt{2}}$, $X + Y = \frac{1}{2}$이면 $1$, $X + Y > \frac{1}{2}$이고 $Y < \frac{1}{2}$이면 $\sqrt{2}$이다.

이제 $c = \cos \pi X$, $d = \cos \pi Y$, $s = \sin \pi X$로 두자. $0 \le \pi X \le \pi Y \le \frac{\pi}{2}$이므로 [[definition-of-pi|원주율]]의 (6)에 의해 $c$, $d$는 $0$ 이상 $1$ 이하이고, 같은 항목의 (3)의 (i)과 $\sin 0 = 0$에 의해 $s \ge 0$이다. 그리고
$$
R(X, Y) = c\,W(X, Y) + d\,W(Y, X)
$$
이다. $W(X, Y)$는 (가)와 (나)의 합이고 $W(Y, X)$는 (다)와 (라)의 합이다. 실수 $\alpha$, $\beta$에 대하여
$$
\begin{aligned}
&(\alpha c + \beta s)^2 + (\alpha s - \beta c)^2 \\
&\quad = (\alpha^2 + \beta^2)(c^2 + s^2) \\
&\quad = \alpha^2 + \beta^2
\end{aligned}
$$
이므로 $\alpha c + \beta s \le \sqrt{\alpha^2 + \beta^2}$이다. 이것을 (★)라 하자. 또 $\frac{5\sqrt{2}}{2} = \frac{5}{\sqrt{2}}$이고 그 제곱은 $\frac{25}{2}$이다. $2 + \sqrt{2} \le \frac{5}{\sqrt{2}}$인 것은 양변에 $\sqrt{2}$를 곱한 $2\sqrt{2} + 2 \le 5$, 곧 $8 \le 9$와 같으므로 참이다.

**경우 1: $X + Y < \frac{1}{2}$.** $c \le 1$, $d \le 1$이므로 $R(X, Y) \le W(X, Y) + W(Y, X)$이다.
- $0 < X < Y$이면 $W(X, Y) = \sqrt{2} + \frac{1}{\sqrt{2}}$이고 $W(Y, X) = \frac{1}{\sqrt{2}} + \frac{1}{\sqrt{2}}$이다. 합은 $\sqrt{2} + \frac{3}{\sqrt{2}} = \frac{5}{\sqrt{2}}$이다.
- $X = 0$이면 $W(X, Y) = 1 + 1$이고 $W(Y, X) = \frac{1}{\sqrt{2}} + \frac{1}{\sqrt{2}}$이다. 합은 $2 + \sqrt{2}$이다.
- $X = Y$이면 $W(X, Y) = W(Y, X) = 1 + \frac{1}{\sqrt{2}}$이다. 합은 $2 + \sqrt{2}$이다.

**경우 2: $X + Y = \frac{1}{2}$.** $d = \cos\bigl(\frac{\pi}{2} - \pi X\bigr) = \sin \pi X = s$이다([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)). (가), (나)에 의해 $W(X, Y) \le \sqrt{2} + 1$이고, (다), (라)에 의해 $W(Y, X) \le 1 + 1$이다. (★)에 의해
$$
\begin{aligned}
R(X, Y) &\le (1 + \sqrt{2})c + 2s \\
&\le \sqrt{(1 + \sqrt{2})^2 + 4} \\
&= \sqrt{7 + 2\sqrt{2}}
\end{aligned}
$$
이다. $2\sqrt{2} < 3$이므로 이 수는 $\sqrt{10}$보다 작고, $10 < \frac{25}{2}$이다.

**경우 3: $X + Y > \frac{1}{2}$이고 $Y = \frac{1}{2}$.** $d = 0$이다. $X = \frac{1}{2}$이면 $c = 0$이므로 $R(X, Y) = 0$이다. $X < \frac{1}{2}$이면 $W(X, Y) = \sqrt{2} + \sqrt{2}$이므로 $R(X, Y) \le 2\sqrt{2}$이고, $8 < \frac{25}{2}$이다.

**경우 4: $X + Y > \frac{1}{2}$이고 $X < Y < \frac{1}{2}$.** $X > \frac{1}{2} - Y > 0$이다. $0 \le \frac{\pi}{2} - \pi X < \pi Y \le 2$이므로 원주율의 (2)의 (i)에 의해 $d < \cos\bigl(\frac{\pi}{2} - \pi X\bigr) = s$이다. $W(X, Y) = \sqrt{2} + \sqrt{2}$이고 $W(Y, X) = \frac{1}{\sqrt{2}} + \sqrt{2} = \frac{3}{\sqrt{2}}$이므로 (★)에 의해
$$
\begin{aligned}
R(X, Y) &\le 2\sqrt{2}\,c + \tfrac{3}{\sqrt{2}}\,s \\
&\le \sqrt{8 + \tfrac{9}{2}} = \tfrac{5}{\sqrt{2}}
\end{aligned}
$$
이다.

**경우 5: $X + Y > \frac{1}{2}$이고 $X = Y < \frac{1}{2}$.** $X > \frac{1}{4}$이다. $W(X, Y) = W(Y, X) = 1 + \sqrt{2}$이고, 원주율의 (2)의 (i)과 [[trigonometric-values-and-pi-estimates|삼각함수의 특수값과 원주율의 어림]]의 (1)에 의해 $c = d < \cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}$이다. 따라서 $R(X, Y) \le 2(1 + \sqrt{2})\frac{\sqrt{2}}{2} = 2 + \sqrt{2}$이다.

$X \le Y \le \frac{1}{2}$이므로 $X + Y > \frac{1}{2}$인 경우는 경우 3–5가 모두이다. 어느 경우에나 $R(X, Y) \le \frac{5}{\sqrt{2}}$이다.

**(5)** $A = [a]$, $B = [b]$인 정수 $a$, $b$를 쓰자. 같은 $A$를 주는 두 정수는 $n$의 배수만큼 다르므로 $\frac{a}{n}$은 정수만큼 달라질 뿐이고, $\frac{b}{n}$도 그렇다. (3)의 증명에서 본 대로 $W$와 $|\cos \pi x|$는 변수에 정수를 더해도 값이 같으므로, 아래의 $W\bigl(\frac{a}{n}, \frac{b}{n}\bigr)$, $R\bigl(\frac{a}{n}, \frac{b}{n}\bigr)$과 무게들은 $(A, B)$만으로 정해진다.

$g > 0$이고 $q$, $r$이 실수이면 $\bigl(\sqrt{g}\,q - \frac{1}{\sqrt{g}}\,r\bigr)^2 \ge 0$이므로 $2qr \le g q^2 + g^{-1} r^2$이다. $g = \gamma\bigl(\frac{b}{n}, \frac{b - 2a}{n}\bigr)$로 두면 (2)에 의해 $g^{-1} = \gamma\bigl(\frac{b - 2a}{n}, \frac{b}{n}\bigr)$이므로
$$
\begin{aligned}
&2\,p(A, B)\,p(A, B - 2A) \\
&\quad \le \gamma\bigl(\tfrac{b}{n}, \tfrac{b - 2a}{n}\bigr)\,p(A, B)^2 \\
&\qquad + \gamma\bigl(\tfrac{b - 2a}{n}, \tfrac{b}{n}\bigr)\,p(A, B - 2A)^2
\end{aligned}
$$
이다. 유한 푸리에 변환과 전단 사상의 (6)에 의해 $|1 + \operatorname{ex}_n(A)| = 2\left|\cos\frac{\pi a}{n}\right|$이다. 위의 부등식에 $\left|\cos\frac{\pi a}{n}\right|$를 곱해 $Z$ 위에서 더하자([[sum-over-a-finite-set|유한집합 위의 합]]의 (4)). $(A, B)$에서의 값이 $(A, B + 2A)$인 함수는 전단 사상이고 유한 푸리에 변환과 전단 사상의 (5)에 의해 $Z$의 전단사이므로, 유한집합 위의 합의 (3)에 의해 둘째 제곱의 합에서 $B$를 $B + 2A$로, $b$를 $b + 2a$로 바꾸어도 된다. 첫째 인수 $\left|\cos\frac{\pi a}{n}\right|$는 그대로이고 둘째 제곱의 합은 $\left|\cos\frac{\pi a}{n}\right| \gamma\bigl(\frac{b}{n}, \frac{b + 2a}{n}\bigr)\,p(A, B)^2$의 합이 된다. 따라서 (5)의 첫 합은
$$
\sum_{(A, B) \in Z} \left|\cos\tfrac{\pi a}{n}\right| W\bigl(\tfrac{a}{n}, \tfrac{b}{n}\bigr)\,p(A, B)^2
$$
이하이다. 두 좌표의 역할을 바꾸면 둘째 합은
$$
\sum_{(A, B) \in Z} \left|\cos\tfrac{\pi b}{n}\right| W\bigl(\tfrac{b}{n}, \tfrac{a}{n}\bigr)\,p(A, B)^2
$$
이하이다. 두 식을 더한 것은 $\sum_{(A, B) \in Z} R\bigl(\frac{a}{n}, \frac{b}{n}\bigr)\,p(A, B)^2$이다. $(A, B) = ([0], [0])$인 항은 $p$의 값이 $0$이므로 $0$이다. $(A, B) \ne ([0], [0])$이면 $\frac{a}{n}$과 $\frac{b}{n}$ 가운데 정수가 아닌 것이 있으므로 (4)에 의해 그 항은 $\frac{5\sqrt{2}}{2}\,p(A, B)^2$ 이하이다. 더하면 (5)이다.

**(6)** 유한 푸리에 변환과 전단 사상의 (7)의 $g_1$, $g_2$를 $f$로 만들면 $h = g_1 + g_2$이다. $p(A, B) = |\mathsf{DF}f(A, B)|$로 두자. 같은 항목의 (4)와 가정에 의해 $p([0], [0]) = 0$이다. 같은 항목의 (3), (4)에 의해
$$
\begin{aligned}
&n^2 \sum_{(P, Q) \in Z} h(P, Q)\,\overline{f(P, Q)} \\
&\quad = \sum_{(A, B) \in Z} \bigl(\mathsf{DF}g_1 + \mathsf{DF}g_2\bigr)(A, B) \\
&\qquad\qquad \cdot \overline{\mathsf{DF}f(A, B)}
\end{aligned}
$$
이다. 합의 절댓값은 절댓값의 합 이하이고([[complex-finite-sum|복소수의 유한 합]]의 (7)), 유한 푸리에 변환과 전단 사상의 (7)에 의해 $|\mathsf{DF}g_1(A, B)| = |1 + \operatorname{ex}_n(A)|\,p(A, B - 2A)$, $|\mathsf{DF}g_2(A, B)| = |1 + \operatorname{ex}_n(B)|\,p(A - 2B, B)$이다. 그러므로 오른쪽의 절댓값은 이 항목의 (5)의 왼쪽 변 이하이고, (5)의 부등식과 유한 푸리에 변환과 전단 사상의 (3)의 둘째 식에 의해
$$
\begin{aligned}
&\frac{5\sqrt{2}}{2} \sum_{(A, B) \in Z} |\mathsf{DF}f(A, B)|^2 \\
&\quad = \frac{5\sqrt{2}}{2}\,n^2 \sum_{(P, Q) \in Z} |f(P, Q)|^2
\end{aligned}
$$
이하이다. $n^2$으로 나누면 (6)이다.
:::

## 예시와 반례

:::example[x = 1/3, y = 1/4 에서의 값]
$X = \frac{1}{4}$, $Y = \frac{1}{3}$이고 $X + Y = \frac{7}{12} > \frac{1}{2}$이므로 증명의 경우 4입니다. $Y - 2X = -\frac{1}{6}$의 거리는 $\frac{1}{6}$이고 $Y + 2X = \frac{5}{6}$의 거리도 $\frac{1}{6}$이어서, 둘 다 $\frac{1}{3}$보다 작습니다. 그래서 $W(X, Y) = 2\sqrt{2}$입니다. $X - 2Y = -\frac{5}{12}$의 거리는 $\frac{5}{12}$, $X + 2Y = \frac{11}{12}$의 거리는 $\frac{1}{12}$이므로 $W(Y, X) = \frac{1}{\sqrt{2}} + \sqrt{2}$입니다. 따라서
$$
\begin{aligned}
R(X, Y) &= \frac{\sqrt{2}}{2} \cdot 2\sqrt{2} + \frac{1}{2} \cdot \frac{3}{\sqrt{2}} \\
&= 2 + \frac{3\sqrt{2}}{4}
\end{aligned}
$$
이고, 이것은 약 $3.06$입니다.
:::

:::example[이 무게로는 (4)의 상수를 줄일 수 없다]
$0 < \varepsilon < \frac{1}{6}$이고 $X = \varepsilon$, $Y = 2\varepsilon$이면 경우 1의 첫 줄에 의해
$$
R(X, Y) = \frac{3\cos \pi\varepsilon + 2\cos 2\pi\varepsilon}{\sqrt{2}}
$$
입니다. $\varepsilon$을 $0$에 가깝게 잡으면 이 값은 $\frac{5}{\sqrt{2}}$에 얼마든지 가까워집니다. 그러니 $R$을 이렇게 정하는 한 (4)의 오른쪽을 더 작은 수로 바꿀 수 없습니다. 이것은 (4)에 대한 말이고, (6)의 상수를 더 줄일 수 있는지에 대해서는 아무것도 말해 주지 않습니다.
:::

:::counterexample[원점에서는 (4)의 부등식이 성립하지 않는다]
$x = y = 0$이면 모든 거리가 $0$이므로 네 무게가 모두 $1$이고 $R(0, 0) = 4$입니다. $4 > \frac{5\sqrt{2}}{2}$이므로 (4)에서 $x$와 $y$가 모두 정수인 경우를 뺀 것은 꼭 필요합니다. (6)에서 이에 해당하는 것이 상수함수입니다. $f$의 값이 모두 $1$이면 $h$의 값은 모두 $4$이고, 왼쪽은 $4n^2$, $\sum |f|^2$은 $n^2$입니다. 합이 $0$이라는 가정을 빼면 (6)은 거짓이 됩니다.
:::

:::counterexample[무게를 모두 1 로 두었을 때 원점 가까이에서 생기는 일]
$\gamma$ 대신 언제나 $1$을 쓰면 $R(x, y)$ 자리에는 $2|\cos \pi x| + 2|\cos \pi y|$가 옵니다. 이 값은 $x = y = \frac{1}{n}$에서 $4\cos\frac{\pi}{n}$이고, $n$이 커지면 $4$에 가까워집니다. 그러면 $n$에 무관하게 $4$보다 작은 상수를 이 방법으로는 얻지 못합니다.
:::

## 확인 질문

:::check[n = 1 이나 n = 2 일 때 (6)은 무엇을 말하나요?]
$n = 1$이면 $Z$의 원소가 하나이고 합이 $0$인 $f$는 $0$뿐이므로 양변이 모두 $0$입니다. $n = 2$이면 $2Q = [0]$이므로 전단 사상 가운데 $C = [0]$인 것은 항등함수입니다. 그래서 $h(P, Q) = 2f(P, Q) + f(P + [1], Q) + f(P, Q + [1])$입니다. 예를 들어 $f(P, Q) = \operatorname{ex}_2(P)$이면 $h = 2f - f + f = 2f$이고, 왼쪽은 $\sum |f|^2$의 $2$배입니다.
:::

:::check[증명의 경우 4 에서 cos πY 를 1 로 어림하면 왜 모자랄까요?]
$W(X, Y) = 2\sqrt{2}$, $W(Y, X) = \frac{3}{\sqrt{2}}$이므로 두 코사인을 모두 $1$로 어림하면 $2\sqrt{2} + \frac{3}{\sqrt{2}} = \frac{7}{\sqrt{2}}$이 되어 $\frac{5}{\sqrt{2}}$를 넘습니다. $X + Y > \frac{1}{2}$이면 두 코사인이 함께 클 수 없다는 것, 곧 $\cos \pi Y < \sin \pi X$를 써야 합니다.
:::

:::check[(5)에서 p([0], [0]) = 0 이라는 가정은 어디에 쓰이나요?]
원점의 항 $R(0, 0)\,p([0], [0])^2$에는 (4)를 쓸 수 없습니다. 그 항을 없애는 데 이 가정이 쓰입니다. $p$가 원점에서 $1$이고 나머지에서 $0$이면 (5)의 왼쪽은 $2 + 2 = 4$이고 오른쪽은 $\frac{5\sqrt{2}}{2}$이므로 부등식이 깨집니다.
:::
