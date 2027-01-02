---
title: 5점 차분법의 오차
title_en: Error of the Five-Point Scheme
aliases: [5점 차분법의 수렴, 이차 정확도, 리처드슨 외삽과 푸아송 방정식, convergence of the five-point scheme, second-order accuracy, extrapolation]
kind: theorem
field: partial-differential-equations
msc: ["65N06", "65N15", "35J05"]
level: grad
summary: "해의 넷째 도함수가 경계까지 유계이면 정사각형의 5점 차분법의 오차는 모든 격자점에서 간격의 제곱에 비례하는 양으로 눌린다. 사인의 곱에서는 차분법의 답을 식으로 적을 수 있어 지수 2 를 더 크게 할 수 없다는 것과, 두 간격의 답을 섞으면 네제곱으로 줄어든다는 것을 확인한다."
requires: [five-point-scheme, explicit-scheme-for-the-heat-equation, higher-derivative, absolute-value, order-properties-of-reals, maximum-of-finite-set, derivatives-of-cosine-and-sine, trigonometric-addition-formulas, definition-of-pi, taylor-theorem, second-partial-derivatives]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Elliptic Equations, finite_diff.tex:693–760; Dirichlet Equation 절의 일관성, finite_diff.tex:4221–4307, 수렴, finite_diff.tex:4410–4483"
    checked: original
    note: "출처는 lap u = f 를 간격이 Δx, Δy 인 직사각형에서 다루고, 테일러 정리로 두 방향의 이계 차분의 오차를 넷째 도함수와 간격의 제곱으로 적는다. 넷째 도함수가 H 이하이면 식의 오차가 H(Δx² + Δy²)/12 이하라는 출처의 부등식은 두 간격이 같을 때 (1)과 같다. 거기에 안정성을 더해 값의 오차를 얻는 (2)의 길도 출처에 있으며, 가로의 길이가 a 일 때의 한계가 a²H(Δx² + Δy²)/24 이다. 단위 정사각형에서 간격이 같으면 Hh²/12 이고, 이 항목은 더 작은 안정성의 상수를 써서 Mh²/48 을 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$N \ge 2$는 자연수이고 $h = 1/N$이며 $Q = (0, 1)^2$, $\overline{Q} = [0, 1]^2$이다. 격자 영역 $G_N$, 가장자리 $\Gamma_{G_N}$과 $\mathsf{L}_h$는 [[five-point-scheme|5점 차분법]]의 것이고, $\overline{Q}$ 위의 함수 $u$를 격자점에서의 값 $u_{i,j} = u(ih, jh)$로 읽어 $\mathsf{L}_hu$를 만든다.

**가정.** $u : \overline{Q} \to \mathbb{R}$이고 실수 $M \ge 0$이 있어, $0 < b < 1$인 모든 $b$에서 두 함수 $t \in [0, 1]$에서 $u(t, b)$, $t \in [0, 1]$에서 $u(b, t)$가 네 번 미분가능하고 그 넷째 도함수의 절댓값이 $M$ 이하라 하자. $u$가 $\overline{Q}$를 포함하는 열린집합에서 네 번 연속미분가능하면 그런 $M$이 있다. $Q$에서
$$
f = -\partial_1\partial_1u - \partial_2\partial_2u
$$
로 둔다. $U : G_N \cup \Gamma_{G_N} \to \mathbb{R}$는 $G_N$에서 $(\mathsf{L}_hU)_{i,j} = f(ih, jh)$이고 $\Gamma_{G_N}$에서 $U = u$인 하나뿐인 함수이다.

다음이 성립한다.

1. (식의 오차) $G_N$의 모든 점에서
   $$
   |(\mathsf{L}_hu)_{i,j} - f(ih, jh)| \le \frac{Mh^2}{6}
   $$
   이다.
2. (값의 오차) $G_N$의 모든 점에서
   $$
   |u(ih, jh) - U_{i,j}| \le \frac{Mh^2}{48}
   $$
   이다.
3. (식으로 적을 수 있는 예) $u(x, y) = \sin(\pi x)\sin(\pi y)$이고
   $$
   \Lambda_h = \frac{8}{h^2}\sin^2\frac{\pi h}{2}
   $$
   라 하면 $f = 2\pi^2u$이고 모든 격자점에서
   $$
   U_{i,j} = \frac{2\pi^2}{\Lambda_h}u(ih, jh)
   $$
   이다. 배수는
   $$
   \frac{\pi^2h^2}{12} \le \frac{2\pi^2}{\Lambda_h} - 1 \le \frac{\pi^4h^2}{48}
   $$
   을 만족한다. $N$이 짝수이면 $2\pi^2/\Lambda_h - 1$은 가운데 점 $(\frac{1}{2}, \frac{1}{2})$에서의 오차이고 격자점에서의 오차의 절댓값 가운데 가장 크다. 따라서 (2)의 $h^2$을 $h$의 더 큰 거듭제곱의 상수배로 바꿀 수 없다.
