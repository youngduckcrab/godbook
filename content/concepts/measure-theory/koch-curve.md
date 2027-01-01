---
title: 코흐 곡선
title_en: The Koch Curve
aliases: [코흐 곡선, 코흐 눈송이의 한 변, Koch curve, von Koch curve]
kind: proposition
field: measure-theory
msc: ["28A80", "26A16"]
level: undergrad
summary: 선분의 가운데 삼분의 일을 정삼각형의 두 변으로 바꾸는 일을 되풀이한 극한이 코흐 곡선이다. 단계의 꺾은선은 길이가 끝없이 커지면서 콤팩트 집합 하나로 수렴하고, 그 집합은 닫힌구간의 연속인 단사 상이다. 매개변수의 연속성은 지수 ln 3/ln 4로 잰다.
requires: [complex-plane-as-metric-space, similarity-of-the-plane, similarity-of-rn, address-map, hausdorff-distance, iterated-function-system, homeomorphism, digit-sets-as-attractors, attractor-of-an-iterated-function-system, closed-triangle, continuous-image-of-compact, real-power]
proof: full
sources:
  - ref: shmerkin-projections-of-fractals
    loc: "2절 (p.2)"
    checked: original
    note: "2절의 자기닮음 집합의 정의를 네 닮음사상에 쓴다. 코흐 곡선의 네 사상의 식과 (1)–(5)의 증명은 이 사이트의 도구로 썼다."
  - ref: lesniak-snigireva-strobin-ifs-manual
    loc: "Theorem 2.13 (p.6), Theorem 3.7 (p.10–11)"
    checked: original
    note: "끌개로 수렴한다는 것과 주소 사상에 관한 일반적인 진술이고, 이 항목은 그것을 네 사상에 쓴다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-30
---

:::statement
$\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]를 준다. $\omega = \dfrac12 + \dfrac{\sqrt3}{2} i$라 하면 $|\omega| = 1$이고 $\omega + \overline{\omega} = 1$이다. $S = \{1, 2, 3, 4\}$이고
$$
\begin{aligned}
f_1(z) &= \frac{z}{3}, \\
f_2(z) &= \frac{1 + \omega z}{3}, \\
f_3(z) &= \frac{1 + \omega + \overline{\omega} z}{3}, \\
f_4(z) &= \frac{2 + z}{3}
\end{aligned}
$$
로 정한다. 넷은 모두 닮음비가 $\frac13$인 [[similarity-of-the-plane|평면의 닮음사상]]이다. 이들의 [[similarity-of-rn|자기닮음 집합]] $K$를 **코흐 곡선**(Koch curve)이라 한다. $p_0 = 0$, $p_1 = \frac13$, $p_2 = \frac12 + \frac{\sqrt3}{6} i$, $p_3 = \frac23$, $p_4 = 1$이라 하면 모든 $i \in S$에서
$$
f_i(0) = p_{i-1}, \qquad f_i(1) = p_i
$$
이다. $\operatorname{adr}$는 [[address-map|주소 사상]], $\operatorname{hdist}$는 [[hausdorff-distance|하우스도르프 거리]], $\operatorname{Hut}_{\mathbf{f}}$와 $f_u$는 [[iterated-function-system|축소사상계와 허친슨 연산자]]의 것이다.

1. (매개변수) $x \in S^{\mathbb{N}}$에 대하여 $\pi(x) = \sum_{k=1}^{\infty} (x_k - 1) 4^{-k}$라 하자. $\pi$는 $[0, 1]$로의 전사이고, $\pi(x) = \pi(y)$이면 $\operatorname{adr}(x) = \operatorname{adr}(y)$이다. 따라서 모든 $x$에서
   $$
   \gamma(\pi(x)) = \operatorname{adr}(x)
   $$
   인 함수 $\gamma : [0, 1] \to \mathbb{C}$가 정확히 하나 있다. $\gamma([0, 1]) = K$이고 $\gamma(0) = 0$, $\gamma(1) = 1$이며, $i \in S$와 $t \in [0, 1]$에서
   $$
   \gamma\left(\frac{t + i - 1}{4}\right) = f_i(\gamma(t))
   $$
   이다.
