---
title: 차원을 정해 놓고 만드는 콤팩트 집합
title_en: Compact Sets of Prescribed Dimension
aliases: [주어진 차원의 콤팩트 집합, sets of prescribed Hausdorff dimension]
kind: theorem
field: measure-theory
msc: ["28A80", "28A78"]
level: undergrad
summary: "0 이상 n 이하인 모든 실수 s 에 대하여 하우스도르프 차원과 상자 차원이 모두 s 인 ℝⁿ 의 콤팩트 집합을 만든다. 0 과 1 사이의 차원은 양 끝의 구간만 남기는 일을 되풀이해 얻고, 나머지는 상자와 이어 붙여 얻는다. 이렇게 만든 수직선의 집합들은 서로 위상동형이지만 차원이 다르면 거리를 상수배 안에서 지키는 전단사가 없다."
requires: [moran-hutchinson-theorem, bi-lipschitz-iterated-function-systems, open-set-condition, similarity-exponent, attractor-of-an-iterated-function-system, strongly-separated-attractors, cantor-set-is-null, digit-sets-as-attractors, hausdorff-measure, hausdorff-dimension, hausdorff-measure-under-lipschitz-maps, hausdorff-measure-and-volume, hausdorff-and-box-dimension, hausdorff-dimension-of-products, box-dimension, properties-of-box-dimension, box-dimension-of-products, rn-identifications-and-concatenation, closed-box-in-rn, homeomorphism, dimensions-of-self-similar-examples, floor-function, compact-space, real-power, euclidean-metric-on-rn]
proof: full
sources:
  - ref: semmes-hausdorff-measure
    loc: "19절 Bilipschitz enbeddings 의 (19.1)–(19.3)과 그다음 문단 (p.18)"
    checked: original
    note: "출처는 거리를 상수배 안에서 지키는 사상이 하우스도르프 차원을 바꾸지 않는다는 것을 적고, 위상동형사상은 바꿀 수 있다는 예로 수직선에 0 이상 1 이하의 모든 차원의 topological Cantor set 이 있다고 말한다. 그 자리에 만드는 법과 증명은 적지 않는다. 이 항목은 0 보다 크고 1 보다 작은 차원에서 그런 집합을 식으로 정하고, 차원이 0 이거나 1 인 경우에는 한 점과 구간을 쓴다. (2)와 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
하우스도르프 측도 $\mathscr{H}^s$는 [[hausdorff-measure]], 하우스도르프 차원 $\dim_{\mathrm H}$는 [[hausdorff-dimension]], 상자 차원 $\dim_{\mathrm B}$는 [[box-dimension]]의 것이다. $\mathbb{R}$에는 보통 거리를, $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 이어 붙인 벡터는 [[rn-identifications-and-concatenation|벡터 이어 붙이기]]의 것이다.

**집합 $C_s$.** $s$가 $0 < s < 1$인 실수이면 $r = 2^{-1/s}$으로 두고, $\mathbb{R}$의 두 사상
$$
f_1(x) = r x, \quad f_2(x) = r x + (1 - r)
$$
의 [[attractor-of-an-iterated-function-system|끌개]]를 $C_s$라 한다. $0 < r < \frac12$이다. $C_0 = \{0\}$으로 둔다.

1. (수직선에서) $0 < s < 1$이라 하자.
   - (i) $C_s \subseteq [0, 1]$이고 $0, 1 \in C_s$이며, $f_1$, $f_2$는 [[strongly-separated-attractors|강한 분리 조건]]을 만족한다. $C_s$는 완전 비연결인 비가산 콤팩트 집합이다.
   - (ii) $(1 - 2r)^s \le \mathscr{H}^s(C_s) \le 1$이고
     $$
     \dim_{\mathrm H} C_s = \dim_{\mathrm B} C_s = s
     $$
     이다.
   - (iii) $s = \dfrac{\ln 2}{\ln 3}$이면 $C_s$는 [[cantor-set-is-null|칸토어의 삼분 집합]]이다.
