---
title: 페이얼스 논증
title_en: The Peierls Argument
aliases: [페이얼스 논증, 파이얼스 논증, 저온의 자발 자화, Peierls argument, Peierls bound, low-temperature phase]
kind: theorem
field: statistical-mechanics
msc: ["82B20", "82B26"]
level: undergrad
summary: 2차원 이상의 격자에서 역온도가 충분히 크면 이징 모형의 자발 자화가 양수이다. 바깥의 스핀이 모두 +1 인 상자에서 원점의 스핀이 −1 이려면 원점을 둘러싸는 닫힌 윤곽이 있어야 하는데, 그런 윤곽이 나타날 확률의 합이 상자의 크기와 무관하게 작다.
requires: [spontaneous-magnetization, lattice-ising-model, low-temperature-expansion, even-edge-sets-in-a-box, counting-closed-contours, series-indexed-from-zero, geometric-series, exponential-function, natural-logarithm]
proof: full
sources:
  - ref: bonati-peierls-argument
    loc: "2절, 식 (7)–(16), pp.5–7"
    checked: original
    note: "출처는 상자에서 − 스핀의 평균 개수를 윤곽의 넓이, 개수, 확률의 어림으로 묶어 (16)을 얻는다. 여기서는 한 자리의 스핀이 −1 일 확률을 그 자리를 둘러싸는 윤곽만 세어 어림한다. x = 9 exp(−4β) 는 출처의 (6)에서 J = 1 로 둔 것과 같다. 출처는 3차원 이상에서는 닫힌 곡면을 세는데(3–4절), 여기서는 차원을 늘려도 자발 자화가 줄지 않는다는 것을 쓴다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
상자 $\Lambda_n$, $+$ 경계 조건의 확률 $\mu^+_{\Lambda_n}$과 기댓값 $\langle\,\cdot\,\rangle^+_{\Lambda_n}$은 [[lattice-ising-model|격자 위의 이징 모형과 경계 조건]]의 것이고, 자발 자화 $m^*(\beta)$는 [[spontaneous-magnetization|자발 자화]]의 것이다. 외부장은 $0$이다. $\beta > \frac{1}{2}\ln 3$이라 하고
$$
x = 9\exp(-4\beta)
$$
로 쓴다. $0 < x < 1$이다. 다음이 성립한다.

1. (2차원) $d = 2$이면 $0$ 이상인 모든 정수 $n$과 모든 $y \in \Lambda_n$에서
   $$
   \begin{aligned}
   &\mu^+_{\Lambda_n}(\sigma_y = -1) \\
   &\le \sum_{k=2}^{\infty}(k - 1)3^{2k-2}\exp(-4\beta k) \\
   &= \frac{1}{9}\Bigl(\frac{x}{1 - x}\Bigr)^2
   \end{aligned}
   $$
   이다.
2. (자발 자화) $d \ge 2$이면
   $$
   m^*(\beta) \ge 1 - \frac{2}{9}\Bigl(\frac{x}{1 - x}\Bigr)^2
   $$
   이다.
3. (저온에서 양수) $d \ge 2$이고 $\beta \ge \frac{1}{4}\ln\frac{27}{2}$이면 $m^*(\beta) \ge \frac{1}{9}$이다. 또 $d \ge 2$이면 $\beta$가 $\infty$로 갈 때 $m^*(\beta)$는 $1$로 수렴한다.
:::

:::english
The boxes $\Lambda_n$, the probability $\mu^+_{\Lambda_n}$ and the expectation $\langle\,\cdot\,\rangle^+_{\Lambda_n}$ with the $+$ boundary condition, and the spontaneous magnetization $m^*(\beta)$ are as defined earlier. The external field is $0$. Let $\beta > \frac{1}{2}\ln 3$ and put
$$
x = 9\exp(-4\beta).
$$
Then $0 < x < 1$. The following hold.

1. (Dimension two) If $d = 2$, then for every integer $n \ge 0$ and every $y \in \Lambda_n$
   $$
   \begin{aligned}
   &\mu^+_{\Lambda_n}(\sigma_y = -1) \\
   &\le \sum_{k=2}^{\infty}(k - 1)3^{2k-2}\exp(-4\beta k) \\
   &= \frac{1}{9}\Bigl(\frac{x}{1 - x}\Bigr)^2.
   \end{aligned}
   $$