2. (꺾은선) $P_0$을 $0$과 $1$을 잇는 선분이라 하고 $P_n = \operatorname{Hut}_{\mathbf{f}}^n(P_0)$이라 하자. $P_n$은 $4^n + 1$개의 점 $\gamma(j 4^{-n})$ ($j = 0, 1, \dots, 4^n$)을 차례로 잇는 꺾은선이다. 이웃한 두 점 사이의 거리는 모두 $3^{-n}$이고, 꺾은선의 길이는 $\left(\dfrac43\right)^n$이다. 또
   $$
   \operatorname{hdist}(P_n, K) \le 3^{-n} \operatorname{hdist}(P_0, K)
   $$
   이다.
3. (자신과 만나지 않는다) $\gamma$는 단사이다. 따라서 $\gamma$는 $[0, 1]$에서 $K$로의 [[homeomorphism|위상동형사상]]이다.
4. (연속의 지수) $\alpha = \dfrac{\ln 3}{\ln 4}$이라 하면 $s \ne t$인 모든 $s, t \in [0, 1]$에서
   $$
   |\gamma(s) - \gamma(t)| \le 6 |s - t|^{\alpha}
   $$
   이다. 따라서 $\gamma$는 연속이다. 또 모든 자연수 $n$에서 $|\gamma(4^{-n}) - \gamma(0)| = (4^{-n})^{\alpha}$이다.
5. (삼각형 안의 네 조각) $0$, $1$, $p_2$를 꼭짓점으로 하는 [[closed-triangle|닫힌 삼각형]]을 $V$라 하자. 모든 $i \in S$에서 $f_i(V) \subseteq V$이고, $K \subseteq V$이다. $i, j \in S$이고 $|i - j| \ge 2$이면 $f_i(V) \cap f_j(V) = \emptyset$이고, $i = 1, 2, 3$에서
   $$
   f_i(V) \cap f_{i+1}(V) = \{p_i\}
   $$
   이다.
:::

:::english
$\mathbb{C}$ carries its usual metric. Put $\omega = \dfrac12 + \dfrac{\sqrt3}{2} i$; then $|\omega| = 1$ and $\omega + \overline{\omega} = 1$. Let $S = \{1, 2, 3, 4\}$ and
$$
\begin{aligned}
f_1(z) &= \frac{z}{3}, \\
f_2(z) &= \frac{1 + \omega z}{3}, \\
f_3(z) &= \frac{1 + \omega + \overline{\omega} z}{3}, \\
f_4(z) &= \frac{2 + z}{3}.
\end{aligned}
$$
All four are similarities of the plane with ratio $\frac13$. Their self-similar set $K$ is called the **Koch curve**. With $p_0 = 0$, $p_1 = \frac13$, $p_2 = \frac12 + \frac{\sqrt3}{6} i$, $p_3 = \frac23$, $p_4 = 1$ we have, for every $i \in S$,
$$
f_i(0) = p_{i-1}, \qquad f_i(1) = p_i.
$$
$\operatorname{adr}$ is the address map, $\operatorname{hdist}$ the Hausdorff distance, and $\operatorname{Hut}_{\mathbf{f}}$ and $f_u$ are as in the entry on iterated function systems.

1. (Parametrization) For $x \in S^{\mathbb{N}}$ let $\pi(x) = \sum_{k=1}^{\infty} (x_k - 1) 4^{-k}$. Then $\pi$ maps onto $[0, 1]$, and $\pi(x) = \pi(y)$ implies $\operatorname{adr}(x) = \operatorname{adr}(y)$. Hence there is exactly one function $\gamma : [0, 1] \to \mathbb{C}$ with
   $$
   \gamma(\pi(x)) = \operatorname{adr}(x)
   $$
   for all $x$. We have $\gamma([0, 1]) = K$, $\gamma(0) = 0$, $\gamma(1) = 1$, and for $i \in S$ and $t \in [0, 1]$,
   $$
   \gamma\left(\frac{t + i - 1}{4}\right) = f_i(\gamma(t)).
   $$
