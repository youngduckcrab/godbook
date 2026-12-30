---
title: 자기닮음 집합의 차원의 예
title_en: Dimensions of Classical Self-similar Sets
aliases: [시에르핀스키 삼각형의 차원, 시에르핀스키 양탄자의 차원, 코흐 곡선의 차원, 네 귀 집합, dimension of the Sierpiński triangle, dimension of the Koch curve, four corner set]
kind: proposition
field: measure-theory
msc: ["28A80", "28A78"]
level: undergrad
summary: "모란–허친슨 정리로 앞에서 만든 집합들의 차원을 구한다. 자릿수로 정한 집합은 ln N/ln b, 시에르핀스키 삼각형은 ln 3/ln 2, 코흐 곡선은 ln 4/ln 3 이다. 코흐 곡선의 어떤 부분호도 길이가 무한함을 얻고, 완전 비연결이면서 1차원 측도가 양수이고 유한한 평면의 네 귀 집합을 살핀다."
requires: [moran-hutchinson-theorem, open-set-condition, similarity-exponent, digit-sets-as-attractors, sierpinski-triangle, koch-curve, strongly-separated-attractors, hausdorff-measure, hausdorff-dimension, hausdorff-measure-under-lipschitz-maps, hausdorff-measure-and-volume, box-dimension, attractor-of-an-iterated-function-system, similarity-of-rn, natural-logarithm, totally-disconnected-space, diameter, cauchy-schwarz-inequality]
proof: full
sources:
  - ref: michelucci-hausdorff-examples
    loc: "3.5절과 3.6절, 식 (28), (30), (31) (p.12–13)"
    checked: original
    note: "출처는 정사각형을 반으로 줄인 네 조각으로 보아 차원 2 를, 칸토어 집합에서 ln 2/ln 3 을 얻는다. 둘 다 이 항목의 (1)의 특별한 경우이다. 이 항목은 자릿수로 정한 집합 전체로 넓혀 적고 증명은 이 사이트의 항목을 인용해 썼다."
  - ref: shmerkin-projections-of-fractals
    loc: "5.2절 (p.10–11), Figure 1 (p.10)"
    checked: original
    note: "출처는 평면에서 비가 1/3 인 세 사상으로 만든 one-dimensional Sierpiński gasket 이 강한 분리 조건을 만족하고 하우스도르프 차원이 1 이라고 적고, x + uy 로 옮긴 상을 u 마다 살핀다. (4)의 네 귀 집합은 비가 1/4 인 네 사상으로 만든 같은 종류의 집합이고, (iii)은 u = 2 인 상이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
하우스도르프 측도 $\mathscr{H}^s$와 하우스도르프 차원 $\dim_{\mathrm H}$는 [[hausdorff-measure]]와 [[hausdorff-dimension]]의 것이고, 상자 차원 $\dim_{\mathrm B}$는 [[box-dimension]]의 것이며, $\mathbb{C}$의 부분집합의 상자 차원은 [[open-set-condition|열린집합 조건]]에서 정한 것이다. $\ln$은 [[natural-logarithm|자연로그]]이다.

1. (자릿수로 정한 집합) $b$가 $2$ 이상인 정수이고 $K_D$가 원소가 $N$개인 $D$로 정한 [[digit-sets-as-attractors|수직선 또는 평면의 집합]]이면
   $$
   \dim_{\mathrm H} K_D = \dim_{\mathrm B} K_D = \frac{\ln N}{\ln b}
   $$
   이고, 이 수를 $s$라 하면 $0 < \mathscr{H}^s(K_D) < \infty$이다. 특히 칸토어의 삼분 집합의 두 차원은 $\dfrac{\ln 2}{\ln 3}$이고, 시에르핀스키 양탄자의 두 차원은 $\dfrac{\ln 8}{\ln 3}$이다.
2. ([[sierpinski-triangle|시에르핀스키 삼각형]]) $K$가 시에르핀스키 삼각형이면 꼭짓점과 상관없이
   $$
   \dim_{\mathrm H} K = \dim_{\mathrm B} K = \frac{\ln 3}{\ln 2}
   $$
   이고, 이 수를 $s$라 하면 $0 < \mathscr{H}^s(K) < \infty$이다.
