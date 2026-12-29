---
title: 세 번째 미분으로 보는 자기일치
title_en: Self-Concordance by Third Derivatives
aliases: [세 번째 미분으로 쓴 자기일치 조건, self-concordance by third derivatives]
kind: theorem
field: optimization
msc: ["90C51", "26B25"]
level: undergrad
summary: 세 번 연속미분가능한 볼록함수가 자기일치인 것은 정확히 닫힌 볼록함수이고 모든 점과 방향에서 세 번째 미분의 크기가 국소 노름의 세제곱의 두 배 이하일 때이다. 한 방향만 넣은 이 조건은 서로 다른 두 방향을 넣은 조건과 같은 말이고, 한 변수에서는 도함수 두 개의 부등식이다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, convex-set, convex-function, continuously-differentiable-map, k-times-continuously-differentiable, self-concordant-function, interval, epigraph-and-closed-convex-function, symmetry-of-mixed-partial-derivatives, chain-rule-along-a-curve, heine-borel-in-rn, rn-identifications-and-concatenation, self-adjoint-map, semidefinite-cauchy-schwarz, growth-of-self-concordant-functions]
proof: full
sources:
  - ref: bubeck-convex-optimization
    loc: "5.3.3 Self-concordant functions, Definition 5.1 p.323"
    checked: original
    note: "세 번째 미분으로 쓴 조건은 Definition 5.1 에서 상수를 2 로 둔 것(standard self-concordant)이다. 이 항목은 그 조건과 이 사이트의 자기일치 함수의 정의를 견준다."
  - ref: chewi-lectures-on-optimization
    loc: "13.1 Self-concordant analysis of Newton's method, Definition 13.3 과 그 아래 문단 p.129, Example 13.4 p.130, Lemma 13.6 과 증명 pp.130–131"
    checked: original
    note: "(2)의 한 방향에서 두 방향으로 넘어가는 부등식은 Lemma 13.6 의 1 에서 M = 1 인 경우이고, 출처는 증명을 다른 책에 맡긴다. (3)의 뒤쪽 방향에서 국소 노름의 역수를 미분하는 논법은 Lemma 13.6 의 증명에 있다. Definition 13.3 은 함수가 regular 이고 정의역이 열려 있다고 가정하며, 이 가정이 (3)의 (i)의 자리에 있다. Example 13.4 의 계산이 예시 '음의 로그의 등호'에 있고, 이차함수가 자기일치라는 것은 Definition 13.3 아래 문단이 언급한다. (2)의 증명은 이 항목에서 새로 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $D \subseteq \mathbb{R}^n$은 공집합이 아닌 열린 [[convex-set|볼록집합]]이고 $f : D \to \mathbb{R}$는 두 번 연속미분가능한 [[convex-function|볼록함수]]이며, 모든 이계 편도함수 $\partial_j\partial_i f : D \to \mathbb{R}$가 [[continuously-differentiable-map|연속미분가능]]하다고 하자. 이때 $f$가 **세 번 연속미분가능**하다고 한다([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 $k = 3$인 경우와 같다). 자기일치 함수와 국소 노름 $\lVert \cdot \rVert_x$는 [[self-concordant-function|자기일치 함수]]의 것이다. $x \in D$와 $u, v, w \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
&T_x(u, v, w) \\
&\quad = \sum_{i=1}^{n}\sum_{j=1}^{n}\sum_{k=1}^{n} \partial_k\partial_j\partial_i f(x)\,u_iv_jw_k
\end{aligned}
$$
로 정한다.