2. (Polygonal lines) Let $P_0$ be the segment joining $0$ and $1$ and $P_n = \operatorname{Hut}_{\mathbf{f}}^n(P_0)$. $P_n$ is the polygonal line joining the $4^n + 1$ points $\gamma(j 4^{-n})$ ($j = 0, 1, \dots, 4^n$) in order. Consecutive points are at distance $3^{-n}$, and the length of the polygonal line is $\left(\dfrac43\right)^n$. Moreover
   $$
   \operatorname{hdist}(P_n, K) \le 3^{-n} \operatorname{hdist}(P_0, K).
   $$
3. (No self-intersection) $\gamma$ is injective. Hence $\gamma$ is a homeomorphism from $[0, 1]$ to $K$.
4. (Exponent of continuity) With $\alpha = \dfrac{\ln 3}{\ln 4}$, for all $s, t \in [0, 1]$ with $s \ne t$,
   $$
   |\gamma(s) - \gamma(t)| \le 6 |s - t|^{\alpha}.
   $$
   Hence $\gamma$ is continuous. Moreover $|\gamma(4^{-n}) - \gamma(0)| = (4^{-n})^{\alpha}$ for every natural number $n$.
5. (Four pieces inside a triangle) Let $V$ be the closed triangle with vertices $0$, $1$, $p_2$. Then $f_i(V) \subseteq V$ for every $i \in S$, and $K \subseteq V$. If $i, j \in S$ and $|i - j| \ge 2$, then $f_i(V) \cap f_j(V) = \emptyset$, and for $i = 1, 2, 3$,
   $$
   f_i(V) \cap f_{i+1}(V) = \{p_i\}.
   $$
:::

## 직관

선분을 셋으로 나누고 가운데 토막을 위로 솟은 정삼각형의 두 변으로 바꿉니다. 길이가 $\frac13$인 선분 넷으로 된 꺾은선이 생깁니다. 선분마다 같은 일을 되풀이하면 단계마다 길이가 $\frac43$배가 되지만 그림은 점점 덜 변합니다. 그래서 길이는 끝없이 커지는데도 꺾은선들은 하나의 모양으로 다가갑니다.

$[0, 1]$을 4등분한 구간을 네 토막에 차례로 대응시키고 이 일을 되풀이하면, 4진법으로 쓴 수 $t$의 숫자가 어느 토막으로 들어갈지를 차례로 알려 줍니다. 4등분한 구간들의 경계에 있는 수는 숫자로 쓰는 방법이 둘이지만, 이웃한 두 토막이 바로 그 자리에서 이어지므로 두 방법이 같은 점을 줍니다.

시간을 $\frac14$로 줄이면 움직인 거리는 $\frac13$로 줄어듭니다. 시간이 $4^{-n}$이면 거리는 $3^{-n}$ 정도이고, 이것을 $|s - t|$의 거듭제곱으로 쓰면 지수가 $\frac{\ln 3}{\ln 4}$입니다. 이 지수는 $1$보다 작습니다. $t = 0$에서 출발해 시간 $4^{-n}$ 동안 움직인 평균 속력은 $\left(\frac43\right)^n$이고, $n$이 커지면 끝없이 커집니다.

:::figure{name="koch-curve" alt="세 번째 단계의 꺾은선이 점선으로 그린 삼각형 안에 있고, 네 조각이 파랑과 초록으로 번갈아 칠해져 있다. t가 20/64일 때의 점 γ(t)가 둘째 조각 위에 있다. 아래에는 꺾은선을 곧게 편 길이 약 2.370의 주황 선분이 있다."}
단계 $n$을 바꾸면 꺾은선 $P_n$과 그 길이가 바뀝니다. 길이는 단계마다 $\frac43$배가 되지만 꺾은선은 언제나 삼각형 $V$(점선) 안에 있습니다. 주황 점은 코흐 곡선 $K$의 점 $\gamma(t)$이고, $n \le 2$이면 $P_n$ 위에 있지 않을 수 있습니다.
:::

## 증명

:::idea
4진법의 숫자 열과 주소를 같은 글자 열로 본다. 두 전개가 같은 수를 주는 것은 이웃한 두 조각의 이음매에서뿐이고, 거기서 두 주소도 같은 점을 준다. 단사라는 것은 조각들을 밑각이 30도인 이등변삼각형 안에 가두고, 실수부만으로 이웃하지 않는 삼각형이 만나지 않는다는 것을 확인해 얻는다.
:::