3. ([[koch-curve|코흐 곡선]]) $K$가 코흐 곡선이고 $\gamma : [0, 1] \to K$가 그 항목의 매개변수라 하자.
   - (i) $\dim_{\mathrm H} K = \dim_{\mathrm B} K = \dfrac{\ln 4}{\ln 3}$이고, 이 수를 $s$라 하면 $0 < \mathscr{H}^s(K) < \infty$이다.
   - (ii) $0 \le \alpha < \beta \le 1$인 모든 실수 $\alpha$, $\beta$에서 $\gamma([\alpha, \beta])$의 하우스도르프 차원은 $\dfrac{\ln 4}{\ln 3}$이고 $\mathscr{H}^1(\gamma([\alpha, \beta])) = \infty$이다.
   - (iii) (어떤 매개변수로도 더 매끄럽게 그릴 수 없다) $L$, $\eta$가 양의 실수이고 $g : [0, 1] \to \mathbb{C}$가 $x \ne y$인 모든 $x, y \in [0, 1]$에서 $|g(x) - g(y)| \le L|x - y|^{\eta}$을 만족하며 $K \subseteq g([0, 1])$이면, $\eta \le \dfrac{\ln 3}{\ln 4}$이다.
4. (네 귀 집합) $b = 4$이고 $D = \{0, 3\} \times \{0, 3\}$일 때의 평면의 집합 $K_D$를 **네 귀 집합**(four corner set)이라 한다. 네 귀 집합 $K$는 다음을 만족한다.
   - (i) $K$를 정하는 네 사상은 [[strongly-separated-attractors|강한 분리 조건]]을 만족하고 $K$는 완전 비연결이다.
   - (ii) $\dim_{\mathrm H} K = \dim_{\mathrm B} K = 1$이고
     $$
     \frac{3}{\sqrt5} \le \mathscr{H}^1(K) \le \sqrt2
     $$
     이다.
   - (iii) $(x, y)$를 $x + 2y$로 보내는 함수에 의한 $K$의 상은 닫힌구간 $[0, 3]$이다.
:::

:::english
The Hausdorff measure $\mathscr{H}^s$, the Hausdorff dimension $\dim_{\mathrm H}$ and the box dimension $\dim_{\mathrm B}$ are those of the entries of those names, and box dimensions of subsets of $\mathbb{C}$ are as defined in the entry on the open set condition.

1. (Digit sets) If $b \ge 2$ is an integer and $K_D$ is the subset of the line or of the plane defined by a digit set $D$ with $N$ elements, then
   $$
   \dim_{\mathrm H} K_D = \dim_{\mathrm B} K_D = \frac{\ln N}{\ln b},
   $$
   and $0 < \mathscr{H}^s(K_D) < \infty$ for this number $s$. In particular both dimensions of the Cantor ternary set are $\dfrac{\ln 2}{\ln 3}$, and both dimensions of the Sierpiński carpet are $\dfrac{\ln 8}{\ln 3}$.
2. (Sierpiński triangle) If $K$ is a Sierpiński triangle, then, whatever its vertices are,
   $$
   \dim_{\mathrm H} K = \dim_{\mathrm B} K = \frac{\ln 3}{\ln 2},
   $$
   and $0 < \mathscr{H}^s(K) < \infty$ for this number $s$.
3. (Koch curve) Let $K$ be the Koch curve and $\gamma : [0, 1] \to K$ the parametrization in that entry.
   - (i) $\dim_{\mathrm H} K = \dim_{\mathrm B} K = \dfrac{\ln 4}{\ln 3}$, and $0 < \mathscr{H}^s(K) < \infty$ for this number $s$.
   - (ii) For all real $\alpha$, $\beta$ with $0 \le \alpha < \beta \le 1$, the Hausdorff dimension of $\gamma([\alpha, \beta])$ is $\dfrac{\ln 4}{\ln 3}$ and $\mathscr{H}^1(\gamma([\alpha, \beta])) = \infty$.
   - (iii) (No parametrization is smoother) Let $L$, $\eta$ be positive real numbers and let $g : [0, 1] \to \mathbb{C}$ satisfy $|g(x) - g(y)| \le L|x - y|^{\eta}$ for all $x, y \in [0, 1]$ with $x \ne y$, and $K \subseteq g([0, 1])$. Then $\eta \le \dfrac{\ln 3}{\ln 4}$.
