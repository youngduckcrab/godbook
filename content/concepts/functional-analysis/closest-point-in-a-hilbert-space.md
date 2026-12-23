---
title: 힐베르트 공간의 가장 가까운 점
title_en: Closest Points in a Hilbert Space
aliases: [힐베르트 사영 정리, 볼록집합으로의 사영, 가장 가까운 점의 존재, closest vector property, projection lemma, nearest point in a closed convex set]
kind: theorem
field: functional-analysis
msc: ["46C05", "41A65", "03E25"]
level: undergrad
summary: 힐베르트 공간의 공집합이 아닌 닫힌 볼록집합에는 주어진 점에 가장 가까운 점이 정확히 하나 있다. 하한에 가까운 점들의 집합이 감소하고 그 지름이 0으로 간다는 것으로 증명하고, 가장 가까운 점을 내적의 부호로 판정하는 법과 사영이 거리를 늘리지 않는다는 것을 보인다.
requires: [normed-space, hilbert-space, convex-set, vector-space, distance-to-a-set, diameter, interior-and-closure, closed-set, cantor-complete-metric-space, cantor-intersection-theorem, norm-in-inner-product-space, norm-in-complex-inner-product-space, inner-product-space, complex-inner-product-space, cauchy-schwarz-inequality, complex-cauchy-schwarz-inequality, lipschitz-map, sequence-in-a-space, projection-onto-a-closed-convex-set, lp-space-on-a-set, absolutely-summable-scalar-function]
proof: full
sources:
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "2절 Hilbert Spaces, 2.0.3 Lemma, 2.0.4 Theorem 과 증명 (pp.5–6)"
    checked: original
    note: "2.0.3 이 (1)이고 출처는 증명을 다른 책으로 미룬다. 2.0.4 가 (2)에서 V 가 힐베르트 공간이고 K 가 닫힌집합인 경우이다. 출처의 증명은 볼록집합과 반지름이 r + 1/n 인 닫힌 공의 교집합의 감소열에 완비성을 쓰고, 이 항목은 거리의 제곱이 D² + 1/n 보다 작은 점의 집합의 감소열에 쓴다."
  - ref: arcozzi-functional-analysis
    loc: "2.1.3 Projections onto subspaces, Lemma 2.3 과 증명 (pp.41–42)"
    checked: original
    note: "출처는 닫힌 부분공간에서만 진술하고, 거리가 하한으로 가는 수열을 하나 잡아 평행사변형 법칙으로 코시 수열임을 보인다. (1)의 계산이 그 계산과 같고, 이 항목의 증명은 수열을 잡지 않는다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/InnerProductSpace/Projection/Minimal.lean, exists_norm_eq_iInf_of_complete_convex :37, norm_eq_iInf_iff_real_inner_le_zero :142"
    checked: original
    note: "첫째는 실내적공간의 공집합이 아니고 완비인 볼록집합에서 거리의 하한을 주는 점이 있다는 정리로, 공간 전체의 완비를 가정하지 않는다. (2)의 가정이 이것과 같은 꼴이다. 형식 증명은 하한으로 가는 수열을 선택함수로 잡는다. 둘째가 (3)의 판정이고, 볼록집합의 두 점을 잇는 선분 위의 점과 비교하는 것이 이 항목의 증명과 같다."
  - ref: habring-convex-optimization
    loc: "4 projected subgradient descent, Theorem 4.1 과 증명 pp.38–39, Lemma 4.2 와 증명 pp.39–40, Proposition 4.3 과 증명 p.40"
    checked: original
    note: "Theorem 4.1 은 내적공간의 공집합이 아닌 닫힌 볼록집합에서 가장 가까운 점이 하나 있다는 진술이다. 증명은 거리가 하한으로 가는 수열이 유계라는 데에서 수렴하는 부분수열을 얻는다. (2)는 완비성만 쓰고 부분수열을 쓰지 않는다. 출처의 그다음 두 진술은 (3)의 판정의 한 방향과 (4)의 립시츠 부등식을 실내적의 경우에 진술한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$와 $\mathbb{K}$ 위의 내적공간은 [[normed-space|노름공간]]의 것이고, 힐베르트 공간은 [[hilbert-space|힐베르트 공간]]의 것이다. 점과 집합 사이의 거리 $\operatorname{dist}(x, K)$는 [[distance-to-a-set|점과 집합 사이의 거리]], 칸토어 완비는 [[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 것이다. 볼록집합은 [[convex-set|볼록집합]]의 것이고, $\mathbb{K} = \mathbb{C}$이면 스칼라를 실수로 읽은 벡터공간의 볼록집합이라는 뜻이다. $\alpha \in \mathbb{K}$의 실수부 $\operatorname{Re} \alpha$는 $\mathbb{K} = \mathbb{R}$이면 $\alpha$ 자신이다.