2. (**모든 차원**) $n$이 자연수이고 $s$가 $0 \le s \le n$인 실수라 하자. $s = n$이면 $K = \{x \in \mathbb{R}^n : \text{모든 } i \text{에서 } 0 \le x_i \le 1\}$이라 하고, $s < n$이면 $m = \lfloor s \rfloor$, $t = s - m$으로 두어 $K$를 다음 조건을 모두 만족하는 $x \in \mathbb{R}^n$ 전체의 집합이라 하자.
   - (가) $1 \le i \le m$이면 $0 \le x_i \le 1$이다.
   - (나) $x_{m+1} \in C_t$이다.
   - (다) $m + 1 < i \le n$이면 $x_i = 0$이다.

   그러면 $K$는 $\mathbb{R}^n$의 콤팩트 부분집합이고 $\dim_{\mathrm H} K = \dim_{\mathrm B} K = s$이다.
3. (모양은 같고 차원은 다르다) $0 < s < 1$, $0 < t < 1$인 모든 실수 $s$, $t$에서 $C_s$와 $C_t$는 [[homeomorphism|위상동형]]이다. $s \ne t$이면, 양의 실수 $c$, $L$과 전단사 $g : C_s \to C_t$가 있어 모든 $x, y \in C_s$에서 $c|x - y| \le |g(x) - g(y)| \le L|x - y|$인 일은 없다.
:::

:::english
The Hausdorff measure $\mathscr{H}^s$, the Hausdorff dimension $\dim_{\mathrm H}$ and the box dimension $\dim_{\mathrm B}$ are those of the entries of those names. Give $\mathbb{R}$ the usual metric and $\mathbb{R}^n$ the Euclidean metric. Concatenated vectors are as in the entry on concatenation of vectors.

**The sets $C_s$.** If $s$ is a real number with $0 < s < 1$, put $r = 2^{-1/s}$ and let $C_s$ be the attractor of the two maps
$$
f_1(x) = r x, \quad f_2(x) = r x + (1 - r)
$$
of $\mathbb{R}$. Here $0 < r < \frac12$. Put $C_0 = \{0\}$.

1. (On the line) Let $0 < s < 1$.
   - (i) $C_s \subseteq [0, 1]$, $0, 1 \in C_s$, and $f_1$, $f_2$ satisfy the strong separation condition. The set $C_s$ is compact, totally disconnected and uncountable.
   - (ii) $(1 - 2r)^s \le \mathscr{H}^s(C_s) \le 1$ and
     $$
     \dim_{\mathrm H} C_s = \dim_{\mathrm B} C_s = s.
     $$
   - (iii) If $s = \dfrac{\ln 2}{\ln 3}$, then $C_s$ is the Cantor ternary set.
2. (**All dimensions**) Let $n$ be a natural number and $s$ a real number with $0 \le s \le n$. If $s = n$, let $K = \{x \in \mathbb{R}^n : 0 \le x_i \le 1 \text{ for all } i\}$. If $s < n$, put $m = \lfloor s \rfloor$ and $t = s - m$, and let $K$ be the set of all $x \in \mathbb{R}^n$ satisfying all of the following.
   - (a) $0 \le x_i \le 1$ for $1 \le i \le m$.
   - (b) $x_{m+1} \in C_t$.
   - (c) $x_i = 0$ for $m + 1 < i \le n$.

   Then $K$ is a compact subset of $\mathbb{R}^n$ and $\dim_{\mathrm H} K = \dim_{\mathrm B} K = s$.
3. (Same shape, different dimensions) For all real $s$, $t$ with $0 < s < 1$ and $0 < t < 1$, the sets $C_s$ and $C_t$ are homeomorphic. If $s \ne t$, there are no positive real numbers $c$, $L$ and bijection $g : C_s \to C_t$ with $c|x - y| \le |g(x) - g(y)| \le L|x - y|$ for all $x, y \in C_s$.
:::

