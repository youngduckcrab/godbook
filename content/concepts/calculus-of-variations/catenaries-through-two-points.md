---
title: 두 점을 지나는 현수선
title_en: Catenaries Through Two Points
aliases: [현수선, 두 점을 잇는 현수선의 개수, 최소 회전면의 극값곡선, catenary, catenaries joining two points]
kind: theorem
field: calculus-of-variations
msc: ["49K05", "49Q05"]
level: undergrad
summary: 회전면의 넓이를 주는 라그랑지언의 극값곡선은 정확히 현수선이다. 왼쪽 끝점과 두 끝점 사이의 거리를 고정하면 오른쪽 끝점의 높이가 어떤 값보다 낮은지, 같은지, 높은지에 따라 두 점을 지나는 현수선이 없거나 하나이거나 둘이다. 두 끝점의 높이가 같으면 그 경계는 거리의 반과 높이의 비가 약 0.6627 인 곳이다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, interval, real-valued-function, continuous-function, intermediate-value-theorem, extreme-value-theorem, derivative, derivative-rules, chain-rule, higher-derivative, interior-extremum, derivative-and-monotonicity, second-derivative-test, exponential-function, laws-of-exponential-function, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, exponential-power-series, variational-functional, euler-lagrange-equation, regularity-of-extremals, beltrami-identity]
proof: full
sources:
  - ref: hollwieser-altarawneh-catenary
    loc: "III절의 식 (3)–(8) (p.5), Appendix A의 식 (A6)–(A8) (p.11), Appendix B의 식 (B1)–(B3) (pp.11–12)"
    checked: original
    note: "출처는 벨트라미 항등식에서 현수선의 식을 얻고, 높이가 같은 두 끝점에서 현수선이 있을 수 있는 가장 큰 거리의 비를 구한다. 출처의 D 는 두 끝점 사이의 거리 전체이므로 그 비 1.32549 의 절반이 (5)의 ρ₀ 이다. 출처는 (1)의 한쪽 방향과 높이가 같은 (5)의 경우를 다룬다. 이 항목은 출발점의 기울기로 현수선을 매겨 높이가 다른 (4)까지 센다."
  - ref: akamine-lopez-number-of-catenoids
    loc: "1 Introduction and motivation의 첫 문단 (p.1), Theorem 4.1 (p.13)"
    checked: original
    note: "앞의 자리는 높이가 같은 경우의 개수 2, 1, 0 을 증명 없이 요약한다. 출처의 h 는 두 원 사이의 거리 전체이다. 뒤의 자리는 같은 현수선을 단면으로 갖는 로런츠 공간의 곡면의 개수가 0, 1, 2 라고, 높이가 같다는 조건을 그 자리에 적지 않고 말한다."
  - ref: cerf-mariconda-lavrentiev-phenomenon
    loc: "최소 회전면을 다시 다룬 문단과 식 (5) (p.10)"
    checked: original
    note: "출처는 뒤부아레몽 방정식을 적분해 현수선의 식을 얻고, 두 상수가 끝점의 조건으로 정해진다고 적는다. (1)의 한쪽 방향이다. 두 점을 지나는 것이 몇 개인지는 이 문단에서 말하지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
라그랑지언과 그 정의역 $\Omega$, 편도함수 $L_p$, "$\Omega$ 안에 있다"는 [[variational-functional|변분 문제와 범함수]]의 것이고, 극값곡선은 [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 것이다. $\cosh$, $\sinh$와 $(\cosh x)^2$ 꼴의 약속은 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]], 순증가와 순감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다. $a < b$이고
$$
\begin{aligned}
\Omega &= \{(x, y, p) \in \mathbb{R}^3 : y > 0\}, \\
L(x, y, p) &= y\sqrt{1 + p^2}
\end{aligned}
$$
로 둔다. $c > 0$과 실수 $x_0$에 대하여 $x$에서의 값이 $c\cosh\bigl((x - x_0)/c\bigr)$인 함수를 구간에서 생각한 것을 **현수선**(catenary)이라 한다.