$V$는 $\mathbb{K}$ 위의 내적공간, $K$는 $V$의 공집합이 아닌 볼록집합, $x, x' \in V$라 하자.

1. (하한에 가까운 두 점) $\varepsilon > 0$이 실수이고 $y, z \in K$가
   $$
   \begin{aligned}
   \lVert x - y \rVert^2 &< \operatorname{dist}(x, K)^2 + \varepsilon, \\
   \lVert x - z \rVert^2 &< \operatorname{dist}(x, K)^2 + \varepsilon
   \end{aligned}
   $$
   을 만족하면 $\lVert y - z \rVert^2 < 4\varepsilon$이다.
2. (가장 가까운 점) $K$가 칸토어 완비라 하자. $V$가 힐베르트 공간이고 $K$가 닫힌집합이면 이 가정이 성립한다. 이때 모든 $y \in K$에서 $\lVert x - w \rVert \le \lVert x - y \rVert$인 $w \in K$가 정확히 하나 있다. 이 점을 $\operatorname{near}_K(x)$로 쓰고 $K$에서 $x$에 **가장 가까운 점**이라 한다. $\lVert x - \operatorname{near}_K(x) \rVert = \operatorname{dist}(x, K)$이다. 또 $y \in K$이고 $\lVert x - y \rVert^2 < \operatorname{dist}(x, K)^2 + \varepsilon$이면 $\lVert y - \operatorname{near}_K(x) \rVert^2 < 4\varepsilon$이다.
3. (내적으로 하는 판정) $w \in K$라 하자. $K$가 칸토어 완비가 아니어도 다음 둘은 서로 같은 말이다.
   - (a) 모든 $y \in K$에서 $\lVert x - w \rVert \le \lVert x - y \rVert$이다.
   - (b) 모든 $y \in K$에서 $\operatorname{Re} \langle x - w, y - w \rangle \le 0$이다.

   이때 모든 $y \in K$에서 $\lVert x - w \rVert^2 + \lVert y - w \rVert^2 \le \lVert x - y \rVert^2$이다.
4. (거리를 늘리지 않는다) $K$가 칸토어 완비이고 $w = \operatorname{near}_K(x)$, $w' = \operatorname{near}_K(x')$이면
   $$
   \lVert w - w' \rVert^2 \le \operatorname{Re} \langle x - x', w - w' \rangle
   $$
   이고 $\lVert w - w' \rVert \le \lVert x - x' \rVert$이다. 따라서 $x$를 $\operatorname{near}_K(x)$로 보내는 사상 $V \to V$는 $1$-립시츠이고 연속이다. $\operatorname{near}_K(x) = x$인 것은 정확히 $x \in K$일 때이다.
5. ($\mathbb{R}^n$과의 일치) $n$이 자연수이고 $V$가 표준내적을 준 $\mathbb{R}^n$이며 $K$가 닫힌집합이면, (2)의 $\operatorname{near}_K(x)$는 [[projection-onto-a-closed-convex-set|닫힌 볼록집합으로의 사영]]의 $\operatorname{near}_K(x)$와 같은 점이다.
:::

:::english
The convention on scalars $\mathbb{K}$ and inner product spaces over $\mathbb{K}$ are as in the entry on normed spaces, and Hilbert spaces are as in the entry on Hilbert spaces. The distance $\operatorname{dist}(x, K)$ from a point to a set is as in the entry on that distance, and Cantor completeness is as in the entry on Cantor complete metric spaces. Convex sets are as in the entry on convex sets; when $\mathbb{K} = \mathbb{C}$ this means convex in the vector space with scalars restricted to the real numbers. The real part $\operatorname{Re} \alpha$ of $\alpha \in \mathbb{K}$ is $\alpha$ itself when $\mathbb{K} = \mathbb{R}$.