## 직관

칸토어의 삼분 집합은 구간의 양 끝에서 $\frac13$씩 남기는 일을 되풀이해 만듭니다. $\frac13$ 대신 $r$만큼씩 남기면 차원은 방정식 $2r^s = 1$의 해가 됩니다. $r$을 $0$ 가까이 잡으면 남는 것이 적어 차원이 $0$에 가깝고, $\frac12$ 가까이 잡으면 거의 다 남아 차원이 $1$에 가깝습니다. 거꾸로 $s$를 먼저 정하면 $r = 2^{-1/s}$으로 잡으면 됩니다.

차원이 $1$보다 큰 집합은 곱으로 만듭니다. 예컨대 평면에서 차원 $1.7$이 필요하면, 한 방향으로는 선분을 놓고 다른 방향으로는 $C_{0.7}$을 놓습니다. 남는 좌표는 $0$으로 채웁니다. 차원은 $1 + 0.7$이 됩니다.

(3)은 차원이 어떤 종류의 성질인지를 알려 줍니다. $C_s$들은 모두 두 글자의 무한 열의 공간을 다르게 그린 것이라 위상으로는 구별되지 않습니다. 그런데 차원은 저마다 다릅니다. 그러므로 차원은 위상의 성질이 아니라 거리의 성질이고, 거리를 일정한 배수 안에서 지키는 사상 아래에서만 변하지 않습니다.

## 증명

:::idea
(1)은 비가 같은 두 닮음사상의 강한 분리 조건을 확인하고 모란–허친슨 정리와, 비가 정확한 경우의 측도의 어림을 쓴다. (2)는 $K$를 상자와 $C_t$를 이어 붙이고 $0$을 덧붙인 것으로 보아 곱의 차원을 구한다.
:::

:::hint
$2 r^s = 1$을 $r$에 대하여 풀어 보십시오.
:::

:::proof
**1의 증명.** $0 < s < 1$이면 $\frac1s > 1$이므로 $0 < r = 2^{-1/s} < \frac12$이다.

(i) $f_1([0, 1]) = [0, r]$, $f_2([0, 1]) = [1 - r, 1]$은 $[0, 1]$에 포함되고, $r < 1 - r$이므로 서로 만나지 않는다. 끌개의 (4)에 의해 $C_s \subseteq [0, 1]$이고, 따라서 강한 분리 조건이 성립한다. $0$과 $1$은 $f_1$과 $f_2$의 고정점이므로 $C_s$의 원소이다(끌개의 (6)). 두 사상은 단사이므로 [[strongly-separated-attractors|강한 분리와 열의 공간]]의 (2)에 의해 $C_s$는 완전 비연결이고 비가산이다. 끌개는 콤팩트이다.

(ii) $r^s = 2^{-1}$이므로 $2 r^s = 1$이고, $s$는 두 비 $r$, $r$의 [[similarity-exponent|지수]]이다. [[open-set-condition|열린집합 조건]]의 (6)에 의해 두 사상은 열린집합 조건을 만족하므로 [[moran-hutchinson-theorem|모란–허친슨 정리]]의 (2)에 의해 두 차원은 $s$이다. (i)에 의해 $f_1(C_s)$의 점과 $f_2(C_s)$의 점의 거리는 $1 - 2r$ 이상이고 $\operatorname{diam} C_s = 1$이므로, [[bi-lipschitz-iterated-function-systems|거리를 위아래로 누르는 축소사상계]]의 (3)을 $\eta = 1 - 2r$로 쓰면 측도의 두 부등식을 얻는다.

(iii) $s = \frac{\ln 2}{\ln 3}$이면 $\frac{\ln 2}{s} = \ln 3$이므로 $r = \frac13$이다. 두 사상은 [[digit-sets-as-attractors|자릿수로 정한 집합]]의 $b = 3$, $D = \{0, 2\}$의 사상이고, 그 항목의 (4)에 의해 끌개는 칸토어의 삼분 집합이다.