4. (이 예의 외삽) $u$가 (3)의 것이고 간격 $h$와 $h/2$의 답을 $U^{(h)}$, $U^{(h/2)}$라 하자. 간격 $h$의 격자점에서
   $$
   V = \frac{4U^{(h/2)} - U^{(h)}}{3}
   $$
   로 두면 모든 점에서 $|V - u| \le \frac{h^4}{4}$이다.
:::

:::english
Let $N \ge 2$ be a natural number, $h = 1/N$, $Q = (0, 1)^2$ and $\overline{Q} = [0, 1]^2$. The grid domain $G_N$, its edge $\Gamma_{G_N}$ and $\mathsf{L}_h$ are those of the entry on the five-point scheme. A function $u$ on $\overline{Q}$ is read through its values $u_{i,j} = u(ih, jh)$ at grid points to form $\mathsf{L}_hu$.

**Assumption.** Let $u : \overline{Q} \to \mathbb{R}$, and suppose there is a real number $M \ge 0$ such that for every $b$ with $0 < b < 1$ the two functions $u(t, b)$ and $u(b, t)$ of $t \in [0, 1]$ are four times differentiable with fourth derivatives of absolute value at most $M$. Such an $M$ exists if $u$ is four times continuously differentiable on an open set containing $\overline{Q}$. On $Q$ put
$$
f = -\partial_1\partial_1u - \partial_2\partial_2u .
$$
Let $U : G_N \cup \Gamma_{G_N} \to \mathbb{R}$ be the only function with $(\mathsf{L}_hU)_{i,j} = f(ih, jh)$ on $G_N$ and $U = u$ on $\Gamma_{G_N}$.

The following hold.

1. (Error in the equation) At every point of $G_N$
   $$
   |(\mathsf{L}_hu)_{i,j} - f(ih, jh)| \le \frac{Mh^2}{6} .
   $$
2. (Error in the values) At every point of $G_N$
   $$
   |u(ih, jh) - U_{i,j}| \le \frac{Mh^2}{48} .
   $$
3. (An example with a formula) If $u(x, y) = \sin(\pi x)\sin(\pi y)$ and
   $$
   \Lambda_h = \frac{8}{h^2}\sin^2\frac{\pi h}{2} ,
   $$
   then $f = 2\pi^2u$ and at every grid point
   $$
   U_{i,j} = \frac{2\pi^2}{\Lambda_h}u(ih, jh) .
   $$
   The factor satisfies
   $$
   \frac{\pi^2h^2}{12} \le \frac{2\pi^2}{\Lambda_h} - 1 \le \frac{\pi^4h^2}{48} .
   $$
   If $N$ is even, $2\pi^2/\Lambda_h - 1$ is the error at the centre $(\frac{1}{2}, \frac{1}{2})$, and it is the largest absolute value of the error over the grid points. Hence $h^2$ in (2) cannot be replaced by a constant multiple of a higher power of $h$.
4. (Extrapolation in this example) Let $u$ be as in (3), and let $U^{(h)}$, $U^{(h/2)}$ be the answers for the spacings $h$ and $h/2$. If at the grid points of spacing $h$
   $$
   V = \frac{4U^{(h/2)} - U^{(h)}}{3} ,
   $$
   then $|V - u| \le \frac{h^4}{4}$ at all of them.
:::

## 직관

오차의 어림은 두 걸음입니다. 첫 걸음에서는 참된 해를 차분식에 넣고 얼마나 어긋나는지를 봅니다. 가운데 값과 양옆의 값으로 만든 이계 차분은 대칭이어서 테일러 전개의 홀수 차수 항이 없어지고, 어긋남은 $h^2$의 크기로 시작합니다. 둘째 걸음에서는 그 어긋남이 값의 오차로 얼마나 옮겨 오는지를 봅니다. 5점 차분법의 안정성이 배수 $\frac{1}{8}$을 줍니다.

