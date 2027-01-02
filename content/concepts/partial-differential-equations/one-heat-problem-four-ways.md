---
title: 열방정식의 한 문제를 네 가지로 풀기
title_en: One Heat Problem Solved in Four Ways
aliases: [한쪽 끝만 데운 막대, 변수분리와 영상과 변환과 차분의 비교, rod heated at one end, one heat problem four ways]
kind: theorem
field: partial-differential-equations
msc: ["35K05", "35K20", "65M06"]
level: grad
summary: "처음에 온도가 0 인 막대의 한쪽 끝을 1 로 데우는 문제를 사인 급수, 영상, 라플라스 변환, 차분법으로 푼다. 자료가 모서리에서 어긋나도 유계인 해가 하나뿐임을 증명하고, 네 답이 같은 해를 준다는 것과 저마다 몇 항이 드는지를 견준다."
requires: [heat-equation-in-n-variables, maximum-principle-for-parabolic-equations, initial-value-problem-for-the-heat-equation, continuous-on-compact-is-uniformly-continuous, heat-kernel, error-function-and-step-data, interior-regularity-for-the-heat-equation, image-method-for-the-heat-equation, laplace-transform, laplace-transform-table, hyperbolic-cosine-and-sine, weierstrass-m-test, termwise-differentiation-of-series, uniform-limit-of-continuous-maps, geometric-series, bernoulli-inequality, mean-value-theorem, trigonometric-addition-formulas, theta-scheme-for-the-heat-equation, iterative-methods-examples, consequences-of-spectral-theorem, orthonormal-basis]
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "11.3.2절 The heat equation on a finite interval, 식 (739), (740)과 그 뒤의 문단 (pp.208–209), 10.4 The finite Fourier transform 의 경계 자료를 빼는 방법 (pp.151, 158)"
    checked: original
    note: "가져온 것은 구간의 해를 영상의 합 (739)와 사인 급수 (740)의 두 꼴로 적고, 시각이 작을 때는 앞의 것이, 클 때는 뒤의 것이 적은 항으로 충분하다고 견주는 생각이다. 출처의 문제는 두 끝의 온도가 0 이고 처음 온도가 f 인 것이다. 10.4절은 경계값이 0 이 아닌 해의 고유함수 급수가 경계로 갈 때 점마다 수렴할 수 없다고 적고 정상해를 빼는 방법을 준다. 예시 '첫째 방법: 정상해를 빼고 사인으로 펼치기'는 이것과 같은 발상이다. 한쪽 끝을 데우는 여기의 문제와 (1)–(6)의 증명, 예의 수는 이 사이트에서 썼다."
proof: full
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
열방정식 $\partial_tu = \partial_1\partial_1u$의 해는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]의 $n = 1$인 경우, $\operatorname{erfc}$는 [[error-function-and-step-data|오차함수와 계단 자료]], $\mathscr{L}$은 [[laplace-transform|라플라스 변환]], $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 것이다.

**문제.** $P = [0, 1] \times [0, \infty) - \{(0, 0)\}$이라 하자. 다음을 모두 만족하는 $u : P \to \mathbb{R}$를 찾는다.

- $u$는 연속이고, 모든 $T > 0$에서 $P \cap \{t \le T\}$ 위에서 유계이며, $(0, 1) \times (0, \infty)$에서 열방정식의 해이다.
- $0 < x \le 1$이면 $u(x, 0) = 0$이다.
- $t > 0$이면 $u(0, t) = 1$, $u(1, t) = 0$이다.

처음에 온도가 $0$인 막대의 왼쪽 끝을 갑자기 $1$로 데우고 오른쪽 끝은 $0$으로 지키는 문제이다. 다음이 성립한다.

1. (**모서리를 뺀 최대 원리**) $T > 0$이고 $w$가 $[0, 1] \times [0, T]$에서 $(0, 0)$과 $(1, 0)$을 뺀 집합에서 연속이고 유계이며 $(0, 1) \times (0, T)$에서 열방정식의 해라 하자. 실수 $M$이 $0 < x < 1$에서 $w(x, 0) \le M$, $0 < t \le T$에서 $w(0, t) \le M$, $w(1, t) \le M$을 만족하면, $w$의 정의역 전체에서 $w \le M$이다. 따라서 이 값들이 모두 $0$이면 $w = 0$이고, 위의 문제의 해는 많아야 하나이다.
2. (**해의 두 식**) 문제의 해 $u$가 정확히 하나 있다. $0 \le x \le 1$, $t > 0$에서
   $$
   \begin{aligned}
   &u(x, t) = 1 - x \\
   &\quad - \sum_{\nu=1}^{\infty} \frac{2}{\nu\pi}\,e^{-\nu^2\pi^2t}\sin\nu\pi x \\
   &= \sum_{j=0}^{\infty} \Bigl(\operatorname{erfc}\Bigl(\frac{2j + x}{2\sqrt{t}}\Bigr) \\
   &\qquad - \operatorname{erfc}\Bigl(\frac{2j + 2 - x}{2\sqrt{t}}\Bigr)\Bigr)
   \end{aligned}
   $$
   이고 $0 \le u(x, t) \le 1 - x$이다.
3. (**변환**) $0 \le x \le 1$, $s > 0$이면 $t$에서의 값이 $u(x, t)$인 함수의 라플라스 변환은
   $$
   \frac{\sinh\bigl((1 - x)\sqrt{s}\bigr)}{s\sinh\sqrt{s}}
   $$
   이다.