1. (세 번째 미분) $T_x$는 세 변수 각각에 대하여 선형이고, 세 변수를 어떤 순서로 바꾸어 넣어도 값이 같다. $I$가 [[interval|구간]]이고 모든 $t \in I$에서 $x + tw \in D$이면, $t$에서의 값이 $\langle \operatorname{Hess} f(x + tw)u, v \rangle$인 함수 $I \to \mathbb{R}$는 미분가능하고 그 도함수는 $T_{x+tw}(u, v, w)$이다.
2. (**한 방향과 두 방향**) $x \in D$에 대하여 다음 둘은 서로 같은 말이다.
   - (i) 모든 $h \in \mathbb{R}^n$에서 $|T_x(h, h, h)| \le 2\lVert h \rVert_x^3$이다.
   - (ii) 모든 $h, v \in \mathbb{R}^n$에서 $|T_x(h, v, v)| \le 2\lVert h \rVert_x\lVert v \rVert_x^2$이다.
3. (**자기일치의 판정**) $f$가 자기일치 함수인 것은 정확히 다음 둘이 모두 성립할 때이다.
   - (i) $f$는 [[epigraph-and-closed-convex-function|닫힌 볼록함수]]이다.
   - (ii) 모든 $x \in D$와 $h \in \mathbb{R}^n$에서 $|T_x(h, h, h)| \le 2\lVert h \rVert_x^3$이다.
4. (한 변수) $I \subseteq \mathbb{R}$가 열린구간이고 $u : I \to \mathbb{R}$가 볼록함수이며 세 번 미분가능하고 $u'''$이 연속이라 하자. $u$가 자기일치 함수인 것은 정확히 $u$가 닫힌 볼록함수이고 모든 $x \in I$에서
   $$
   |u'''(x)| \le 2u''(x)\sqrt{u''(x)}
   $$
   일 때이다. 이 부등식은 $u'''(x)^2 \le 4u''(x)^3$과 같은 말이다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$, the norm $\lVert \cdot \rVert$ and the Euclidean metric. Let $D \subseteq \mathbb{R}^n$ be a nonempty open convex set and $f : D \to \mathbb{R}$ a twice continuously differentiable convex function all of whose second partial derivatives $\partial_j\partial_i f : D \to \mathbb{R}$ are continuously differentiable. We then say that $f$ is **three times continuously differentiable** (this is the case $k = 3$ of $k$ times continuously differentiable functions). Self-concordant functions and local norms $\lVert \cdot \rVert_x$ are as defined earlier. For $x \in D$ and $u, v, w \in \mathbb{R}^n$ define
$$
\begin{aligned}
&T_x(u, v, w) \\
&\quad = \sum_{i=1}^{n}\sum_{j=1}^{n}\sum_{k=1}^{n} \partial_k\partial_j\partial_i f(x)\,u_iv_jw_k.
\end{aligned}
$$

1. (Third derivative) $T_x$ is linear in each of its three variables, and its value does not change under any reordering of the three variables. If $I$ is an interval and $x + tw \in D$ for all $t \in I$, then the function $I \to \mathbb{R}$ with value $\langle \operatorname{Hess} f(x + tw)u, v \rangle$ at $t$ is differentiable with derivative $T_{x+tw}(u, v, w)$.
2. (**One direction and two directions**) For $x \in D$ the following are equivalent.
   - (i) $|T_x(h, h, h)| \le 2\lVert h \rVert_x^3$ for all $h \in \mathbb{R}^n$.
   - (ii) $|T_x(h, v, v)| \le 2\lVert h \rVert_x\lVert v \rVert_x^2$ for all $h, v \in \mathbb{R}^n$.
3. (**Criterion for self-concordance**) $f$ is a self-concordant function if and only if both of the following hold.
   - (i) $f$ is a closed convex function.
   - (ii) $|T_x(h, h, h)| \le 2\lVert h \rVert_x^3$ for all $x \in D$ and $h \in \mathbb{R}^n$.
4. (One variable) Let $I \subseteq \mathbb{R}$ be an open interval and $u : I \to \mathbb{R}$ a convex function that is three times differentiable with $u'''$ continuous. Then $u$ is a self-concordant function if and only if $u$ is a closed convex function and
   $$
   |u'''(x)| \le 2u''(x)\sqrt{u''(x)}
   $$
   for all $x \in I$. This inequality is equivalent to $u'''(x)^2 \le 4u''(x)^3$.
