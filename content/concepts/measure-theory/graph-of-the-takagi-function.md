---
title: 타카기 함수의 그래프의 차원
title_en: The Dimension of the Graph of the Takagi Function
aliases: [연속함수의 그래프의 상자 세기, 진동으로 그래프 세기, box counting of graphs]
kind: theorem
field: measure-theory
msc: ["28A80", "26A27"]
level: undergrad
summary: "연속함수의 그래프와 만나는 모눈 칸의 수를 작은 구간마다의 진동의 합으로 위아래에서 어림하고, 타카기 함수의 그래프의 하우스도르프 차원과 상자 차원이 모두 1 임을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, interval, image-and-preimage, power-of-a-real-number, floor-function, finite-sum-of-reals, linearity-and-order-of-finite-sums, continuous-function, extreme-value-theorem, intermediate-value-theorem, supremum-of-function-values, natural-logarithm, real-power, laws-of-exponential-function, real-function-space, euclidean-metric-on-rn, covering-number-at-a-scale, box-dimension, box-dimension-by-grids, hausdorff-dimension, hausdorff-measure-under-lipschitz-maps, hausdorff-measure-and-volume, hausdorff-and-box-dimension, takagi-function]
proof: full
sources:
  - ref: lagarias-takagi-function
    loc: "11절, Theorem 11.2 (p.19–20), Theorem 11.4 (p.20)"
    checked: original
    note: "출처는 그래프의 하우스도르프 차원이 1 이라는 정리를 몰딘과 윌리엄스의 1986년 논문의 것으로 적고 증명은 그 논문에 맡긴다. 이 항목의 증명은 타카기 함수의 값의 차의 어림과 모눈 세기로 이 사이트에서 쓴 것이다. 출처의 Theorem 11.4 는 이 그래프의 길이가 무한이라는 것이고, 이 항목은 그것을 다루지 않는다."
  - ref: allaart-kawamura-takagi
    loc: "1절 (p.3), 2절의 끝부분 (p.11)"
    checked: original
    note: "출처는 연구사를 적으면서, h 만큼 떨어진 두 점의 값의 차가 h·log(1/|h|) 의 상수배로 눌리고 그 결과 그래프의 하우스도르프 차원이 1 이라고 적는다. (3)의 증명도 이런 어림에서 출발한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 상자 차원 $\underline{\dim}_{\mathrm B}$, $\overline{\dim}_{\mathrm B}$, $\dim_{\mathrm B}$는 [[box-dimension]], 하우스도르프 차원 $\dim_{\mathrm H}$는 [[hausdorff-dimension]], 격자 정육면체의 집합 $\mathcal{D}(\delta)$는 [[covering-number-at-a-scale|눈금마다의 덮개 수]], 집합 $E$와 만나는 $\mathcal{D}(\delta)$의 원소의 개수 $G(E, \delta)$는 [[box-dimension-by-grids|격자로 세기]], 구간 위에서의 함수의 진동은 [[supremum-of-function-values]]의 (4), 타카기 함수 $\operatorname{tak}$은 [[takagi-function]]의 것이다.

(1)과 (2)에서 $f : [0, 1] \to \mathbb{R}$는 연속함수이고
$$
\Gamma_f = \{(x, f(x)) : 0 \le x \le 1\} \subseteq \mathbb{R}^2
$$
은 그 **그래프**이다.

1. (진동으로 칸 세기) $b \ge 2$와 $k \ge 0$이 정수라 하자. $0 \le j \le b^k - 1$인 정수 $j$에 대하여 $\left[\frac{j}{b^k}, \frac{j + 1}{b^k}\right]$ 위에서의 $f$의 진동을 $\omega_j$라 하고, $V = \sum_{j=0}^{b^k - 1} \omega_j$라 하면
   $$
   \begin{aligned}
   b^k V &\le G(\Gamma_f, b^{-k}) \\
   &\le b^k V + 3b^k
   \end{aligned}
   $$
   이다.