다음이 성립한다.

1. (극값곡선은 현수선) $y : [a, b] \to \mathbb{R}$가 $L$의 극값곡선인 것은 정확히, $c > 0$과 실수 $x_0$이 있어 모든 $x \in [a, b]$에서 $y(x) = c\cosh\bigl((x - x_0)/c\bigr)$일 때이다. 이 $c$와 $x_0$은 $y$로 정해지고, $y\,y'' = 1 + (y')^2$이며 $y = c\sqrt{1 + (y')^2}$이다.
2. (한 점을 지나는 현수선) $A > 0$이라 하자. 실수 $\omega$마다 $x \in \mathbb{R}$에서의 값을
   $$
   \begin{aligned}
   &Y_\omega(x) = \frac{A}{\cosh\omega} \\
   &\quad \cdot\cosh\Bigl(\omega + \frac{x - a}{A}\cosh\omega\Bigr)
   \end{aligned}
   $$
   로 정하면 $Y_\omega(a) = A$이고 $Y_\omega'(a) = \sinh\omega$이다. $a$에서의 값이 $A$인 $[a, b]$의 극값곡선은 정확히 $Y_\omega$를 $[a, b]$로 제한한 것들이고, $\omega$가 다르면 극값곡선도 다르다.
3. (끝점의 높이) $k > 0$에 대하여
   $$
   g_k(\omega) = \frac{\cosh(\omega + k\cosh\omega)}{\cosh\omega}
   $$
   로 정한 $g_k : \mathbb{R} \to \mathbb{R}$를 생각한다. $x > a$이고 $k = (x - a)/A$이면 $Y_\omega(x) = A\,g_k(\omega)$이다. $t \ne 0$에서 $\theta(t) = t - \cosh t/\sinh t$로 둔다.
   - (i) $g_k'(\omega_*) = 0$인 실수 $\omega_*$가 정확히 하나 있다. $\omega < \omega_*$이면 $g_k'(\omega) < 0$이고 $\omega > \omega_*$이면 $g_k'(\omega) > 0$이다. 모든 실수 $M$에 대하여 실수 $K$가 있어, $|\omega| > K$이면 $g_k(\omega) > M$이다.
   - (ii) $u_* = \omega_* + k\cosh\omega_*$로 두면 $\omega_* < 0 < u_*$이고 $\theta(u_*) = \theta(\omega_*)$이다.
   - (iii) $\omega \ge 0$이면 모든 $k > 0$에서 $g_k'(\omega) > 0$이다. $\omega < 0$이면 $\theta(u_1) = \theta(\omega)$인 $u_1 > 0$이 정확히 하나 있고, $k_1 = (u_1 - \omega)/\cosh\omega$로 두면 $g_k'(\omega)$는 $0 < k < k_1$에서 양수, $k = k_1$에서 $0$, $k > k_1$에서 음수이다.