4. (**몇 항이면 되는가**) $0 \le x \le 1$, $t > 0$이고 $K$, $N$이 $0$ 이상인 정수라 하자. (2)의 첫째 식의 합을 $\nu \le K$에서 끊은 것을 $S_K$, 둘째 식의 합을 $j < N$에서 끊은 것을 $I_N$이라 하면($S_0 = 1 - x$, $I_0 = 0$)
   $$
   \begin{aligned}
   &|u(x, t) - S_K(x, t)| \\
   &\ \le \frac{2}{(K + 1)\pi} \cdot \frac{e^{-(K + 1)^2\pi^2t}}{1 - e^{-(2K + 3)\pi^2t}}, \\
   &0 \le u(x, t) - I_N(x, t) \\
   &\ \le \operatorname{erfc}\Bigl(\frac{2N + x}{2\sqrt{t}}\Bigr) \le e^{-N^2/t}
   \end{aligned}
   $$
   이다.
5. (**모서리와 끝의 열류**) 모든 $K$에서
   $$
   \sup_{0 < x < 1,\ t > 0} |u(x, t) - S_K(x, t)| \ge 1
   $$
   이다. 곧 $S_K$는 $(0, 1) \times (0, \infty)$에서 $u$로 고르게 수렴하지 않는다. $t > 0$이면 $0$에서의 오른쪽 미분계수는
   $$
   \begin{aligned}
   &-\partial_1u(0, t) \\
   &\ = 1 + 2\sum_{\nu=1}^{\infty} e^{-\nu^2\pi^2t} \\
   &\ = \frac{1}{\sqrt{\pi t}}\Bigl(1 + 2\sum_{j=1}^{\infty} e^{-j^2/t}\Bigr)
   \end{aligned}
   $$
   을 준다.
6. (**차분법**) $J \ge 2$인 정수, $k > 0$, $0 \le \theta \le 1$이고 $h = 1/J$, $r = k/h^2$이라 하자. $\delta^2W_{j,m} = W_{j+1,m} - 2W_{j,m} + W_{j-1,m}$으로 쓴다. 모든 정수 $m \ge 0$에서 $W_{0,m} = 1$, $W_{J,m} = 0$이고, $1 \le j \le J - 1$에서 $W_{j,0} = 0$이며
   $$
   \begin{aligned}
   &W_{j,m+1} - W_{j,m} \\
   &\ = r\bigl(\theta\,\delta^2W_{j,m+1} \\
   &\qquad + (1 - \theta)\,\delta^2W_{j,m}\bigr)
   \end{aligned}
   $$
   인 $W_{j,m}$($0 \le j \le J$)이 정확히 하나 있다.
   - (i) $\beta_\nu = \dfrac{\nu\pi}{2J}$, $s_\nu = (\sin\beta_\nu)^2$, $\gamma_\nu = \dfrac{1 - 4r(1 - \theta)s_\nu}{1 + 4r\theta s_\nu}$라 하면
     $$
     \begin{aligned}
     &W_{j,m} = 1 - \frac{j}{J} \\
     &\ - \sum_{\nu=1}^{J-1} \frac{\cos\beta_\nu}{J\sin\beta_\nu}\,\gamma_\nu^m\sin\frac{\nu\pi j}{J}
     \end{aligned}
     $$
     이다.
   - (ii) $\theta = 1$이라 하자. $x \in [0, 1]$, $t > 0$이고, 자연수 $i$마다 고른 $J_i$, $k_i$와 격자점의 번호 $j_i$, $m_i$가 $i \to \infty$일 때 $J_i \to \infty$, $k_i \to 0$, $j_i/J_i \to x$, $m_ik_i \to t$를 만족하면, 그 격자의 값 $W_{j_i,m_i}$는 $u(x, t)$로 수렴한다. $k_i$와 $J_i$ 사이에는 아무 조건도 없다.
:::

:::english
Solutions of the heat equation $\partial_tu = \partial_1\partial_1u$ are those of the entry on the heat equation in $\mathbb{R}^n$ with $n = 1$; $\operatorname{erfc}$, the Laplace transform $\mathscr{L}$ and $\sinh$ are those of the entries on the error function, the Laplace transform and the hyperbolic functions.

**Problem.** Let $P = [0, 1] \times [0, \infty) - \{(0, 0)\}$. Find $u : P \to \mathbb{R}$ satisfying all of the following.

- $u$ is continuous, is bounded on $P \cap \{t \le T\}$ for every $T > 0$, and solves the heat equation on $(0, 1) \times (0, \infty)$.
- $u(x, 0) = 0$ for $0 < x \le 1$.
- $u(0, t) = 1$ and $u(1, t) = 0$ for $t > 0$.

A rod initially at temperature $0$ is suddenly heated to $1$ at its left end while its right end is kept at $0$. The following hold.

1. (Maximum principle without the corners) Let $T > 0$ and let $w$ be continuous and bounded on $[0, 1] \times [0, T]$ with $(0, 0)$ and $(1, 0)$ removed, and a solution of the heat equation on $(0, 1) \times (0, T)$. If a real number $M$ satisfies $w(x, 0) \le M$ for $0 < x < 1$ and $w(0, t) \le M$, $w(1, t) \le M$ for $0 < t \le T$, then $w \le M$ on its whole domain. Hence $w = 0$ if all these values are $0$, and the problem above has at most one solution.
2. (Two formulas for the solution) The problem has exactly one solution $u$. For $0 \le x \le 1$ and $t > 0$,
   $$
   \begin{aligned}
   &u(x, t) = 1 - x \\
   &\quad - \sum_{\nu=1}^{\infty} \frac{2}{\nu\pi}\,e^{-\nu^2\pi^2t}\sin\nu\pi x \\
   &= \sum_{j=0}^{\infty} \Bigl(\operatorname{erfc}\Bigl(\frac{2j + x}{2\sqrt{t}}\Bigr) \\
   &\qquad - \operatorname{erfc}\Bigl(\frac{2j + 2 - x}{2\sqrt{t}}\Bigr)\Bigr)
   \end{aligned}
   $$
   and $0 \le u(x, t) \le 1 - x$.