2. (차원은 $1$ 이상) $1 \le \dim_{\mathrm H} \Gamma_f \le \underline{\dim}_{\mathrm B} \Gamma_f$이다.
3. (타카기 함수) $\Gamma = \{(x, \operatorname{tak}(x)) : 0 \le x \le 1\}$이면, $0$ 이상인 모든 정수 $k$에서 $G(\Gamma, 2^{-k}) \le (k + 4)2^k$이다. $\Gamma$의 상자 차원이 있고
   $$
   \dim_{\mathrm H} \Gamma = \dim_{\mathrm B} \Gamma = 1
   $$
   이다.
:::

:::english
$\mathbb{R}^2$ carries the Euclidean metric. The box dimensions $\underline{\dim}_{\mathrm B}$, $\overline{\dim}_{\mathrm B}$, $\dim_{\mathrm B}$ are those of the entry on box dimension, the Hausdorff dimension $\dim_{\mathrm H}$ is that of the entry on Hausdorff dimension, the set $\mathcal{D}(\delta)$ of grid cubes is that of the entry on covering numbers, the number $G(E, \delta)$ of elements of $\mathcal{D}(\delta)$ that meet a set $E$ is that of the entry on counting with grids, the oscillation of a function on an interval is that of (4) of the entry on suprema of function values, and $\operatorname{tak}$ is the Takagi function.

In (1) and (2), $f : [0, 1] \to \mathbb{R}$ is a continuous function and
$$
\Gamma_f = \{(x, f(x)) : 0 \le x \le 1\} \subseteq \mathbb{R}^2
$$
is its **graph**.

1. (Counting squares by oscillation) Let $b \ge 2$ and $k \ge 0$ be integers. For each integer $j$ with $0 \le j \le b^k - 1$ let $\omega_j$ be the oscillation of $f$ on $\left[\frac{j}{b^k}, \frac{j + 1}{b^k}\right]$, and let $V = \sum_{j=0}^{b^k - 1} \omega_j$. Then
   $$
   \begin{aligned}
   b^k V &\le G(\Gamma_f, b^{-k}) \\
   &\le b^k V + 3b^k.
   \end{aligned}
   $$
2. (The dimension is at least $1$) $1 \le \dim_{\mathrm H} \Gamma_f \le \underline{\dim}_{\mathrm B} \Gamma_f$.
3. (The Takagi function) If $\Gamma = \{(x, \operatorname{tak}(x)) : 0 \le x \le 1\}$, then $G(\Gamma, 2^{-k}) \le (k + 4)2^k$ for every integer $k \ge 0$. The box dimension of $\Gamma$ exists and
   $$
   \dim_{\mathrm H} \Gamma = \dim_{\mathrm B} \Gamma = 1.
   $$
:::

## 직관

폭이 $\delta$인 세로 기둥 하나를 봅시다. 연속함수의 그래프는 기둥 안에서 가장 낮은 값과 가장 높은 값 사이를 빠짐없이 지나므로, 그 사이의 칸을 모두 건드립니다. 그러니 기둥 안의 칸 수는 진동을 $\delta$로 나눈 수와 거의 같고, 어긋나 보아야 두 칸입니다. 기둥을 모두 더한 것이 (1)입니다. 그래프의 차원을 묻는 것은 진동의 합이 눈금에 따라 어떻게 자라는지를 묻는 것과 같습니다.

그래프를 똑바로 내려다보면 구간 $[0, 1]$이 보입니다. 내려다본 그림자는 거리를 늘리지 않으므로 그래프의 차원은 그림자의 차원 $1$보다 작을 수 없습니다.

타카기 함수는 어느 점에서도 미분가능하지 않으니 그래프가 꽤 거칠 것 같습니다. 그런데 폭 $2^{-k}$인 구간에서의 진동이 많아야 $(k + 1)2^{-k}$이라, 칸의 수가 매끄러운 곡선의 $2^k$쯤보다 고작 $k$배쯤 많습니다. $k$는 $2^k$의 어떤 양의 거듭제곱보다도 느리게 자라서 지수에 나타나지 않습니다. 미분불가능하다는 것과 그래프의 차원이 $1$보다 크다는 것은 다른 말입니다.