2. (Spontaneous magnetization) If $d \ge 2$, then
   $$
   m^*(\beta) \ge 1 - \frac{2}{9}\Bigl(\frac{x}{1 - x}\Bigr)^2.
   $$
3. (Positive at low temperature) If $d \ge 2$ and $\beta \ge \frac{1}{4}\ln\frac{27}{2}$, then $m^*(\beta) \ge \frac{1}{9}$. Moreover, if $d \ge 2$, then $m^*(\beta)$ converges to $1$ as $\beta$ tends to $\infty$.
:::

## 직관

바깥의 스핀이 모두 $+1$일 때 원점의 스핀이 $-1$이면, 원점은 $-1$의 섬 안에 있습니다. 섬의 물가에서는 이웃한 두 스핀이 서로 다르고, 물가의 변 하나마다 확률이 $\exp(-2\beta)$배로 줄어듭니다. 물가가 길수록 드문 일이 됩니다.

그러나 긴 물가는 모양이 많습니다. 길이가 $\ell$인 모양의 수는 $\ell\cdot 3^\ell$ 이하라고 어림합니다. 드물어지는 정도 $\exp(-2\beta\ell)$과 이 어림의 다툼에서, $3\exp(-2\beta) < 1$이면 드물어지는 쪽이 이깁니다. 합이 유한하고, $\beta$가 더 크면 $\frac{1}{2}$보다 작습니다. 이 어림에 상자의 크기가 들어 있지 않으므로 상자를 키워도 원점의 스핀은 $+1$ 쪽으로 기운 채 남습니다.

$1$차원에서는 이 논증이 통하지 않습니다. 원점을 둘러싸는 섬의 물가는 왼쪽 끝과 오른쪽 끝 두 군데뿐이어서, 섬이 아무리 길어도 확률이 작아지지 않기 때문입니다.

## 증명

:::idea
원점의 스핀이 $-1$이면 원점을 둘러싸는 닫힌 윤곽이 배열의 윤곽 집합에 들어 있다. 윤곽마다의 확률을 저온 전개로, 윤곽의 개수를 걸음 세기로 어림해 더한다.
:::

:::hint
$\sum_{k \ge 2}(k - 1)x^k = \Bigl(\dfrac{x}{1 - x}\Bigr)^2$이다. 오른쪽을 두 등비급수의 곱으로 보아라.
:::

:::proof
$\exp(4\beta) > 9$이므로 $0 < x < 1$이다.

**(1)** $a = b = 2n + 1$인 상자 격자 그래프의 면의 집합 $F$는 $\Lambda_n$을 $(n + 1, n + 1)$만큼 평행이동한 것이다. $+$ 경계 조건의 모형은 자리의 집합과 함께 평행이동되므로(격자 위의 이징 모형과 경계 조건의 (1)), $f \in F$에서 $\mu^+_F(\sigma_f = -1)$을 어림하면 된다. $N(\sigma)$, $M(\sigma)$는 [[low-temperature-expansion|저온 전개]]의 것이다.

$\sigma_f = -1$이면 $f \in N(\sigma)$이고 $M(\sigma) = D(N(\sigma))$이므로, [[even-edge-sets-in-a-box|상자의 짝수 변 집합과 면]]의 (5)에 의해 $\gamma \subseteq M(\sigma)$이고 $f$를 둘러싸는 닫힌 윤곽 $\gamma$가 있다. 따라서 $f$를 둘러싸는 닫힌 윤곽 전체에 대하여 더하면, 저온 전개의 (3)과 [[counting-closed-contours|닫힌 윤곽의 개수]]의 (1), (2)에 의해
$$
\begin{aligned}
&\mu^+_F(\sigma_f = -1) \\
&\le \sum_{\gamma}\mu^+_F(\gamma \subseteq M(\sigma)) \\
&\le \sum_{k=2}^{K}(k - 1)3^{2k-2}\exp(-4\beta k)
\end{aligned}
$$
이다. 여기서 $2k$는 윤곽의 길이이고 $K$는 $2K \ge |E|$인 정수이다. 항이 모두 $0$ 이상이고 $3^{2k-2}\exp(-4\beta k) = \frac{1}{9}x^k$이므로, 이 합은 급수 $\frac{1}{9}\sum_{k=2}^{\infty}(k - 1)x^k$의 합 이하이다.

