---
title: 르베그의 가시
title_en: Lebesgue's Spine
aliases: [르베그 가시, 정칙이 아닌 뾰족한 끝, 디리클레 문제가 풀리지 않는 영역, Lebesgue spine, Lebesgue thorn, irregular cusp]
kind: theorem
field: partial-differential-equations
msc: ["31B20", "31B05", "35J25"]
level: grad
summary: "삼차원에서 영역 안으로 아주 가늘게 파고든 가시의 끝은 정칙이 아닌 경계점이 될 수 있다. 선분 위에 끝으로 갈수록 옅어지는 전하를 놓은 퍼텐셜을 초등함수로 적고, 그 값이 2 보다 작은 점으로 영역을 만든다. 가시를 따라가면 2, 반대쪽에서 가면 1 로 가는 것을 계산해, 연속인 경계값인데도 디리클레 문제의 고전적 해가 없다는 것을 증명한다."
requires: [standard-basis, regular-boundary-point, perron-method, harmonic-function-in-rn, fundamental-solution-of-the-laplacian, parameter-integrals-over-open-sets, exterior-cone-condition]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Perron's Method 절의 Barrier Condition 과 존재 정리, laplace.tex:4054–4063, 4237–4255"
    checked: original
    note: "출처는 경계의 모든 점에 장벽이 있다는 가정 아래에서 디리클레 문제의 해가 있다는 것을 증명한다. 이 항목의 영역은 그 가정이 한 점에서 성립하지 않는 경우이다. '르베그의 가시'라는 이름은 이 책과 Fernández-Real–Ros-Oton 의 책에서 찾지 못했다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{R}^3$에서 $e_1$은 [[standard-basis|표준기저]]의 첫째 원소이고 $\Sigma = \{se_1 : 0 \le s \le 1\}$이다. $x = (x_1, x_2, x_3)$에 대하여 $\varrho(x) = \sqrt{x_2^2 + x_3^2}$은 첫째 축까지의 거리이다. 정칙인 경계점은 [[regular-boundary-point|장벽과 정칙인 경계점]], 페론 해 $\operatorname{Per} g$와 고전적 해는 [[perron-method|페론의 방법]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 것이다. $x \in \mathbb{R}^3 - \Sigma$에서
$$
w(x) = \int_0^1 \frac{s}{\lVert x - se_1 \rVert}\,ds
$$
로 둔다.

1. (퍼텐셜) $w$는 $\mathbb{R}^3 - \Sigma$에서 조화이고 양수이다. $a = \lVert x - e_1 \rVert$, $b = \lVert x \rVert$, $\varrho = \varrho(x)$로 쓰면 $\varrho > 0$일 때
   $$
   \begin{aligned}
   &w(x) = a - b \\
   &\quad + x_1\ln\frac{(1 - x_1 + a)(x_1 + b)}{\varrho^2}
   \end{aligned}
   $$
   이다. $x_1$을 고정하면 $w(x)$는 $\varrho$가 커질 때 순감소한다.
2. (**$0$ 둘레의 값**)
   - (i) 모든 $x \in \mathbb{R}^3 - \Sigma$에서 $w(x) \ge 1 - \lVert x \rVert\ln\bigl(1 + \frac{1}{\lVert x \rVert}\bigr)$이고, $x_1 \le 0$이면 $w(x) \le 1$이다. 따라서 $x_1 \le 0$인 쪽에서 $x \to 0$이면 $w(x) \to 1$이다.
   - (ii) $c > 0$이라 하자. $\varrho(x) = e^{-c/(2x_1)}$인 점을 따라 $x_1 \to 0^+$이면 $w(x) \to 1 + c$이다.
   - (iii) $0 < s_0 \le 1$이면 $x \to s_0e_1$일 때 $w(x) \to \infty$이다.
3. (**정칙이 아닌 점**)
   $$
   \begin{aligned}
   \Omega = \{x \in \mathbb{R}^3 - \Sigma : \ &\lVert x \rVert < \tfrac{1}{2}, \\
   &w(x) < 2\}
   \end{aligned}
   $$
   는 공집합이 아닌 유계 열린집합이고 $0 \in \partial\Omega$이며 $\partial\Omega \cap \Sigma = \{0\}$이다. $\partial\Omega - \{0\}$에서는 $w$와 같고 $0$에서 $2$인 함수 $g : \partial\Omega \to \mathbb{R}$는 연속이고, $\Omega$에서 $\operatorname{Per} g = w$이다. 따라서 $0$은 $\Omega$의 정칙인 경계점이 아니고, 경계값이 $g$인 고전적 해는 없다.