그래프 $\Gamma_f$는 [[graph-of-integrable-function-has-content-zero|함수의 그래프]]에서 다룬 것과 같은 집합입니다.

## 증명

:::idea
(1)은 기둥마다 사잇값 정리를 씁니다. (2)는 첫 좌표로 보내는 사상이 립시츠라는 것에서, (3)은 (1)에 타카기 함수의 두 점의 차의 어림을 넣어 얻습니다.
:::

:::hint
$f$의 값이 $s$에서 $s'$까지 변하면 $s < i\delta \le s'$인 정수 $i$마다 $i\delta$도 $f$의 값입니다. 만나는 칸은 몇 개 이상입니까?
:::

:::hint
$t > 1$일 때 $k + 4$는 $C \cdot 2^{k(t - 1)}$ 꼴로 눌립니까?
:::

:::proof
**1의 증명.** $\delta = b^{-k}$로 두자. [[extreme-value-theorem|최대·최소 정리]]의 (2)에 의해 $f$는 $\left[j\delta, (j + 1)\delta\right]$에서 최댓값 $M_j$와 최솟값 $m_j$를 갖고 $\omega_j = M_j - m_j$이다. $f$가 $[0, 1]$에서도 최댓값과 최솟값을 가지므로 $\Gamma_f$는 유계이다.

[[covering-number-at-a-scale|눈금마다의 덮개 수]]의 (4)의 (i)에 의해 점 $(x, f(x))$가 드는 격자 정사각형은 $m = \left(\lfloor x/\delta \rfloor, \lfloor f(x)/\delta \rfloor\right)$인 $Q_\delta(m)$ 하나이다. $0 \le x \le 1$이면 $\lfloor x/\delta \rfloor$는 $0, 1, \dots, b^k$ 가운데 하나이고, $b^k$인 것은 $x = 1$일 때뿐이다. $0 \le j \le b^k - 1$인 $j$에 대하여
$$
\begin{aligned}
N_j = \bigl|\bigl\{&\lfloor f(x)/\delta \rfloor : \\
&j\delta \le x < (j + 1)\delta\bigr\}\bigr|
\end{aligned}
$$
이라 하면, 첫 좌표가 다른 $m$은 다른 정사각형을 주므로
$$
G(\Gamma_f, \delta) = \sum_{j=0}^{b^k - 1} N_j + 1
$$
이다.

*위.* $j\delta \le x < (j + 1)\delta$이면 $\lfloor m_j/\delta \rfloor \le \lfloor f(x)/\delta \rfloor \le \lfloor M_j/\delta \rfloor$이므로
$$
\begin{aligned}
N_j &\le \lfloor M_j/\delta \rfloor - \lfloor m_j/\delta \rfloor + 1 \\
&\le \frac{M_j}{\delta} - \Bigl(\frac{m_j}{\delta} - 1\Bigr) + 1 \\
&= b^k \omega_j + 2
\end{aligned}
$$
이다. 더하면 $G(\Gamma_f, \delta) \le b^k V + 2b^k + 1 \le b^k V + 3b^k$이다.

*아래.* $\varepsilon > 0$이라 하자. $f$는 $(j + 1)\delta$에서 연속이므로 $\left[j\delta, (j + 1)\delta\right)$의 점 $u$, $v$로서 $f(v) - f(u) \ge \omega_j - \varepsilon$이고 $f(u) \le f(v)$인 것이 있다. 최댓값이나 최솟값을 갖는 점이 $(j + 1)\delta$이면 그 왼쪽의 충분히 가까운 점으로 바꾸고, 그렇게 고른 두 점에서 $f(u) > f(v)$이면 $v$를 $u$로 바꾸면 된다. 뒤의 경우에는 $0 > \omega_j - \varepsilon$이므로 부등식이 그대로 성립한다.