4. (Four corner set) The subset $K_D$ of the plane with $b = 4$ and $D = \{0, 3\} \times \{0, 3\}$ is called the **four corner set**. The four corner set $K$ has the following properties.
   - (i) The four maps defining $K$ satisfy the strong separation condition, and $K$ is totally disconnected.
   - (ii) $\dim_{\mathrm H} K = \dim_{\mathrm B} K = 1$ and
     $$
     \frac{3}{\sqrt5} \le \mathscr{H}^1(K) \le \sqrt2.
     $$
   - (iii) The image of $K$ under the function sending $(x, y)$ to $x + 2y$ is the closed interval $[0, 3]$.
:::

## 직관

비가 모두 $r$인 닮음사상 $N$개로 만든 집합이면 방정식 $N r^s = 1$은 바로 풀리고 $s = \frac{\ln N}{\ln(1/r)}$입니다. 열린집합 조건만 확인하면 차원은 조각의 개수와 비를 세는 일이 됩니다. 시에르핀스키 삼각형은 반으로 줄인 것 $3$개이니 $\frac{\ln 3}{\ln 2}$이고, 코흐 곡선은 $\frac13$로 줄인 것 $4$개이니 $\frac{\ln 4}{\ln 3}$입니다.

코흐 곡선의 차원이 $1$보다 크다는 것은 길이로는 이 곡선을 잴 수 없다는 뜻입니다. 어느 부분을 잘라 보아도 그 안에 전체를 줄인 것이 들어 있으므로, 아무리 짧아 보이는 부분호도 $\mathscr{H}^1$의 값이 $\infty$입니다. 또 구간을 곡선 위로 옮기는 함수는 차원을 $1$에서 $\frac{\ln 4}{\ln 3}$로 키워야 하므로 거리를 많이 늘려야 합니다. 얼마나 늘려야 하는지를 정확히 말한 것이 (3)의 (iii)입니다. 코흐 곡선의 항목에서 만든 $\gamma$는 바로 그 한계의 지수 $\frac{\ln 3}{\ln 4}$을 가집니다.

네 귀 집합은 직관을 바로잡아 주는 예입니다. 차원이 $1$이고 $1$차원 측도가 양수이며 유한하면 곡선 비슷한 것을 떠올리기 쉽지만, 이 집합에는 두 점을 잇는 조각이 하나도 없습니다. 그런데도 알맞은 방향으로 그림자를 드리우면 빈틈없는 구간이 됩니다.

## 증명

:::idea
모두 앞 항목들의 결과를 모으는 일이다. 열린집합 조건은 그 항목의 (8)에서 확인했다. 코흐 곡선의 부분호는 어떤 조각 $f_u(K)$를 포함한다. 네 귀 집합의 측도의 아래쪽은 $x + 2y$로 옮긴 상의 길이로 누른다.
:::

:::hint
$\{p + 2q : p, q \in \{0, 3\}\}$을 구해 보십시오.
:::

:::proof
"모란 (n)"은 [[moran-hutchinson-theorem|모란–허친슨 정리]]의 번호이다.

**1의 증명.** $K_D$를 정하는 사상들은 닮음비가 $\frac1b$인 닮음사상 $N$개이고, [[open-set-condition|열린집합 조건]]의 (8)의 (i)에 의해 열린집합 조건을 만족한다. 지수는 [[similarity-exponent|축소비의 지수]]의 (1)의 (iii)에 의해 $\frac{\ln N}{\ln b}$이다. 모란 (2)를 쓰면 된다. 칸토어의 삼분 집합은 [[digit-sets-as-attractors|자릿수로 정한 집합]]의 (4)에 의해 $b = 3$, $N = 2$인 경우이고, 시에르핀스키 양탄자는 $b = 3$, $N = 8$인 경우이다.

**2의 증명.** 세 사상은 닮음비가 $\frac12$이고 열린집합 조건의 (8)의 (ii)에 의해 열린집합 조건을 만족한다. 지수는 $\frac{\ln 3}{\ln 2}$이므로 모란 (2)에 의한다.