Let $V$ be an inner product space over $\mathbb{K}$, let $K$ be a nonempty convex subset of $V$, and let $x, x' \in V$.

1. (Two points close to the infimum) If $\varepsilon > 0$ is a real number and $y, z \in K$ satisfy
   $$
   \begin{aligned}
   \lVert x - y \rVert^2 &< \operatorname{dist}(x, K)^2 + \varepsilon, \\
   \lVert x - z \rVert^2 &< \operatorname{dist}(x, K)^2 + \varepsilon,
   \end{aligned}
   $$
   then $\lVert y - z \rVert^2 < 4\varepsilon$.
2. (The closest point) Let $K$ be Cantor complete. This holds if $V$ is a Hilbert space and $K$ is closed. Then there is exactly one $w \in K$ with $\lVert x - w \rVert \le \lVert x - y \rVert$ for all $y \in K$. We write it $\operatorname{near}_K(x)$ and call it the **closest point** to $x$ in $K$. We have $\lVert x - \operatorname{near}_K(x) \rVert = \operatorname{dist}(x, K)$. Moreover, if $y \in K$ and $\lVert x - y \rVert^2 < \operatorname{dist}(x, K)^2 + \varepsilon$, then $\lVert y - \operatorname{near}_K(x) \rVert^2 < 4\varepsilon$.
3. (Criterion by inner products) Let $w \in K$. Even if $K$ is not Cantor complete, the following are equivalent.
   - (a) $\lVert x - w \rVert \le \lVert x - y \rVert$ for all $y \in K$.
   - (b) $\operatorname{Re} \langle x - w, y - w \rangle \le 0$ for all $y \in K$.

   In this case $\lVert x - w \rVert^2 + \lVert y - w \rVert^2 \le \lVert x - y \rVert^2$ for all $y \in K$.
4. (Distances do not increase) If $K$ is Cantor complete, $w = \operatorname{near}_K(x)$ and $w' = \operatorname{near}_K(x')$, then
   $$
   \lVert w - w' \rVert^2 \le \operatorname{Re} \langle x - x', w - w' \rangle
   $$
   and $\lVert w - w' \rVert \le \lVert x - x' \rVert$. Hence the map $V \to V$ sending $x$ to $\operatorname{near}_K(x)$ is $1$-Lipschitz and continuous. We have $\operatorname{near}_K(x) = x$ exactly when $x \in K$.
5. (Agreement in $\mathbb{R}^n$) If $n$ is a natural number, $V$ is $\mathbb{R}^n$ with the standard inner product, and $K$ is closed, then $\operatorname{near}_K(x)$ of (2) is the same point as $\operatorname{near}_K(x)$ in the entry on projection onto a closed convex set.
:::

## 직관

유한차원에서는 가장 가까운 점을 콤팩트성으로 찾았습니다. 무한차원에서는 닫힌 공이 콤팩트가 아니므로 그 길이 막힙니다. 대신 평행사변형 법칙이 일을 합니다.

볼록집합 $K$의 두 점 $y$, $z$가 모두 $x$에서 거의 최소의 거리에 있다고 합시다. 둘의 중점도 $K$에 있으므로 $x$에 그보다 더 가까울 수 없습니다. 그런데 $y$와 $z$가 서로 멀다면 중점은 $x$ 쪽으로 눈에 띄게 다가갑니다. 원의 현의 중점이 원 안으로 들어오는 것과 같습니다. 그래서 $y$와 $z$는 가까울 수밖에 없습니다. (1)이 이것을 수로 적은 것입니다.

그러면 하한에 가까운 점들의 집합은 기준을 조일수록 작아지는 감소열이고 지름이 $0$으로 갑니다. 칸토어 완비가 바로 그런 열에 남는 점이 있다고 말해 줍니다. 점을 하나씩 골라 수열을 만들 필요가 없습니다.