**2의 증명.** $s = n$이면 $K$는 비퇴화 [[closed-box-in-rn|닫힌 상자]]이고 콤팩트이다. [[hausdorff-measure-and-volume|길이·부피와의 비교]]의 (3)의 (ii)와 [[box-dimension|상자 차원]]의 (4)의 (ii)에 의해 두 차원은 $n$이다.

$s < n$이라 하자. $m = \lfloor s \rfloor$는 $0 \le m \le n - 1$인 정수이고([[floor-function|바닥함수]]) $0 \le t < 1$이다. $C_t^{*} = \{xe_1 : x \in C_t\} \subseteq \mathbb{R}^1$이라 하자. $C_t$는 콤팩트이고, $C_t^{*}$도 그렇다. $t > 0$이면 (1)에 의해, $t = 0$이면 $C_0$이 한 점 집합이므로 $C_t$의 두 차원은 모두 $t$이다. 하우스도르프 차원은 [[hausdorff-measure-under-lipschitz-maps|립시츠·횔더 사상과 하우스도르프 측도]]의 (5)의 (iii)에 의해, 상자 차원은 상자 차원의 (5)에 의해 $C_t^{*}$에서도 $t$이다.

$\mathbb{R}^{m+1}$의 콤팩트 집합 $K'$을 다음과 같이 잡는다. $m = 0$이면 $K' = C_t^{*}$이다. $m \ge 1$이면 $I = \{x \in \mathbb{R}^m : \text{모든 } i \text{에서 } 0 \le x_i \le 1\}$이라 하고 $K' = I \frown C_t^{*}$로 둔다. $I$는 첫 문단에 의해 두 차원이 $m$인 콤팩트 집합이다. [[hausdorff-dimension-of-products|곱의 하우스도르프 차원]]의 (1)과 (3)에 의해 $K'$은 콤팩트이고 $\dim_{\mathrm H} K' = m + t = s$이며, [[box-dimension-of-products|곱의 상자 차원]]의 (3)에 의해 $\dim_{\mathrm B} K' = m + t = s$이다. $m = 0$일 때도 두 차원은 $t = s$이다.

$m + 1 = n$이면 $K = K'$이다. $m + 1 < n$이면 $K$는 $K'$의 점 뒤에 $\mathbb{R}^{n - m - 1}$의 영벡터를 이어 붙인 점 전체의 집합이다. 이어 붙이는 함수는 거리를 보존하고 연속이므로([[rn-identifications-and-concatenation|벡터 이어 붙이기]]의 (4)의 (viii)) $K$는 콤팩트이다. 립시츠·횔더 사상과 하우스도르프 측도의 (4)와 [[properties-of-box-dimension|상자 차원의 성질]]의 (6)에 의해 두 차원은 $K'$의 것과 같다.

**3의 증명.** 강한 분리와 열의 공간의 (1)의 (i)에 의해 $C_s$와 $C_t$는 모두 $\{1, 2\}^{\mathbb{N}}$과 위상동형이므로 서로 위상동형이다. (3)의 부등식을 만족하는 전단사 $g : C_s \to C_t$가 있으면 립시츠·횔더 사상과 하우스도르프 측도의 (3)에 의해 $\dim_{\mathrm H} C_t = \dim_{\mathrm H} C_s$이고, (1)에 의해 $t = s$이다.
:::

## 예시와 반례

:::example[차원이 1/2 인 집합]
$s = \frac12$이면 $r = 2^{-2} = \frac14$이고, $C_{1/2}$는 $4$진법에서 숫자 $0$과 $3$만으로 쓸 수 있는 수의 집합입니다. 두 조각 사이의 틈은 $\frac12$이므로 (1)의 (ii)에 의해 $\frac{1}{\sqrt2} \le \mathscr{H}^{1/2}(C_{1/2}) \le 1$입니다. 평면에서 두 좌표가 모두 $C_{1/2}$에 드는 점의 집합은 [[dimensions-of-self-similar-examples|자기닮음 집합의 차원의 예]]의 네 귀 집합이고, 차원은 $\frac12 + \frac12 = 1$입니다.
:::

