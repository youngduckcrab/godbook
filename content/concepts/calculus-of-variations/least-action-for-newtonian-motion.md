---
title: 뉴턴 방정식의 해와 작용의 최소
title_en: Least Action for Newtonian Motion
aliases: [최소 작용의 원리, 작용의 최소, 정류 작용의 원리, 해밀턴의 원리, principle of least action, principle of stationary action, Hamilton's principle]
kind: theorem
field: calculus-of-variations
msc: ["49K05", "70H25"]
level: undergrad
summary: 운동에너지에서 퍼텐셜에너지를 뺀 것의 적분인 작용은 뉴턴 방정식의 해에서 일차 변분이 0이다. 퍼텐셜의 이계도함수가 k² 이하이면 길이가 π/k 이하인 시간 구간에서 해가 실제로 작용을 최소로 한다. 조화진동자는 그보다 긴 구간에서 작용이 아래로 유계가 아니라서 이 길이를 늘릴 수 없다.
requires: [newtonian-equation-and-energy, variational-functional, piecewise-c1-function, weak-and-strong-minimum, euler-lagrange-equation, first-variation, dirichlet-wirtinger-inequality, convexity-by-derivatives, higher-derivative, interval, definition-of-pi, cosine-and-sine, derivatives-of-cosine-and-sine]
proof: full
sources:
  - ref: lopez-molgado-vallejo-stationary-action
    loc: "§1 Introduction (p.1), §6.1 Driven harmonic oscillator (pp.14–15)"
    checked: original
    note: "출처는 조화진동자의 해가 작용을 최소로 하는 것은 진동수에 따라 정해지는 길이의 시간 구간에서만이라고 말하고(p.1), 켤레점을 계산해 그 길이가 π/ω₀ 인 것을 적는다(p.15). 정류 작용의 원리(principle of stationary action)가 한때 최소 작용의 원리(principle of least action)라 불렸다고도 적는다(p.1). 이 항목은 켤레점 대신 끝값이 0인 함수의 비르팅거 부등식을 써서, 퍼텐셜의 이계도함수가 k² 이하인 모든 뉴턴 방정식에서 전역 최소를 얻는다. 증명은 이 항목에서 했다."
  - ref: chua-variational-principles
    loc: "Principle of least action 예 (원고 773–799행), 해밀턴의 원리 절 (원고 982–1033행)"
    checked: original
    note: "출처는 운동에너지에서 퍼텐셜에너지를 뺀 것의 적분을 작용이라 하고, 실제 경로가 작용을 정류로 만든다는 것을 원리로 적는다. (1)의 앞부분이 이 말에 해당한다. 출처가 최소 작용의 원리라 부르는 앞의 예는 에너지가 일정한 입자에서 운동량의 크기를 길이로 적분한 옛 작용에 대한 것이고, 이 항목의 작용과 다르다."
  - ref: ferguson-history-of-calculus-of-variations
    loc: "Euler, Maupertuis, and the Principle of Least Action 절 (pp.10–12)"
    checked: original
    note: "최소 작용의 원리라는 이름의 근거이다. 출처는 마우페르튀이가 1744년과 1746년에 이 원리를 발표했고 오일러도 1744년의 책에서 다루었다고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$P$는 최댓값도 최솟값도 갖지 않는 [[interval|구간]]이고, $W : P \to \mathbb{R}$는 $2$번 미분가능하며 [[higher-derivative|이계도함수]] $W''$이 연속이라 하자. 뉴턴 방정식 $y'' = -W'(y)$와 퍼텐셜은 [[newtonian-equation-and-energy|한 변수 뉴턴 방정식과 에너지]]의 것이다. $\mathsf{PC}^1_0[a, b]$는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 것이고, 라그랑지언과 $\mathfrak{J}_L$, 허용함수는 [[variational-functional|변분 문제와 범함수]]의 것이며, 전역 최소, 약한 극소와 "엄격한"은 [[weak-and-strong-minimum|약한 극소와 강한 극소]]의 것이다. $\pi$는 [[definition-of-pi|원주율]]이다.

**작용.** $\Omega = \{(x, y, p) \in \mathbb{R}^3 : y \in P\}$에서 $L(x, y, p) = \tfrac{1}{2}p^2 - W(y)$라 하자. $a < b$이고 $y \in \mathsf{PC}^1[a, b]$의 값이 모두 $P$에 들면
$$
\begin{aligned}
\mathfrak{J}_L(y) = \int_a^b \Bigl( &\tfrac{1}{2}\,y'(x)^2 \\
&- W(y(x)) \Bigr)\,dx
\end{aligned}
$$
이다. 이 값을 $y$의 **작용**(action)이라 한다. 아래 (1)–(3)에서 $y_0 : [a, b] \to P$는 뉴턴 방정식의 $[a, b]$ 위의 해이고, 변분 문제의 끝점의 값은 $A = y_0(a)$, $B = y_0(b)$이다.

다음이 성립한다.

1. (해는 극값곡선) 연속미분가능한 함수 $y : [a, b] \to P$가 $L$의 [[euler-lagrange-equation|극값곡선]]인 것은 정확히 $y$가 뉴턴 방정식의 해일 때이다. 또 $y$가 허용함수이고 $\eta = y - y_0$이면
   $$
   \begin{aligned}
   &\mathfrak{J}_L(y) - \mathfrak{J}_L(y_0) \\
   &= \frac{1}{2}\int_a^b (\eta')^2 \\
   &\quad - \int_a^b \bigl( W(y_0 + \eta) \\
   &\qquad - W(y_0) - W'(y_0)\,\eta \bigr)
   \end{aligned}
   $$
   이다.
2. (짧은 시간에서는 최소) $k > 0$이고 $P$의 모든 점에서 $W'' \le k^2$이라 하자. $b - a \le \pi/k$이면 $y_0$은 전역 최소이다. $b - a < \pi/k$이면 $y_0$은 엄격한 전역 최소이고, $y(a) = A$, $y(b) = B$인 뉴턴 방정식의 $[a, b]$ 위의 해는 $y_0$뿐이다.
3. (길이의 제한이 없는 경우) $P$의 모든 점에서 $W'' \le 0$이면 $b - a$가 얼마이든 $y_0$은 엄격한 전역 최소이다.
4. (길이를 늘릴 수 없다) $k > 0$이고 $P = \mathbb{R}$, $W(y) = \tfrac{1}{2}k^2y^2$이라 하자.
   - (i) $b - a > \pi/k$이면 $A$와 $B$가 어떤 실수이든 $\mathfrak{J}_L$은 허용함수의 집합에서 아래로 유계가 아니고, 약한 극소인 허용함수도 없다.
   - (ii) $b - a = \pi/k$이고 $A = B = 0$이면, 실수 $C$마다 $x$에서의 값이 $C\sin(k(x - a))$인 함수가 전역 최소이다. 따라서 (2)의 유일성은 $b - a = \pi/k$에서 성립하지 않는다.
:::

:::english
Let $P$ be an interval with no largest and no smallest element, and let $W : P \to \mathbb{R}$ be twice differentiable with continuous second derivative $W''$. We consider Newton's equation $y'' = -W'(y)$ with potential $W$.

**Action.** On $\Omega = \{(x, y, p) \in \mathbb{R}^3 : y \in P\}$ let $L(x, y, p) = \tfrac{1}{2}p^2 - W(y)$. If $a < b$ and all values of $y \in \mathsf{PC}^1[a, b]$ lie in $P$, then $\mathfrak{J}_L(y) = \int_a^b \bigl( \tfrac{1}{2}\,y'(x)^2 - W(y(x)) \bigr)\,dx$. This number is called the *action* of $y$. In (1)–(3) below, $y_0 : [a, b] \to P$ is a solution of Newton's equation on $[a, b]$, and the endpoint values of the variational problem are $A = y_0(a)$, $B = y_0(b)$.

The following hold.

1. (Solutions are extremals) A continuously differentiable function $y : [a, b] \to P$ is an extremal of $L$ exactly when it is a solution of Newton's equation. Moreover, if $y$ is admissible and $\eta = y - y_0$, then $\mathfrak{J}_L(y) - \mathfrak{J}_L(y_0) = \frac{1}{2}\int_a^b (\eta')^2 - \int_a^b \bigl( W(y_0 + \eta) - W(y_0) - W'(y_0)\,\eta \bigr)$.
2. (A minimum for short times) Let $k > 0$ and $W'' \le k^2$ at every point of $P$. If $b - a \le \pi/k$, then $y_0$ is a global minimum. If $b - a < \pi/k$, then $y_0$ is a strict global minimum, and $y_0$ is the only solution of Newton's equation on $[a, b]$ with $y(a) = A$, $y(b) = B$.
3. (A case with no restriction on the length) If $W'' \le 0$ at every point of $P$, then $y_0$ is a strict global minimum whatever $b - a$ is.
4. (The length cannot be increased) Let $k > 0$, $P = \mathbb{R}$ and $W(y) = \tfrac{1}{2}k^2y^2$.
   - (i) If $b - a > \pi/k$, then for any real $A$ and $B$ the functional $\mathfrak{J}_L$ is not bounded below on the set of admissible functions, and no admissible function is a weak minimum.
   - (ii) If $b - a = \pi/k$ and $A = B = 0$, then for every real $C$ the function with value $C\sin(k(x - a))$ at $x$ is a global minimum. Hence the uniqueness in (2) fails for $b - a = \pi/k$.
:::

## 직관

물체는 뉴턴 방정식을 따라 움직입니다. 같은 움직임을 다르게 말할 수도 있습니다. 처음 자리와 나중 자리를 정해 놓고 그 사이를 잇는 모든 움직임에 수 하나(작용)를 매기면, 실제 움직임은 그 수의 일차 변분이 $0$인 것입니다. 흔히 "작용을 최소로 한다"고 하지만, 일차 변분이 $0$이라는 것과 최소라는 것은 다릅니다.

실제 움직임 $y_0$에 $\eta$를 더하면 두 가지가 겨룹니다. 운동에너지 쪽은 $\tfrac{1}{2}\int(\eta')^2$만큼 늘어나고, 퍼텐셜 쪽은 많아야 $\tfrac{1}{2}k^2\int\eta^2$만큼 줄입니다. 양 끝이 묶인 짧은 구간에서 $\eta$가 커지려면 기울기도 커야 하므로 앞의 것이 이깁니다. 조화진동자에서는 구간이 길면 완만하게 부푼 $\eta$가 있어 뒤의 것이 이깁니다. 둘이 비기는 길이가 $\pi/k$입니다.

조화진동자 $y'' = -k^2y$에서 $\pi/k$는 주기의 절반입니다.

## 증명

:::idea
차를 $\eta$로 정리하면 일차 항이 지워진다. 남은 퍼텐셜의 항을 $\tfrac{1}{2}k^2\eta^2$으로 누르고, 끝값이 $0$인 함수의 비르팅거 부등식을 쓴다.
:::

:::hint
$W'' \le k^2$이면 $\tfrac{1}{2}k^2u^2 - W(u)$는 $u$의 볼록함수이다. 볼록함수의 그래프는 접선 위에 있다.
:::

:::proof
"비르팅거 (n)"은 [[dirichlet-wirtinger-inequality|끝값이 0인 함수의 비르팅거 부등식]]의 번호이다.

**(1).** $L_p(x, y, p) = p$이고 $L_y(x, y, p) = -W'(y)$이다. 오일러–라그랑주 방정식의 (5)에 의해 연속미분가능한 $y$가 극값곡선인 것은 정확히 $y'$이 미분가능하고 $y'' = -W'(y)$일 때이다.

$y$가 허용함수이면 $\eta \in \mathsf{PC}^1_0[a, b]$이고, 유한 개의 점을 빼고
$$
\begin{aligned}
&\tfrac{1}{2}(y_0' + \eta')^2 - \tfrac{1}{2}(y_0')^2 \\
&\quad = y_0'\eta' + \tfrac{1}{2}(\eta')^2
\end{aligned}
$$
이다. $y_0$이 극값곡선이므로 오일러–라그랑주 방정식의 (2)와 [[first-variation|일차 변분]]의 정의에 의해 $\int_a^b (y_0'\eta' - W'(y_0)\eta) = 0$이다. 따라서 $\int_a^b y_0'\eta' = \int_a^b W'(y_0)\eta$이고, 이것을 넣으면 (1)의 식이다.

**(2).** $u \in P$에서 $G(u) = \tfrac{1}{2}k^2u^2 - W(u)$라 하면 $G'' = k^2 - W'' \ge 0$이다. [[convexity-by-derivatives|도함수와 볼록함수]]의 (4)와 (1)에 의해 $u$, $u + v \in P$이면 $G(u) + G'(u)v \le G(u + v)$이다. 풀어 쓰면
$$
\begin{aligned}
&W(u + v) - W(u) - W'(u)v \\
&\quad \le \tfrac{1}{2}k^2\bigl((u + v)^2 - u^2 - 2uv\bigr) \\
&\quad = \tfrac{1}{2}k^2v^2
\end{aligned}
$$
이다. $u = y_0(x)$, $v = \eta(x)$를 넣고 (1)을 쓰면
$$
\begin{aligned}
&\mathfrak{J}_L(y) - \mathfrak{J}_L(y_0) \\
&\quad \ge \frac{1}{2}\int_a^b \bigl((\eta')^2 - k^2\eta^2\bigr)
\end{aligned}
$$
이다. $k(b - a) \le \pi$이면 비르팅거 (3)에 의해 오른쪽은 $0$ 이상이다. 따라서 $y_0$은 전역 최소이다. $k(b - a) < \pi$이면 같은 번호에 의해 오른쪽이 $0$인 것은 $\eta = 0$일 때뿐이므로 $y_0$은 엄격한 전역 최소이다. $y_1$도 같은 끝점의 값을 갖는 해이면 $y_1$도 엄격한 전역 최소이다. $y_1 \ne y_0$이면 $\mathfrak{J}_L(y_0) < \mathfrak{J}_L(y_1) < \mathfrak{J}_L(y_0)$이 되어 모순이므로 $y_1 = y_0$이다.

**(3).** $k > 0$이 $k(b - a) < \pi$를 만족하게 잡는다. $W'' \le 0 \le k^2$이므로 (2)를 쓸 수 있다.

**(4).** $\omega = \pi/(b - a)$, $\sigma(x) = \sin(\omega(x - a))$라 하자. $y$가 허용함수이고 $C$가 실수이면 $y + C\sigma$도 허용함수이다. $W$가 이차식이므로 전개하면
$$
\begin{aligned}
&\mathfrak{J}_L(y + C\sigma) \\
&= \mathfrak{J}_L(y) + C\,\delta\mathfrak{J}_L(y; \sigma) \\
&\quad + \frac{C^2}{2}\int_a^b \bigl((\sigma')^2 - k^2\sigma^2\bigr)
\end{aligned}
$$
이다. 비르팅거 (4)에 의해 마지막 항은 $\tfrac{1}{4}(b - a)(\omega^2 - k^2)\,C^2$이다.

(i). $b - a > \pi/k$이면 $\omega < k$이므로 $C^2$의 계수가 음수이다. $C$를 키우면 값이 끝없이 작아지고, 일차함수인 허용함수가 있으므로 $\mathfrak{J}_L$은 아래로 유계가 아니다. $y$가 약한 극소이면 $C$가 $0$에 가까울 때 $\mathfrak{J}_L(y) \le \mathfrak{J}_L(y + C\sigma)$이다([[weak-and-strong-minimum|약한 극소와 강한 극소]]의 (3)의 (iii)). 그런데 $C$와 $-C$에서의 값을 더하면
$$
\begin{aligned}
&\mathfrak{J}_L(y + C\sigma) + \mathfrak{J}_L(y - C\sigma) \\
&\quad = 2\,\mathfrak{J}_L(y) \\
&\qquad + \tfrac{1}{2}(b - a)(\omega^2 - k^2)\,C^2
\end{aligned}
$$
이고 $C \ne 0$이면 이것은 $2\,\mathfrak{J}_L(y)$보다 작다. 이것은 모순이다.

(ii). $\omega = k$이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $C\sigma$는 $y'' = -k^2y$의 해이고, [[cosine-and-sine|코사인과 사인]]의 성질과 비르팅거의 $\sigma \in \mathsf{PC}^1_0[a, b]$에 의해 양 끝에서 $0$이다. (2)에 의해 모두 전역 최소이다. $C$마다 다른 해이므로 유일하지 않다.
:::

## 예시와 반례

:::example[던진 공]
$W(y) = \gamma y$($\gamma > 0$)이면 뉴턴 방정식은 $y'' = -\gamma$이고 $W'' = 0$입니다. (3)에 의해 해는 아무리 긴 시간 구간에서도 작용의 엄격한 전역 최소입니다. (1)의 식에서 퍼텐셜의 항이 $0$이므로 차는 정확히 $\tfrac{1}{2}\int_a^b(\eta')^2$입니다.
:::

:::example[진자]
$W(y) = -\cos y$이면 $y'' = -\sin y$이고 $W''(y) = \cos y \le 1$입니다. $k = 1$로 (2)를 쓰면 길이가 $\pi$ 이하인 시간 구간에서 진자의 모든 운동은 작용을 최소로 합니다. 진폭이 얼마이든, 한 바퀴를 넘어 도는 운동이든 같습니다.
:::

:::counterexample[이계도함수가 위로 유계가 아닌 예]
$P = \mathbb{R}$, $W(y) = \tfrac{1}{4}y^4$이면 $W''(y) = 3y^2$은 위로 유계가 아니어서 (2)의 $k$가 없습니다. 상수함수 $0$은 $[a, b]$ 위의 해이고 작용은 $0$입니다. $\ell = b - a$, $\sigma(x) = \sin(\pi(x - a)/\ell)$라 하면 $C\sigma$의 작용은 $\tfrac{\pi^2}{4\ell}C^2 - \tfrac{3\ell}{32}C^4$입니다. $\ell$이 아무리 작아도 $C$를 키우면 음수가 되므로 $0$은 전역 최소가 아닙니다.
:::

:::counterexample[한 주기를 도는 조화진동자]
$k = 1$, $[a, b] = [0, 2\pi]$에서 $y_0 = \cos x$는 $y'' = -y$의 해이고 작용은 $\tfrac{1}{2}\int_0^{2\pi}(\sin^2 x - \cos^2 x)\,dx = 0$입니다. $y = \cos x + C\sin\tfrac{x}{2}$는 양 끝의 값이 같고, 증명의 식에서 $\omega = \tfrac{1}{2}$이므로 작용이 $-\tfrac{3\pi}{8}C^2$입니다. $C \ne 0$이면 해보다 작습니다.
:::

## 확인 질문

:::check[(2)의 가정 $W'' \le k^2$을 해가 지나는 자리에서만 확인해도 되는가?]
안 됩니다. 증명에서 $W(y_0 + \eta)$를 어림할 때 $y_0(x)$와 $y_0(x) + \eta(x)$ 사이의 값이 모두 쓰입니다. 견줄 함수가 갈 수 있는 자리 전체, 곧 $P$에서 필요합니다. $W = \tfrac{1}{4}y^4$의 상수해 $0$에서는 $W''(0) = 0$이지만 전역 최소가 아닙니다.
:::

:::check[작용이 최대가 되는 해도 있는가?]
없습니다. $y_0 + C\eta$에서 $\eta$를 좁은 구간에서 뾰족하게 잡으면 $\tfrac{1}{2}\int(\eta')^2$을 얼마든지 크게 하면서 $\eta$의 값은 작게 둘 수 있습니다. 그래서 작용은 어떤 해의 곁에서도 더 커질 수 있습니다. 해는 최소이거나, 최소도 최대도 아닙니다.
:::