3. (Transform) For $0 \le x \le 1$ and $s > 0$, the Laplace transform of the function with value $u(x, t)$ at $t$ is $\dfrac{\sinh\bigl((1 - x)\sqrt{s}\bigr)}{s\sinh\sqrt{s}}$.
4. (How many terms are needed) Let $0 \le x \le 1$, $t > 0$ and let $K$, $N$ be nonnegative integers. Let $S_K$ be the first formula of (2) with the sum cut off at $\nu \le K$, and $I_N$ the second with the sum cut off at $j < N$ ($S_0 = 1 - x$, $I_0 = 0$). Then
   $$
   \begin{aligned}
   &|u(x, t) - S_K(x, t)| \\
   &\ \le \frac{2}{(K + 1)\pi} \cdot \frac{e^{-(K + 1)^2\pi^2t}}{1 - e^{-(2K + 3)\pi^2t}}, \\
   &0 \le u(x, t) - I_N(x, t) \\
   &\ \le \operatorname{erfc}\Bigl(\frac{2N + x}{2\sqrt{t}}\Bigr) \le e^{-N^2/t}.
   \end{aligned}
   $$
5. (The corner and the heat flux at the end) For every $K$, $\sup_{0 < x < 1,\ t > 0} |u(x, t) - S_K(x, t)| \ge 1$; that is, $S_K$ does not converge uniformly to $u$ on $(0, 1) \times (0, \infty)$. For $t > 0$ the right-hand derivative at $0$ gives
   $$
   \begin{aligned}
   &-\partial_1u(0, t) \\
   &\ = 1 + 2\sum_{\nu=1}^{\infty} e^{-\nu^2\pi^2t} \\
   &\ = \frac{1}{\sqrt{\pi t}}\Bigl(1 + 2\sum_{j=1}^{\infty} e^{-j^2/t}\Bigr).
   \end{aligned}
   $$
6. (Difference scheme) Let $J \ge 2$ be an integer, $k > 0$, $0 \le \theta \le 1$, $h = 1/J$ and $r = k/h^2$. Write $\delta^2W_{j,m} = W_{j+1,m} - 2W_{j,m} + W_{j-1,m}$. There is exactly one family $W_{j,m}$ ($0 \le j \le J$, $m \ge 0$) with $W_{0,m} = 1$ and $W_{J,m} = 0$ for all $m \ge 0$, with $W_{j,0} = 0$ for $1 \le j \le J - 1$, and with $W_{j,m+1} - W_{j,m} = r\bigl(\theta\,\delta^2W_{j,m+1} + (1 - \theta)\,\delta^2W_{j,m}\bigr)$ for $1 \le j \le J - 1$.
   - (i) Put $\beta_\nu = \dfrac{\nu\pi}{2J}$, $s_\nu = (\sin\beta_\nu)^2$ and $\gamma_\nu = \dfrac{1 - 4r(1 - \theta)s_\nu}{1 + 4r\theta s_\nu}$. Then
     $$
     \begin{aligned}
     &W_{j,m} = 1 - \frac{j}{J} \\
     &\ - \sum_{\nu=1}^{J-1} \frac{\cos\beta_\nu}{J\sin\beta_\nu}\,\gamma_\nu^m\sin\frac{\nu\pi j}{J}.
     \end{aligned}
     $$
   - (ii) Let $\theta = 1$. Let $x \in [0, 1]$, $t > 0$, and for each natural number $i$ choose $J_i$, $k_i$ and indices $j_i$, $m_i$ of a grid point so that $J_i \to \infty$, $k_i \to 0$, $j_i/J_i \to x$ and $m_ik_i \to t$ as $i \to \infty$. Then the value $W_{j_i,m_i}$ on that grid converges to $u(x, t)$. No condition links $k_i$ and $J_i$.
:::

## 직관

왼쪽 끝을 데우면 처음에는 막대가 오른쪽 끝이 있다는 것을 거의 모릅니다. 그때의 온도는 끝없이 긴 막대의 온도 $\operatorname{erfc}(x/(2\sqrt{t}))$과 비슷합니다. 시간이 지나면 온도는 두 끝을 잇는 직선 $1 - x$로 다가가고, 모자란 만큼은 $e^{-\pi^2t}\sin\pi x$의 꼴로 사라집니다. 두 식은 이 두 그림에서 저마다 출발합니다. 영상의 합은 처음 그림을 고쳐 나가고, 사인 급수는 마지막 그림에서 거꾸로 고쳐 들어옵니다.

영상의 첫 쌍만 썼을 때의 오차는 $e^{-1/t}$쯤, 사인의 첫 항만 썼을 때의 오차는 $e^{-4\pi^2t}$쯤입니다. 둘이 같아지는 시각은 $t = \frac{1}{2\pi} \approx 0.16$입니다. 그보다 이르면 영상을, 늦으면 급수를 쓰면 됩니다.

모서리 $(0, 0)$에서는 처음 온도 $0$과 끝의 온도 $1$이 맞지 않습니다. 거기서는 어떤 값을 주어도 연속이 되지 않으므로 그 점을 빼고 문제를 냅니다. 대신 유계라는 조건을 붙입니다. 점 하나에서 자료를 정하지 않아도 온도가 유계이기만 하면 답이 여럿이 되지 않는다는 것이 (1)의 내용입니다.

:::figure{name="one-heat-problem-four-ways" alt="시각 0.01의 온도 u를 나타내는 굵은 띠 위에, 사인 항 셋의 합은 물결치며 어긋나고 영상 한 쌍의 합은 꼭 겹친다. 아래의 로그 눈금 막대도 영상 쪽의 차가 훨씬 작다는 것을 보인다."}
급수를 $K$항에서 끊은 $S_K$와 영상을 $N$쌍에서 끊은 $I_N$을 $u$(굵은 띠)와 견줍니다. 아래의 막대는 가장 큰 차를 로그 눈금으로 나타낸 것이고 길수록 정확합니다. $K = N = 1$로 두고 $t$를 바꾸면 이른 시각에는 영상이, 늦은 시각에는 급수가 낫습니다. 차는 $x$의 점 $201$개에서 잰 어림입니다.
:::