(3)은 가장 가까운 점을 각도로 알아봅니다. $w$에서 $x$를 바라보는 방향과 $K$의 점을 바라보는 방향이 늘 직각이거나 둔각이면 $w$가 가장 가까운 점입니다.

## 증명

:::idea
(1)은 $x - y$와 $x - z$에 평행사변형 법칙을 쓰고 중점이 $K$에 든다는 것을 쓴다. (2)는 $\lVert x - y \rVert^2 < \operatorname{dist}(x, K)^2 + 1/n$인 $y \in K$ 전체의 집합의 감소열에 칸토어 완비를 쓴다. (3)은 $w$와 $y$를 잇는 선분 위의 점과 비교한다. (4)는 (3)의 부등식 두 개를 더한다.
:::

:::hint
$y - z = (x - z) - (x - y)$이고 $(x - y) + (x - z) = 2\bigl(x - \frac{1}{2}(y + z)\bigr)$이다.
:::

:::hint
$A_n = \{y \in K : \lVert x - y \rVert^2 < \operatorname{dist}(x, K)^2 + \frac{1}{n}\}$으로 두고 (1)로 지름을 어림하라. $A_n$이 닫힌집합일 필요는 없다.
:::

:::hint
(3)에서 $0 < t \le 1$이고 $y_t = w + t(y - w)$일 때 $\lVert x - y_t \rVert^2 - \lVert x - w \rVert^2$을 전개하고 $t$로 나누어 보라.
:::

:::proof
$D = \operatorname{dist}(x, K)$로 쓴다. 모든 $y \in K$에서 $D \le \lVert x - y \rVert$이다([[distance-to-a-set|점과 집합 사이의 거리]]의 (1)). 합과 차의 노름의 식과 평행사변형 법칙은 $\mathbb{K} = \mathbb{R}$이면 [[norm-in-inner-product-space|내적공간의 노름]], $\mathbb{K} = \mathbb{C}$이면 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]]의 (5)와 (7)이다. 어느 쪽이든
$$
\begin{aligned}
&\lVert u - v \rVert^2 \\
&\quad = \lVert u \rVert^2 - 2 \operatorname{Re} \langle u, v \rangle + \lVert v \rVert^2
\end{aligned}
$$
이다. 실수배는 $\operatorname{Re}$ 밖으로 나온다.

**(1).** $m = \frac{1}{2}(y + z)$는 $K$가 볼록이므로 $K$에 든다. 평행사변형 법칙을 $x - y$와 $x - z$에 쓰면
$$
\begin{aligned}
\lVert y - z \rVert^2 = {}&2\lVert x - y \rVert^2 + 2\lVert x - z \rVert^2 \\
&- 4\lVert x - m \rVert^2
\end{aligned}
$$
이다. $D \le \lVert x - m \rVert$이므로 오른쪽은 $4(D^2 + \varepsilon) - 4D^2 = 4\varepsilon$보다 작다.