이 급수의 합을 구하자. $K \ge 2$에서 $s_K = \sum_{k=2}^{K}(k - 1)x^k$라 하면
$$
(1 - x)s_K = \sum_{k=2}^{K}x^k - (K - 1)x^{K+1}
$$
이다. $K$가 커지면 $(K - 1)x^{K+1}$은 $0$으로 가고 $\sum_{k=2}^{K}x^k$은 $\frac{x^2}{1 - x}$으로 간다. 따라서 $s_K$는 $\frac{x^2}{(1 - x)^2}$으로 간다.

**(2)** $d = 2$이면 $\langle\sigma_0\rangle^+_{\Lambda_n} = 1 - 2\mu^+_{\Lambda_n}(\sigma_0 = -1)$이므로 (1)에 의해 모든 $n$에서 $\langle\sigma_0\rangle^+_{\Lambda_n} \ge 1 - \frac{2}{9}\bigl(\frac{x}{1-x}\bigr)^2$이고, 그 하한인 $m^*(\beta)$도 그렇다. $m^*(\beta)$는 $d$에 대하여 줄지 않으므로([[spontaneous-magnetization|자발 자화]]의 (4)) $d \ge 3$에서도 성립한다.

**(3)** $\beta \ge \frac{1}{4}\ln\frac{27}{2}$이면 $x \le 9\cdot\frac{2}{27} = \frac{2}{3}$이고 $\frac{x}{1 - x} \le 2$이므로 $m^*(\beta) \ge 1 - \frac{8}{9} = \frac{1}{9}$이다($\frac{27}{2} > 9$이므로 $\beta > \frac{1}{2}\ln 3$이다). $\beta$가 $\infty$로 가면 $x$는 $0$으로 가고, $m^*(\beta) \le 1$이므로 $m^*(\beta)$는 $1$로 수렴한다.
:::

## 예시와 반례

:::example[자리가 하나일 때의 어림]
$d = 2$이고 $n = 0$이면 $\mu^+_{\Lambda_0}(\sigma_0 = -1) = \dfrac{\exp(-8\beta)}{1 + \exp(-8\beta)}$입니다. (1)의 급수의 첫 항은 $9\exp(-8\beta)$이므로 어림은 넉넉합니다. $n$이 커져도 (1)의 오른쪽은 그대로라는 것이 이 정리의 알맹이입니다.
:::

:::example[자발 자화의 수치]
$\exp(-4\beta) = \frac{1}{27}$, 곧 $\beta = \frac{3}{4}\ln 3 \approx 0.824$이면 $x = \frac{1}{3}$이고 $\frac{x}{1-x} = \frac{1}{2}$입니다. 따라서 $m^*(\beta) \ge 1 - \frac{2}{9}\cdot\frac{1}{4} = \frac{17}{18}$입니다. $2$차원 이상의 어느 격자에서나 그렇습니다.
:::

:::counterexample[1차원에서는 자발 자화가 없다]
$d = 1$이면 모든 $\beta \ge 0$에서 $m^*(\beta) = 0$입니다([[spontaneous-magnetization|자발 자화]]의 (5)). 따라서 (2)와 (3)의 조건 $d \ge 2$를 뺄 수 없습니다. 원점을 포함하는 길이 $\ell$인 $-1$의 구간은 $\ell$개이고, 구간의 양 끝에서만 스핀이 어긋나므로 어림은 $\ell$에 대하여 줄지 않습니다.
:::

## 확인 질문

:::check[바깥의 스핀이 모두 −1 이면 원점의 스핀의 평균은 어떻게 되는가?]
부호를 모두 바꾸면 $-\langle\sigma_0\rangle^+_{\Lambda_n}$입니다. $\beta \ge \frac{1}{4}\ln\frac{27}{2}$이고 $d \ge 2$이면 이 값은 $-\frac{1}{9}$ 이하입니다. 외부장이 $0$이고 규칙이 부호에 대하여 대칭인데도, 아주 먼 바깥의 스핀이 원점의 평균의 부호를 정합니다.
:::

:::check[x 가 1 이상이면 자발 자화가 0 이라고 말할 수 있는가?]
없습니다. 이 증명은 자발 자화가 양수가 되는 충분조건을 줄 뿐입니다. $x \ge 1$이면 어림한 급수가 발산할 뿐이고, 실제 확률이 크다는 뜻은 아닙니다. $\frac{x}{1-x}$가 $\frac{3}{\sqrt{2}}$ 이상이고 $x < 1$일 때도 (2)의 오른쪽이 $0$ 이하가 되어 아무것도 알려 주지 않습니다.
:::