## 증명

:::idea
(1)은 조금 지난 시각 $\tau$에서 다시 시작한다. 그때 $w$가 $M$보다 눈에 띄게 클 수 있는 곳은 두 모서리 가까이의 좁은 구간뿐이고, 좁은 구간에 모인 유계인 열은 곧 퍼져 없어진다. (2)는 영상의 합이 해임을 확인한 뒤 사인 급수와 도함수를 견준다. (6)은 $1 - \frac{j}{J}$를 뺀 나머지를 이산 라플라스 행렬의 고유벡터로 펼친다.
:::

:::hint[1단계: 좁은 구간의 열]
$\varphi$가 $0$과 $1$에서 거리 $2\delta$ 안에서만 $0$이 아니고 $0 \le \varphi \le 1$이면, 그 열핵 적분은 시각 $t$에 얼마 이하인가?
:::

:::hint[2단계: 영상의 합의 꼬리]
$0 \le x \le 1$일 때 $2j + 2 + x \ge 2j + 2 - x$이다. 이웃한 쌍에서 어떤 두 항을 견줄 수 있는가?
:::

:::hint[3단계: 두 식이 같은 까닭]
두 식은 $x = 1$에서 모두 $0$이다. $x$에 대한 도함수를 [[image-method-for-the-heat-equation|열방정식의 영상법]]의 (3)과 견주어라.
:::

:::proof
"오차함수 ($m$)"은 오차함수와 계단 자료의 번호, "θ-방법 ($m$)"은 [[theta-scheme-for-the-heat-equation|열방정식의 θ-방법]]의 번호이다. $\mathsf{K}_{4\pi t}$는 [[heat-kernel|열핵]]이다.