$p = \lfloor f(u)/\delta \rfloor$, $q = \lfloor f(v)/\delta \rfloor$라 하자. $p < i \le q$인 정수 $i$마다 $f(u) < i\delta \le f(v)$이므로, [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $u$와 $v$ 사이에 $f(x) = i\delta$인 $x$가 있고 $\lfloor f(x)/\delta \rfloor = i$이다. $i = p$는 $x = u$가 준다. 따라서
$$
\begin{aligned}
N_j &\ge q - p + 1 \\
&> \Bigl(\frac{f(v)}{\delta} - 1\Bigr) - \frac{f(u)}{\delta} + 1 \\
&\ge b^k(\omega_j - \varepsilon)
\end{aligned}
$$
이다. $\varepsilon$은 아무 양수여도 되므로 $N_j \ge b^k \omega_j$이고, 더하면 $G(\Gamma_f, \delta) \ge b^k V$이다.

**2의 증명.** $\operatorname{pr}((x, y)) = x$로 정한 함수 $\operatorname{pr} : \Gamma_f \to \mathbb{R}$는 [[euclidean-metric-on-rn|유클리드 거리]]의 (3)의 (i)에 의해 두 점의 거리를 늘리지 않고, $\operatorname{pr}(\Gamma_f) = [0, 1]$이다. [[hausdorff-measure-and-volume|길이와의 비교]]의 (1)과 [[hausdorff-measure-under-lipschitz-maps|립시츠 사상과 하우스도르프 측도]]의 (2)에 의해
$$
1 = \dim_{\mathrm H} [0, 1] \le \dim_{\mathrm H} \Gamma_f
$$
이다. $\Gamma_f$는 공집합이 아니고 유계이므로 [[hausdorff-and-box-dimension|하우스도르프 차원과 상자 차원의 비교]]의 (2)의 (ii)에 의해 $\dim_{\mathrm H} \Gamma_f \le \underline{\dim}_{\mathrm B} \Gamma_f$이다.

**3의 증명.** [[takagi-function|타카기 함수]]의 (1)의 (ii)에 의해 $\operatorname{tak}$은 연속함수이다. $x$, $y$가 길이 $2^{-k}$인 닫힌구간의 두 점이면 [[takagi-function|타카기 함수]]의 (5)의 (i)을 $n = k$로 써서
$$
\begin{aligned}
|\operatorname{tak}(x) - \operatorname{tak}(y)| &\le k \cdot 2^{-k} + 2^{-k} \\
&= (k + 1)2^{-k}
\end{aligned}
$$
이다. 따라서 (1)의 $\omega_j$는 $b = 2$일 때 모두 $(k + 1)2^{-k}$ 이하이고 $V \le k + 1$이다. (1)에 의해 $G(\Gamma, 2^{-k}) \le (k + 1)2^k + 3 \cdot 2^k = (k + 4)2^k$이다.

$t > 1$이 실수라 하고 $a = (t - 1)\ln 2$, $C = \max\{4, 1/a\}$로 두자. $a > 0$이고, $1 + y \le \exp(y)$([[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4))에 의해
$$
\begin{aligned}
C \cdot 2^{k(t - 1)} &= C\exp(ka) \\
&\ge C + Cka \ge 4 + k
\end{aligned}
$$
이다. 따라서 모든 자연수 $k$에서 $G(\Gamma, 2^{-k}) \le C \cdot 2^{kt}$이다. $k$번째 항이 $\dfrac{\ln G(\Gamma, 2^{-k})}{k \ln 2}$인 수열은 유계이고 그 상극한이 $\overline{\dim}_{\mathrm B} \Gamma$이므로([[box-dimension-by-grids|격자로 세기]]의 (4)), [[box-dimension]]의 (1)의 (v)에 의해 $\overline{\dim}_{\mathrm B} \Gamma \le t$이다. $t > 1$은 아무 수여도 되므로 $\overline{\dim}_{\mathrm B} \Gamma \le 1$이다. (2)와 합치면
$$
\begin{aligned}
1 &\le \dim_{\mathrm H} \Gamma \le \underline{\dim}_{\mathrm B} \Gamma \\
&\le \overline{\dim}_{\mathrm B} \Gamma \le 1
\end{aligned}
$$
이므로 네 수가 모두 $1$이다.
:::

## 예시와 반례

:::example[눈금 1/2 에서 타카기 함수의 그래프 세기]
$k = 1$이면 기둥은 $\left[0, \frac{1}{2}\right)$, $\left[\frac{1}{2}, 1\right)$과 $x = 1$의 셋입니다. $\operatorname{tak}$의 최댓값 $\frac{2}{3}$은 $\frac{1}{3}$과 $\frac{2}{3}$에서 나오고 최솟값 $0$은 $0$과 $1$에서 나오므로 두 구간의 진동은 모두 $\frac{2}{3}$이고 $V = \frac{4}{3}$입니다. (1)은 $\frac{8}{3} \le G \le \frac{8}{3} + 6$이라고 말합니다. 실제로는 앞의 두 기둥에서 높이 $\left[0, \frac{1}{2}\right)$과 $\left[\frac{1}{2}, 1\right)$의 칸을 둘씩 만나고 $x = 1$에서 한 칸을 만나 $G = 5$입니다.
:::

:::example[늘기만 하는 함수]
$f$가 $[0, 1]$에서 연속이고 늘기만 하면 $\omega_j = f\bigl(\frac{j + 1}{b^k}\bigr) - f\bigl(\frac{j}{b^k}\bigr)$이라 진동의 합은 언제나 $V = f(1) - f(0)$입니다. (1)에 의해 $G(\Gamma_f, 2^{-k}) \le (f(1) - f(0) + 3)2^k$이므로 위 상자 차원은 $1$ 이하이고, (2)에 의해 두 차원이 모두 $1$입니다. $f$에 미분가능하지 않은 점이 얼마나 많은지는 상관없습니다.
:::

:::counterexample[연속이 아니면 아래 어림이 깨진다]
$0 \le x < \frac{1}{2}$에서 $f(x) = 0$이고 $\frac{1}{2} \le x \le 1$에서 $f(x) = 10$이라 합시다. $k = 0$이면 기둥은 $[0, 1)$ 하나와 $x = 1$이고, $[0, 1]$ 위에서의 진동은 $10$입니다. 그런데 그래프가 만나는 칸은 높이가 $0$인 것과 $10$인 것, 그리고 $x = 1$의 것뿐이라 $G = 3 < 10$입니다. 그래프가 중간의 높이를 건너뛰기 때문입니다. (1)의 아래 어림에는 사잇값 정리가, 곧 연속이 필요합니다.
:::

## 확인 질문

:::check[(3)에서 $G(\Gamma, 2^{-k})$이 $2^k$의 몇 배인지가 끝없이 커져도 차원이 $1$인 까닭은?]
$(k + 4)2^k$의 로그를 $k \ln 2$로 나누면 $1 + \dfrac{\ln(k + 4)}{k \ln 2}$이고 둘째 항이 $0$으로 가기 때문입니다. 차원은 $k$에 비례하는 로그의 계수만 봅니다. 배수가 $2^{ck}$($c > 0$) 꼴로 자라야 차원이 달라집니다.
:::

:::check[$f$가 립시츠 연속이면 $\Gamma_f$의 상자 차원은 얼마인가?]
$1$입니다. 립시츠 상수가 $L$이면 $\omega_j \le L b^{-k}$이므로 $V \le L$이고, (1)에 의해 $G(\Gamma_f, 2^{-k}) \le (L + 3)2^k$입니다. 그래서 위 상자 차원이 $1$ 이하이고, 아래는 (2)가 줍니다.
:::