4. (두 점을 지나는 현수선의 개수) $A > 0$, $B > 0$이고 $k = (b - a)/A$라 하자. $\omega_*$는 (3)의 것이고 $\beta = A\,g_k(\omega_*)$이다. $y(a) = A$이고 $y(b) = B$인 극값곡선 $y$의 개수는 $B < \beta$이면 $0$, $B = \beta$이면 $1$, $B > \beta$이면 $2$이다. 둘일 때 그것은 $\omega_1 < \omega_* < \omega_2$인 $Y_{\omega_1}$, $Y_{\omega_2}$이고 $g_k'(\omega_1) < 0 < g_k'(\omega_2)$이다.
5. (높이가 같을 때)
   - (i) $s_0\sinh s_0 = \cosh s_0$인 $s_0 > 0$이 정확히 하나 있다. $s$에서의 값이 $s/\cosh s$인 함수는 $[0, s_0]$에서 순증가, $\{s \in \mathbb{R} : s_0 \le s\}$에서 순감소이고, $s > 0$에서 양수이며, 모든 $\varepsilon > 0$에 대하여 $s/\cosh s < \varepsilon$인 $s > s_0$이 있다. $\rho_0 = s_0/\cosh s_0$으로 두면 $\rho_0 = \sqrt{s_0^2 - 1}$이고, $1.199 < s_0 < 1.2$, $0.661 < \rho_0 < 0.664$이다.
   - (ii) $R > 0$, $h = (b - a)/2$, $m = (a + b)/2$라 하자. $y(a) = y(b) = R$인 극값곡선은 정확히, $s/\cosh s = h/R$인 $s > 0$마다 하나씩 있는
     $$
     \begin{aligned}
     y(x) &= c\cosh\frac{x - m}{c}, \\
     c &= \frac{h}{s}
     \end{aligned}
     $$
     이다. $y'(a) = -\sinh s$이다. 따라서 그 개수는 $h/R < \rho_0$이면 $2$, $h/R = \rho_0$이면 $1$, $h/R > \rho_0$이면 $0$이고, 둘일 때 한쪽은 $0 < s < s_0$, 다른 쪽은 $s > s_0$이다.
:::

:::english
Let $L=y\sqrt{1+p^2}$ on $y>0$. Its extremals on $[a,b]$ are exactly the catenaries $y=c\cosh((x-x_0)/c)$ with $c>0$. Those with $y(a)=A$ are $Y_\omega(x)=\frac{A}{\cosh\omega}\cosh\bigl(\omega+\frac{x-a}{A}\cosh\omega\bigr)$, where $\sinh\omega$ is the initial slope, and $Y_\omega(b)=A\,g_k(\omega)$ with $k=(b-a)/A$, $g_k(\omega)=\cosh(\omega+k\cosh\omega)/\cosh\omega$. The function $g_k$ has a single critical point $\omega_*$, strictly decreases before it, strictly increases after it, and tends to infinity on both sides. Hence the number of extremals from $(a,A)$ to $(b,B)$ is $0$, $1$ or $2$ according as $B<\beta$, $B=\beta$ or $B>\beta$, where $\beta=A\,g_k(\omega_*)$. For equal heights $R$ and half-distance $h$ the number is $2$, $1$ or $0$ according as $h/R<\rho_0$, $h/R=\rho_0$ or $h/R>\rho_0$, where $\rho_0=s_0/\cosh s_0\approx0.6627$ and $s_0\tanh s_0=1$.
:::

## 직관

높이 $A$인 점에서 현수선을 여러 기울기로 쏘아 봅니다. 위로 쏘면 멀리 갈수록 가파르게 올라갑니다. 아래로 쏘면 내려가다가 다시 솟구치는데, 가파르게 쏠수록 축 가까이의 낮은 곳에서 급하게 꺾여 더 빨리 솟구칩니다. 그래서 거리 $b - a$만큼 떨어진 곳의 높이는 위로든 아래로든 아주 가파르게 쏘면 끝없이 커지고, 그 사이 어딘가에 가장 낮은 값 $\beta$가 있습니다. $\beta$보다 낮은 점에는 어떤 기울기로도 닿지 못하고, $\beta$보다 높은 점에는 두 번 닿습니다.

높이가 같은 두 끝점을 지나는 두 현수선은 모양이 다릅니다. 하나는 얕게 처지고 다른 하나는 축 가까이까지 깊이 처집니다. 두 끝점이 멀어지면 얕은 것은 더 처지고 깊은 것은 덜 처져서, 어느 거리에서 하나로 합쳐진 뒤 사라집니다. 그 거리의 반은 높이의 약 $0.66$배입니다.

극값곡선이 있다는 것과 그것이 최소라는 것은 다른 이야기입니다. 이 정리는 후보가 몇 개인지만 셉니다.

## 증명

:::idea
오일러–라그랑주 방정식과 벨트라미 항등식을 함께 쓰면 $y'$의 역쌍곡사인이 일차함수가 된다. 개수는 $g_k$의 로그의 도함수에서 부호를 읽어 센다. 임계점마다 이계도함수가 양수이면 임계점은 둘일 수 없다.
:::