**3의 증명.** (i) 네 사상은 닮음비가 $\frac13$이고 열린집합 조건의 (8)의 (iii)에 의해 열린집합 조건을 만족한다. 지수는 $\frac{\ln 4}{\ln 3}$이다.

(ii) $4^{-m} \le \frac{\beta - \alpha}{2}$인 자연수 $m$을 잡으면 $\alpha \le j 4^{-m}$인 가장 작은 정수 $j$에 대하여 $j 4^{-m} < \alpha + 4^{-m}$이므로 $[j4^{-m}, (j + 1)4^{-m}] \subseteq [\alpha, \beta]$이고 $0 \le j < 4^m$이다. $j$를 $4$진법의 $m$자리로 쓴 숫자들에 $1$을 더해 얻는 낱말을 $u$라 하면, [[koch-curve|코흐 곡선]]의 (1)의 마지막 식을 $m$번 써서 $\gamma([j4^{-m}, (j+1)4^{-m}]) = f_u(\gamma([0, 1])) = f_u(K)$이다. 따라서 $f_u(K) \subseteq \gamma([\alpha, \beta]) \subseteq K$이고, 모란 (3)과 [[hausdorff-dimension|하우스도르프 차원]]의 (3)의 (i)에 의해 $\gamma([\alpha, \beta])$의 차원은 $\frac{\ln 4}{\ln 3}$이다. $1 < \frac{\ln 4}{\ln 3}$이므로 하우스도르프 차원의 (1)에 의해 $\mathscr{H}^1$의 값은 $\infty$이다.

(iii) [[hausdorff-measure-under-lipschitz-maps|립시츠·횔더 사상과 하우스도르프 측도]]의 (1)의 (iii)에 의해 $\dim_{\mathrm H} g([0, 1]) \le \frac1\eta \dim_{\mathrm H} [0, 1] = \frac1\eta$이다. $K \subseteq g([0, 1])$이므로 $\frac{\ln 4}{\ln 3} \le \frac1\eta$이고, $\eta \le \frac{\ln 3}{\ln 4}$이다.

**4의 증명.** (i) $Q$를 $(0, 0)$과 $(1, 1)$이 정하는 닫힌 상자라 하자. 네 사상에 의한 $Q$의 상은 두 좌표가 저마다 $\left[0, \frac14\right]$이나 $\left[\frac34, 1\right]$에 드는 네 상자이고 서로 만나지 않는다. $K \subseteq Q$이므로 강한 분리 조건이 성립한다. 닮음사상은 단사이므로 [[strongly-separated-attractors|강한 분리와 열의 공간]]의 (2)에 의해 $K$는 완전 비연결이다.

(iii) 자릿수로 정한 집합의 (6)에 의해 $K$의 점은 $p_k, q_k \in \{0, 3\}$인 수열로 $\bigl(\sum p_k 4^{-k}, \sum q_k 4^{-k}\bigr)$로 쓰이고, 그 상은 $\sum_{k=1}^{\infty} (p_k + 2q_k)4^{-k}$이다. $p_k$, $q_k$를 $\{0, 3\}$에서 고르면 $p_k + 2q_k$는 $0$, $3$, $6$, $9$를 모두 값으로 갖는다. 따라서 상은 $d_k \in \{0, 1, 2, 3\}$인 $3 \sum_{k=1}^{\infty} d_k 4^{-k}$ 꼴의 수 전체이고, 같은 항목의 (2)에 의해 $[0, 3]$이다.

(ii) $N = 4 = b$이므로 (1)에 의해 두 차원은 $1$이다. $K \subseteq Q$이고 $K$는 $(0, 0)$과 $(1, 1)$을 원소로 갖는다. 모든 자리의 숫자가 $(0, 0)$이거나 모든 자리의 숫자가 $(3, 3)$인 점이다. 따라서 $\operatorname{diam} K = \sqrt2$이고, 모란 (2)에 의해 $\mathscr{H}^1(K) \le \operatorname{dm}_1(K) = \sqrt2$이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $|(x - x') + 2(y - y')| \le \sqrt5\,\lVert (x, y) - (x', y') \rVert$이므로, 립시츠·횔더 사상과 하우스도르프 측도의 (2)와 (iii), [[hausdorff-measure-and-volume|길이·부피와의 비교]]의 (1)에 의해
$$
3 = \mathscr{H}^1([0, 3]) \le \sqrt5\, \mathscr{H}^1(K)
$$
이다.
:::