:::hint
모든 글자가 $4$인 열과 모든 글자가 $1$인 열의 주소의 점은 무엇인가? $f_i(1)$과 $f_{i+1}(0)$은 같은가?
:::

:::hint
$0$, $1$, $p_2$를 꼭짓점으로 하는 삼각형을 네 사상으로 옮기고, 옮긴 삼각형들의 실수부의 범위를 구해 보라.
:::

:::hint
$4^{-n-1} < |s - t| \le 4^{-n}$이면 $s$와 $t$는 길이가 $4^{-n}$인 구간 몇 개 안에 드는가?
:::

:::proof
**네 사상의 값.** $f_i(0)$은 차례로 $0$, $\frac13$, $\frac{1 + \omega}{3}$, $\frac23$이고 $\frac{1 + \omega}{3} = \frac12 + \frac{\sqrt3}{6} i = p_2$이다. $f_i(1)$은 차례로 $\frac13$, $\frac{1 + \omega}{3}$, $\frac{1 + \omega + \overline{\omega}}{3} = \frac23$, $1$이다. $|\omega| = |\overline{\omega}| = 1$이므로 네 사상은 거리를 $\frac13$배로 바꾼다. $1$은 $f_4$의, $0$은 $f_1$의 고정점이므로 [[address-map]]의 (4)에 의해, 모든 글자가 $4$인 열을 $\bar4$, 모든 글자가 $1$인 열을 $\bar1$로 쓰면 $\operatorname{adr}(\bar4) = 1$이고 $\operatorname{adr}(\bar1) = 0$이다.

**1의 증명.** [[digit-sets-as-attractors|자릿수로 정한 집합]]의 (2)를 $b = 4$로 쓰면 $\pi$는 $[0, 1]$로의 전사이다. $\pi(x) = \pi(y)$이고 $x \ne y$라 하자. 처음으로 다른 자리를 $m$, 그 앞의 공통인 낱말을 $w$라 하고, $x_m < y_m$이라 해도 된다. 같은 항목의 (5)에 의해 $y_m = x_m + 1$이고 $m$번째 뒤의 글자는 $x$에서 모두 $4$, $y$에서 모두 $1$이다. $i = x_m$이라 하면 [[address-map]]의 (2)에 의해
$$
\begin{aligned}
\operatorname{adr}(x) &= f_w(f_i(\operatorname{adr}(\bar4))) \\
&= f_w(p_i) \\
&= f_w(f_{i+1}(\operatorname{adr}(\bar1))) \\
&= \operatorname{adr}(y)
\end{aligned}
$$
이다. 따라서 $t = \pi(x)$인 $x$를 어떻게 잡아도 $\operatorname{adr}(x)$가 같고, 이 값을 $\gamma(t)$로 정하면 된다. $\pi$가 전사이므로 이런 함수는 하나뿐이다.

$\gamma$의 상은 $\operatorname{adr}$의 상 $K$이다. $\pi(\bar1) = 0$이고 $\pi(\bar4) = \sum_{k=1}^{\infty} 3 \cdot 4^{-k} = 1$이므로 $\gamma(0) = 0$, $\gamma(1) = 1$이다. $t = \pi(x)$이면 $\pi(ix) = \frac{i - 1}{4} + \frac{t}{4}$이므로
$$
\begin{aligned}
\gamma\left(\frac{t + i - 1}{4}\right) &= \operatorname{adr}(ix) \\
&= f_i(\gamma(t))
\end{aligned}
$$
이다.

**단계 $n$의 구간.** $0$ 이상인 정수 $n$과 길이 $n$인 낱말 $u$에 대하여 $g_i(t) = \frac{t + i - 1}{4}$의 합성 $g_u = g_{u_1} \circ \dots \circ g_{u_n}$에 의한 $[0, 1]$의 상을 $I_u$라 하자. (1)의 마지막 식을 되풀이해 쓰면 모든 $t \in [0, 1]$에서 $\gamma(g_u(t)) = f_u(\gamma(t))$이다. $n$에 대한 귀납법으로, $I_u$들은 $[0, 1]$을 길이 $4^{-n}$으로 등분한 $4^n$개의 닫힌구간 전체이고 서로 다른 $u$에 서로 다른 구간이 대응한다. $g_1, \dots, g_4$가 $[0, 1]$을 차례로 4등분한 구간으로 보내기 때문이다.