:::hint
$w = \operatorname{arsinh} y'$으로 두고 $w'$을 계산해 보라.
:::

:::hint
$\omega \ge 0$이거나 $\omega + k\cosh\omega \le 0$이면 $g_k'(\omega) > 0$이다. 남는 경우는 두 수의 부호가 서로 다른 때이다.
:::

:::proof
$\tanh$와 $\operatorname{arsinh}$는 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 것이다. "쌍곡 (n)"은 쌍곡코사인과 쌍곡사인의 번호, "역쌍곡 (n)"은 쌍곡탄젠트와 역쌍곡함수의 번호이다.

**(1).** $L$은 $\Omega$에서 두 번 연속미분가능하고
$$
\begin{aligned}
L_y &= \sqrt{1 + p^2}, \\
L_p &= \frac{yp}{\sqrt{1 + p^2}}, \\
L_{pp} &= \frac{y}{(1 + p^2)\sqrt{1 + p^2}} > 0
\end{aligned}
$$
이다. [[regularity-of-extremals|극값곡선의 정칙성]]의 (3)에 의해, $y$가 극값곡선인 것은 정확히 $y$가 양수 값을 갖고 두 번 미분가능하며
$$
L_{px} + L_{py}\,y' + L_{pp}\,y'' = L_y
$$
일 때이다. $L_{px} = 0$, $L_{py} = p/\sqrt{1 + p^2}$이므로 이 식에 $(1 + (y')^2)\sqrt{1 + (y')^2}$을 곱하면
$$
\begin{aligned}
&(y')^2\bigl(1 + (y')^2\bigr) + y\,y'' \\
&\quad = \bigl(1 + (y')^2\bigr)^2
\end{aligned}
$$
이고, 정리하면 $y\,y'' = 1 + (y')^2$이다. 곱한 수가 양수이므로 두 식은 같은 조건이다.

$y(x) = c\cosh\bigl((x - x_0)/c\bigr)$이면 $y > 0$이고, 쌍곡 (4)에 의해 $y' = \sinh\bigl((x - x_0)/c\bigr)$, $y'' = \cosh\bigl((x - x_0)/c\bigr)/c$이다. 쌍곡 (2)에 의해 $y\,y'' = 1 + (y')^2$이므로 $y$는 극값곡선이고 $y = c\sqrt{1 + (y')^2}$이다.

거꾸로 $y$가 극값곡선이라 하자. $L_x = 0$이므로 [[beltrami-identity|벨트라미 항등식]]의 (2)에 의해
$$
\begin{aligned}
&y\sqrt{1 + (y')^2} - \frac{y\,(y')^2}{\sqrt{1 + (y')^2}} \\
&\quad = \frac{y}{\sqrt{1 + (y')^2}}
\end{aligned}
$$
은 상수 $c$이고, $y > 0$이므로 $c > 0$이다. $w = \operatorname{arsinh} y'$으로 두면 역쌍곡 (5)와 [[chain-rule|연쇄법칙]]에 의해 $w$는 미분가능하고
$$
\begin{aligned}
w' &= \frac{y''}{\sqrt{1 + (y')^2}} \\
&= \frac{\sqrt{1 + (y')^2}}{y} = \frac{1}{c}
\end{aligned}
$$
이다. 따라서 도함수와 증가·감소의 (2)에 의해 $w(x) - x/c$는 상수이고, 그 상수를 $-x_0/c$로 쓰면 $y'(x) = \sinh\bigl((x - x_0)/c\bigr)$이며 $y(x) = c\sqrt{1 + (y'(x))^2} = c\cosh\bigl((x - x_0)/c\bigr)$이다. 이 식에서 $c = y/\sqrt{1 + (y')^2}$이고 $x_0 = x - c\operatorname{arsinh} y'(x)$이므로 $c$와 $x_0$은 $y$로 정해진다.

**(2).** $c = A/\cosh\omega$, $x_0 = a - c\omega$로 두면 $Y_\omega(x) = c\cosh\bigl((x - x_0)/c\bigr)$이다. 따라서 (1)에 의해 $Y_\omega$의 제한은 극값곡선이고, $Y_\omega(a) = A$, $Y_\omega'(a) = \sinh\omega$이다. 거꾸로 $y(x) = c\cosh\bigl((x - x_0)/c\bigr)$이고 $y(a) = A$이면 $\omega = (a - x_0)/c$로 둘 때 $c\cosh\omega = A$이고 $(x - x_0)/c = \omega + (x - a)/c$이므로 $y = Y_\omega$이다. $\sinh$는 단사이므로(쌍곡 (6)) $\omega$가 다르면 $a$에서의 미분계수가 다르다.

**(3).** $Y_\omega(x) = A\,g_k(\omega)$는 두 정의를 견주면 바로 나온다. $k > 0$을 고정하고 $u = \omega + k\cosh\omega$로 쓴다. $u > \omega$이고 $u$의 $\omega$에 대한 도함수는 $1 + k\sinh\omega$이다. $g_k > 0$이고
$$
\begin{aligned}
\frac{g_k'(\omega)}{g_k(\omega)} &= \varphi(\omega), \\
\varphi(\omega) &= (1 + k\sinh\omega)\tanh u \\
&\quad - \tanh\omega
\end{aligned}
$$
이므로 $g_k'$과 $\varphi$는 부호가 같다. $\tanh$가 순증가이고 홀함수라는 것(역쌍곡 (3))을 쓴다.

*부호를 바로 아는 경우.* $\omega \ge 0$이면 $\tanh u > \tanh\omega \ge 0$이고 $1 + k\sinh\omega \ge 1$이므로 $\varphi(\omega) > 0$이다. $\omega < 0$이고 $u \le 0$이라 하자. $\omega < u \le 0$이므로 $|\tanh u| < |\tanh\omega| = -\tanh\omega$이다. $1 + k\sinh\omega > 0$이면 $1 + k\sinh\omega < 1$이므로 $\varphi$의 첫 항의 절댓값은 $-\tanh\omega$보다 작아 $\varphi(\omega) > 0$이다. $1 + k\sinh\omega \le 0$이면 첫 항이 $0$ 이상이고 $-\tanh\omega > 0$이므로 $\varphi(\omega) > 0$이다.

*남은 경우.* $\omega < 0 < u$라 하자. $k\cosh\omega = u - \omega$이므로 $k\sinh\omega = (u - \omega)\tanh\omega$이고
$$
\begin{aligned}
&\frac{\varphi(\omega)}{\tanh u\tanh\omega} \\
&\quad = \frac{1}{\tanh\omega} + (u - \omega) - \frac{1}{\tanh u} \\
&\quad = \theta(u) - \theta(\omega)
\end{aligned}
$$
이다. $\tanh u\tanh\omega < 0$이므로 $\varphi(\omega)$의 부호는 $\theta(\omega) - \theta(u)$의 부호와 같다. 이것을 (가)라 하자.

*(ii)와 임계점에서의 기울기.* $\varphi(\omega) = 0$이라 하자. 위에 의해 $\omega < 0 < u$이고 $\theta(u) = \theta(\omega)$이다. $\varphi$를 미분하면
$$
\begin{aligned}
\varphi'(\omega) &= \frac{(1 + k\sinh\omega)^2}{(\cosh u)^2} \\
&\quad + k\cosh\omega\tanh u \\
&\quad - \frac{1}{(\cosh\omega)^2}
\end{aligned}
$$
이다. $\theta(u) = \theta(\omega)$에서 $u - \omega = 1/\tanh u - 1/\tanh\omega$이므로 둘째 항은
$$
\begin{aligned}
(u - \omega)\tanh u &= 1 - \frac{\tanh u}{\tanh\omega} \\
&> 1
\end{aligned}
$$
이다. 첫 항은 $0$ 이상이고 $1/(\cosh\omega)^2 \le 1$이므로 $\varphi'(\omega) > 0$이다. $g_k' = \varphi g_k$를 미분하면 이 점에서 $g_k''(\omega) = \varphi'(\omega)g_k(\omega) > 0$이고, [[second-derivative-test|이계도함수 판정법]]의 (2)에 의해 $g_k$는 $\omega$에서 엄격한 극소이다. 이것을 (나)라 하자.

*(i)의 마지막 문장.* $\exp(|\omega|/2) \ge 1 + |\omega|/2$이므로([[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)) $\cosh\omega \ge \exp(|\omega|)/2 \ge \omega^2/8$이다. $\cosh u \ge \exp(|u|)/2$, $\cosh\omega \le \exp(|\omega|)$이고 $|u| \ge k\cosh\omega - |\omega|$이므로
$$
\begin{aligned}
g_k(\omega) &\ge \tfrac{1}{2}\exp(|u| - |\omega|) \\
&\ge \tfrac{1}{2}\exp\Bigl(|\omega|\Bigl(\frac{k|\omega|}{8} - 2\Bigr)\Bigr)
\end{aligned}
$$
이다. $|\omega| \ge 24/k$이면 오른쪽은 $\frac{1}{2}\exp(|\omega|)$ 이상이고, 따라서 $\frac{1}{2}(1 + |\omega|)$ 이상이다. 그러므로 $K$를 $24/k$와 $2|M|$ 가운데 작지 않은 것으로 잡으면 된다.

*(i)의 나머지.* 방금 보인 것에 의해 $|\omega| \ge K_0$이면 $g_k(\omega) > g_k(0)$인 $K_0 > 0$이 있다. [[extreme-value-theorem|최대·최소 정리]]의 (2)에 의해 $g_k$는 $[-K_0, K_0]$에서 최솟값을 갖고, 그 값은 $g_k(0)$ 이하이므로 최소인 점은 끝점이 아니다. [[interior-extremum|극값에서 미분계수는 0 이다]]의 (3)에 의해 그 점에서 $g_k' = 0$이다. $g_k'(\omega_1) = g_k'(\omega_2) = 0$이고 $\omega_1 < \omega_2$라고 하자. $g_k$는 $[\omega_1, \omega_2]$에서 최댓값을 어떤 점 $\omega_3$에서 갖는다. (나)에 의해 $\omega_1$과 $\omega_2$의 가까이에는 $g_k$의 값이 더 큰 점이 있으므로 $\omega_1 < \omega_3 < \omega_2$이고 $g_k'(\omega_3) = 0$이다. 그러면 (나)에 의해 $\omega_3$은 엄격한 극소이기도 해서 최댓값이라는 것에 어긋난다. 따라서 $g_k' = 0$인 점은 하나이고 그것이 $\omega_*$이다. $g_k'$은 연속이고 $\{\omega : \omega < \omega_*\}$에서 $0$이 되지 않으므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 거기서 부호가 일정하다. 양수이면 $g_k$가 $\omega_*$의 왼쪽에서 순증가가 되어 (나)에 어긋나므로 음수이다. 같은 까닭으로 오른쪽에서는 양수이다.

*(iii).* $\omega \ge 0$인 경우는 앞에서 보았다. $\omega < 0$이라 하자. $t \ne 0$에서
$$
\theta'(t) = 1 + \frac{1}{(\sinh t)^2} > 0
$$
이므로 $\theta$는 $\{t : t > 0\}$에서 순증가이다. $t > 0$이면 $\theta(t) \le t - 1/\sinh t$이고 $\sinh$는 연속이며 $\sinh 0 = 0$이므로, $t > 0$이 $0$에 가까우면 $\theta(t)$는 어떤 수보다도 작아진다. $t \ge 1$이면 $\theta(t) \ge t - 1/\tanh 1$이므로 $t$가 크면 어떤 수보다도 커진다. 따라서 사잇값 정리에 의해 $\theta(u_1) = \theta(\omega)$인 $u_1 > 0$이 정확히 하나 있다. $u = \omega + k\cosh\omega$는 $k$에 대해 순증가이고 $k = k_1$일 때 $u_1$이다. $u \le 0$이면 $\varphi(\omega) > 0$이고 이때 $k < k_1$이다. $u > 0$이면 (가)에 의해 $\varphi(\omega)$의 부호는 $\theta(u_1) - \theta(u)$의 부호이고, 그것은 $u < u_1$, $u = u_1$, $u > u_1$에 따라, 곧 $k < k_1$, $k = k_1$, $k > k_1$에 따라 양수, $0$, 음수이다.

**(4).** (2)와 (3)에 의해 두 점을 지나는 극값곡선은 $g_k(\omega) = B/A$인 $\omega$와 하나씩 대응한다. (3)의 (i)에 의해 $g_k$는 $\omega_*$까지 순감소이고 그 뒤로 순증가이며 최솟값은 $\beta/A$이다. 따라서 $B < \beta$이면 해가 없고, $B = \beta$이면 $\omega_*$ 하나이다. $B > \beta$이면 $|\omega| > K$일 때 $g_k(\omega) > B/A$인 $K$가 있으므로 사잇값 정리에 의해 $\omega_*$의 왼쪽과 오른쪽에 해가 있고, 순감소와 순증가이므로 한쪽에 하나씩이다. 도함수의 부호는 (3)의 (i)이다.

**(5).** (i) $s \ge 0$에서 $f(s) = s\sinh s - \cosh s$로 두면 $f(0) = -1$이고 $f'(s) = s\cosh s$이므로 $f$는 순증가이다. $s_0$의 자리를 어림하자. $\sinh s$와 $\cosh s$의 정의에 의해
$$
\begin{aligned}
2\exp(s)f(s) &= (s - 1)\exp(2s) \\
&\quad - (s + 1)
\end{aligned}
$$
이다. [[exponential-power-series|지수함수의 멱급수]]의 (1)에 의해 $\exp(2.4)$는 $2.4^n/n!$을 $n \ge 0$에서 모두 더한 값이다. $n \le 8$까지의 합은 $11.013$보다 크고 $11.014$보다 작다. $n = 9$의 항은 $0.0073$보다 작고 그 뒤로는 다음 항이 앞 항의 $0.24$배 이하이므로 $n \ge 9$인 항의 합은 $0.0073/0.76 < 0.01$이다. 따라서 $11 < \exp(2.4) < 11.05$이다. $s = 1.2$이면 $0.2\exp(2.4) > 2.2$이므로 $f(1.2) > 0$이다. $s = 1.199$이면 $0.199\exp(2.398) < 0.199 \cdot 11.05 = 2.19895 < 2.199$이므로 $f(1.199) < 0$이다. 그러므로 $f(s_0) = 0$인 $s_0 > 0$이 정확히 하나 있고 $1.199 < s_0 < 1.2$이다.

$s/\cosh s$의 도함수는 $-f(s)/(\cosh s)^2$이므로 $0 < s < s_0$에서 양수, $s > s_0$에서 음수이다. $\cosh s \ge s^2/8$이므로 $s > 0$에서 $0 < s/\cosh s \le 8/s$이고, $s$를 크게 잡으면 $\varepsilon$보다 작다. $\cosh s_0 = s_0\sinh s_0$이므로 $(\cosh s_0)^2 = s_0^2\bigl((\cosh s_0)^2 - 1\bigr)$이고, 이것을 $(\cosh s_0)^2$으로 나누어 정리하면 $\rho_0^2 = s_0^2/(\cosh s_0)^2 = s_0^2 - 1$이다. $1.199^2 - 1 = 0.437601 > 0.661^2$이고 $1.2^2 - 1 = 0.44 < 0.664^2$이므로 $0.661 < \rho_0 < 0.664$이다.

(ii) (1)에 의해 $y(x) = c\cosh\bigl((x - x_0)/c\bigr)$이다. $y(a) = y(b)$이면 역쌍곡 (1)에 의해 $|a - x_0| = |b - x_0|$이고, $a \ne b$이므로 $x_0 = m$이다. 이때 $s = h/c > 0$으로 두면 $y(a) = y(b) = c\cosh s = h\cosh s/s$이므로, 이 값이 $R$인 것은 정확히 $s/\cosh s = h/R$일 때이다. $y'(a) = \sinh(-h/c) = -\sinh s$이고, $s$가 다르면 이 값이 달라 $y$도 다르다. (i)과 사잇값 정리에 의해 $s/\cosh s = h/R$인 $s > 0$의 개수는 $h/R < \rho_0$이면 $s_0$의 왼쪽과 오른쪽에 하나씩 둘, $h/R = \rho_0$이면 $s_0$ 하나, $h/R > \rho_0$이면 $0$이다.
:::

## 예시와 반례

:::example[얕은 현수선과 깊은 현수선]
$[a, b] = [-1/2, 1/2]$이고 $R = 1$이라 합시다. $h/R = 1/2 < \rho_0$이므로 현수선이 둘 있습니다. 계산하면 $s/\cosh s = 1/2$의 해는 $s \approx 0.589$와 $s \approx 2.127$이고, 가장 낮은 높이 $c = 1/(2s)$는 약 $0.848$과 $0.235$입니다. 앞의 것은 얕게, 뒤의 것은 깊게 처집니다.
:::

:::example[오른쪽 끝점을 내려 보기]
$[a, b] = [0, 1]$이고 $A = 1$이면 $k = 1$입니다. 계산하면 $\omega_* \approx -1.555$이고 $\beta = g_1(\omega_*) \approx 0.587$입니다. 그러므로 $(0, 1)$에서 $(1, 0.6)$으로 가는 현수선은 둘이고, $(1, 0.5)$로 가는 것은 없습니다. 두 끝점의 높이가 달라도 너무 낮은 곳에는 닿지 못합니다.
:::

:::counterexample[첫 적분의 식만 만족하는 상수함수]
$y(x) = 1$은 $y/\sqrt{1 + (y')^2} = 1$이므로 벨트라미 항등식이 주는 첫 적분의 식을 $c = 1$로 만족합니다. 그러나 $y\,y'' = 0$이고 $1 + (y')^2 = 1$이므로 극값곡선이 아닙니다. (1)의 증명이 첫 적분만 쓰지 않고 $y\,y'' = 1 + (y')^2$을 함께 쓰는 까닭입니다.
:::

## 확인 질문

:::check[수평으로 출발한 현수선]
$(0, 1)$에서 수평으로 출발하는 현수선은 $x = 1$에서 높이가 얼마입니까? 같은 두 점을 지나는 다른 현수선이 있습니까?

---

$\omega = 0$이므로 높이는 $g_1(0) = \cosh 1$입니다. (3)의 (i)과 (ii)에 의해 $\omega_* < 0$이고 $g_1$은 $\omega_*$의 오른쪽에서 순증가이므로 $\cosh 1 > g_1(\omega_*) = \beta$입니다. (4)에 의해 다른 현수선이 정확히 하나 더 있고, 그 $\omega$는 $\omega_*$보다 작으므로 음수입니다. 곧 아래로 내려가며 출발합니다.
:::

:::check[두 고리를 멀리하면]
반지름이 $R = 10$인 두 원이 같은 축에 수직으로 놓여 있고 중심 사이의 거리가 $12$일 때와 $14$일 때, 두 원의 단면의 두 점을 지나는 현수선은 몇 개입니까?

---

$h/R$은 $0.6$과 $0.7$입니다. $0.661 < \rho_0 < 0.664$이므로 (5)의 (ii)에 의해 거리가 $12$이면 $2$개, $14$이면 $0$개입니다.
:::