## 예시와 반례

:::example[차원의 크기 견주기]
네 집합의 차원을 소수로 적으면 칸토어의 삼분 집합이 $0.6309\cdots$, 코흐 곡선이 $1.2618\cdots$, 시에르핀스키 삼각형이 $1.5849\cdots$, 시에르핀스키 양탄자가 $1.8927\cdots$입니다. 코흐 곡선의 차원은 칸토어의 삼분 집합의 차원의 꼭 두 배입니다. $\ln 4 = 2 \ln 2$이기 때문입니다. 평면에서 두 좌표가 모두 칸토어의 삼분 집합에 드는 점의 집합도 $b = 3$, $N = 4$인 격자 집합이라 코흐 곡선과 차원이 같습니다. 하나는 완전 비연결이고 하나는 곡선이므로, 차원만으로는 집합의 모양을 알 수 없습니다.
:::

:::example[숫자를 다르게 고르기]
$b = 5$일 때 $D = \{0, 1, 2\}$와 $D = \{0, 1, 4\}$는 서로 다른 집합 $K_D$를 주지만 차원은 모두 $\frac{\ln 3}{\ln 5}$입니다. 앞의 것은 $[0, 1]$을 다섯으로 나눈 칸 가운데 이웃한 세 칸에 조각을 놓고 뒤의 것은 한 칸을 멀리 떼어 놓는데, (1)의 식에는 $D$의 원소의 개수만 나옵니다. $N = b$이면 수직선에서는 $K_D = [0, 1]$이지만, 평면에서는 $N = b$이고 차원이 $1$인 집합이 여러 가지입니다. $D = \{0, \dots, b - 1\} \times \{0\}$이면 선분이고, 네 귀 집합은 완전 비연결입니다.
:::

:::counterexample[완전 비연결인 콤팩트 집합의 1차원 측도]
$\mathbb{R}$의 완전 비연결인 콤팩트 집합 가운데 $\mathscr{H}^1$의 값이 $0$인 것으로 칸토어의 삼분 집합이 있어서, 완전 비연결인 콤팩트 집합의 $1$차원 측도는 언제나 $0$이라고 짐작하기 쉽습니다. 네 귀 집합은 완전 비연결인 콤팩트 집합이지만 $\mathscr{H}^1$의 값이 $\frac{3}{\sqrt5} = 1.3416\cdots$ 이상입니다. $\mathscr{H}^1(E) = 0$이면 $E$가 완전 비연결이라는 정리의 거꾸로는 콤팩트 집합에서도 성립하지 않습니다.
:::

:::counterexample[네 귀 집합의 다른 그림자]
네 귀 집합은 $x + 2y$로 옮기면 구간이 되지만, 모든 방향에서 그런 것은 아닙니다. $x$로 옮긴 상은 숫자 $0$과 $3$만 쓰는 $b = 4$인 집합이고 (1)에 의해 차원이 $\frac12$입니다. 차원이 $1$인 평면의 집합이라도 어떤 방향의 그림자는 차원이 더 작을 수 있습니다.
:::

## 확인 질문

:::check[코흐 곡선의 $\gamma$가 립시츠 사상일 수 없는 까닭은?]
(3)의 (iii)을 $\eta = 1$로 써 보세요.

---

립시츠 사상이면 $\eta = 1$인 부등식이 성립하는데, $1 > \frac{\ln 3}{\ln 4}$이므로 (3)의 (iii)에 어긋납니다. $\gamma$만 그런 것이 아니라, 상이 코흐 곡선을 포함하는 함수는 어느 것도 $[0, 1]$에서 립시츠일 수 없습니다.
:::

:::check[숫자 하나만 쓰면]
(1)에서 $N = 1$이면 무엇이 됩니까?

---

$\frac{\ln 1}{\ln b} = 0$이고 $K_D$는 한 점입니다. $\mathscr{H}^0$의 값은 $1$이므로 $0 < \mathscr{H}^0(K_D) < \infty$도 맞습니다.
:::