**1의 증명.** $w$의 정의역에서 $w \le B$인 $B \ge M$을 잡는다. $\varepsilon > 0$, $0 < 4\delta < 1$이라 하자. $w$는 콤팩트 집합 $[\delta, 1 - \delta] \times [0, T]$에서 고르게 연속이고([[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]) $t = 0$에서 $M$ 이하이므로, $0 < \tau_0 < T$인 $\tau_0$이 있어 $0 < \tau < \tau_0$, $\delta \le x \le 1 - \delta$이면 $w(x, \tau) \le M + \varepsilon$이다.

$\varphi : \mathbb{R} \to [0, 1]$을 $0$이나 $1$까지의 거리가 $\delta$ 이하인 곳에서 $1$, $0$과 $1$까지의 거리가 모두 $2\delta$ 이상인 곳에서 $0$이고 그 사이에서는 일차함수인 연속함수로 정하고, 그 열핵 적분을 $V$라 하자. [[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]]의 (1), (2), (4)에 의해 $V$는 $t \ge 0$에서 연속이고 $0 \le V \le 1$이며 $t > 0$에서 해이다. $0 < \tau < \tau_0$이면 모든 $x \in [0, 1]$에서
$$
w(x, \tau) \le M + \varepsilon + (B - M)\varphi(x)
$$
이다. $0 \le x \le 1$, $0 \le t \le T - \tau$에서
$$
\begin{aligned}
z(x, t) &= w(x, \tau + t) - M - \varepsilon \\
&\quad - (B - M)V(x, t)
\end{aligned}
$$
로 두면 $z$는 연속이고 $0 < x < 1$, $0 < t < T - \tau$에서 해이다. $z(x, 0) \le 0$이고, $x = 0$이나 $x = 1$이면 $w \le M$, $V \ge 0$이므로 $z \le 0$이다. [[maximum-principle-for-parabolic-equations|포물형 방정식의 약한 최대 원리]]의 (1)을 $\Omega = (0, 1)$에 쓰면 $z \le 0$이다.

$x \in [0, 1]$과 $0 < t < T$를 고정하고 $\tau \to 0$으로 보내면 $w(x, t) \le M + \varepsilon + (B - M)V(x, t)$이다. $\varphi$는 길이가 $4\delta$인 두 구간 밖에서 $0$이고 $\mathsf{K}_{4\pi t} \le \frac{1}{\sqrt{4\pi t}}$이므로 $V(x, t) \le \frac{8\delta}{\sqrt{4\pi t}}$이다. $w(x, t)$와 $B$는 $\delta$, $\varepsilon$과 무관하므로 $\delta \to 0$, $\varepsilon \to 0$으로 보내면 $w(x, t) \le M$이다. $t = T$에서는 $w$의 연속에서 같은 부등식이 나온다.

값들이 모두 $0$이면 $w$와 $-w$에 $M = 0$으로 쓴다. 문제의 두 해의 차를 $P \cap \{t \le T\}$에서 $(1, 0)$을 뺀 집합으로 제한한 것은 그런 $w$이고, $(1, 0)$에서는 두 해가 모두 $0$이며 $T$는 아무 양수이다.

**2의 증명.** *영상의 합.* $j \ge 0$, $0 \le x \le 1$, $t > 0$에서
$$
\begin{aligned}
w_j(x, t) &= \operatorname{erfc}\Bigl(\frac{2j + x}{2\sqrt{t}}\Bigr) \\
&\quad - \operatorname{erfc}\Bigl(\frac{2j + 2 - x}{2\sqrt{t}}\Bigr)
\end{aligned}
$$
로 두자. $0 \le 2j + x \le 2j + 2 - x$이고 $\operatorname{erfc}$는 감소하므로, 오차함수 (2)에 의해
$$
0 \le w_j(x, t) \le e^{-(2j + x)^2/(4t)}
$$
이다. 이것을 (가)라 하자. $T \ge t$이고 $j \ge 1$이면 오른쪽은 $e^{-j^2/t} \le e^{-j/T}$ 이하이므로, [[weierstrass-m-test|바이어슈트라스 M-판정법]]의 (5)와 [[geometric-series|등비급수]]에 의해 $U = \sum_{j \ge 0} w_j$는 $[0, 1] \times (0, T]$에서 고르게 수렴한다. 따라서 $U$는 $[0, 1] \times (0, \infty)$에서 연속이고([[uniform-limit-of-continuous-maps|연속 사상의 고른 극한]]의 (2)) $[0, 1] \times (0, T]$에서 유계이다. 오차함수 (5)의 $x > 0$에서의 해를 옮기고 뒤집은 것도 해이므로([[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]의 (2)의 (i)) $w_j$는 $(0, 1) \times (0, \infty)$에서 해이고, [[interior-regularity-for-the-heat-equation|열방정식의 해의 안쪽 매끄러움]]의 (2)에 의해 $U$도 해이다.

$x = 0$이면 $j < N$인 항의 합은 이웃끼리 지워져 $1 - \operatorname{erfc}(N/\sqrt{t})$이고, $N \to \infty$이면 $1$로 간다. $x = 1$이면 모든 $w_j$가 $0$이다. $0 < t \le 1$이면 $(2j + x)^2 \ge 4j^2 + x^2$과 $e^{-j^2/t} \le e^{-j}$에서
$$
\begin{aligned}
0 \le U(x, t) &\le e^{-x^2/(4t)}\sum_{j=0}^{\infty} e^{-j} \\
&\le 2e^{-x^2/(4t)}
\end{aligned}
$$
이다. 이것을 (나)라 하자. $x_0 > 0$이고 $t > 0$을 지키며 $(x, t) \to (x_0, 0)$이면 오른쪽은 $0$으로 간다. 그래서 $0 < x \le 1$에서 $U(x, 0) = 0$으로 정하면 $U$는 $P$에서 연속이고 문제의 해이다. (1)에 의해 해는 이것뿐이므로 $u = U$이다.

(가)에서 $u \ge 0$이다. $u(x, t) - (1 - x)$는 $0 < x < 1$, $t = 0$에서 $0$ 이하이고 $x = 0$과 $x = 1$에서 $0$이므로, (1)을 $M = 0$으로 쓰면 $u \le 1 - x$이다.

*사인 급수.* $t > 0$을 고정하고 $x \in [0, 1]$에서
$$
\begin{aligned}
A(x) &= 1 - x \\
&\quad - \sum_{\nu=1}^{\infty} \frac{2}{\nu\pi}\,e^{-\nu^2\pi^2t}\sin\nu\pi x
\end{aligned}
$$
라 하자. 항의 도함수의 크기는 $2e^{-\nu^2\pi^2t} \le 2e^{-\nu\pi^2t}$ 이하이므로 도함수의 급수는 고르게 수렴하고, [[termwise-differentiation-of-series|함수항 급수의 항별 미분]]의 (1)에 의해 급수는 수렴하며
$$
A'(x) = -1 - 2\sum_{\nu=1}^{\infty} e^{-\nu^2\pi^2t}\cos\nu\pi x
$$
이다. 한편 오차함수 (1)에 의해 $\frac{d}{dy}\operatorname{erfc}\bigl(\frac{y}{2\sqrt{t}}\bigr) = -\frac{1}{\sqrt{\pi t}}e^{-y^2/(4t)} = -2\,\mathsf{K}_{4\pi t}(y)$이므로
$$
\begin{aligned}
\partial_1w_j(x, t) &= -2\,\mathsf{K}_{4\pi t}(x + 2j) \\
&\quad - 2\,\mathsf{K}_{4\pi t}(x - 2j - 2)
\end{aligned}
$$
이다. 그 크기는 $\frac{2}{\sqrt{\pi t}}e^{-j^2/t}$ 이하이므로 같은 항목의 (4)에 의해 항별로 미분할 수 있고, $[0, 1]$에서
$$
\partial_1u(x, t) = -2\sum_{j \in \mathbb{Z}} \mathsf{K}_{4\pi t}(x + 2j)
$$
이다. 영상법 (3)의 둘째 식에 $\ell = 1$, $y = 0$을 넣으면 오른쪽은 $A'(x)$이다. $A(1) = 0 = u(1, t)$이므로 [[mean-value-theorem|평균값 정리]]에 의해 $A = u(\cdot, t)$이다.

**3의 증명.** $x$와 $s$를 고정한다. 자연수 $i$마다 $f_i(t) = w_{i-1}(x, t)$는 연속이고 $0$ 이상이며, (2)에서 $\sum_i f_i$는 $(0, T]$마다 고르게 수렴한다. [[laplace-transform-table|열방정식에 쓰는 라플라스 변환의 표]]의 (4)에 의해 $w_j(x, \cdot)$의 변환은 $\frac{1}{s}\bigl(e^{-(2j + x)\sqrt{s}} - e^{-(2j + 2 - x)\sqrt{s}}\bigr)$이고, 이것의 $j$에 대한 급수는 등비급수의 차이므로 수렴한다. 라플라스 변환의 (5)에 의해 $u(x, \cdot)$의 변환은
$$
\begin{aligned}
&\frac{1}{s} \cdot \frac{e^{-x\sqrt{s}} - e^{-(2 - x)\sqrt{s}}}{1 - e^{-2\sqrt{s}}} \\
&\quad = \frac{\sinh\bigl((1 - x)\sqrt{s}\bigr)}{s\sinh\sqrt{s}}
\end{aligned}
$$
이다. 분자와 분모에 $e^{\sqrt{s}}$을 곱했다.

**4의 증명.** *급수.* $i \ge 0$이면 $i^2 \ge i$이므로 $(K + 1 + i)^2 \ge (K + 1)^2 + (2K + 3)i$이다. 버린 항의 크기는 $\nu = K + 1 + i$일 때 $\frac{2}{(K + 1)\pi}e^{-\nu^2\pi^2t}$ 이하이므로, 그 합은 공비가 $e^{-(2K + 3)\pi^2t}$인 등비급수의 합 이하이다.

*영상.* $a_j = \operatorname{erfc}\bigl(\frac{2j + x}{2\sqrt{t}}\bigr)$, $b_j = \operatorname{erfc}\bigl(\frac{2j + 2 - x}{2\sqrt{t}}\bigr)$이라 하면 $w_j = a_j - b_j$이고 $a_{j+1} \le b_j$이다. 따라서 $L \ge N$이면
$$
\begin{aligned}
\sum_{j=N}^{L} w_j &= a_N - \sum_{j=N}^{L-1} (b_j - a_{j+1}) - b_L \\
&\le a_N
\end{aligned}
$$
이다. $L \to \infty$로 보내면 $0 \le u - I_N \le a_N$이고, 오차함수 (2)에 의해 $a_N \le e^{-(2N + x)^2/(4t)} \le e^{-N^2/t}$이다.

**5의 증명.** $x \in (0, 1)$을 고정하고 $t \to 0+$으로 보내면 $u(x, t) \to 0$이고
$$
\begin{aligned}
S_K(x, t) \to q(x) &= 1 - x \\
&\quad - \sum_{\nu=1}^{K} \frac{2}{\nu\pi}\sin\nu\pi x
\end{aligned}
$$
이므로 상한은 $|q(x)|$ 이상이다. $x \to 0+$이면 $q(x) \to 1$이므로 상한은 $1$ 이상이다. 둘째 식은 (2)의 증명의 $A'(0)$과 $\partial_1u(0, t)$의 두 식이다. $2\,\mathsf{K}_{4\pi t}(2j) = \frac{1}{\sqrt{\pi t}}e^{-j^2/t}$이다.

**6의 증명.** (i) $V_{j,m} = 1 - \frac{j}{J} - W_{j,m}$으로 두자. $\delta^2$은 $j$의 일차식을 $0$으로 보내므로, $W$가 조건을 만족하는 것은 정확히 $V$가 같은 점화식을 만족하고 $V_{0,m} = V_{J,m} = 0$, $1 \le j \le J - 1$에서 $V_{j,0} = g_j = 1 - \frac{j}{J}$인 것과 같다. $[0, \pi]$에서 자리의 간격을 $\pi/J$, 시각의 간격을 $\pi^2k$로 잡으면 격자비는 그대로 $r$이므로, 이것은 $f(\pi j/J) = g_j$($1 \le j \le J - 1$), $f(0) = f(\pi) = 0$에서 시작하는 θ-방법의 값이라는 것과 같다. θ-방법 (1)에 의해 그런 $V$는 정확히 하나이고 $V_{(m)}$은 $V_{(0)}$에 선형으로 따른다.

$S_\nu \in \mathbb{R}^{J-1}$을 $j$번째 성분이 $\sin\frac{\nu\pi j}{J}$인 벡터라 하자($1 \le \nu \le J - 1$). $A$가 이산 라플라스 행렬이면 [[iterative-methods-examples|이산 라플라스 행렬과 반복법]]의 (1)에 의해 $AS_\nu = 4s_\nu S_\nu$이고 이 고윳값들은 서로 다르므로, [[consequences-of-spectral-theorem|스펙트럼 정리의 따름]]의 (2)의 (i)에 의해 $S_\nu$들은 서로 직교하고, 길이로 나누면 [[orthonormal-basis|정규직교 기저]]의 (1)에 의해 정규직교 기저이다.

*길이.* $\alpha = 2\nu\pi/J$라 하면 $0 < \frac{\alpha}{2} < \pi$이고, [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]에서 $2\sin\frac{\alpha}{2}\cos j\alpha = \sin(j + \frac{1}{2})\alpha - \sin(j - \frac{1}{2})\alpha$이므로
$$
\begin{aligned}
&2\sin\frac{\alpha}{2}\sum_{j=0}^{J-1} \cos j\alpha \\
&\quad = \sin\Bigl(2\nu\pi - \frac{\alpha}{2}\Bigr) + \sin\frac{\alpha}{2} = 0
\end{aligned}
$$
이다. 따라서 $\lVert S_\nu \rVert^2 = \sum_{j=0}^{J-1} \frac{1}{2}(1 - \cos j\alpha) = \frac{J}{2}$이다.

*계수.* $g_0 = 1$, $g_J = 0$으로 두면 $0 \le j \le J$에서 $g_j$는 $j$의 일차식이므로 $Ag$의 첫 성분은 $g_0 = 1$이고 나머지 성분은 $0$이다. $A$는 대칭이므로
$$
\begin{aligned}
4s_\nu\langle g, S_\nu \rangle &= \langle Ag, S_\nu \rangle = \sin 2\beta_\nu \\
&= 2\sin\beta_\nu\cos\beta_\nu
\end{aligned}
$$
이고 $\langle g, S_\nu \rangle = \frac{\cos\beta_\nu}{2\sin\beta_\nu}$이다. 따라서
$$
g = \sum_{\nu=1}^{J-1} \frac{\cos\beta_\nu}{J\sin\beta_\nu}\,S_\nu
$$
이고, θ-방법 (3)의 (i)에 의해 $S_\nu$에서 시작한 값은 $\gamma_\nu^mS_\nu$이므로 (i)이다.

(ii) $i$를 적지 않고 $J$, $k$, $j$, $m$으로 쓴다. $(0, \frac{\pi}{2}]$에서 $(\sin y - y\cos y)' = y\sin y \ge 0$이므로 $y\cos y \le \sin y$이고, 따라서 $\frac{\sin y}{y}$는 감소하여 $\sin y \ge \frac{2y}{\pi}$이다. 그래서
$$
0 \le \frac{\cos\beta_\nu}{J\sin\beta_\nu} \le \frac{2}{\nu\pi}, \quad s_\nu \ge \frac{\nu^2}{J^2}
$$
이다. $\theta = 1$이면 $\gamma_\nu = (1 + 4kJ^2s_\nu)^{-1}$이고, $i$가 충분히 크면 $mk \ge \frac{t}{2}$이므로 [[bernoulli-inequality|베르누이 부등식]]에 의해
$$
\begin{aligned}
0 < \gamma_\nu^m &\le \frac{1}{(1 + 4k\nu^2)^m} \\
&\le \frac{1}{1 + 4mk\nu^2} \le \frac{1}{2t\nu^2}
\end{aligned}
$$
이다. 따라서 (i)의 합의 $\nu$째 항의 크기는 격자와 무관하게 $\frac{1}{\pi t\nu^3}$ 이하이다.

$\nu$를 고정하면 $\beta_\nu \to 0$이므로 $\frac{\cos\beta_\nu}{J\sin\beta_\nu} \to \frac{2}{\nu\pi}$이고 $\lambda = 4J^2s_\nu \to \nu^2\pi^2$이다. $k \to 0$이므로 $\ln\gamma_\nu^m = -mk \cdot \frac{\ln(1 + k\lambda)}{k} \to -t\nu^2\pi^2$이다. 곧 $\nu$째 항은 $\frac{2}{\nu\pi}e^{-\nu^2\pi^2t}\sin\nu\pi x$로 간다. $\varepsilon > 0$에 대하여 $\sum_{\nu > L} \frac{1}{\pi t\nu^3} \le \varepsilon$인 $L$을 잡으면, 급수 쪽의 항도 극한이므로 같은 상한을 가진다. 그래서 $i$가 충분히 크면 두 합의 차는 $3\varepsilon$ 이하이다. $1 - \frac{j}{J} \to 1 - x$이므로 $W_{j,m}$은 (2)의 첫째 식으로 수렴한다.
:::

## 예시와 반례

:::example[첫째 방법: 정상해를 빼고 사인으로 펼치기]
끝의 온도가 시각에 따르지 않으므로 먼저 정상해를 뺍니다. $v'' = 0$, $v(0) = 1$, $v(1) = 0$에서 $v(x) = 1 - x$입니다. 나머지 $z = u - v$는 두 끝에서 $0$이고 처음 값이 $-(1 - x)$입니다.

변수를 나누면 끝에서 $0$인 꼴은 $e^{-\nu^2\pi^2t}\sin\nu\pi x$이고, 계수는
$$
\begin{aligned}
&2\int_0^1 (1 - x)\sin\nu\pi x\,dx \\
&\quad = 2\Bigl[-\frac{(1 - x)\cos\nu\pi x}{\nu\pi}\Bigr]_0^1 \\
&\qquad - \frac{2}{\nu\pi}\int_0^1 \cos\nu\pi x\,dx = \frac{2}{\nu\pi}
\end{aligned}
$$
입니다. 그래서 첫째 식을 얻습니다. 계수가 $\frac{1}{\nu}$로만 줄어드는 것은 처음 값 $-(1 - x)$가 $x = 0$에서 끝의 값 $0$과 맞지 않기 때문입니다. $t > 0$이면 $e^{-\nu^2\pi^2t}$이 급수를 살려 줍니다.
:::

:::example[둘째와 셋째 방법: 변환하여 풀고, 반사로 읽기]
$t$에 대해 변환한 것을 $U(x)$로 쓰면 처음 온도가 $0$이므로 $sU = U''$이고 $U(0) = \frac{1}{s}$, $U(1) = 0$입니다. 이 상미분방정식의 해는
$$
U(x) = \frac{\sinh\bigl((1 - x)\sqrt{s}\bigr)}{s\sinh\sqrt{s}}
$$
입니다. 분모의 $\frac{1}{\sinh\sqrt{s}}$을 $2e^{-\sqrt{s}}$의 등비급수로 펼치면
$$
\begin{aligned}
U(x) &= \sum_{j=0}^{\infty} \frac{1}{s}\bigl(e^{-(2j + x)\sqrt{s}} \\
&\qquad - e^{-(2j + 2 - x)\sqrt{s}}\bigr)
\end{aligned}
$$
이고, 표에서 $\frac{1}{s}e^{-a\sqrt{s}}$은 $\operatorname{erfc}\bigl(\frac{a}{2\sqrt{t}}\bigr)$의 변환이므로 둘째 식이 나옵니다.

같은 식을 변환 없이 읽을 수도 있습니다. 끝없이 긴 막대의 해 $\operatorname{erfc}\bigl(\frac{x}{2\sqrt{t}}\bigr)$은 왼쪽 끝에서 $1$이지만 오른쪽 끝에서 $0$이 아닙니다. $x = 1$에 대해 반사한 $\operatorname{erfc}\bigl(\frac{2 - x}{2\sqrt{t}}\bigr)$을 빼면 오른쪽 끝이 맞습니다. 그러면 왼쪽 끝이 $\operatorname{erfc}\bigl(\frac{1}{\sqrt{t}}\bigr)$만큼 어긋나므로 $x = 0$에 대해 반사한 $\operatorname{erfc}\bigl(\frac{2 + x}{2\sqrt{t}}\bigr)$을 더합니다. 이렇게 두 끝을 번갈아 고친 것이 영상의 합입니다.
:::

:::example[네 방법의 값 견주기]
$x = 0.3$에서 오차를 $10^{-6}$보다 작게 하는 데 드는 항의 수입니다. 급수의 칸은 그 수부터는 항을 더해도 오차가 계속 $10^{-6}$보다 작은 첫 번째 $K$이고, 영상의 칸은 쌍의 수 $N$입니다.

| $t$ | $u(0.3, t)$ | 급수 $K$ | 영상 $N$ |
|---|---|---|---|
| $0.001$ | $1.97 \times 10^{-11}$ | $31$ | $0$ |
| $0.01$ | $0.033894854$ | $9$ | $1$ |
| $0.1$ | $0.502191295$ | $3$ | $1$ |
| $1$ | $0.699973361$ | $1$ | $4$ |

첫 줄에서는 값 자체가 $10^{-6}$보다 작아 영상이 하나도 필요 없습니다.

넷째 방법으로 $k = 0.1/J$로 잡고 $J$걸음을 가서 $t = 0.1$에서의 값을 얻으면 다음과 같습니다.

| $J$ | $\theta = \tfrac{1}{2}$ | $\theta = 1$ |
|---|---|---|
| $10$ | $0.502094$ | $0.487591$ |
| $20$ | $0.502168$ | $0.495038$ |
| $40$ | $0.502185$ | $0.498659$ |

(4)의 식은 몇 항이 필요한지 계산 전에 알려 주지만, 차분법은 격자를 줄여 가며 값이 자리 잡는지를 보아야 합니다. 대신 차분법은 끝의 온도가 시각에 따라 마구 변해도 같은 프로그램으로 계산할 수 있습니다.
:::

:::counterexample[유계라는 조건을 빼고 낸 문제]
$0 \le x \le 1$, $t > 0$에서 $v = \partial_tu$라 합시다. $\psi(y, t) = \frac{y}{t}\,\mathsf{K}_{4\pi t}(y)$로 쓰면 $v(x, t) = \sum_{j \in \mathbb{Z}} \psi(x + 2j, t)$입니다. 항별로 미분해도 되는 까닭은 (2)의 증명과 같습니다. $v$는 열방정식의 해이고, $\psi$가 $y$에 대해 홀함수이므로 $x = 0$과 $x = 1$에서 $0$이며, $x > 0$이면 $t \to 0+$일 때 $0$으로 갑니다.

그래서 $u + v$는 연속이고 방정식과 처음 값, 끝값을 모두 만족합니다. 첫째 식을 미분하면 $v = \sum_\nu 2\nu\pi e^{-\nu^2\pi^2t}\sin\nu\pi x$이고, $t$가 크면 첫 항이 나머지의 합보다 크므로 $v$는 영함수가 아닙니다. 어긋나는 조건은 유계 하나입니다. $x = \sqrt{t}$를 따라 모서리로 가면 $\psi(\sqrt{t}, t) = \frac{1}{t\sqrt{4\pi}}e^{-1/4}$이 한없이 커지고 나머지 항의 합은 $0$으로 갑니다. 모서리를 눈감아 주려면 유계라는 조건을 함께 적어야 합니다.
:::

:::counterexample[격자를 줄여도 끝 가까이에서 줄지 않는 크랭크–니컬슨의 오차]
$\theta = \tfrac{1}{2}$로 두고 $k = h = \frac{1}{J}$로 $t = 1$까지 갑니다. 왼쪽 끝 바로 옆의 점 $x = h$에서의 값을 (6)의 식으로 계산하면 다음과 같습니다.

| $J$ | $W_{1,J}$ | $u(h, 1)$ | 차 |
|---|---|---|---|
| $10$ | $0.8436$ | $0.9000$ | $-0.0564$ |
| $20$ | $0.8933$ | $0.9500$ | $-0.0567$ |
| $40$ | $0.9182$ | $0.9750$ | $-0.0568$ |
| $80$ | $0.9307$ | $0.9875$ | $-0.0568$ |

계산한 범위에서는 격자를 줄여도 이 자리의 오차가 작아지지 않고 $0.057$쯤에 머뭅니다. 격자비 $r = J$가 커서 $\nu$가 $J$에 가까운 사인들의 $\gamma_\nu$가 $-1$에 가깝고, 모서리가 어긋난 자료에는 그런 사인이 적지 않게 들어 있기 때문입니다. 같은 격자에서 $\theta = 1$로 계산하면 모든 격자점에서의 오차가 $J = 10$에서 $6.6 \times 10^{-4}$, $J = 80$에서 $2.5 \times 10^{-5}$ 이하입니다. 처음 두 걸음만 $\theta = 1$로 가고 나머지를 $\theta = \tfrac{1}{2}$로 가면 $J = 80$에서의 최대 오차는 $2.2 \times 10^{-6}$ 이하로 떨어집니다. 처음 두 걸음이 높은 사인을 미리 없애 주기 때문입니다.
:::

## 확인 질문

:::check[왼쪽 끝을 $0$으로, 오른쪽 끝을 $1$로 지키면 두 식은 어떻게 바뀌는가?]
$x$를 $1 - x$로 바꾸면 됩니다. $\sin\nu\pi(1 - x) = (-1)^{\nu+1}\sin\nu\pi x$이므로 첫째 식은
$$
x + \sum_{\nu=1}^{\infty} \frac{2(-1)^\nu}{\nu\pi}\,e^{-\nu^2\pi^2t}\sin\nu\pi x
$$
이고, 둘째 식의 $j$째 쌍은 $\operatorname{erfc}\bigl(\frac{2j + 1 - x}{2\sqrt{t}}\bigr) - \operatorname{erfc}\bigl(\frac{2j + 1 + x}{2\sqrt{t}}\bigr)$입니다.
:::

:::check[$t = \frac{1}{4}$에서 사인 한 항과 영상 한 쌍 가운데 어느 쪽의 오차의 상한이 더 작은가?]
(4)에서 $K = 1$이면 상한은 $\frac{1}{\pi} \cdot \frac{e^{-\pi^2}}{1 - e^{-5\pi^2/4}} \approx 1.6 \times 10^{-5}$입니다. $N = 1$이면 가장 작은 상한이 $\operatorname{erfc}(2 + x)$이고 $x = 0$ 가까이에서는 약 $4.7 \times 10^{-3}$입니다. $\frac{1}{4} > \frac{1}{2\pi}$이므로 직관에서 말한 대로 급수가 낫습니다.
:::