**2의 증명.** $I_u = [j 4^{-n}, (j + 1) 4^{-n}]$이면 $g_u(0) = j 4^{-n}$, $g_u(1) = (j + 1) 4^{-n}$이므로
$$
\begin{gathered}
\gamma(j 4^{-n}) = f_u(\gamma(0)) = f_u(0), \\
\gamma((j + 1) 4^{-n}) = f_u(1)
\end{gathered}
$$
이다. $f_u$는 $z$를 $az + b$로 보내는 사상의 합성이라 같은 꼴이므로 선분 $P_0$을 $f_u(0)$과 $f_u(1)$을 잇는 선분으로 보낸다. $f_u$의 닮음비가 $3^{-n}$이므로 이 선분의 길이는 $3^{-n}$이다. [[iterated-function-system]]의 (2)에 의해 $P_n$은 길이 $n$인 낱말 $u$마다의 $f_u(P_0)$의 합집합이고, $u$가 모두 변하면 $j$는 $0$부터 $4^n - 1$까지의 정수를 모두 한 번씩 취한다. 따라서 $P_n$은 진술의 꺾은선이고 길이는 $4^n \cdot 3^{-n}$이다. 거리의 부등식은 [[attractor-of-an-iterated-function-system]]의 (2)이다.

**5의 증명.** 삼각형 $V$ 안에 조각들을 가둔다. 이 증명은 (3)과 (4)를 쓰지 않는다. $f_i$는 $z$를 $az + b$로 보내는 꼴이므로 무게 꼴 $\lambda_1 \cdot 0 + \lambda_2 \cdot 1 + \lambda_3 p_2$를 같은 무게의 꼴로 보내고, $f_i(V)$는 $f_i(0)$, $f_i(1)$, $f_i(p_2)$를 꼭짓점으로 하는 닫힌 삼각형이다. $\omega p_2 = \frac{\sqrt3}{3} i$이고 $\overline{\omega} p_2 = \frac12 - \frac{\sqrt3}{6} i$이므로
$$
\begin{aligned}
f_1(p_2) &= \frac16 + \frac{\sqrt3}{18} i = \frac13 p_2, \\
f_2(p_2) &= \frac13 + \frac{\sqrt3}{9} i = \frac23 p_2, \\
f_3(p_2) &= \frac23 + \frac{\sqrt3}{9} i \\
&= \frac13 + \frac23 p_2, \\
f_4(p_2) &= \frac56 + \frac{\sqrt3}{18} i \\
&= \frac23 + \frac13 p_2
\end{aligned}
$$
이다. 이 네 점과 $p_0, \dots, p_4$는 모두 $V$에 속하므로 [[closed-triangle|닫힌 삼각형]]의 (2)에 의해 모든 $i$에서 $f_i(V) \subseteq V$이다. $V$는 같은 항목의 (3)에 의해 콤팩트이므로 [[attractor-of-an-iterated-function-system]]의 (4)에 의해 $K \subseteq V$이다.

닫힌 삼각형의 점의 실수부는 꼭짓점의 실수부의 가장 작은 값과 가장 큰 값 사이에 있고, 가장 큰 값(작은 값)이 되는 점은 실수부가 그 값인 꼭짓점들만으로 쓰인다. 꼭짓점의 실수부는 다음과 같다.
$$
\begin{aligned}
f_1(V) &: \quad 0,\ \tfrac13,\ \tfrac16, \\
f_2(V) &: \quad \tfrac13,\ \tfrac12,\ \tfrac13, \\
f_3(V) &: \quad \tfrac12,\ \tfrac23,\ \tfrac23, \\
f_4(V) &: \quad \tfrac23,\ 1,\ \tfrac56
\end{aligned}
$$
따라서 $i < j$이고 $f_i(V) \cap f_j(V) \ne \emptyset$이면 $j = i + 1$이고, 교집합의 점의 실수부는 차례로 $\frac13$, $\frac12$, $\frac23$이다. $f_1(V)$에서 실수부가 $\frac13$인 점은 $p_1$뿐이고, $f_2(V)$에서 실수부가 $\frac12$인 점은 $p_2$뿐이며, $f_4(V)$에서 실수부가 $\frac23$인 점은 $p_3$뿐이다. 그러므로 $f_i(V) \cap f_{i+1}(V) = \{p_i\}$이다.

