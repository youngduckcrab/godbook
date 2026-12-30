---
title: 콤팩트 평면집합의 사영
title_en: Projections of Compact Plane Sets
aliases: [마스트랜드의 사영 정리, Marstrand's projection theorem]
kind: theorem
field: measure-theory
msc: ["28A80", "28A78"]
level: undergrad
summary: "평면의 콤팩트 집합 K 를 원점을 지나는 직선에 사영한 집합의 하우스도르프 차원은, 영집합에 드는 방향을 빼면 1 과 K 의 차원 가운데 작은 것과 같다. 프로스트만 보조정리의 이진 질량과 계단함수의 급수로 증명하고, 예외인 방향의 영 덮개열을 식으로 준다."
requires: [set, subset, function, finite-set, sum-over-a-finite-set, order-properties-of-reals, absolute-value, interval, floor-function, power-of-a-real-number, real-power, geometric-sequence-limit, geometric-series, well-ordering-principle, cauchy-schwarz-inequality, cosine-and-sine, trigonometric-addition-formulas, derivatives-of-cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, polar-form, compact-space, continuous-image-of-compact, lipschitz-map, diameter, euclidean-metric-on-rn, extended-nonnegative-reals, series-in-extended-nonnegative-reals, step-function, null-set-of-reals, covering-number-at-a-scale, hausdorff-measure, hausdorff-measure-of-compact-sets, hausdorff-measure-under-lipschitz-maps, hausdorff-dimension, mass-distribution-principle, hausdorff-measure-of-the-cantor-set, frostman-lemma-for-compact-sets, hausdorff-dimension-of-products]
proof: full
sources:
  - ref: shmerkin-projections-of-fractals
    loc: "Theorem 1.1 (p.1)"
    checked: original
    note: "출처는 보렐집합에 대하여 두 문장으로 진술한다. 차원이 1 이하이면 거의 모든 방향에서 사영의 차원이 같다는 것과, 차원이 1 보다 크면 거의 모든 방향에서 사영의 길이가 양수라는 것이다. 그리고 두 문장에서 차원에 관한 식 min(dim_H A, 1) 을 얻는다. 이 항목은 콤팩트 집합에서 그 식만 증명하고, 길이가 양수라는 문장은 다루지 않는다. 증명은 이 사이트에서 썼다."
  - ref: lima-moreira-marstrand
    loc: "Theorem 1.1 (p.1), 1절의 조건 (I) (p.2), 3절 앞부분과 3.1절 (p.4–6), Lemma 3.2 (p.6)"
    checked: original
    note: "출처는 차원이 1 보다 큰 보렐집합의 사영의 길이가 거의 모든 방향에서 양수라는 정리를, 이진 정사각형으로 된 덮개와 코시–슈바르츠 부등식으로 증명한다. 두 정사각형의 사영이 만나는 방향의 크기를 위에서 누르는 것이 출처의 조건 (I)이고, 이 항목의 증명도 같은 생각을 정사각형마다의 질량과 함께 쓴다. 결론은 길이가 아니라 차원에 관한 것이다. 그 크기를 정사각형 두 개의 거리로 누르는 것이 Lemma 3.2 이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbb{R}$에는 보통 거리를, $\mathbb{R}^2$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]]의 것이고, 콤팩트 부분집합은 [[compact-space]]의 것이다. 하우스도르프 측도 $\mathscr{H}^s$는 [[hausdorff-measure]], 하우스도르프 차원 $\dim_{\mathrm H}$는 [[hausdorff-dimension]]의 것이고, 영집합과 영 덮개열은 [[null-set-of-reals|ℝ 의 영집합]]의 것이다. $[0, \pi)$는 $0 \le \theta < \pi$인 실수 $\theta$ 전체의 집합이다.

**사영.** 실수 $\theta$에 대하여 함수 $p_\theta : \mathbb{R}^2 \to \mathbb{R}$를
$$
p_\theta(x) = x_1 \cos\theta + x_2 \sin\theta
$$
로 정하고 방향 $\theta$로의 **사영**(projection)이라 한다. $p_\theta(x)$는 $x$를 원점과 $(\cos\theta, \sin\theta)$를 지나는 직선에 수직으로 내린 발의 그 직선 위의 좌표이다.

$K$가 $\mathbb{R}^2$의 콤팩트 부분집합이라 하자. 다음이 성립한다.

1. (모든 방향) $\theta$가 실수라 하자.
   - (i) $p_\theta(K)$는 $\mathbb{R}$의 콤팩트 부분집합이고 $\dim_{\mathrm H} p_\theta(K) \le \min\{1, \dim_{\mathrm H} K\}$이다.
   - (ii) $p_{\theta + \pi}(K) = \{-y : y \in p_\theta(K)\}$이고 두 집합의 하우스도르프 차원은 같다. 그래서 $[0, \pi)$의 방향만 보면 된다.
2. (지수 한 쌍) $s$, $t$가 $0 < t < s < 1$인 실수이고 $\mathscr{H}^s(K) > 0$이라 하자. 그러면 $K$, $s$, $t$만으로 식으로 정해지는 영집합 $Z_{K,s,t} \subseteq \mathbb{R}$와 그 영 덮개열이 있어, $\theta \notin Z_{K,s,t}$인 모든 $\theta \in [0, \pi)$에서
   $$
   \mathscr{H}^t(p_\theta(K)) = \infty
   $$
   이다.
3. (**마스트랜드의 사영 정리**, Marstrand's projection theorem)
   $$
   \begin{aligned}
   Z_K = \{&\theta \in [0, \pi) : \dim_{\mathrm H} p_\theta(K) \\
   &\quad < \min\{1, \dim_{\mathrm H} K\}\}
   \end{aligned}
   $$
   는 영집합이고, $K$만으로 식으로 정해지는 영 덮개열을 갖는다. 곧 $\theta \notin Z_K$인 모든 $\theta \in [0, \pi)$에서
   $$
   \begin{aligned}
   &\dim_{\mathrm H} p_\theta(K) \\
   &\quad = \min\{1, \dim_{\mathrm H} K\}
   \end{aligned}
   $$
   이다. $\dim_{\mathrm H} K = 0$이면 $Z_K = \emptyset$이다.
:::

:::english
$\mathbb{R}$ carries the usual metric and $\mathbb{R}^2$ the Euclidean metric. Null sets and null cover sequences are those of the entry on null sets of reals, and $[0, \pi)$ is the set of real $\theta$ with $0 \le \theta < \pi$.

**Projections.** For real $\theta$ let $p_\theta : \mathbb{R}^2 \to \mathbb{R}$, $p_\theta(x) = x_1 \cos\theta + x_2 \sin\theta$, be the **projection** in the direction $\theta$. It is the coordinate of the foot of the perpendicular from $x$ on the line through the origin and $(\cos\theta, \sin\theta)$.

Let $K$ be a compact subset of $\mathbb{R}^2$.

1. (All directions) Let $\theta$ be real.
   - (i) $p_\theta(K)$ is a compact subset of $\mathbb{R}$ and $\dim_{\mathrm H} p_\theta(K) \le \min\{1, \dim_{\mathrm H} K\}$.
   - (ii) $p_{\theta + \pi}(K) = \{-y : y \in p_\theta(K)\}$, and the two sets have the same Hausdorff dimension. So it is enough to look at directions in $[0, \pi)$.
2. (One pair of exponents) Let $0 < t < s < 1$ and $\mathscr{H}^s(K) > 0$. Then there is a null set $Z_{K,s,t} \subseteq \mathbb{R}$, given together with a null cover sequence by formulas in $K$, $s$, $t$ alone, such that $\mathscr{H}^t(p_\theta(K)) = \infty$ for all $\theta \in [0, \pi)$ with $\theta \notin Z_{K,s,t}$.
3. (**Marstrand's projection theorem**) The set $Z_K$ of all $\theta \in [0, \pi)$ with $\dim_{\mathrm H} p_\theta(K) < \min\{1, \dim_{\mathrm H} K\}$ is a null set and has a null cover sequence given by formulas in $K$ alone. That is, $\dim_{\mathrm H} p_\theta(K) = \min\{1, \dim_{\mathrm H} K\}$ for all $\theta \in [0, \pi)$ with $\theta \notin Z_K$. If $\dim_{\mathrm H} K = 0$, then $Z_K = \emptyset$.
:::

## 직관

햇빛을 비추어 평면의 집합의 그림자를 직선에 드리운다고 합시다. 그림자는 직선 안에 있으므로 차원이 $1$을 넘지 못하고, 사영은 거리를 늘리지 않으므로 처음 집합의 차원도 넘지 못합니다. 사영 정리는 거의 모든 방향에서 그림자의 차원이 이 두 한계 가운데 작은 쪽에 꼭 닿는다고 말합니다.

그림자의 차원이 떨어지려면 멀리 떨어진 점들이 그림자에서 한곳으로 모여야 합니다. 선분을 그 선분의 방향으로 비추면 그림자가 점 하나가 되는 것이 그런 경우입니다. 그런데 두 점 $x$, $x'$의 그림자의 거리가 $\rho$보다 작아지는 방향은 많지 않습니다. 두 점을 잇는 선에 거의 수직인 방향뿐이고, 그런 방향의 폭은 $\rho / |x - x'|$의 상수배입니다. 멀리 떨어진 두 점일수록 겹쳐 보이는 방향이 적습니다.

그래서 방향마다 따지지 않고 방향에 대해 평균을 냅니다. $K$ 위에 [[frostman-lemma-for-compact-sets|프로스트만 보조정리]]의 질량을 놓고, 그림자에서 가까이 겹치는 정사각형의 짝을 질량의 곱으로 셉니다. 이 수를 방향에 대해 적분하면 눈금 $2^{-k}$에서 $2^{-ks}$의 상수배 이하입니다. $t < s$이면 $2^{kt}$을 곱해 모든 눈금에 걸쳐 더해도 적분이 유한하고, 합이 무한대인 방향은 영집합을 이룹니다. 합이 유한한 방향에서는 그림자 위의 질량이 충분히 퍼져 있습니다. 그러면 [[dyadic-energy-bound|이진 에너지 합]]에서처럼 코시–슈바르츠 부등식이 덮개를 비싸게 만듭니다.

"거의 모든"이 말하지 않는 것도 있습니다. 정리는 예외인 방향을 덮는 구간들을 주지만, 어느 방향이 실제로 예외인지는 알려 주지 않습니다. 또 $K$의 차원이 $1$보다 클 때 그림자의 차원이 $1$이라는 것까지만 말하고, 그림자의 길이가 양수인지는 말하지 않습니다.

## 증명

:::idea
위의 부등식은 사영이 립시츠 사상이라는 것뿐이다. 아래에는 프로스트만의 이진 질량 $\mu$를 쓴다. 수준 $k$의 두 정사각형이 $p_\theta$로 거의 겹치는 짝을 $\mu$의 곱으로 센 것을 $\theta$의 계단함수 $h_k$로 누르고, $\int h_k$의 합이 유한함을 보인다. $\sum h_k(\theta)$가 유한한 $\theta$에서는 $p_\theta(K)$의 덮개마다 코시–슈바르츠 부등식을 쓴다.
:::

:::hint
$v \ne 0$이면 $p_\varphi(v) = 0$인 $\varphi \in [0, \pi)$가 있고 $|p_\theta(v)| = \lVert v \rVert\,|\sin(\theta - \varphi)|$이다. $|p_\theta(v)| < \rho$이면 $\theta$는 $\varphi$에서 얼마나 떨어져 있을 수 있는가?
:::

:::hint
수준 $k$의 정사각형 $Q$를 고정하고, $Q$에서 거리가 약 $2^{j-k}$인 정사각형들의 질량의 합을 어림한다. 이들은 수준 $k - j$의 정사각형 몇 개에 들어가는가?
:::

:::proof
$v \in \mathbb{R}^2$의 노름을 $\lVert v \rVert$로 쓴다. $p_\theta(x) - p_\theta(y) = p_\theta(x - y)$이다. $(\cos\theta)^2 + (\sin\theta)^2 = 1$이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 4에 의해 $|p_\theta(v)| \le \lVert v \rVert$이다. "질량 (n)"은 [[mass-distribution-principle|질량 분포 원리]], "영집합 (n)"은 [[null-set-of-reals|ℝ 의 영집합]], "계단 (n)"은 [[step-function|계단함수와 그 적분]], "격자 (n)"은 [[covering-number-at-a-scale|눈금마다의 덮개 수]]의 번호이다.

**(1).** (i) $p_\theta$는 립시츠 상수가 $1$인 [[lipschitz-map|립시츠 사상]]이므로 연속이고, [[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (1)에 의해 $p_\theta(K)$는 콤팩트이다. [[hausdorff-measure-under-lipschitz-maps|립시츠 사상과 하우스도르프 측도]]의 (2)에 의해 $\dim_{\mathrm H} p_\theta(K) \le \dim_{\mathrm H} K$이고, [[hausdorff-dimension]]의 (3)의 (ii)에 의해 $\dim_{\mathrm H} p_\theta(K) \le 1$이다.

(ii) $\cos(\theta + \pi) = -\cos\theta$, $\sin(\theta + \pi) = -\sin\theta$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)) $p_{\theta + \pi} = -p_\theta$이다. $y$를 $-y$로 보내는 것은 거리를 보존하므로 [[hausdorff-measure-under-lipschitz-maps|립시츠 사상과 하우스도르프 측도]]의 (4)에 의해 두 집합의 차원은 같다.

**(2).** *두 점이 겹쳐 보이는 방향.* $v \in \mathbb{R}^2$이고 $\rho > 0$이라 하자. 계단함수 $g_{v,\rho} : \mathbb{R} \to \mathbb{R}$를 다음과 같이 정한다. $v = 0$이면 $g_{v,\rho} = \chi_{[0, \pi)}$이다. $v \ne 0$이면 복소수 $-v_2 + v_1 i$의 $[0, 2\pi)$ 안의 편각을 $\theta_0$이라 하고([[polar-form|편각과 극형식]]의 (1)), $\theta_0 < \pi$이면 $\varphi = \theta_0$, $\pi \le \theta_0$이면 $\varphi = \theta_0 - \pi$로 두며, $w = \dfrac{3\rho}{\lVert v \rVert}$로 두어
$$
g_{v,\rho} = \sum_{j=-1}^{1} \chi_{[\varphi + j\pi - w,\ \varphi + j\pi + w)}
$$
로 정한다. $g_{v,\rho}$는 $v$와 $\rho$만으로 정해지고 값은 $0$ 이상이다. 계단 (6)의 (iv)와 $\pi < 4$([[definition-of-pi|원주율]]의 (4))에 의해
$$
\int_{\mathbb{R}} g_{v,\rho} \le
\begin{cases}
4 & (v = 0), \\[2pt]
\dfrac{18\rho}{\lVert v \rVert} & (v \ne 0)
\end{cases}
$$
이다. 다음을 보인다.

(가) $\theta \in [0, \pi)$이고 $|p_\theta(v)| < \rho$이면 $g_{v,\rho}(\theta) \ge 1$이다.

$v = 0$이면 분명하다. $v \ne 0$이라 하자. [[polar-form|편각과 극형식]]의 (4)에 의해 $-v_2 = \lVert v \rVert \cos\theta_0$, $v_1 = \lVert v \rVert \sin\theta_0$이다. $\varphi$는 $\theta_0$이거나 $\theta_0 - \pi$이므로 $\varepsilon = 1$이나 $\varepsilon = -1$에 대하여 $-v_2 = \varepsilon \lVert v \rVert \cos\varphi$, $v_1 = \varepsilon \lVert v \rVert \sin\varphi$이고, [[trigonometric-addition-formulas|덧셈정리]]의 (2)에 의해
$$
\begin{aligned}
p_\theta(v) &= \varepsilon \lVert v \rVert (\sin\varphi \cos\theta \\
&\qquad - \cos\varphi \sin\theta) \\
&= -\varepsilon \lVert v \rVert \sin(\theta - \varphi)
\end{aligned}
$$
이다. $\theta, \varphi \in [0, \pi)$이므로 $-\pi < \theta - \varphi < \pi$이고, $j \in \{-1, 0, 1\}$가 있어 $z = \theta - \varphi - j\pi$는 $|z| \le \pi / 2 < 2$를 만족한다. $|\sin z| = |\sin(\theta - \varphi)|$이고, [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (4)의 (iv)와 $\sin(-z) = -\sin z$에 의해 $|z| \le 3|\sin z|$이다. 따라서
$$
|z| \le \frac{3|p_\theta(v)|}{\lVert v \rVert} < w
$$
이고, $\theta \in [\varphi + j\pi - w, \varphi + j\pi + w)$이므로 $g_{v,\rho}(\theta) \ge 1$이다.

*계단함수 $h_k$.* $\mu = \mu_{K,s}$를 [[frostman-lemma-for-compact-sets|프로스트만 보조정리]]의 (3)의 이진 질량, $c = 1/T_{K,s}$라 하자. 둘은 $K$와 $s$만으로 정해지고, $\mu$는 $K$ 위에 놓이며, 모든 $Q \in \mathcal{D}_k$에서 $\mu(Q) \le c\,2^{-ks}$이다. $0$ 이상인 정수 $k$에 대하여 $K$와 만나는 $\mathcal{D}_k$의 원소 전체의 집합을 $\mathcal{P}_k$라 하자. $K$는 유계이므로 $\mathcal{P}_k$는 유한집합이다(격자 (4)의 (ii)). $\mu(Q) > 0$인 $Q \in \mathcal{D}_k$는 모두 $\mathcal{P}_k$에 들므로 $\sum_{Q \in \mathcal{P}_k} \mu(Q) = 1$이다(질량 (4)의 (ii)). $Q \in \mathcal{D}_k$가 $m \in \mathbb{Z}^2$에 대한 $Q_{2^{-k}}(m)$일 때 $x_Q = 2^{-k} m \in Q$로 쓴다. $\rho_k = 4 \cdot 2^{-k}$으로 두고
$$
\begin{aligned}
h_k = 2^{kt} \sum_{Q \in \mathcal{P}_k} \sum_{Q' \in \mathcal{P}_k} &\mu(Q)\mu(Q') \\
&\cdot g_{x_Q - x_{Q'},\ \rho_k}
\end{aligned}
$$
로 정한다. $h_k$는 값이 $0$ 이상인 계단함수이고(계단 (5)) $K$, $s$, $t$, $k$만으로 정해진다.

*적분의 어림.* $Q = Q_{2^{-k}}(m) \in \mathcal{P}_k$를 고정하고
$$
S(Q) = \sum_{Q' \in \mathcal{P}_k} \mu(Q') \int_{\mathbb{R}} g_{x_Q - x_{Q'},\ \rho_k}
$$
를 어림한다. $Q' = Q$인 항은 $4\mu(Q) \le 4c\,2^{-ks}$ 이하이다. $Q' = Q_{2^{-k}}(m') \ne Q$이면 $N(Q') = \max\{|m'_1 - m_1|, |m'_2 - m_2|\}$는 자연수이고 $\lVert x_Q - x_{Q'} \rVert \ge 2^{-k} N(Q')$이므로
$$
\int_{\mathbb{R}} g_{x_Q - x_{Q'},\ \rho_k} \le \frac{18 \cdot 4 \cdot 2^{-k}}{2^{-k} N(Q')} = \frac{72}{N(Q')}
$$
이다.

$0 \le j < k$인 정수 $j$에 대하여 $2^j \le N(Q') < 2^{j+1}$인 $Q'$을 보자. $i = 1, 2$에서 $|m'_i - m_i| < 2^{j+1}$이므로 두 수 $m'_i / 2^j$, $m_i / 2^j$의 차는 $2$보다 작고, 두 수의 바닥의 차는 많아야 $2$이다. 그러므로 $\lfloor m'_i / 2^j \rfloor$는 많아야 $5$가지이다. $Q'$은 $l = (\lfloor m'_1 / 2^j \rfloor, \lfloor m'_2 / 2^j \rfloor)$에 대한 수준 $k - j$의 정육면체 $Q_{2^{j-k}}(l)$에 포함되므로, 이런 $Q'$은 모두 $\mathcal{D}_{k-j}$의 원소 $25$개 이하에 나뉘어 들어간다. 질량 (4)의 (i)에 의해 이런 $Q'$의 질량의 합은 $25c\,2^{-(k-j)s}$ 이하이다. 한편 $N(Q') \ge 2^k$인 $Q'$의 질량의 합은 $1$ 이하이다. $Q$가 아닌 $Q'$은 $N(Q') \ge 2^k$이거나 어떤 $j$에서 $2^j \le N(Q') < 2^{j+1}$이므로
$$
\begin{aligned}
S(Q) &\le 4c\,2^{-ks} \\
&\quad + \sum_{j=0}^{k-1} \frac{72}{2^j} \cdot 25c\,2^{-(k-j)s} \\
&\quad + \frac{72}{2^k}
\end{aligned}
$$
이다. 가운데 합은 $1800c\,2^{-ks} \sum_{j=0}^{k-1} 2^{-j(1-s)}$이고, $s < 1$이므로 $\sum_{j=0}^{k-1} 2^{-j(1-s)} \le \dfrac{1}{1 - 2^{s-1}}$이다([[geometric-series|등비급수]]의 1). 또 $2^{-k} \le 2^{-ks}$이다. 따라서
$$
C = 4c + \frac{1800c}{1 - 2^{s-1}} + 72
$$
로 두면 $S(Q) \le C\,2^{-ks}$이다. $\sum_{Q \in \mathcal{P}_k} \mu(Q) = 1$이므로 계단 (6)의 (i)에 의해
$$
\begin{aligned}
\int_{\mathbb{R}} h_k &= 2^{kt} \sum_{Q \in \mathcal{P}_k} \mu(Q) S(Q) \\
&\le C\,2^{-k(s-t)}
\end{aligned}
$$
이다. $t < s$이므로 $k = 0, 1, 2, \dots$에 걸친 $\int_{\mathbb{R}} h_k$의 합은 $\dfrac{C}{1 - 2^{t-s}}$ 이하인 실수이다([[geometric-series|등비급수]]의 2).

*예외인 방향.* $n$번째 항이 $h_{n-1}$인 계단함수의 열은 영집합 (6)의 가정을 만족한다. $k = 0, 1, 2, \dots$에 걸친 $h_k(\theta)$의 합이 $\infty$인 실수 $\theta$ 전체의 집합을 $Z_{K,s,t}$라 하자. 영집합 (6)의 (i)에 의해 $Z_{K,s,t}$는 영집합이고 그 열의 표준 영 덮개열을 영 덮개열로 갖는다. 표준 영 덮개열은 함수 $h_k$들만으로 정해지므로 $K$, $s$, $t$만으로 정해진다.

*나머지 방향.* $\theta \in [0, \pi)$이고 $\theta \notin Z_{K,s,t}$라 하자. $0$ 이상인 정수 $k_0$에 대하여 $B_{k_0} = \sum_{k=k_0}^{\infty} h_k(\theta)$로 두면 이것은 실수이고, $k_0$을 크게 하면 $0$으로 간다. 또 $Q \in \mathcal{P}_k$에서 $g_{0,\rho_k}(\theta) = 1$이고 $\mu(Q) > 0$인 $Q$가 있으므로 $h_k(\theta) > 0$이고, $B_{k_0} > 0$이다.

이 증명에서만, 정수 $a$와 $0$ 이상인 정수 $k$에 대한 구간 $[a 2^{-k}, (a + 1) 2^{-k})$을 수준 $k$의 이진 구간이라 하자. 실수 $y$가 드는 수준 $k$의 이진 구간은 $a = \lfloor 2^k y \rfloor$인 것 하나이다. 다음을 보인다.

(나) $\mathcal{J}$가 수준이 모두 $k_0$ 이상인 이진 구간의 유한집합이고 $p_\theta(K) \subseteq \bigcup \mathcal{J}$이면, $J$의 수준을 $k(J)$로 쓸 때 $\sum_{J \in \mathcal{J}} 2^{-k(J)t} \ge \dfrac{1}{3B_{k_0}}$이다.

$J \in \mathcal{J}$이고 $k = k(J)$일 때, $p_\theta(x) \in J$인 $x \in Q \cap K$가 있는 $Q \in \mathcal{P}_k$ 전체의 집합을 $\mathcal{S}_J$라 하고 $m_J = \sum_{Q \in \mathcal{S}_J} \mu(Q)$로 두자. $x \in K$이면 $p_\theta(x)$는 어떤 $J \in \mathcal{J}$에 들고, $x$가 드는 $\mathcal{D}_{k(J)}$의 원소는 $\mathcal{S}_J$에 든다. 곧 모든 $\mathcal{S}_J$를 모은 유한집합은 $K$를 덮는다. $\mu$가 $K$ 위에 놓이므로 질량 (4)의 (iii)에 의해 $1 \le \sum_{J \in \mathcal{J}} m_J$이고, [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 4에 의해
$$
\begin{aligned}
1 &\le \Bigl( \sum_{J \in \mathcal{J}} m_J \Bigr)^2 \\
&\le \Bigl( \sum_{J \in \mathcal{J}} 2^{-k(J)t} \Bigr) \\
&\qquad \cdot \Bigl( \sum_{J \in \mathcal{J}} 2^{k(J)t} m_J^2 \Bigr)
\end{aligned}
$$
이다.

수준이 $k$인 $J \in \mathcal{J}$만 보자. $m_J^2$은 $Q, Q' \in \mathcal{S}_J$인 짝 $(Q, Q')$에 걸친 $\mu(Q)\mu(Q')$의 합이다. $Q, Q' \in \mathcal{S}_J$이면 $p_\theta(x), p_\theta(x') \in J$인 $x \in Q$, $x' \in Q'$이 있다. $\lVert x - x_Q \rVert$와 $\lVert x' - x_{Q'} \rVert$는 $\sqrt{2} \cdot 2^{-k}$ 이하이므로
$$
\begin{aligned}
&|p_\theta(x_Q - x_{Q'})| \\
&\quad \le |p_\theta(x) - p_\theta(x')| + 2\sqrt{2} \cdot 2^{-k} \\
&\quad < (1 + 2\sqrt{2})\,2^{-k} < \rho_k
\end{aligned}
$$
이고, (가)에 의해 $g_{x_Q - x_{Q'},\,\rho_k}(\theta) \ge 1$이다. 또 $Q$를 고정하면 $Q \in \mathcal{S}_J$인 수준 $k$의 $J$는 많아야 $3$개이다. $x, y \in Q$이면 $|2^k p_\theta(x) - 2^k p_\theta(y)| \le \sqrt{2} < 2$라 두 수의 바닥의 차가 많아야 $2$이기 때문이다. 따라서 짝 $(Q, Q')$ 하나는 많아야 세 $J$에서 세어지고
$$
\begin{aligned}
&\sum_{\substack{J \in \mathcal{J} \\ k(J) = k}} 2^{kt} m_J^2 \\
&\quad \le 3 \cdot 2^{kt} \sum_{Q \in \mathcal{P}_k} \sum_{Q' \in \mathcal{P}_k} \mu(Q)\mu(Q') \\
&\qquad\qquad \cdot g_{x_Q - x_{Q'},\,\rho_k}(\theta) \\
&\quad = 3h_k(\theta)
\end{aligned}
$$
이다. $k_0$ 이상인 $k$에 걸쳐 더하면 $\sum_{J \in \mathcal{J}} 2^{k(J)t} m_J^2 \le 3B_{k_0}$이고, (나)를 얻는다.

이제 $\delta = 2^{-k_0}$이라 하고 $V_1, \dots, V_N$을 $p_\theta(K)$의 [[hausdorff-measure-of-compact-sets|열린 유한 δ-덮개]]라 하자. 공집합인 것을 뺀다. $V_i$는 $\mathbb{R}$의 공집합이 아닌 열린집합이므로 지름이 양수이다. $\operatorname{diam} V_i \le 2^{-k}$이고 $k \ge k_0$인 정수 $k$ 가운데 가장 큰 것을 $k_i$라 하자. $\operatorname{diam} V_i \le 2^{-k_0}$이고 $2^{-k}$은 $0$으로 수렴하므로([[geometric-sequence-limit|등비수열의 극한]]의 1) [[well-ordering-principle|정렬 원리]]에 의해 $k_i$가 있고, $2^{-k_i} < 2 \operatorname{diam} V_i$이다. $y, y' \in V_i$이면 $|2^{k_i} y - 2^{k_i} y'| \le 1$이라 두 수의 바닥의 차가 많아야 $1$이므로, $V_i$와 만나는 수준 $k_i$의 이진 구간은 많아야 $2$개이다. 이것들을 모든 $i$에 걸쳐 모은 집합을 $\mathcal{J}$라 하면 $p_\theta(K) \subseteq \bigcup \mathcal{J}$이고, (나)에 의해
$$
\begin{aligned}
\frac{1}{3B_{k_0}} &\le \sum_{J \in \mathcal{J}} 2^{-k(J)t} \\
&\le \sum_{i=1}^{N} 2 \cdot 2^{-k_i t} \\
&\le 2^{1+t} \sum_{i=1}^{N} (\operatorname{diam} V_i)^t
\end{aligned}
$$
이다. 덮개가 임의이므로 [[hausdorff-measure-of-compact-sets|콤팩트 집합의 하우스도르프 측도에 관한 정리]]의 (2)의 (ii)에 의해
$$
\mathscr{H}^t(p_\theta(K)) \ge \frac{1}{3 \cdot 2^{1+t} B_{k_0}}
$$
이다. $k_0$은 $0$ 이상인 아무 정수이고 $B_{k_0}$은 $0$으로 가는 양수이므로 $\mathscr{H}^t(p_\theta(K)) = \infty$이다.

**(3).** $D = \min\{1, \dim_{\mathrm H} K\}$로 두자. $D = 0$이면 $\dim_{\mathrm H} p_\theta(K) < 0$인 $\theta$는 없으므로 $Z_K = \emptyset$이고, 모든 항이 $0$인 두 실수열의 쌍이 $Z_K$의 영 덮개열이다. $D = 0$인 것은 정확히 $\dim_{\mathrm H} K = 0$일 때이다.

$D > 0$이라 하자. 자연수 $j$마다
$$
t_j = \frac{j}{j + 2}\,D, \quad s_j = \frac{j + 1}{j + 2}\,D
$$
로 두면 $0 < t_j < s_j < D \le 1$이다. $s_j < \dim_{\mathrm H} K$이므로 [[hausdorff-dimension]]의 (1)에 의해 $\mathscr{H}^{s_j}(K) = \infty$이고, (2)를 $s_j$, $t_j$에 쓸 수 있다. $j$번째 항이 $Z_{K,s_j,t_j}$인 집합열과 (2)의 영 덮개열들은 $K$만으로 식으로 정해진다. 영집합 (4)에 의해 이 집합들의 합집합 $Z$는 영집합이고, 그 번호의 식으로 정해지는 영 덮개열을 갖는다.

$\theta \in [0, \pi)$이고 $\theta \notin Z$이면 모든 자연수 $j$에서 $\mathscr{H}^{t_j}(p_\theta(K)) = \infty$이므로 [[hausdorff-dimension]]의 (2)의 (iii)에 의해 $\dim_{\mathrm H} p_\theta(K) \ge t_j$이다. $t_j$는 $D$로 수렴하므로 $\dim_{\mathrm H} p_\theta(K) \ge D$이고 $\theta \notin Z_K$이다. 곧 $Z_K \subseteq Z$이고, 영집합 (2)에 의해 $Z$의 영 덮개열은 $Z_K$의 영 덮개열이다. $\theta \in [0, \pi)$이고 $\theta \notin Z_K$이면 $\dim_{\mathrm H} p_\theta(K) \ge D$이고, (1)의 (i)과 합치면 등식이다.
:::

## 예시와 반례

:::example[선분]
$a, b \in \mathbb{R}^2$가 서로 다른 점이고 $K$가 둘을 잇는 선분이라 합시다. $p_\theta(K)$는 $p_\theta(a)$와 $p_\theta(b)$를 끝점으로 하는 구간이거나 점 하나입니다. 점 하나인 것은 $p_\theta(b - a) = 0$일 때이고, 그런 $\theta$는 $[0, \pi)$에 하나뿐입니다. 그 방향에서 차원은 $0$이고 다른 모든 방향에서 $1$이므로 $Z_K$는 원소가 하나입니다. 예외인 방향이 실제로 있을 수 있습니다.
:::

:::counterexample[차원이 1 보다 큰 집합의 예외인 방향]
$C$가 칸토어의 삼분 집합이고 $K = \{(x, y) : x \in C,\ y \in C\}$라 합시다. [[hausdorff-measure-of-the-cantor-set|칸토어의 삼분 집합의 측도]]의 (3)에 의해 $\dim_{\mathrm H} C = \frac{\ln 2}{\ln 3}$이고, [[hausdorff-dimension-of-products|곱의 하우스도르프 차원]]의 (4)와 (1)의 (ii)에 의해 $\dim_{\mathrm H} K \ge \frac{2\ln 2}{\ln 3} > 1$입니다. 그런데 $p_0(K) = C$의 차원은 $1$보다 작습니다. $\theta = \frac{\pi}{2}$에서도 그렇습니다. $K$의 차원이 $1$보다 커도 모든 방향에서 사영의 차원이 $1$인 것은 아닙니다.
:::

:::example[점 하나와 정사각형]
$K$가 점 하나이면 모든 사영이 점 하나이고 양쪽이 $0$입니다. $K$가 변의 길이가 양수인 정사각형이면 모든 방향에서 사영이 길이가 양수인 구간이므로 차원이 $1$이고, $Z_K = \emptyset$입니다.
:::

## 확인 질문

:::check[$\dim_{\mathrm H} K > 1$일 때에도 증명에서 $s < 1$인 $s$만 쓴 것은 손해인가?]
차원만 보면 손해가 아닙니다. 사영의 차원은 $1$을 넘지 못하므로 $1$보다 작은 $t$에서 하한을 얻으면 충분하고, $\dim_{\mathrm H} K > 1$이면 $1$보다 작은 모든 $s$에서 $\mathscr{H}^s(K) = \infty$입니다. $s < 1$은 $\sum_j 2^{-j(1-s)}$을 $k$에 상관없는 수로 누를 때 쓰입니다.
:::

:::check[두 점 $x \ne x'$의 사영의 거리가 $\rho$보다 작은 방향의 집합을 구간 몇 개로 덮고 길이의 합을 어림하라.]
(2)의 증명의 (가)에 의해, $[0, \pi)$에 드는 그런 방향의 집합은 길이가 $\frac{6\rho}{\lVert x - x' \rVert}$인 구간 세 개로 덮이므로 합은 $\frac{18\rho}{\lVert x - x' \rVert}$입니다. 두 점이 멀수록 작습니다. 거리가 $\rho$보다 작은 두 점에서는 모든 방향이 이 집합에 듭니다.
:::

:::check[$K$가 유한집합이면 (3)은 무엇을 말하는가?]
$\dim_{\mathrm H} K = 0$이므로 모든 방향에서 사영의 차원이 $0$이라는 말입니다. 서로 다른 두 점의 사영이 같아지는 방향은 있을 수 있지만, 차원에는 영향이 없습니다.
:::