:::

## 직관

이 강의에서 자기일치는 두 점의 국소 노름을 비교하는 조건으로 정의했습니다. 최적화 책의 정의는 한 점에서의 조건입니다. "국소 노름이 바뀌는 빠르기가 국소 노름 자신으로 눌린다"는 뜻이고, 세 번째 미분은 바로 그 빠르기입니다. 이 항목은 둘이 같은 말이라는 것을 보입니다. 두 점의 비교를 미분하면 한 점의 조건이 되고, 한 점의 조건을 선분을 따라 모으면 두 점의 비교가 됩니다.

지수가 $3$인 까닭은 방향의 크기를 맞추기 위해서입니다. $h$를 두 배로 하면 $T_x(h, h, h)$는 여덟 배가 되고 $\lVert h \rVert_x^3$도 여덟 배가 됩니다. 상수 $2$는 $-\ln x$에서 등호가 되는 수입니다.

(2)는 겉보기보다 강한 말입니다. 한 점의 조건은 한 방향 $h$로 걸으면서 같은 방향 $h$의 길이가 바뀌는 빠르기만 봅니다. 그런데 두 점의 비교에는 다른 방향 $v$의 길이도 나옵니다. $T_x$가 대칭이라는 것 덕분에, 서로 다른 두 방향에서 가장 큰 값은 이미 같은 방향에서 나옵니다. 대칭행렬 $B$에서 $\langle Bx, y \rangle$의 ($\lVert x \rVert = \lVert y \rVert = 1$) 가장 큰 크기가 $x$와 $y$가 나란할 때 이미 나오는 것과 같은 일입니다.

미분의 조건만으로 모자라는 것이 하나 있습니다. 정의역의 가장자리입니다. 한 점의 조건은 정의역이 어디에서 끝나는지 모릅니다. 그래서 함수가 닫혀 있다는 조건, 곧 정의역의 열린 가장자리로 가면 값이 끝없이 커진다는 조건을 따로 넣습니다.

## 증명

:::idea
(2)는 국소 노름의 단위구면에서 $T_x(u, v, v)$의 최댓값을 이루는 쌍 $(u, v)$ 가운데 $u$와 $v$가 가장 나란한 것을 잡습니다. 나란하지 않으면 $u + v$로 더 나란한 쌍을 만들 수 있습니다. (3)은 $h$ 방향으로 걸으며 $1/\lVert h \rVert_{x+th}$와 $\lVert v \rVert_{x+th}^2$을 미분합니다.
:::

:::hint
(2)에서 최댓값 $M$을 이루는 쌍이면 $T_x(w, v, v) = M\langle Hu, w \rangle$이고 $T_x(u, v, w) = M\langle Hv, w \rangle$입니다. 여기서 $H = \operatorname{Hess} f(x)$입니다.
:::

:::hint
(3)의 뒤쪽 방향에서 $\omega(t) = \lVert h \rVert_{x+th}$로 두면 $(\omega^2)'$의 크기가 $2\omega^3$ 이하입니다. $1/\omega$의 도함수는 어떻게 됩니까?
:::

:::hint
국소 노름이 $0$이 되는 방향이 있으면 나눗셈이 막힙니다. $f$에 $\tfrac{\varepsilon}{2}\lVert x \rVert^2$을 더하고 마지막에 $\varepsilon$을 $0$으로 보내 보세요.
:::

:::proof
$H_x = \operatorname{Hess} f(x)$로 쓴다. 자기일치 함수의 정의의 두 조건을 (a), (b)로 부른다.