**(2).** $V$가 힐베르트 공간이고 $K$가 닫힌집합이면 [[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 (5)의 (i)에 의해 $K$는 칸토어 완비이다.

*존재.* 자연수 $n$마다
$$
A_n = \{y \in K : \lVert x - y \rVert^2 < D^2 + \tfrac{1}{n}\}
$$
로 두자. $D < \sqrt{D^2 + 1/n}$이므로 점과 집합 사이의 거리의 (2)에 의해 $\lVert x - y \rVert < \sqrt{D^2 + 1/n}$인 $y \in K$가 있고, 따라서 $A_n \ne \emptyset$이다. $A_{n+1} \subseteq A_n$은 분명하다. $y, z \in A_n$이면 (1)에 의해 $\lVert y - z \rVert < 2/\sqrt{n}$이므로 $A_n$은 유계이고 [[diameter|지름]]의 (2)의 (iii)에 의해 $\operatorname{diam} A_n \le 2/\sqrt{n}$이다. 오른쪽은 $n$을 크게 잡으면 얼마든지 작아진다.

거리공간 $K$에 칸토어 완비인 거리공간의 (1)의 (i)을 쓰면, 거리공간 $K$에서 잡은 모든 $A_n$의 폐포에 드는 점 $w \in K$가 있다. $n$을 고정하자. $\delta > 0$이면 $\lVert w - y \rVert < \delta$인 $y \in A_n$이 있고, 이때 $\lVert x - w \rVert \le \lVert x - y \rVert + \delta < \sqrt{D^2 + 1/n} + \delta$이다. $\delta$는 임의의 양수이므로 $\lVert x - w \rVert^2 \le D^2 + 1/n$이다. 이것이 모든 $n$에서 성립하므로 $\lVert x - w \rVert \le D$이다. $w \in K$이므로 $\lVert x - w \rVert = D$이고, $w$는 구하는 점이다.

*유일성과 어림.* $w'$도 그런 점이면 $w'$에서도 거리는 $K$의 모든 점까지의 거리 이하이므로 $\lVert x - w' \rVert = D$이다. $w$와 $w'$은 모든 $\varepsilon > 0$에서 (1)의 가정을 만족하므로 $\lVert w - w' \rVert^2 < 4\varepsilon$이고, 따라서 $w' = w$이다. 마지막 문장은 (1)에서 $z = w$로 둔 것이다.

**(3).** $y \in K$라 하고 $u = x - w$, $v = y - w$로 두면 $x - y = u - v$이다.

(b)를 가정하면 위의 식에서
$$
\begin{aligned}
&\lVert x - y \rVert^2 \\
&\quad = \lVert u \rVert^2 - 2 \operatorname{Re} \langle u, v \rangle + \lVert v \rVert^2 \\
&\quad \ge \lVert u \rVert^2 + \lVert v \rVert^2
\end{aligned}
$$
이다. 이것이 마지막 문장의 부등식이고, 여기서 (a)가 나온다.

(a)를 가정하자. $0 < t \le 1$이면 $y_t = w + tv = (1 - t)w + ty$는 $K$에 든다. $x - y_t = u - tv$이므로
$$
\begin{aligned}
0 &\le \lVert u - tv \rVert^2 - \lVert u \rVert^2 \\
&= -2t \operatorname{Re} \langle u, v \rangle + t^2 \lVert v \rVert^2
\end{aligned}
$$
이다. $t$로 나누면 $2 \operatorname{Re} \langle u, v \rangle \le t \lVert v \rVert^2$이고, 이것이 $0 < t \le 1$인 모든 실수 $t$에서 성립하므로 $\operatorname{Re} \langle u, v \rangle \le 0$이다.

**(4).** (3)을 $w$와 $y = w'$에, 그리고 $w'$과 $y = w$에 쓰면
$$
\begin{aligned}
\operatorname{Re} \langle x - w, w' - w \rangle &\le 0, \\
\operatorname{Re} \langle w' - x', w' - w \rangle &\le 0
\end{aligned}
$$
이다. 둘째는 $\operatorname{Re} \langle x' - w', w - w' \rangle \le 0$의 두 자리의 부호를 함께 바꾼 것이다. 두 부등식을 더하면
$$
\operatorname{Re} \langle (x - x') + (w' - w), w' - w \rangle \le 0
$$
이고, 이것은 $\lVert w' - w \rVert^2 \le \operatorname{Re} \langle x - x', w - w' \rangle$이라는 뜻이다. 오른쪽은 코시–슈바르츠 부등식([[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2), [[complex-cauchy-schwarz-inequality|복소 내적공간의 코시–슈바르츠 부등식]]의 (2))에 의해 $\lVert x - x' \rVert\, \lVert w - w' \rVert$ 이하이다. $w = w'$이면 둘째 부등식은 분명하고, $w \ne w'$이면 $\lVert w - w' \rVert$로 나눈다. 립시츠 사상은 [[lipschitz-map|거리공간 사이의 립시츠 사상]]의 (3)에 의해 연속이다.

$x \in K$이면 $w = x$에서 거리가 $0$이므로 $\operatorname{near}_K(x) = x$이다. 거꾸로 $\operatorname{near}_K(x) = x$이면 $x \in K$이다.

**(5).** $\mathbb{R}^n$은 힐베르트 공간의 (3)에 의해 힐베르트 공간이다. 두 점은 "$K$의 원소이고 $K$의 모든 점보다 $x$에서 멀지 않다"는 같은 조건으로 정해지고, 그런 점은 하나뿐이다.
:::

## 예시와 반례

:::example[닫힌 단위공으로의 사영]
$V$가 내적공간이고 $K = \{y \in V : \lVert y \rVert \le 1\}$이라 합시다. $\lVert x \rVert > 1$이면 $w = \lVert x \rVert^{-1} x$가 가장 가까운 점입니다. $x - w = (\lVert x \rVert - 1)w$이므로 $y \in K$에서
$$
\begin{aligned}
&\operatorname{Re} \langle x - w, y - w \rangle \\
&\quad = (\lVert x \rVert - 1)\bigl(\operatorname{Re} \langle w, y \rangle - 1\bigr) \le 0
\end{aligned}
$$
이기 때문입니다. 마지막 부등식은 코시–슈바르츠 부등식입니다. 판정 (3)은 완비를 요구하지 않으므로 이 계산은 힐베르트 공간이 아닌 $V$에서도 맞습니다.
:::

:::example[음이 아닌 함수로의 사영]
$I$가 집합이고 $\mathbb{K} = \mathbb{R}$일 때, [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]] $\ell^2(I)$에서 모든 값이 $0$ 이상인 함수 전체의 집합을 $K$라 합시다. $K$는 볼록이고, $x$에 가장 가까운 점은 음수인 값을 $0$으로 바꾼 함수 $w(i) = \max\{x(i), 0\}$입니다. $|w(i)| \le |x(i)|$이므로 $w \in \ell^2(I)$입니다. $x(i) \ge 0$이면 $x(i) - w(i) = 0$이고, $x(i) < 0$이면 $w(i) = 0$이므로, $y \in K$에서
$$
\begin{aligned}
&\langle x - w, y - w \rangle \\
&\quad = \sum_{i \in I} (x(i) - w(i))\, y(i) \le 0
\end{aligned}
$$
입니다. 합의 각 항이 $0$ 이하입니다.
:::

:::counterexample[가정 하나씩을 뺀 실수의 부분집합]
$V = \mathbb{R}$에서 $K = \{0, 2\}$는 칸토어 완비이지만 볼록이 아닙니다. $x = 1$까지의 거리는 두 점이 모두 $1$이므로 가장 가까운 점이 둘입니다. 이때 (1)도 성립하지 않습니다. 두 점은 하한을 정확히 주는데도 서로 $2$만큼 떨어져 있습니다. $K = (0, 1]$은 볼록이지만 칸토어 완비가 아닙니다. $x = -1$까지의 거리의 하한은 $1$이고, 이 값을 주는 점이 $K$에 없습니다.
:::

## 확인 질문

:::check[(1)의 상수 $4$를 더 작은 수로 바꿀 수 있는가?]
바꿀 수 없습니다. $V = \mathbb{R}^2$, $K = \{(s, 0) : s \in \mathbb{R}\}$, $x = (0, 1)$로 두면 $\operatorname{dist}(x, K) = 1$이고 $y = (s, 0)$, $z = (-s, 0)$에서 $\lVert x - y \rVert^2 = \lVert x - z \rVert^2 = 1 + s^2$입니다. $\varepsilon$을 $s^2$보다 조금만 크게 잡으면 가정이 성립하는데, $\lVert y - z \rVert^2 = 4s^2$은 $4\varepsilon$에 얼마든지 가깝습니다.
:::

:::check[$K \subseteq L$이 힐베르트 공간의 공집합이 아닌 닫힌 볼록집합이면 $\operatorname{near}_K(\operatorname{near}_L(x)) = \operatorname{near}_K(x)$인가?]
그렇지 않을 수 있습니다. $\mathbb{R}^2$에서 $L$을 닫힌 단위원판, $K = \{(s, 0) : -1 \le s \le 1\}$로 두고 $x = (3, 4)$로 둡시다. $\operatorname{near}_L(x) = \left(\frac{3}{5}, \frac{4}{5}\right)$이므로 이 점에서 다시 사영하면 $\left(\frac{3}{5}, 0\right)$입니다. $x$에서 곧바로 사영하면 $(1, 0)$입니다.
:::