:::example[(2)의 집합이 어떤 모양인지]
$n = 3$이고 $s = 1.5$이면 $m = 1$, $t = \frac12$입니다. $K$는 $0 \le x_1 \le 1$, $x_2 \in C_{1/2}$, $x_3 = 0$인 점의 집합으로, 한 평면 위에 나란히 놓인 선분들의 모임입니다. $s = 2$이면 $m = 2$, $t = 0$이고 $K$는 $x_3 = 0$인 정사각형입니다. $s = 0$이면 $K$는 원점 하나입니다.
:::

:::counterexample[차원이 0 인 비가산 콤팩트 집합]
$C_0$은 한 점이지만, 차원이 $0$인 콤팩트 집합이 모두 가산인 것은 아닙니다. $\varepsilon_k \in \{0, 1\}$인 $\sum_{k=1}^{\infty} \varepsilon_k 2^{-k^2}$ 꼴의 수 전체를 $Z$라 합시다. 처음으로 다른 자리에서의 차이가 그 뒤의 합을 모두 더한 것보다 크므로 서로 다른 열은 서로 다른 수를 주고, $Z$는 비가산입니다. $Z$는 $\{0, 1\}$의 무한 열의 공간의 연속인 상이라 콤팩트입니다.

처음 $k$자리를 정하면 나머지 합은 $0$ 이상 $2 \cdot 2^{-(k+1)^2}$ 이하입니다. 그래서 $Z$는 길이가 $2 \cdot 2^{-(k+1)^2}$인 구간 $2^k$개로 덮입니다. $s > 0$이 무엇이든 $2^k \cdot \bigl(2 \cdot 2^{-(k+1)^2}\bigr)^s$은 $k$가 커질 때 $0$으로 가므로 $\dim_{\mathrm H} Z = 0$입니다.
:::

:::counterexample[$s \ge 1$에서 같은 식을 쓰면]
$s = 1$이면 $r = \frac12$이고 두 조각은 $\left[0, \frac12\right]$과 $\left[\frac12, 1\right]$이라 끌개는 $[0, 1]$입니다. 차원은 $1$이 맞지만 강한 분리 조건은 성립하지 않습니다. $s > 1$이면 $r > \frac12$이고 두 조각이 겹칩니다. $[0, 1]$이 두 조각의 합집합과 같으므로 끌개는 여전히 $[0, 1]$이고, 차원은 $s$가 아니라 $1$입니다.
:::

## 확인 질문

:::check[평면에서 차원이 $\frac{\ln 6}{\ln 3}$인 콤팩트 집합을 (2)로 만들면?]
$1 < \frac{\ln 6}{\ln 3} < 2$입니다. $m$과 $t$를 구해 보세요.

---

$\frac{\ln 6}{\ln 3} = 1 + \frac{\ln 2}{\ln 3}$이므로 $m = 1$, $t = \frac{\ln 2}{\ln 3}$입니다. $K$는 $0 \le x_1 \le 1$이고 $x_2$가 칸토어의 삼분 집합의 원소인 점 전체의 집합입니다.
:::

:::check[(3)에서 위상동형사상이 립시츠일 수는 있는가?]
$s > t$라 합시다. $C_s$에서 $C_t$로의 위상동형사상과 $C_t$에서 $C_s$로의 위상동형사상 가운데 립시츠일 수 없는 것은 어느 쪽입니까?

---

$C_t$에서 $C_s$로 가는 쪽입니다. 립시츠 사상은 차원을 키우지 않는데 $\dim_{\mathrm H} C_s = s > t$이기 때문입니다. 반대쪽은 차원만으로는 막히지 않습니다. 실제로 같은 주소를 가진 점끼리 짝지으면 $C_s$에서 $C_t$로 가는 립시츠 사상이 됩니다.
:::