가정은 경계까지의 넷째 도함수에 관한 것입니다. 경계에 붙은 안쪽 점의 식에도 경계까지의 전개를 쓰기 때문입니다. $f$가 매끄럽다는 것만으로는 이 가정을 얻지 못합니다. 정사각형에서 $f = 1$이고 경계값이 $0$이면 꼭짓점에서 벌써 어긋납니다. 아래의 반례에서 봅니다.

(4)는 오차의 첫 항이 $h^2$의 상수배라는 것을 이용합니다. 간격을 반으로 줄이면 첫 항이 $4$분의 $1$이 되므로 두 답을 $4 : -1$로 섞어 지웁니다.

## 증명

:::idea
$W = u - U$는 가장자리에서 $0$이고 $\mathsf{L}_hW$는 (1)이 누르는 양이다. (3)에서는 사인의 곱이 $\mathsf{L}_h$의 고유함수라는 것을 쓴다.
:::

:::hint
$\sin(\alpha + \beta) + \sin(\alpha - \beta) = 2\sin\alpha\cos\beta$를 가로 방향과 세로 방향에 한 번씩 써라.
:::

:::proof
**(1).** $(i, j) \in G_N$이고 $s(t) = u(t, jh)$라 하자. $0 < jh < 1$이므로 $s$는 $[0, 1]$에서 네 번 미분가능하고 $|s^{(4)}| \le M$이며, $[ih - h, ih + h] \subseteq [0, 1]$이다. [[explicit-scheme-for-the-heat-equation|열방정식의 양함수 차분법]]의 (1)의 (i)에 의해
$$
\begin{aligned}
&\Bigl|\tfrac{1}{h^2}\bigl(u_{i+1,j} - 2u_{i,j} + u_{i-1,j}\bigr) \\
&\quad - \partial_1\partial_1u(ih, jh)\Bigr| \le \frac{Mh^2}{12}
\end{aligned}
$$
이다. 세로 방향도 같다. 두 식을 더하고 부호를 바꾸면 (1)이다.

**(2).** $W = u - U$라 하자. $\Gamma_{G_N}$에서 $W = 0$이고 $G_N$에서 $\mathsf{L}_hW = \mathsf{L}_hu - f$이므로 (1)에 의해 $|\mathsf{L}_hW| \le \frac{Mh^2}{6}$이다. 5점 차분법의 (2)에 의해 $|W| \le \frac{1}{8}\cdot\frac{Mh^2}{6}$이다.

**(3).** $\partial_1\partial_1u = \partial_2\partial_2u = -\pi^2u$이므로 $f = 2\pi^2u$이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]에 의해
$$
\begin{aligned}
&\sin(\pi x + \pi h) + \sin(\pi x - \pi h) \\
&\quad = 2\cos(\pi h)\sin(\pi x)
\end{aligned}
$$
이고 $1 - \cos(\pi h) = 2\sin^2\frac{\pi h}{2}$이다. 두 방향을 더하면
$$
\begin{aligned}
\mathsf{L}_hu &= \frac{4 - 4\cos(\pi h)}{h^2}u \\
&= \Lambda_hu
\end{aligned}
$$
이다. $0 < \frac{\pi h}{2} \le \frac{\pi}{4}$이므로 $\Lambda_h > 0$이다. 함수 $\frac{2\pi^2}{\Lambda_h}u$는 $G_N$에서 $\mathsf{L}_h$의 값이 $f$이고 가장자리에서 $0 = u$이므로, 유일성에 의해 $U$와 같다.