4. (가시의 굵기)
   - (i) $c > 1$이면 $\tau > 0$이 있어, $0 < x_1 < \tau$이고 $\varrho(x) \le e^{-c/(2x_1)}$인 모든 $x$가 $\Omega$에 들지 않는다.
   - (ii) $0 < c < 1$이면 $\tau > 0$이 있어, $0 < x_1 < \tau$이고 $\varrho(x) \ge e^{-c/(2x_1)}$이며 $\lVert x \rVert < \frac{1}{2}$인 모든 $x$가 $\Omega$에 든다.

(4)에 의해 $0$의 가까운 둘레에서 $\Omega$의 바깥은 첫째 축의 양의 쪽으로 뻗은 가시이고, $x_1$에서의 굵기의 로그에 $2x_1$을 곱한 것은 $x_1 \to 0^+$일 때 $-1$로 간다. 이 가시를 **르베그의 가시**(Lebesgue spine)라 한다.
:::

:::english
In $\mathbb{R}^3$ let $\Sigma = \{se_1 : 0 \le s \le 1\}$, $\varrho(x) = \sqrt{x_2^2 + x_3^2}$, and for $x \notin \Sigma$ let $w(x) = \int_0^1 \frac{s}{\lVert x - se_1 \rVert}\,ds$.

1. (The potential) $w$ is harmonic and positive in $\mathbb{R}^3 - \Sigma$. With $a = \lVert x - e_1 \rVert$, $b = \lVert x \rVert$ and $\varrho = \varrho(x) > 0$, $w(x) = a - b + x_1\ln\frac{(1 - x_1 + a)(x_1 + b)}{\varrho^2}$. For fixed $x_1$, $w$ is strictly decreasing in $\varrho$.
2. (Values near $0$)
   - (i) $w(x) \ge 1 - \lVert x \rVert\ln(1 + 1/\lVert x \rVert)$ for all $x \notin \Sigma$, and $w(x) \le 1$ if $x_1 \le 0$. Hence $w(x) \to 1$ as $x \to 0$ with $x_1 \le 0$.
   - (ii) For $c > 0$, $w(x) \to 1 + c$ along points with $\varrho(x) = e^{-c/(2x_1)}$, $x_1 \to 0^+$.
   - (iii) $w(x) \to \infty$ as $x \to s_0e_1$, $0 < s_0 \le 1$.
3. (An irregular point) The set $\Omega = \{x \notin \Sigma : \lVert x \rVert < \frac{1}{2},\ w(x) < 2\}$ is nonempty, bounded and open, with $0 \in \partial\Omega$ and $\partial\Omega \cap \Sigma = \{0\}$. The function $g$ on $\partial\Omega$ equal to $w$ off $0$ and to $2$ at $0$ is continuous, and $\operatorname{Per} g = w$ in $\Omega$. So $0$ is not a regular boundary point of $\Omega$, and there is no classical solution with boundary values $g$.
4. (Thickness of the spine)
   - (i) If $c > 1$, there is $\tau > 0$ such that no $x$ with $0 < x_1 < \tau$, $\varrho(x) \le e^{-c/(2x_1)}$ lies in $\Omega$.
   - (ii) If $0 < c < 1$, there is $\tau > 0$ such that every $x$ with $0 < x_1 < \tau$, $\varrho(x) \ge e^{-c/(2x_1)}$, $\lVert x \rVert < \frac{1}{2}$ lies in $\Omega$.

By (4), near $0$ the part outside $\Omega$ is a spine along the positive first axis, and $2x_1$ times the logarithm of its thickness at $x_1$ tends to $-1$ as $x_1 \to 0^+$. It is called **Lebesgue's spine**.
:::

## 직관

선분에 전하를 놓되 끝점 $0$으로 갈수록 밀도를 $s$에 비례해 줄여 봅시다. $0$의 바로 둘레에는 전하가 아주 적어서, 가시의 반대쪽에서 $0$으로 다가가면 퍼텐셜은 $\int_0^1 \frac{s}{s}\,ds = 1$이라는 유한한 값으로 갑니다. 한편 $0$을 뺀 선분의 점에서는 전하가 아무리 옅어도 퍼텐셜이 무한대입니다. 그래서 선분에 바짝 붙으면 어떤 큰 값도 얻을 수 있습니다.