**3의 증명.** 먼저 $\operatorname{adr}(x) = 1$이면 $x = \bar4$이다. (5)에 의해 $K \subseteq V$이므로 $\operatorname{adr}(x) \in f_{x_1}(V)$이다. (5)의 증명에서 구한 꼭짓점의 실수부를 보면 실수부가 $1$인 점은 $f_4(V)$에만 있으므로 $x_1 = 4$이고, 첫 글자를 지운 열 $x'$에 대하여 $f_4(\operatorname{adr}(x')) = 1$이므로 $\operatorname{adr}(x') = 1$이다. 이 논법을 되풀이하면 모든 글자가 $4$이다. 실수부가 $0$인 점은 $f_1(V)$에만 있으므로 같은 방법으로 $\operatorname{adr}(x) = 0$이면 $x = \bar1$이다.

$\operatorname{adr}(x) = \operatorname{adr}(y)$이고 $x \ne y$라 하자. 처음으로 다른 자리까지의 공통인 낱말을 $w$라 하고 $x = w i x'$, $y = w j y'$이며 $i < j$라 해도 된다. $f_w$는 단사이므로 $f_i(\operatorname{adr}(x')) = f_j(\operatorname{adr}(y'))$이다. 이 점은 $f_i(V) \cap f_j(V)$에 속하므로 (5)에 의해 $j = i + 1$이고 이 점은 $p_i = f_i(1) = f_{i+1}(0)$이다. $f_i$와 $f_{i+1}$이 단사이므로 $\operatorname{adr}(x') = 1$, $\operatorname{adr}(y') = 0$이고, 위에서 보인 것에 의해 $x' = \bar4$, $y' = \bar1$이다. [[digit-sets-as-attractors|자릿수로 정한 집합]]의 (5)에 의해 $\pi(x) = \pi(y)$이다.

이제 $\gamma(s) = \gamma(t)$이고 $s = \pi(x)$, $t = \pi(y)$이면 $\operatorname{adr}(x) = \operatorname{adr}(y)$이므로 $s = t$이다. 곧 $\gamma$는 단사이다. (4)에 의해 $\gamma$는 연속이고 $[0, 1]$은 콤팩트이므로 [[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (3)의 (ii)에 의해 $\gamma$는 $K$로의 위상동형사상이다.

**4의 증명.** 이 증명은 (3)을 쓰지 않는다. $V$는 (5)의 삼각형이다. $V$의 세 꼭짓점 사이의 거리는 $1$, $\frac{1}{\sqrt3}$, $\frac{1}{\sqrt3}$이다. $w$를 고정하면 $V$의 점 $z = \lambda_1 \cdot 0 + \lambda_2 \cdot 1 + \lambda_3 p_2$에서 $|z - w|$는 세 꼭짓점과 $w$ 사이의 거리 가운데 가장 큰 것 이하이다. 이것을 두 번 쓰면 $V$의 두 점 사이의 거리는 $1$ 이하이다. (5)에 의해 $K \subseteq V$이므로 $K$의 두 점 사이의 거리도 $1$ 이하이고, 길이 $n$인 낱말 $u$에서 $\gamma(I_u) = f_u(K)$의 두 점 사이의 거리는 $3^{-n}$ 이하이다.

$s < t$라 하자. $\left(4^{-n}\right)$은 $n = 0$일 때 $1$이고 $0$으로 수렴하므로 $4^{-n-1} < t - s \le 4^{-n}$인 정수 $n \ge 0$이 있다. $t - s \le 4^{-n}$이므로 $s$와 $t$는 단계 $n$의 한 구간에 함께 들거나, 끝점을 공유하는 이웃한 두 구간에 하나씩 든다. 뒤의 경우에는 공유하는 끝점을 거쳐 가면 되므로 어느 경우에나 $|\gamma(s) - \gamma(t)| \le 2 \cdot 3^{-n}$이다. [[real-power|실수 거듭제곱]]의 (3)과 (4)에 의해 $4^{\alpha} = 3$이고 $\left(4^{-k}\right)^{\alpha} = 3^{-k}$이다. 같은 항목의 (6)의 (ii)에 의해
$$
\begin{aligned}
2 \cdot 3^{-n} &= 6 \cdot 3^{-(n+1)} \\
&= 6 \left(4^{-(n+1)}\right)^{\alpha} \\
&\le 6 (t - s)^{\alpha}
\end{aligned}
$$
이다. $\varepsilon > 0$이면 $|s - t| < \left(\frac{\varepsilon}{6}\right)^{1/\alpha}$일 때 $|\gamma(s) - \gamma(t)| < \varepsilon$이므로 $\gamma$는 연속이다.

모든 글자가 $1$이고 길이가 $n$인 낱말을 $u$라 하면 $4^{-n} = g_u(1)$이므로 $\gamma(4^{-n}) = f_u(1) = 3^{-n} = (4^{-n})^{\alpha}$이다.
:::

## 예시와 반례

:::example[몇 개의 값]
$\gamma\left(\frac14\right) = \frac13$, $\gamma\left(\frac12\right) = p_2$, $\gamma\left(\frac34\right) = \frac23$입니다. 4진법으로 $\frac13$은 숫자 $1$만 되풀이한 열이므로 주소는 글자 $2$만 되풀이한 열이고, $\gamma\left(\frac13\right)$은 $f_2$의 고정점입니다. $z = \frac{1 + \omega z}{3}$를 풀면 $z = \frac{1}{3 - \omega}$이고, 계산하면 $\frac{5 + \sqrt3 i}{14}$입니다.
:::

:::example[지수를 더 크게 할 수 없다]
$\beta > \frac{\ln 3}{\ln 4}$이면 어떤 상수 $C$를 잡아도 모든 $s \ne t$에서 $|\gamma(s) - \gamma(t)| \le C|s - t|^{\beta}$가 될 수는 없습니다. $s = 0$, $t = 4^{-n}$이면 왼쪽은 $(4^{-n})^{\alpha}$이고, 이것을 $(4^{-n})^{\beta}$로 나눈 값 $4^{n(\beta - \alpha)}$이 끝없이 커지기 때문입니다. 특히 $\beta = 1$로 둘 수 없으므로 $\gamma$는 립시츠 사상이 아닙니다.
:::

:::counterexample[집합이 가까워도 길이는 가깝지 않다]
$P_n$은 $K$로 수렴하지만 $P_n$의 길이는 수렴하지 않습니다. 하우스도르프 거리가 작다는 것은 두 집합의 점들이 서로 가까이 있다는 뜻일 뿐이고, 꺾은선이 얼마나 자주 꺾이는지는 말하지 않습니다.
:::

## 확인 질문

:::check[꺾은선의 길이가 처음으로 10 을 넘는 단계]
$P_n$의 길이가 $10$보다 커지는 가장 작은 $n$은 얼마일까요?

---

$\left(\frac43\right)^8$은 약 $9.99$이고 $\left(\frac43\right)^9$은 약 $13.3$이므로 $n = 9$입니다. 그래도 모든 $P_n$은 긴 변의 길이가 $1$인 삼각형 $V$ 안에 있습니다.
:::

:::check[꺾은선의 꼭짓점은 K 에 속하는가]
$P_n$의 꼭짓점은 모두 $K$에 속할까요? 선분은 어떨까요?

---

꼭짓점은 $\gamma(j 4^{-n})$이므로 모두 $K$에 속합니다. 선분은 그렇지 않습니다. $P_0$의 점 $\frac12$은 $K$에 없습니다. $K$의 점 가운데 실수부가 $\frac12$인 것은 $f_2(V)$나 $f_3(V)$에 있어야 하고, 그런 점은 $p_2$뿐이기 때문입니다.
:::