$s = \frac{\pi h}{2}$라 하자. $0 < s \le \frac{\pi}{4}$이고 $\frac{2\pi^2}{\Lambda_h} = \frac{s^2}{\sin^2s}$이다. 코사인의 테일러 다항식과 나머지항([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (4)의 (ii), 그리고 [[taylor-theorem|테일러 정리]]의 (3)을 $6$차 나머지항으로 쓴 것)에 의해 모든 실수 $x$에서
$$
\begin{gathered}
\cos x \ge 1 - \frac{x^2}{2} + \frac{x^4}{24} - \frac{x^6}{720}, \\
\cos x \le 1 - \frac{x^2}{2} + \frac{x^4}{24}
\end{gathered}
$$
이다. 첫째 식의 나머지항은 $-\frac{\cos c}{720}x^6$이고 $\cos c \le 1$이다. $\sin^2s = \frac{1}{2}(1 - \cos 2s)$에 넣으면
$$
s^2 - \frac{s^4}{3} \le \sin^2s \le s^2 - \frac{s^4}{3} + \frac{2s^6}{45}
$$
이다. 이 두 부등식을 (가)라 하자. (가)는 모든 실수 $s$에서 성립한다. 둘째 부등식에서
$$
\begin{aligned}
&\Bigl(1 + \frac{s^2}{3}\Bigr)\frac{\sin^2s}{s^2} \\
&\ \le \Bigl(1 + \frac{s^2}{3}\Bigr)\Bigl(1 - \frac{s^2}{3} + \frac{2s^4}{45}\Bigr) \\
&\ = 1 - \frac{s^4}{15} + \frac{2s^6}{135} \le 1
\end{aligned}
$$
이다. 마지막 부등식은 $s^2 \le \frac{9}{2}$이면 성립하고 $s \le \frac{\pi}{4} < 1$이다. 따라서 $\frac{s^2}{\sin^2s} - 1 \ge \frac{s^2}{3} = \frac{\pi^2h^2}{12}$이다.

$|\partial_1^4u|, |\partial_2^4u| \le \pi^4$이므로 (2)에서 $M = \pi^4$으로 잡을 수 있다. $N$이 짝수이면 가운데 점에서 $u = 1$이므로 (2)가 위쪽 부등식을 준다. $N$이 홀수일 때도 성립함을 보이려면 $\frac{s^2}{\sin^2s} - 1 \le \frac{\pi^2s^2}{12}$을 보이면 된다. (가)의 첫째 부등식에서
$$
\begin{aligned}
\frac{s^2}{\sin^2s} - 1 &\le \frac{s^2/3}{1 - s^2/3} \\
&\le \frac{1.27\,s^2}{3} \le \frac{\pi^2s^2}{12}
\end{aligned}
$$
이다. 여기서 $s^2 \le \frac{\pi^2}{16} < 0.62$이므로 $1 - \frac{s^2}{3} > 0.79$이고, $\frac{1}{0.79} < 1.27 < \frac{\pi^2}{4}$이다.

$|u| \le 1$이므로 격자점에서의 오차 $\bigl(\frac{2\pi^2}{\Lambda_h} - 1\bigr)u$의 절댓값은 가운데 점에서의 값 이하이다. $k > 2$이고 상수 $K$가 있어 모든 짝수 $N$에서 오차가 $Kh^k$ 이하이면 $\frac{\pi^2}{12} \le Kh^{k-2}$이고, $h \to 0$이면 모순이다.

**(4).** $t = \frac{\pi h}{4}$라 하면 $0 < t \le \frac{\pi}{8}$이다. (3)에 의해 $V = \kappa u$이고
$$
\kappa = \frac{1}{3}\Bigl(\frac{4t^2}{\sin^2t} - \frac{4t^2}{\sin^22t}\Bigr)
$$
이다. $\sigma = \sin^2t$로 쓰면 $\sin^22t = 4\sigma(1 - \sigma)$이므로
$$
\begin{aligned}
\kappa &= \frac{t^2(3 - 4\sigma)}{3\sigma(1 - \sigma)}, \\
1 - \kappa &= \frac{\sigma^2 - 3\delta + 4\sigma\delta}{3\sigma(1 - \sigma)}
\end{aligned}
$$
이다. 여기서 $\delta = t^2 - \sigma$이고, 둘째 식은 $3\sigma - 3\sigma^2 - 3t^2 + 4\sigma t^2$에 $t^2 = \sigma + \delta$를 넣은 것이다. (가)에 의해
$$
\begin{gathered}
\frac{t^4}{3} - \frac{2t^6}{45} \le \delta \le \frac{t^4}{3}, \\
t^2 - \frac{t^4}{3} \le \sigma \le t^2
\end{gathered}
$$
이다. $t^2 \le \frac{\pi^2}{64} < 0.16$이므로 $\delta \ge 0$이다. 분자는
$$
\begin{aligned}
&\sigma^2 - 3\delta + 4\sigma\delta \\
&\ \le t^4 - t^4 + \frac{2t^6}{15} + \frac{4t^6}{3} = \frac{22t^6}{15}
\end{aligned}
$$
이고
$$
\begin{aligned}
&\sigma^2 - 3\delta + 4\sigma\delta \\
&\ \ge t^4 - \frac{2t^6}{3} - t^4 = -\frac{2t^6}{3}
\end{aligned}
$$
이다. 분모는 $t^2 < 0.16$에서
$$
\begin{aligned}
&3\sigma(1 - \sigma) \\
&\ \ge 3t^2(1 - 0.054)(1 - 0.16) \\
&\ > 2.38t^2
\end{aligned}
$$
이다. 따라서
$$
|1 - \kappa| \le \frac{22t^4}{15 \cdot 2.38} < 0.62t^4
$$
이다. $t^4 = \bigl(\frac{\pi}{4}\bigr)^4h^4 < 0.39h^4$이므로 $|1 - \kappa| < 0.25h^4$이다. $|V - u| = |1 - \kappa||u|$이고 $|u| \le 1$이다.
:::

## 예시와 반례

:::example[사인의 곱의 오차를 표로 보기]
(3)의 $u$를 간격을 줄여 가며 풀었을 때의 가장 큰 오차와 (2)의 한계 $\frac{\pi^4h^2}{48}$입니다. 마지막 열은 (4)의 $V$의 가장 큰 오차입니다.

| $N$ | 가장 큰 오차 | (2)의 한계 | 외삽의 오차 |
|---|---|---|---|
| $8$ | $1.295 \cdot 10^{-2}$ | $3.171 \cdot 10^{-2}$ | $2.50 \cdot 10^{-5}$ |
| $16$ | $3.219 \cdot 10^{-3}$ | $7.927 \cdot 10^{-3}$ | $1.55 \cdot 10^{-6}$ |
| $32$ | $8.036 \cdot 10^{-4}$ | $1.982 \cdot 10^{-3}$ | $9.68 \cdot 10^{-8}$ |

간격을 반으로 줄일 때마다 둘째 열은 약 $4$분의 $1$, 마지막 열은 약 $16$분의 $1$이 됩니다. $N = 8$의 외삽은 간격이 $\frac{1}{8}$과 $\frac{1}{16}$인 두 답만 쓰고도 간격이 $\frac{1}{32}$인 답보다 정확합니다.
:::

:::example[원하는 정확도에서 간격을 정하기]
$M$을 알면 (2)에서 간격을 고를 수 있습니다. $u = \sin(\pi x)\sin(\pi y)$에서 오차를 $10^{-3}$ 아래로 내리려면 $\frac{\pi^4h^2}{48} \le 10^{-3}$, 곧 $N \ge 45.05$이므로 $N = 46$이면 충분합니다. 실제로는 표에서 보듯 $N = 32$에서 벌써 $10^{-3}$보다 작습니다. 어림은 충분한 간격을 줄 뿐 필요한 간격을 주지는 않습니다.
:::

:::counterexample[오른쪽이 상수여도 해가 경계까지 매끄럽지 않은 예]
$Q$에서 $-\operatorname{lap} u = 1$이고 경계에서 $u = 0$이라 합시다. $u$가 $\overline{Q}$를 포함하는 열린집합에서 두 번 연속미분가능할 수는 없습니다. 그렇다면 아래쪽 변에서 $u = 0$이므로 $\partial_1\partial_1u = 0$이고, 왼쪽 변에서 $u = 0$이므로 $\partial_2\partial_2u = 0$입니다. 꼭짓점 $(0, 0)$에서는 둘 다 $0$이어서 $-\operatorname{lap} u = 0$이 되고, 연속성에 의해 그 값이 $1$이어야 한다는 것과 어긋납니다.

그러므로 이 문제에서는 진술에 적은 방법으로 $M$을 얻을 수 없습니다. 계산해 보면 가운데 점의 오차는 그래도 $N = 16$에서 $2.26 \cdot 10^{-4}$, $N = 32$에서 $5.66 \cdot 10^{-5}$로 약 $4$분의 $1$씩 줄어듭니다. 정리의 가정은 충분한 조건이고, 가정을 확인하지 못했다고 반드시 느려지는 것은 아닙니다.
:::

## 확인 질문

:::check[$u$가 두 변수 각각에 대하여 삼차 이하인 다항식이면 (2)는 무엇을 말하는가?]
넷째 도함수가 $0$이므로 $M = 0$으로 잡을 수 있고 오차는 $0$입니다. 5점 차분법의 (5)와 같은 결론입니다.
:::

:::check[(4)의 외삽을 가운데 점이 아닌 점에서도 쓸 수 있는가?]
간격 $h$의 격자점이면 모두 됩니다. 간격 $h$의 격자점은 간격 $\frac{h}{2}$의 격자점이기도 하므로 두 답이 모두 있습니다. 새로 생긴 격자점에는 $U^{(h)}$가 없으므로 이 식을 쓰지 못합니다.
:::