값이 $2$인 면은 어떻게 생겼을까요? $0$에 가까울수록 전하가 옅으므로 $2$까지 올리려면 선분에 더 바짝 붙어야 합니다. 그 면은 $0$으로 가면서 $e^{-1/(2x_1)}$과 비슷한 빠르기로 가늘어지는 가시가 됩니다. 가시의 표면에서 온도를 $2$로 유지하는 방을 생각하면, 가시의 끝이 너무 가늘어서 바로 앞의 공기를 데우지 못합니다. 끝의 온도는 $2$인데 그 앞의 온도는 $1$입니다.

바깥에 굵은 원뿔이 있으면 이런 일은 생기지 않습니다. 가시는 어떤 원뿔보다도 가늘기 때문에 원뿔로 만든 장벽을 쓸 수 없습니다.

:::figure{name="lebesgue-spine" alt="위에는 반지름 1/2인 공에서 오른쪽의 가시를 뺀 영역의 단면이 있다. w가 1.25, 1.5, 1.75인 등위선과 가시의 겉면이 모두 가시의 끝 0에 모인다. 아래에는 끝으로 갈수록 주황 곡선을 따라간 w가 1.5로, 반대쪽 축에서의 w가 1로 가는 그래프가 있다."}
$\Omega$의 단면과 $w$의 등위선입니다. 이 단면을 첫째 축의 둘레로 돌리면 $\Omega$가 됩니다. 주황 점은 곡선 $\varrho = e^{-c/(2x_1)}$ 위의 점이고 초록 네모는 반대쪽 점 $(-x_1, 0, 0)$입니다. 아래 그래프에서 $x_1$을 $0$으로 보내면 둘의 값이 $1 + c$와 $1$로 갈라집니다. $c < 1$이면 이 곡선은 끝 근처에서 $\Omega$ 안에 있으므로, $\Omega$ 안에서 $0$으로 다가가도 $w$가 경계값 $2$로 가지 않습니다.
:::

## 증명

:::idea
적분은 $s = x_1 + (s - x_1)$로 나누면 바로 계산됩니다. $0$ 둘레의 값은 $\lVert x - se_1 \rVert$를 $s$나 $\lVert x \rVert + s$와 견주거나 식에서 로그의 크기를 봅니다. (3)에서 $w$는 유계이고 $0$ 말고는 모든 경계점에서 $g$의 값으로 갑니다. 한 점의 어긋남은 $\varepsilon/\lVert x \rVert$를 더하고 빼서 없앨 수 있습니다.
:::

:::hint
$\varrho = e^{-c/(2x_1)}$이면 (1)의 식에서 $x_1\ln\frac{1}{\varrho^2}$은 얼마인가요?
:::

:::hint
$w - \varepsilon/\lVert x \rVert$는 왜 $\mathcal{S}_g$에 드나요? $0$의 둘레와 다른 경계점의 둘레를 나누어 보세요.
:::