**(1).** 선형인 것은 식에서 바로 보인다. [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)를 $f$에 쓰면 $\partial_j\partial_i f = \partial_i\partial_j f$이므로 그 $k$번째 편도함수도 같다. 같은 것을 두 번 연속미분가능한 함수 $\partial_i f$에 쓰면 $\partial_k\partial_j\partial_i f = \partial_j\partial_k\partial_i f$이다. 따라서 이웃한 두 번호를 바꾸어도 값이 같고, 번호 셋의 모든 순서는 이웃한 것을 바꾸는 일을 되풀이해 얻는다. $\langle H_{x+tw}u, v \rangle = \sum_{i,j} \partial_j\partial_i f(x + tw)u_iv_j$이고, [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해 $\partial_j\partial_i f(x + tw)$의 $t$에 대한 도함수는 $\sum_k \partial_k\partial_j\partial_i f(x + tw)w_k$이다.

**(2).** (ii)에서 $v = h$로 두면 (i)이다. (i)을 가정하고 $H = H_x$, $T = T_x$로 쓰자.

먼저 $H$가 양의 정부호라 하자. $S = \{v \in \mathbb{R}^n : \lVert v \rVert_x = 1\}$은 닫힌집합이고, 자기일치 함수의 (1)의 (ii)에 의해 유계이므로 [[heine-borel-in-rn|하이네–보렐 정리]]의 (3)에 의해 콤팩트이다. [[rn-identifications-and-concatenation|이어 붙인 벡터]]의 (4)의 (vii)에 의해 $\{u \frown v : u, v \in S\}$도 콤팩트이고 공집합이 아니다. 그 위에서 연속함수 $|T(u, v, v)|$의 최댓값을 $M$이라 하자. 크기를 맞추면 모든 $h, v$에서 $|T(h, v, v)| \le M\lVert h \rVert_x\lVert v \rVert_x^2$이므로 $M \le 2$이면 충분하다. $M > 0$이라 하자. $T(-u, v, v) = -T(u, v, v)$이므로
$$
\begin{aligned}
&Z = \{u \frown v : u, v \in S, \\
&\quad T(u, v, v) = M\}
\end{aligned}
$$
은 공집합이 아니다. $Z$는 콤팩트 집합의 닫힌 부분집합이므로 콤팩트이고, 그 위에서 $\langle Hu, v \rangle$를 가장 크게 하는 $u \frown v$를 잡아 그 값을 $\gamma$라 하자. $u \frown (-v) \in Z$이므로 $\gamma \ge 0$이다.

*첫째 식.* 모든 $w$에서 $T(w, v, v) = M\langle Hu, w \rangle$이다. $w = u$이면 두 쪽이 모두 $M$이다. $\langle Hu, w \rangle = 0$이면 모든 실수 $s$에서 $\lVert u + sw \rVert_x^2 = 1 + s^2\lVert w \rVert_x^2$이므로
$$
\begin{aligned}
M + sT(w, v, v) &= T(u + sw, v, v) \\
&\le M\sqrt{1 + s^2\lVert w \rVert_x^2} \\
&\le M + \tfrac{1}{2}Ms^2\lVert w \rVert_x^2
\end{aligned}
$$
이다. 양쪽에서 $M$을 빼고 양수 $s$와 음수 $s$로 나누어 $s$를 $0$으로 보내면 $T(w, v, v) = 0$이다. 일반의 $w$는 $\langle Hu, w \rangle u$와 $\langle Hu, w' \rangle = 0$인 $w'$의 합이다.

*둘째 식.* 모든 $w$에서 $T(u, v, w) = M\langle Hv, w \rangle$이다. $(w, w')$에서의 값이 $M\langle Hw, w' \rangle - T(u, w, w')$인 함수는 대칭인 쌍선형 형식이므로 어떤 [[self-adjoint-map|대칭행렬]] $B$에 대하여 $\langle Bw, w' \rangle$이다. 모든 $w$에서 $\langle Bw, w \rangle = M\lVert w \rVert_x^2 - T(u, w, w) \ge 0$이고 $\langle Bv, v \rangle = 0$이므로 [[semidefinite-cauchy-schwarz|양의 준정부호 행렬의 코시–슈바르츠 부등식]]의 (2)에 의해 $Bv = 0_{\mathbb{R}^n}$이다.

이제 $p = u + v$로 두면 $\lVert p \rVert_x^2 = 2 + 2\gamma > 0$이다. 두 식에 의해 $T(v, u, u) = T(u, v, u) = M\gamma$, $T(v, u, v) = T(u, v, v) = M$, $T(v, v, v) = M\gamma$이므로
$$
\begin{aligned}
T(v, p, p) &= M\gamma + 2M + M\gamma \\
&= M\lVert p \rVert_x^2
\end{aligned}
$$
이다. 곧 $\hat{p} = \lVert p \rVert_x^{-1}p$에 대하여 $v \frown \hat{p} \in Z$이다. $\gamma$는 가장 큰 값이므로
$$
\begin{aligned}
\gamma \ge \langle Hv, \hat{p} \rangle &= \frac{1 + \gamma}{\sqrt{2 + 2\gamma}} \\
&= \sqrt{\frac{1 + \gamma}{2}}
\end{aligned}
$$
이다. 제곱하면 $(2\gamma + 1)(\gamma - 1) \ge 0$이고 $\gamma \ge 0$이므로 $\gamma \ge 1$이다. 그러면 $\lVert u - v \rVert_x^2 = 2 - 2\gamma \le 0$이므로 $u = v$이고, $M = T(v, v, v) \le 2\lVert v \rVert_x^3 = 2$이다.

일반의 경우에는 $\varepsilon > 0$마다 $H$를 $H + \varepsilon I_n$으로 바꾼다. 위의 논법에서 쓴 것은 $T$가 대칭이고 각 변수에 대하여 선형이라는 것, $H$가 양의 정부호인 대칭행렬이라는 것, (i)의 부등식뿐이다. $\langle Hh, h \rangle \le \langle (H + \varepsilon I_n)h, h \rangle$이므로 (i)은 바꾼 행렬에서도 성립한다. 따라서
$$
\begin{aligned}
|T(h, v, v)| &\le 2\sqrt{\lVert h \rVert_x^2 + \varepsilon\lVert h \rVert^2} \\
&\quad \cdot (\lVert v \rVert_x^2 + \varepsilon\lVert v \rVert^2)
\end{aligned}
$$
이고, $\varepsilon$을 $0$으로 보내면 (ii)이다.

**(3)의 앞쪽 방향.** $f$가 자기일치 함수이면 [[growth-of-self-concordant-functions|자기일치 함수의 어림]]의 (4)에 의해 (i)이 성립한다. $x \in D$, $h \in \mathbb{R}^n$이고 $r = \lVert h \rVert_x$라 하자. $\chi(t) = \lVert h \rVert_{x+th}^2$은 $0$을 품는 어떤 열린구간에서 정해지고, $t > 0$이고 $tr < 1$이면 (a)와 (b)에 의해
$$
(1 - tr)^2\chi(0) \le \chi(t) \le \frac{\chi(0)}{(1 - tr)^2}
$$
이다. $\chi(0)$을 빼고 $t$로 나누어 $t$를 $0$으로 보내면 $-2r\chi(0) \le \chi'(0) \le 2r\chi(0)$이다. $\chi(0) = r^2$이고 (1)에 의해 $\chi'(0) = T_x(h, h, h)$이므로 (ii)이다.

**(3)의 뒤쪽 방향.** (i)과 (ii)를 가정한다. $\varepsilon > 0$에 대하여 $f_\varepsilon(x) = f(x) + \tfrac{\varepsilon}{2}\lVert x \rVert^2$ $(x \in D)$로 두고 그 국소 노름을 $\lVert \cdot \rVert_{\varepsilon,x}$로 쓰자. $\operatorname{Hess} f_\varepsilon(x) = H_x + \varepsilon I_n$이고 세 번째 미분은 $T_x$ 그대로이다. 에피그래프와 닫힌 볼록함수의 (4)의 (i)과 (5)의 (i)에 의해 $f_\varepsilon$은 닫힌 볼록함수이고, $\lVert h \rVert_x \le \lVert h \rVert_{\varepsilon,x}$이므로 (ii)의 부등식은 $f_\varepsilon$에서도 성립한다. 따라서 (2)를 $f_\varepsilon$에 쓸 수 있다.

$x \in D$, $y \in \mathbb{R}^n$이고 $h = y - x \ne 0_{\mathbb{R}^n}$, $r = \lVert h \rVert_{\varepsilon,x} < 1$이라 하자. $x + th \in D$인 $t \in [0, 1]$ 전체의 집합은 $0$을 품는 볼록집합이고, 그 상한을 $\tau$라 하면 $D$가 열린집합이므로 $\tau > 0$이다. $0 \le t < \tau$에서 $\omega(t) = \lVert h \rVert_{\varepsilon,x+th}$는 양수이고 (1)에 의해 $(\omega^2)'(t) = T_{x+th}(h, h, h)$이다. 이 크기가 $2\omega(t)^3$ 이하이므로
$$
\left|\left(\frac{1}{\omega}\right)'(t)\right| = \frac{|(\omega^2)'(t)|}{2\omega(t)^3} \le 1
$$
이다. 따라서 $\omega(t)^{-1} \ge r^{-1} - t$이고
$$
\omega(t) \le \frac{r}{1 - tr} \le \frac{r}{1 - r}
$$
이다. $\varphi(t) = f_\varepsilon(x + th)$의 이계도함수는 $\omega(t)^2$이므로 $\varphi'$과 $\varphi$는 $[0, \tau)$에서 위로 유계이다. $\varphi(t) \le \beta$인 실수 $\beta$를 잡으면, 에피그래프와 닫힌 볼록함수의 (2)의 (c)에 의해 $x + \tau h \in D$이다. $\tau < 1$이면 $D$가 열린집합이므로 $\tau$보다 큰 $t \in [0, 1]$에서 $x + th \in D$인 것이 있어 상한에 어긋난다. 따라서 $\tau = 1$이고 $y = x + h \in D$이다.

$v \in \mathbb{R}^n$이고 $\chi(t) = \lVert v \rVert_{\varepsilon,x+th}^2$ $(0 \le t \le 1)$이라 하자. (1)과 (2)에 의해 $0 \le t < 1$에서
$$
|\chi'(t)| \le 2\omega(t)\chi(t) \le \frac{2r}{1 - tr}\chi(t)
$$
이다. 따라서 $(1 - tr)^2\chi(t)$의 도함수는 $0$ 이하이고 $(1 - tr)^{-2}\chi(t)$의 도함수는 $0$ 이상이다. 두 함수는 $[0, 1]$에서 연속이므로
$$
(1 - r)^2\chi(0) \le \chi(1) \le \frac{\chi(0)}{(1 - r)^2}
$$
이다.

이제 $f$로 돌아간다. $x \in D$이고 $\lVert y - x \rVert_x < 1$이라 하자. $y = x$이면 (a)와 (b)는 뻔하다. $y \ne x$이면 $r_\varepsilon^2 = \lVert y - x \rVert_x^2 + \varepsilon\lVert y - x \rVert^2$이고, 작은 모든 양수 $\varepsilon$에서 $r_\varepsilon < 1$이다. 앞의 결과에서 $y \in D$이고
$$
\begin{aligned}
(1 - r_\varepsilon)\lVert v \rVert_{\varepsilon,x} &\le \lVert v \rVert_{\varepsilon,y} \\
&\le \frac{\lVert v \rVert_{\varepsilon,x}}{1 - r_\varepsilon}
\end{aligned}
$$
이다. $\varepsilon$을 $0$으로 보내면 (b)이다.

**(4).** $xe_1$에서의 값이 $u(x)$인 함수를 $f$라 하자. k번 연속미분가능한 함수의 (4)에 의해 $f$는 세 번 연속미분가능하다. $h = se_1$이면 $T_{xe_1}(h, h, h) = u'''(x)s^3$이고 $\lVert h \rVert_{xe_1}^2 = u''(x)s^2$이다. 따라서 (3)의 (ii)는 모든 $x \in I$에서 $|u'''(x)| \le 2u''(x)\sqrt{u''(x)}$라는 것이다. $u'' \ge 0$이므로 두 쪽을 제곱한 부등식과 같은 말이다.
:::

## 예시와 반례

:::example[음의 로그의 등호]
$x > 0$에서 $u(x) = -\ln x$이면 $u''(x) = x^{-2}$, $u'''(x) = -2x^{-3}$이므로 모든 점에서 $|u'''(x)| = 2u''(x)\sqrt{u''(x)}$입니다. 상수 $2$보다 작은 수로는 음의 로그가 빠집니다.
:::

:::example[판정으로 새 함수 얻기]
$x > 0$에서 $u(x) = x\ln x - \ln x$를 봅시다. $u''(x) = (x + 1)/x^2 > 0$, $u'''(x) = -(x + 2)/x^3$입니다. 조건 $u'''(x)^2 \le 4u''(x)^3$에 $x^6$을 곱하면 $(x + 2)^2 \le 4(x + 1)^3$이고, 오른쪽에서 왼쪽을 뺀 것은 $4x^3 + 11x^2 + 8x$이므로 늘 성립합니다. $x$가 $0$에 가까워지면 $u(x) = (x - 1)\ln x$는 끝없이 커지므로 $u$는 닫힌 볼록함수입니다. 따라서 자기일치 함수입니다.
:::

:::counterexample[조건이 깨지는 곳]
$x > 0$에서 $u(x) = x\ln x$이면 $u''(x) = 1/x$, $u'''(x) = -1/x^2$이고, 조건은 $1/x^4 \le 4/x^3$, 곧 $x \ge \tfrac{1}{4}$입니다. $x < \tfrac{1}{4}$에서 깨지므로 자기일치 함수가 아닙니다. $-\ln x$를 더한 앞의 예는 이것을 고친 것으로 볼 수 있습니다.
:::

:::counterexample[닫혀 있지 않은 함수]
$(0, 1)$에서 $u(x) = x^2$이면 $u''' = 0$이므로 미분의 조건은 모든 점에서 성립합니다. 그러나 $x = \tfrac{1}{2}$에서 국소 노름은 $\sqrt{2}\,|v|$이고 $y = 1.1$까지의 거리는 $0.6\sqrt{2} < 1$인데 $y$는 정의역에 없습니다. 정의의 (a)가 깨지므로 자기일치 함수가 아닙니다. (3)의 (i)을 뺄 수 없습니다.
:::

## 확인 질문

:::check[이차함수]
$\mathbb{R}^n$ 전체에서 정의된 볼록 이차함수가 자기일치 함수라는 것을 (3)으로 확인해 보세요.

---

이계 편도함수가 상수이므로 $T_x$는 늘 $0$이고 (ii)가 성립합니다. 닫힌집합 $\mathbb{R}^n$에서 연속인 볼록함수이므로 닫힌 볼록함수입니다. 따라서 (3)에 의해 자기일치 함수입니다.
:::

:::check[상수를 바꾸면]
한 변수의 볼록함수 $u$가 닫힌 볼록함수이고 모든 점에서 $|u'''(x)| \le 4u''(x)\sqrt{u''(x)}$를 만족합니다. 세 번 미분가능하고 $u'''$이 연속이라고 합시다. $4u$는 자기일치 함수입니까?

---

그렇습니다. $g = 4u$이면 $|g'''| = 4|u'''| \le 16u''\sqrt{u''}$이고, $2g''\sqrt{g''} = 2 \cdot 4u'' \cdot 2\sqrt{u''} = 16u''\sqrt{u''}$입니다. 양수배는 닫힌 볼록함수를 닫힌 볼록함수로 보내므로 (4)를 쓸 수 있습니다.
:::