:::proof
**(1).** $x \notin \Sigma$이면 $x$의 작은 둘레와 $s \in [0, 1]$에서 $s/\lVert x - se_1 \rVert$은 $(x, s)$의 매끄러운 함수이고, $s$를 고정하면 $\lVert x - se_1 \rVert^{-1}$은 조화이다([[fundamental-solution-of-the-laplacian|라플라시안의 기본해]]의 (1)의 (i)). [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (3)에 의해 적분과 미분의 순서를 바꿀 수 있으므로 $w$는 조화이다. 양수라는 것은 피적분함수에서 나온다. $\varrho > 0$이면
$$
\begin{aligned}
w(x) &= \int_0^1 \frac{s - x_1}{\sqrt{(s - x_1)^2 + \varrho^2}}\,ds \\
&\quad + x_1\int_0^1 \frac{ds}{\sqrt{(s - x_1)^2 + \varrho^2}} \\
&= a - b + x_1\ln\frac{1 - x_1 + a}{b - x_1}
\end{aligned}
$$
이다. 둘째 적분에서 $\ln\bigl(s - x_1 + \sqrt{(s - x_1)^2 + \varrho^2}\bigr)$이 원시함수라는 것을 썼다. $(b - x_1)(b + x_1) = \varrho^2$이므로 (1)의 식이 된다. $s > 0$인 모든 $s$에서 $\lVert x - se_1 \rVert$은 $\varrho$의 순증가함수이므로 $w$는 $\varrho$에 대하여 순감소한다.

**(2).** (i) $b = \lVert x \rVert$라 하자. $\lVert x - se_1 \rVert \le b + s$이므로
$$
\begin{aligned}
w(x) &\ge \int_0^1 \frac{s}{b + s}\,ds \\
&= 1 - b\ln\frac{1 + b}{b}
\end{aligned}
$$
이다. $x_1 \le 0$이면 $\lVert x - se_1 \rVert \ge s - x_1 \ge s$이므로 $w(x) \le 1$이다. $b \to 0^+$이면 $b\ln(1 + \frac{1}{b}) \to 0$이므로 마지막 문장을 얻는다.

(ii) $x_1 = t$로 쓰면 $\varrho = e^{-c/(2t)} \to 0$이므로 $a \to 1$, $b \to 0$이고
$$
\begin{aligned}
w(x) &= a - b + t\ln(1 - t + a) \\
&\quad + t\ln(t + b) + c
\end{aligned}
$$
이다. $1 - t + a \to 2$이므로 셋째 항은 $0$으로 간다. $t \le t + b$이고 $t + b \to 0$이므로 $t$가 작으면 $|t\ln(t + b)| \le t\ln\frac{1}{t}$이고 이것도 $0$으로 간다. 따라서 극한은 $1 + c$이다.

(iii) $\eta = \lVert x - s_0e_1 \rVert$라 하면 $\lVert x - se_1 \rVert \le \eta + |s_0 - s|$이다. $\frac{s_0}{2} \le s \le s_0$인 부분만 적분하면
$$
\begin{aligned}
w(x) &\ge \frac{s_0}{2}\int_{s_0/2}^{s_0} \frac{ds}{\eta + s_0 - s} \\
&= \frac{s_0}{2}\ln\frac{\eta + s_0/2}{\eta}
\end{aligned}
$$
이고, $\eta \to 0$일 때 $\infty$로 간다.

**(3).** $\Omega$는 열린집합 $\mathbb{R}^3 - \Sigma$ 위의 연속함수의 조건으로 정한 것이므로 열려 있고 유계이다. $-te_1$($0 < t < \frac{1}{2}$)에서 $w \le 1$이므로 이 점들은 $\Omega$에 들고, $0 \in \partial\Omega$이다. $0 < s_0 \le 1$이면 (2)의 (iii)에 의해 $s_0e_1$의 둘레에서 $w > 2$이므로 $s_0e_1 \notin \overline{\Omega}$이다. 그래서 $\partial\Omega \cap \Sigma = \{0\}$이다.

$y \in \partial\Omega - \{0\}$이면 $y \notin \Sigma$이고 $w$는 $y$에서 연속이며 $w(y) \le 2$이다. $\lVert y \rVert < \frac{1}{2}$이면서 $w(y) < 2$이면 $y \in \Omega$가 되어 어긋나므로, $\lVert y \rVert < \frac{1}{2}$인 경계점에서는 $w(y) = 2$이다. 따라서 $g$는 $0$의 둘레에서 상수 $2$이고 다른 점에서는 연속함수 $w$와 같으므로 연속이다.

$\varepsilon > 0$이라 하고 $\Omega$에서 $v = w - \varepsilon/\lVert x \rVert$, $s = w + \varepsilon/\lVert x \rVert$로 두자. 둘 다 조화이다. $y \in \partial\Omega - \{0\}$에서는 $x \to y$일 때 $v(x) \to g(y) - \varepsilon/\lVert y \rVert$이고 $s(x) \to g(y) + \varepsilon/\lVert y \rVert$이다. $\Omega$에서 $0 < w < 2$이므로 $x \to 0$일 때 $v(x) \to -\infty$이고 $s(x) \to \infty$이다. 그러므로 $v \in \mathcal{S}_g$이고 $-s \in \mathcal{S}_{-g}$이며, 페론의 방법의 (5)에 의해 $\Omega$에서
$$
|\operatorname{Per} g(x) - w(x)| \le \frac{\varepsilon}{\lVert x \rVert}
$$
이다. $\varepsilon$이 임의이므로 $\operatorname{Per} g = w$이다.

$t \to 0^+$일 때 (2)의 (i)에 의해 $\operatorname{Per} g(-te_1) = w(-te_1) \to 1$이고 $g(0) = 2$이므로 $0$은 정칙이 아니다. 페론의 방법의 (2)에 의해 고전적 해도 없다.

**(4).** (i) (2)의 (ii)에 의해 $\tau > 0$이 있어, $0 < x_1 < \tau$이고 $\varrho(x) = e^{-c/(2x_1)}$이면 $w(x) > 2$이다. $w$는 $\varrho$에 대하여 순감소하므로 $0 < \varrho(x) \le e^{-c/(2x_1)}$에서도 $w(x) > 2$이다. $\tau \le 1$로 잡으면 $\varrho(x) = 0$인 점은 $\Sigma$에 든다.

(ii) 같은 극한이 $1 + c < 2$이므로 $\tau > 0$이 있어 $0 < x_1 < \tau$이고 $\varrho(x) = e^{-c/(2x_1)}$이면 $w(x) < 2$이다. $\varrho$가 더 커도 $w(x) < 2$이고 $\varrho(x) > 0$이므로 $x \notin \Sigma$이다.
:::

## 예시와 반례

:::example[가시의 굵기와 끝 둘레의 값]
$w = 2$인 면의 굵기를 (1)의 식으로 계산하면 다음과 같습니다.

| $x_1$ | 굵기 $\varrho$ | $-\ln\varrho$ | $e^{-1/(2x_1)}$ |
|---|---|---|---|
| $0.4$ | $0.104$ | $2.26$ | $0.287$ |
| $0.2$ | $0.0241$ | $3.72$ | $0.0821$ |
| $0.1$ | $0.00149$ | $6.51$ | $0.00674$ |
| $0.05$ | $7.3 \times 10^{-6}$ | $11.8$ | $4.5 \times 10^{-5}$ |

$x_1$이 작을 때 $x_1$을 반으로 줄이면 $-\ln\varrho$가 두 배에 가깝게 커집니다. 반대쪽에서는 (2)의 (i)에 의해 $\lVert x \rVert = 0.01$이면 $0.953 \le w(x) \le 1$이고, $\lVert x \rVert = 0.001$이면 $0.993 \le w(x) \le 1$입니다. 경계값 $2$의 흔적이 없습니다.

(2)의 (ii)의 극한은 느립니다. $c = 1$이면 $x_1 = 0.1$, $0.01$, $0.001$에서 $w$의 값은 $1.698$, $1.948$, $1.993$입니다.
:::

:::counterexample[같은 영역에서 잘 풀리는 경계값]
$0$이 정칙이 아니라고 해서 이 $\Omega$에서 디리클레 문제가 늘 풀리지 않는 것은 아닙니다. 경계값이 $x_1$이면 해는 $x_1$이고, 상수이면 상수입니다. 풀리는지는 경계값마다 다릅니다. 한편 $0$에서의 값만 $2$에서 $1$로 바꾼 $g$는 연속이 아니므로 처음부터 이 문제의 자료가 아닙니다.
:::

## 확인 질문

:::check[(3)의 $w$ 는 $0$ 말고 모든 경계점에서 $g$ 의 값으로 가는 조화함수입니다. 이것을 $0$ 에서 값을 고쳐 고전적 해로 만들 수 있을까요?]
없습니다. $x_1 \le 0$인 쪽에서 가면 $w \to 1$입니다. 한편 $\varrho = e^{-1/(4x_1)}$인 점, 곧 $c = \frac{1}{2}$인 곡선은 (4)의 (ii)에 의해 끝 근처에서 $\Omega$ 안에 있고, 그것을 따라가면 (2)의 (ii)에 의해 $w \to \frac{3}{2}$입니다. 극한이 길마다 다르므로 $0$에서 어떤 값을 주어도 연속이 되지 않습니다.
:::

:::check[바깥 원뿔 조건이 $0$ 에서 성립하지 않는다는 것을 (3)만으로 알 수 있나요?]
알 수 있습니다. 성립하면 [[exterior-cone-condition|바깥 원뿔 조건]]의 (2)에 의해 $0$이 정칙이어야 하는데 (3)에 의해 정칙이 아닙니다. 굵기를 직접 보아도 됩니다. 원뿔의 굵기는 끝에서의 거리에 비례하고, 가시의 굵기는 (4)에 의해 그보다 훨씬 빨리 줄어듭니다.
:::
