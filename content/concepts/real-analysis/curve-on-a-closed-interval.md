---
title: 닫힌구간 위의 연속미분가능한 곡선
title_en: Continuously Differentiable Curves on a Closed Interval
aliases: [연속미분가능한 곡선, 선분 곡선, 뒤집은 곡선, 닫힌 곡선, 상수 곡선, 그래프 곡선, 곡선의 시작점, 곡선의 끝점, continuously differentiable curve, segment curve, reversed curve, closed curve, graph curve]
kind: definition
field: real-analysis
msc: ["26B05", "26B15"]
level: undergrad
summary: "a < b 인 닫힌구간 [a, b] 에서 ℝⁿ 으로 가는 연속미분가능한 곡선과 그 시작점·끝점·상, 닫힌 곡선, 상수 곡선, 'S 안의 곡선', 'x 에서 y 로 가는 곡선'을 정한다. 도함수가 0 이 아니기를 요구하지 않는다. 상이 공집합이 아닌 콤팩트 연결 집합이라는 것, ‖γ′‖ 이 최댓값을 갖는다는 것, 선분 곡선 σ_{p,q} 와 볼록집합, 뒤집은 곡선 γ⁻, 작은 닫힌구간으로의 제한, 선형사상과 평행이동, [0, 1] 위로 옮기기, 연속미분가능한 실함수 u 의 그래프 곡선 (x, u(x)) 와 좌표를 뒤바꾼 (u(y), y) 를 함께 진술한다."
requires: [function, image-and-preimage, adding-or-removing-an-element, interval, real-number-arithmetic, order-properties-of-reals, real-valued-function, real-function-space, vector-space-basic-properties, linear-map, continuously-differentiable, curves-and-mean-value-inequality, euclidean-metric-on-rn, continuity-of-maps-into-rn, continuous-map, composition-of-continuous-maps, metric-subspace-topology, continuity-agrees-with-analysis, closed-interval-is-compact, continuous-image-of-compact, connected-space, connected-subsets-of-reals, continuous-image-of-connected, extreme-value-theorem, convex-set]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.2절 Path integrals, 9.2.1소절 Piecewise smooth paths 의 첫 문단, Definition 9.2.1, Example 9.2.2 (p.71), Example 9.2.2 뒤 문단과 Example 9.2.3 (p.72), Example 9.2.4 (p.73); 9.2.2소절 끝 문단 (pp.77–78); 10.6절 Green's theorem, Theorem 10.6.4 의 type III 영역에 대한 증명 (pp.129–130)"
    checked: original
    note: "출처는 γ : [a, b] → ℝⁿ 의 연속미분가능을 '미분가능하고 도함수가 연속', 곧 모든 성분 γ_j 가 [a, b] 에서 연속미분가능한 것으로 적는다(9.2.1소절 첫 문단). 이 항목의 연속미분가능도 curves-and-mean-value-inequality 의 정의대로 성분마다의 것이고 끝점에서는 한쪽에서 다가가는 차분몫을 쓴다. 출처 Definition 9.2.1 은 γ 가 연속미분가능하고 모든 t 에서 γ′(t) ≠ 0 일 때 매끄러운 경로(smooth path) 또는 연속미분가능한 경로(continuously differentiable path)라 하고, γ(a) = γ(b) 이면 닫힌 경로(closed path)라 한다. 이 항목은 γ′(t) ≠ 0 을 요구하지 않는다. 출처도 9.2.2소절 끝 문단(pp.77–78)에서 γ′ 이 0 이 되는 연속미분가능한 γ 에 같은 식으로 적분을 정하고, γ 가 상수이면 γ′ 이 늘 0 이고 상 γ([a, b]) 는 한 점인데 그것을 길이 0 인 'curve' 로 보며 모든 일차 형식의 적분이 0 이라고 적는다. 이 항목의 닫힌 곡선은 출처의 닫힌 경로와 같은 조건(γ(a) = γ(b))이다. 출처의 단순 경로(simple path)는 두지 않는다. 출처는 Example 9.2.2 뒤 문단(p.72)에서 경로나 곡선을 말할 때 흔히 상인 집합 γ([a, b]) 를 뜻한다고 적는다. 이 항목의 곡선은 함수 γ 자신이다. 예시 '정사각형의 한 변'의 σ_{(0,0),(1,0)}(t) = (t, 0) 은 출처 Example 9.2.2(단위 정사각형을 도는 경로)의 첫 조각과 같은 함수이다. 예시 '포물선 조각'은 출처 Example 9.2.4 의 그래프 경로(t 에서의 값이 (t, f(t)))에 f(t) = t² 를 넣은 것이고, 그 예시의 [0, 1] 위로 옮기기는 같은 예의 α(t) = ((1 − t)a + tb, f((1 − t)a + tb)) 와 같은 발상이다((7)의 a + s(b − a) 는 (1 − s)a + sb 와 같다). (8)의 그래프 곡선은 출처 Example 9.2.4 의 그래프 경로(f : [a, b] → ℝ 연속미분가능, t 에서의 값 (t, f(t)))와 같은 함수이고, 출처는 그 도함수를 (1, f′(t)) 로, 상을 f 의 그래프로 적는다. 출처 Example 9.2.4 가 경로로 적는 것은 (t, f(t)) 꼴이다. 출처 10.6절 Green 정리의 type III 영역에 대한 증명(pp.129–130)은 x 를 (x, f(x)), (x, g(x)) 로 보내는 매개화를 적고, type II 쪽 경계의 Q dy 의 적분을 Q(k(y), y), Q(h(y), y) 의 y 에 대한 적분으로 적는다. 뒤의 것은 좌표를 뒤바꾼 (u(y), y) 꼴의 곡선을 따른 적분이고, 출처는 그 곡선을 식으로 따로 적지 않는다. 반례 '도함수가 0 인 점과 모서리'는 출처 Example 9.2.3(γ′(0) = (0, 0) 인 곳에서 상에 모서리가 생기는 연속미분가능한 경로)과 같은 발상이다."
  - ref: trench-real-analysis
    loc: "5.1 Structure of ℝⁿ, Definition 5.1.10, trench_real_analysis.tex:20536–20554"
    checked: original
    note: "출처는 X₀ 에서 X₁ 로의 선분(line segment)을 X = X₀ + t(X₁ − X₀) = tX₁ + (1 − t)X₀ (0 ≤ t ≤ 1) 꼴의 점 전체로 정한다. (3)의 선분 곡선 σ_{p,q} 의 상은 이 집합이고, (3)의 두 식 (1 − t)p + tq 와 p + t(q − p) 는 출처의 두 식과 같다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 길이 계산과 출처 정의를 표본 확인했다."
added: 2026-12-03
---

:::statement
구간과 닫힌구간 $[a, b]$는 [[interval]]의 것이고, 함수와 상 $\gamma(A)$는 [[function]]와 [[image-and-preimage]]의 것이며, 함수의 제한 $\gamma|_A$는 [[adding-or-removing-an-element]]의 것이다. $n$은 자연수이고, $\mathbb{R}^n$은 [[real-function-space|실숫값 함수의 공간]]의 $\mathbb{R}^n$이며, 표준내적의 노름 $\lVert \cdot \rVert$와 [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 준다. 곡선, 곡선의 미분가능, 미분계수 $\gamma'(t)$, 도함수, 연속미분가능은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고(구간의 끝점에서도 정한다), 성분 함수 $\gamma_k$는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 것이다. 구간에는 $\mathbb{R}$의 보통 거리의 부분공간 거리와 그 거리위상을 준다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 콤팩트 부분집합은 [[compact-space]]의 것이고, 연결 부분집합은 [[connected-space|연결공간]]의 것이며, 선분과 볼록집합은 [[convex-set|볼록집합]]의 것이다. 선형사상과 $L(\mathbb{R}^n, \mathbb{R}^m)$은 [[linear-map|선형사상]]의 것이다.

**연속미분가능한 곡선.** $a$, $b$를 $a < b$인 실수라 하자. 곡선 $\gamma : [a, b] \to \mathbb{R}^n$이 연속미분가능할 때 $\gamma$를 $[a, b]$ 위의 **연속미분가능한 곡선**(continuously differentiable curve)이라 한다. 도함수 $\gamma'$이 $0_{\mathbb{R}^n}$이 아니기를 요구하지 않는다. $\gamma(a)$를 $\gamma$의 **시작점**(initial point), $\gamma(b)$를 **끝점**(terminal point)이라 하고, $\gamma(a) = \gamma(b)$이면 $\gamma$를 **닫힌 곡선**(closed curve)이라 한다. $\gamma$의 **상**(image)은 $\gamma([a, b]) = \{\gamma(t) : a \le t \le b\}$이다. $S \subseteq \mathbb{R}^n$이고 $\gamma([a, b]) \subseteq S$이면 $\gamma$를 **$S$ 안의** 곡선이라 하고, $x$, $y \in \mathbb{R}^n$이고 $\gamma(a) = x$, $\gamma(b) = y$이면 $\gamma$를 **$x$에서 $y$로 가는** 곡선이라 한다. 모든 $t \in [a, b]$에서 $\gamma(t)$가 같은 점인 곡선을 **상수 곡선**(constant curve)이라 한다.

다음이 성립한다. 아래에서 $\gamma : [a, b] \to \mathbb{R}^n$은 $[a, b]$ 위의 연속미분가능한 곡선이다.

1. (연속과 상) $\gamma$와 $\gamma' : [a, b] \to \mathbb{R}^n$은 연속이다. 상 $\gamma([a, b])$는 $\mathbb{R}^n$의 공집합이 아닌 콤팩트 부분집합이고 연결 부분집합이다.
2. (속력의 최댓값) $t$에서의 값이 $\lVert \gamma'(t) \rVert$인 실함수 $[a, b] \to \mathbb{R}$는 연속함수이고, 모든 $t \in [a, b]$에서 $\lVert \gamma'(t) \rVert \le \lVert \gamma'(t_0) \rVert$인 $t_0 \in [a, b]$가 있다.
3. (**선분 곡선**) $p$, $q \in \mathbb{R}^n$에 대하여
   $$
   \sigma_{p,q}(t) = (1 - t)p + tq
   $$
   로 정한 $\sigma_{p,q} : [0, 1] \to \mathbb{R}^n$은 $[0, 1]$ 위의 연속미분가능한 곡선이고, 모든 $t \in [0, 1]$에서 $\sigma_{p,q}(t) = p + t(q - p)$이고 $\sigma_{p,q}'(t) = q - p$이다. 시작점은 $p$, 끝점은 $q$이고, 상은 $p$와 $q$를 잇는 선분이다. $\sigma_{p,p}$는 상수 곡선이다. $C$가 $\mathbb{R}^n$의 볼록집합이고 $p$, $q \in C$이면 $\sigma_{p,q}$는 $C$ 안의 곡선이다. $\sigma_{p,q}$를 $p$에서 $q$로 가는 **선분 곡선**(segment curve)이라 한다.
4. (**뒤집은 곡선**) $t$에서의 값이 $\gamma(a + b - t)$인 함수 $\gamma^- : [a, b] \to \mathbb{R}^n$은 $[a, b]$ 위의 연속미분가능한 곡선이고, 모든 $t \in [a, b]$에서 $(\gamma^-)'(t) = -\gamma'(a + b - t)$이다. $\gamma^-$의 시작점은 $\gamma(b)$, 끝점은 $\gamma(a)$이고, 상은 $\gamma$의 상과 같으며, $(\gamma^-)^- = \gamma$이다. 또 $p$, $q \in \mathbb{R}^n$이면 $(\sigma_{p,q})^- = \sigma_{q,p}$이다. $\gamma^-$를 $\gamma$의 **뒤집은 곡선**(reversed curve)이라 한다.
5. (제한) $a \le c < d \le b$인 실수 $c$, $d$에 대하여 $\gamma|_{[c, d]} : [c, d] \to \mathbb{R}^n$은 $[c, d]$ 위의 연속미분가능한 곡선이고, 모든 $t \in [c, d]$에서 $(\gamma|_{[c, d]})'(t) = \gamma'(t)$이다. 그 시작점은 $\gamma(c)$, 끝점은 $\gamma(d)$이다.
6. (선형사상과 평행이동) $m$이 자연수이고 $T \in L(\mathbb{R}^n, \mathbb{R}^m)$, $w \in \mathbb{R}^m$이면, $t$에서의 값이 $T\gamma(t) + w$인 함수 $[a, b] \to \mathbb{R}^m$은 $[a, b]$ 위의 연속미분가능한 곡선이고, $t$에서의 도함수의 값은 $T\gamma'(t)$이다.
7. ($[0, 1]$ 위로 옮기기) $s$에서의 값이 $\gamma(a + s(b - a))$인 함수 $\tilde{\gamma} : [0, 1] \to \mathbb{R}^n$은 $[0, 1]$ 위의 연속미분가능한 곡선이고, 모든 $s \in [0, 1]$에서 $\tilde{\gamma}'(s) = (b - a)\gamma'(a + s(b - a))$이다. $\tilde{\gamma}$의 시작점, 끝점, 상은 $\gamma$의 것과 같다. 글자 $\tilde{\gamma}$는 이 번호 안에서만 쓰는 이름이다.
8. (**그래프 곡선**) $\mathbb{R}^2$의 원소 $(c_1, c_2)$는 [[real-function-space|실숫값 함수의 공간]]의 것, 곧 $1$에서의 값이 $c_1$, $2$에서의 값이 $c_2$인 함수이다. $u : [a, b] \to \mathbb{R}$가 [[continuously-differentiable|연속미분가능한]] 실함수이면 다음이 성립한다.
   1. $x$에서의 값이 $(x, u(x))$인 함수 $\beta : [a, b] \to \mathbb{R}^2$는 $[a, b]$ 위의 연속미분가능한 곡선이고, 모든 $x \in [a, b]$에서 $\beta'(x) = (1, u'(x))$이다. 시작점은 $(a, u(a))$, 끝점은 $(b, u(b))$이고, 상은 $\{(x, u(x)) : a \le x \le b\}$이다. $\beta$를 $u$의 **그래프 곡선**(graph curve)이라 한다.
   2. $y$에서의 값이 $(u(y), y)$인 함수 $\hat{\beta} : [a, b] \to \mathbb{R}^2$는 $[a, b]$ 위의 연속미분가능한 곡선이고, 모든 $y \in [a, b]$에서 $\hat{\beta}'(y) = (u'(y), 1)$이다. 시작점은 $(u(a), a)$, 끝점은 $(u(b), b)$이고, 상은 $\{(u(y), y) : a \le y \le b\}$이다. $\hat{\beta}$를 $u$의 **좌표를 뒤바꾼 그래프 곡선**이라 한다.

   글자 $\beta$, $\hat{\beta}$는 이 번호 안에서만 쓰는 이름이다.

선분 곡선 $\sigma_{p,q}$와 뒤집은 곡선 $\gamma^-$는 $\mathbb{R}^n$의 곡선이다. 복소해석의 선분 경로와 뒤집은 경로(값이 복소수인 C¹ 경로), 위상수학 2 의 거꾸로 가는 연속 경로($[0, 1]$ 위의 연속함수)와 같은 글자를 쓰지만 다른 대상이다.
:::

:::english
Intervals and closed intervals $[a, b]$ are those of the entry on intervals; functions, images $\gamma(A)$ and restrictions $\gamma|_A$ are as before. $n$ is a natural number, $\mathbb{R}^n$ is the space of real-valued functions on $\{1, \dots, n\}$, with the norm of the standard inner product, the Euclidean metric and its metric topology. Curves, differentiability of curves, derivatives $\gamma'(t)$ and continuous differentiability are those of the entry on derivatives of curves (also at endpoints of the interval), and the component functions $\gamma_k$ are those of the entry on continuity of $\mathbb{R}^m$-valued maps. Intervals carry the subspace metric of the usual metric of $\mathbb{R}$ and its metric topology.

**Continuously differentiable curves.** Let $a$, $b$ be real numbers with $a < b$. When a curve $\gamma : [a, b] \to \mathbb{R}^n$ is continuously differentiable, $\gamma$ is called a **continuously differentiable curve** on $[a, b]$. The derivative $\gamma'$ is not required to be nonzero. $\gamma(a)$ is the **initial point** of $\gamma$, $\gamma(b)$ its **terminal point**, and $\gamma$ is a **closed curve** if $\gamma(a) = \gamma(b)$. The **image** of $\gamma$ is $\gamma([a, b])$. If $S \subseteq \mathbb{R}^n$ and $\gamma([a, b]) \subseteq S$, then $\gamma$ is a curve **in $S$**; if $\gamma(a) = x$ and $\gamma(b) = y$, then $\gamma$ is a curve **from $x$ to $y$**. A curve whose values are all the same point is a **constant curve**.

The following hold, where $\gamma : [a, b] \to \mathbb{R}^n$ is a continuously differentiable curve on $[a, b]$.

1. (Continuity and image) $\gamma$ and $\gamma'$ are continuous. The image $\gamma([a, b])$ is a nonempty compact and connected subset of $\mathbb{R}^n$.
2. (Maximum speed) The real function with value $\lVert \gamma'(t) \rVert$ at $t$ is continuous on $[a, b]$, and there is $t_0 \in [a, b]$ with $\lVert \gamma'(t) \rVert \le \lVert \gamma'(t_0) \rVert$ for all $t \in [a, b]$.
3. (**Segment curves**) For $p$, $q \in \mathbb{R}^n$, the function $\sigma_{p,q} : [0, 1] \to \mathbb{R}^n$ given by $\sigma_{p,q}(t) = (1 - t)p + tq$ is a continuously differentiable curve on $[0, 1]$ with $\sigma_{p,q}(t) = p + t(q - p)$ and $\sigma_{p,q}'(t) = q - p$ for all $t$. Its initial point is $p$, its terminal point $q$, and its image is the line segment joining $p$ and $q$. $\sigma_{p,p}$ is a constant curve. If $C$ is a convex subset of $\mathbb{R}^n$ and $p$, $q \in C$, then $\sigma_{p,q}$ is a curve in $C$. It is called the **segment curve** from $p$ to $q$.
4. (**Reversed curves**) The function $\gamma^- : [a, b] \to \mathbb{R}^n$ with value $\gamma(a + b - t)$ at $t$ is a continuously differentiable curve on $[a, b]$ with $(\gamma^-)'(t) = -\gamma'(a + b - t)$. Its initial point is $\gamma(b)$, its terminal point $\gamma(a)$, its image is that of $\gamma$, and $(\gamma^-)^- = \gamma$. Also $(\sigma_{p,q})^- = \sigma_{q,p}$. It is called the **reversed curve** of $\gamma$.
5. (Restriction) For real numbers $c$, $d$ with $a \le c < d \le b$, $\gamma|_{[c, d]}$ is a continuously differentiable curve on $[c, d]$ with $(\gamma|_{[c, d]})'(t) = \gamma'(t)$, initial point $\gamma(c)$ and terminal point $\gamma(d)$.
6. (Linear maps and translations) If $m$ is a natural number, $T \in L(\mathbb{R}^n, \mathbb{R}^m)$ and $w \in \mathbb{R}^m$, then the function $[a, b] \to \mathbb{R}^m$ with value $T\gamma(t) + w$ at $t$ is a continuously differentiable curve on $[a, b]$ whose derivative at $t$ is $T\gamma'(t)$.
7. (Moving to $[0, 1]$) The function $\tilde{\gamma} : [0, 1] \to \mathbb{R}^n$ with value $\gamma(a + s(b - a))$ at $s$ is a continuously differentiable curve on $[0, 1]$ with $\tilde{\gamma}'(s) = (b - a)\gamma'(a + s(b - a))$, and it has the same initial point, terminal point and image as $\gamma$. The letter $\tilde{\gamma}$ is a name used only in this item.
8. (**Graph curves**) An element $(c_1, c_2)$ of $\mathbb{R}^2$ is the function with value $c_1$ at $1$ and $c_2$ at $2$. If $u : [a, b] \to \mathbb{R}$ is a continuously differentiable real function, then:
   1. The function $\beta : [a, b] \to \mathbb{R}^2$ with value $(x, u(x))$ at $x$ is a continuously differentiable curve on $[a, b]$ with $\beta'(x) = (1, u'(x))$ for all $x \in [a, b]$, initial point $(a, u(a))$, terminal point $(b, u(b))$ and image $\{(x, u(x)) : a \le x \le b\}$. It is called the **graph curve** of $u$.
   2. The function $\hat{\beta} : [a, b] \to \mathbb{R}^2$ with value $(u(y), y)$ at $y$ is a continuously differentiable curve on $[a, b]$ with $\hat{\beta}'(y) = (u'(y), 1)$ for all $y \in [a, b]$, initial point $(u(a), a)$, terminal point $(u(b), b)$ and image $\{(u(y), y) : a \le y \le b\}$. It is called the **graph curve of $u$ with swapped coordinates**.

   The letters $\beta$, $\hat{\beta}$ are names used only in this item.

The segment curve $\sigma_{p,q}$ and the reversed curve $\gamma^-$ are curves in $\mathbb{R}^n$; they use the same letters as the segment paths and reversed paths of complex analysis (complex-valued) and the reversed continuous paths of Topology 2 (continuous functions on $[0, 1]$), but they are different objects.
:::

## 직관

연속미분가능한 곡선은 시각 $a$부터 $b$까지 $\mathbb{R}^n$ 안을 움직이는 점의 기록이고, 그 속도 $\gamma'(t)$가 시각에 따라 끊김 없이 바뀝니다. 곡선은 함수 자신이지 지나간 자리(상)가 아닙니다. $p \ne q$이면 $\sigma_{p,q}$와 $\sigma_{q,p}$는 상이 같은 선분이지만 시작점이 다른, 방향이 반대인 두 곡선이고((4)), 그 선분을 한 번 갔다 돌아오는 곡선도 상은 같습니다.

도함수가 $0$이 되는 점을 막지 않습니다. 점이 잠시 멈추는 것도 움직임의 기록이고, 뒤에서 곡선을 이어 붙이거나 다시 매길 때 멈추는 점이 자연스럽게 생기기 때문입니다. 그래서 상수 곡선 $\sigma_{p,p}$도 연속미분가능한 곡선입니다. 한 점에서 도함수가 $0$이면 상에 모서리가 생길 수 있습니다(아래 반례).

이 사이트에는 비슷한 이름이 여럿 있습니다. 복소해석의 [[path-in-the-complex-plane|C¹ 경로]]는 값이 복소수인 연속미분가능한 함수이고, 위상수학 2 의 [[continuous-path|연속 경로]]는 $[0, 1]$ 위의 연속함수이며, 그래프 이론의 경로는 꼭짓점의 유한 열입니다. 이 강의의 곡선은 값이 $\mathbb{R}^n$에 있고 닫힌구간이 아무것이어도 되며 연속미분가능합니다.

## 증명

:::idea
(1), (2)는 닫힌구간의 콤팩트성과 연결성, 연속 상, 최대·최소 정리입니다. (3)–(8)은 성분마다 해석학 입문의 연속미분가능한 함수의 규칙(일차함수, 합성, 제한)을 쓰고, 곡선의 계산 규칙으로 모읍니다.
:::

:::hint
(4)에서 $u(t) = a + b - t$로 두면 $u$는 $[a, b]$를 $[a, b]$로 보내고 $u(u(t)) = t$입니다. 성분 $\gamma_k$마다 $\gamma_k \circ u$에 합성의 규칙을 씁니다.
:::

:::proof
"곡선 (n)"은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 번호, "연속미분 (n)"은 [[continuously-differentiable|연속미분가능한 함수]]의 번호, "ℝᵐ 연속 (n)"은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 번호이다. $\mathbb{R}^n$의 두 원소는 모든 $k$에서 값이 같을 때 같고, $\mathbb{R}^n$의 합과 스칼라배는 $k$에서의 값의 합과 곱이다([[real-function-space|실숫값 함수의 공간]]). 그래서 곡선의 미분계수의 $k$번째 값은 $\gamma_k'(t)$이다(곡선의 정의).

**1의 증명.** 곡선 (5)에 의해 $\gamma$는 $[a, b]$에서 미분가능하고 $\gamma'$은 연속이며, 곡선 (2)에 의해 $\gamma$는 연속이다. [[metric-subspace-topology|거리공간의 부분공간 위상]]의 (2)에 의해 $[a, b]$에 준 위상은 보통 위상의 부분공간 위상이다. [[closed-interval-is-compact|닫힌구간의 콤팩트성]]의 (1)에 의해 $[a, b]$는 콤팩트 공간이고, [[continuous-image-of-compact|연속 상의 콤팩트성]]의 (1)에 의해 $\gamma([a, b])$는 $\mathbb{R}^n$의 콤팩트 부분집합이다. [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)에 의해 $[a, b]$는 $\mathbb{R}$의 연결 부분집합, 곧 부분공간 위상을 준 $[a, b]$는 연결공간이고, [[continuous-image-of-connected|연결집합의 연속 상]]의 (1)에 의해 $\gamma([a, b])$는 $\mathbb{R}^n$의 연결 부분집합이다. $a \in [a, b]$이므로 $\gamma(a) \in \gamma([a, b])$이고 상은 공집합이 아니다.

**2의 증명.** (1)에 의해 $\gamma'$은 연속이므로 ℝᵐ 연속 (3)에 의해 $t$에서의 값이 $\lVert \gamma'(t) \rVert$인 함수 $v : [a, b] \to \mathbb{R}$는 연속이다($\mathbb{R}$에는 보통 위상). [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)에 의해 $v$는 해석학 입문의 뜻의 연속함수이다. [[extreme-value-theorem|최대·최소 정리]]의 (2)에 의해 $v$가 최댓값을 갖는 점 $t_0 \in [a, b]$가 있고, 모든 $t \in [a, b]$에서 $v(t) \le v(t_0)$이다.

**3의 증명.** $0 \le t \le 1$인 실수 $t$에서, [[vector-space-basic-properties|벡터공간의 기본 성질]]과 벡터공간의 공리에 의해 $(1 - t)p + tq = p - tp + tq = p + t(q - p)$이다. 곡선 (4)를 $I = [0, 1]$, $a$ 자리에 $p$, $v$ 자리에 $q - p$를 두고 쓰면 $\sigma_{p,q}$는 연속미분가능하고 모든 $t$에서 $\sigma_{p,q}'(t) = q - p$이다. $\sigma_{p,q}(0) = 1p + 0q = p$이고 $\sigma_{p,q}(1) = 0p + 1q = q$이다. 상 $\sigma_{p,q}([0, 1]) = \{(1 - t)p + tq : 0 \le t \le 1\}$은 [[convex-set|볼록집합]]의 정의의 $p$와 $q$를 잇는 선분과 같은 집합이다. $p = q$이면 모든 $t$에서 $\sigma_{p,p}(t) = p + t(p - p) = p + t0_{\mathbb{R}^n} = p$이므로 $\sigma_{p,p}$는 상수 곡선이다. $C$가 볼록이고 $p$, $q \in C$이면 볼록의 정의에 의해 $0 \le t \le 1$인 모든 $t$에서 $(1 - t)p + tq \in C$이므로 상이 $C$의 부분집합이다.

**4의 증명.** $u(t) = a + b - t$로 정한 함수 $u : [a, b] \to \mathbb{R}$를 생각하자. $a \le t \le b$이면 [[order-properties-of-reals|실수의 순서 성질]]에 의해 $a = a + b - b \le a + b - t \le a + b - a = b$이므로 $u(t) \in [a, b]$이고, $u$를 $u : [a, b] \to [a, b]$로 볼 수 있다. 연속미분 (4)를 $m = -1$, $k = a + b$에 쓰면 $u$는 연속미분가능하고 $u'$은 값이 $-1$인 상수함수이다. $k \in \{1, \dots, n\}$마다 $\gamma_k : [a, b] \to \mathbb{R}$는 연속미분가능하므로(곡선의 정의) 연속미분 (5)를 $I_1 = I_2 = [a, b]$, $g = u$, $f = \gamma_k$에 쓰면 $\gamma_k \circ u$는 연속미분가능하고 $(\gamma_k \circ u)'(t) = \gamma_k'(a + b - t) \cdot (-1)$이다. $\gamma^-$의 $k$번째 성분 함수는 $\gamma_k \circ u$이므로 $\gamma^-$는 연속미분가능하고, $(\gamma^-)'(t)$와 $-\gamma'(a + b - t)$는 모든 $k$에서 값이 $-\gamma_k'(a + b - t)$로 같아 $(\gamma^-)'(t) = -\gamma'(a + b - t)$이다. $\gamma^-(a) = \gamma(b)$, $\gamma^-(b) = \gamma(a)$이다. 모든 $t \in [a, b]$에서 $u(u(t)) = a + b - (a + b - t) = t$이므로 $(\gamma^-)^-(t) = \gamma^-(u(t)) = \gamma(u(u(t))) = \gamma(t)$이고 $(\gamma^-)^- = \gamma$이다. 상: $\gamma^-([a, b]) = \gamma(u([a, b])) \subseteq \gamma([a, b])$이고, $t \in [a, b]$이면 $\gamma(t) = \gamma(u(u(t))) = \gamma^-(u(t))$이며 $u(t) \in [a, b]$이므로 $\gamma([a, b]) \subseteq \gamma^-([a, b])$이다. 마지막으로 $t \in [0, 1]$이면 $(\sigma_{p,q})^-(t) = \sigma_{p,q}(0 + 1 - t) = tp + (1 - t)q = (1 - t)q + tp = \sigma_{q,p}(t)$이다.

**5의 증명.** $c < d$이므로 $[c, d]$는 닫힌구간이고, $a \le c$, $d \le b$이므로 $[c, d] \subseteq [a, b]$이다. 각 $k$에서 $\gamma_k$가 연속미분가능하므로 연속미분 (2)를 $J = [c, d]$에 쓰면 $\gamma_k|_{[c, d]}$는 연속미분가능하고 $(\gamma_k|_{[c, d]})' = \gamma_k'|_{[c, d]}$이다. $\gamma|_{[c, d]}$의 $k$번째 성분 함수는 $\gamma_k|_{[c, d]}$이므로 $\gamma|_{[c, d]}$는 연속미분가능하고, 모든 $t \in [c, d]$에서 두 원소 $(\gamma|_{[c, d]})'(t)$와 $\gamma'(t)$는 $k$에서의 값이 $\gamma_k'(t)$로 같다. 시작점은 $\gamma|_{[c, d]}(c) = \gamma(c)$, 끝점은 $\gamma(d)$이다.

**6의 증명.** 곡선 (5)에 의해 $\gamma$는 모든 점에서 미분가능하다. 곡선 (4)를 $a$ 자리에 $w$, $v$ 자리에 $0_{\mathbb{R}^m}$을 두고 쓰면 값이 늘 $w$인 상수 곡선 $\omega : [a, b] \to \mathbb{R}^m$은 미분가능하고 도함수의 값이 늘 $0_{\mathbb{R}^m}$이다. 곡선 (3)에 의해 $T \circ \gamma$는 모든 $t$에서 미분가능하고 $(T \circ \gamma)'(t) = T\gamma'(t)$이며, 다시 곡선 (3)에 의해 $\eta = T \circ \gamma + \omega$는 모든 $t$에서 미분가능하고 $\eta'(t) = T\gamma'(t) + 0_{\mathbb{R}^m} = T\gamma'(t)$이다. 곧 $\eta' = T \circ \gamma'$이다. $\gamma'$은 (1)에 의해 연속이고 $T$는 ℝᵐ 연속 (4)의 (iii)에 의해 연속이므로 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $\eta'$은 연속이다. 곡선 (5)에 의해 $\eta$는 연속미분가능하다.

**7의 증명.** $h(s) = a + s(b - a)$로 정한 함수 $h : [0, 1] \to \mathbb{R}$를 생각하자. $0 < b - a$이므로 $0 \le s \le 1$이면 [[order-properties-of-reals|실수의 순서 성질]]에 의해 $0 \le s(b - a) \le b - a$이고 $a \le h(s) \le b$이다. 그래서 $h$를 $h : [0, 1] \to [a, b]$로 볼 수 있다. 연속미분 (4)를 $m = b - a$, $k = a$에 쓰면 $h$는 연속미분가능하고 $h'$은 값이 $b - a$인 상수함수이다. 각 $k$에서 연속미분 (5)를 $I_1 = [0, 1]$, $I_2 = [a, b]$, $g = h$, $f = \gamma_k$에 쓰면, $\tilde{\gamma}$의 $k$번째 성분 함수 $\gamma_k \circ h$는 연속미분가능하고 $(\gamma_k \circ h)'(s) = \gamma_k'(h(s))(b - a)$이다. 따라서 $\tilde{\gamma}$는 연속미분가능하고 $\tilde{\gamma}'(s)$와 $(b - a)\gamma'(h(s))$는 모든 $k$에서 값이 같다. $\tilde{\gamma}(0) = \gamma(a)$, $\tilde{\gamma}(1) = \gamma(b)$이다. 상: $\tilde{\gamma}([0, 1]) = \gamma(h([0, 1])) \subseteq \gamma([a, b])$이다. 거꾸로 $t \in [a, b]$이면 $s = (t - a)(b - a)^{-1}$은 $0 \le s \le 1$이고(순서 성질) $h(s) = a + (t - a) = t$이므로 $\gamma(t) = \tilde{\gamma}(s) \in \tilde{\gamma}([0, 1])$이다.

**8의 증명.** 연속미분 (4)를 기울기 $1$, 상수항 $0$에 쓰면 $x$에서의 값이 $x$인 함수 $\iota : [a, b] \to \mathbb{R}$는 연속미분가능하고 $\iota'$은 값이 $1$인 상수함수이다. (i): $\beta$의 $1$번째 성분 함수는 $\iota$이고 $2$번째 성분 함수는 $u$이며, 둘 다 연속미분가능하므로 곡선의 정의에 의해 $\beta$는 연속미분가능한 곡선이다. 미분계수의 $k$번째 값은 $\beta_k'(x)$이므로 $\beta'(x)$는 $1$에서의 값이 $\iota'(x) = 1$, $2$에서의 값이 $u'(x)$인 원소, 곧 $(1, u'(x))$이다. $\beta(a) = (a, u(a))$, $\beta(b) = (b, u(b))$이고, 상은 정의에 의해 $\{\beta(x) : a \le x \le b\} = \{(x, u(x)) : a \le x \le b\}$이다. (ii): $\hat{\beta}$의 성분 함수는 차례로 $u$와 $\iota$이므로 같은 방식으로 $\hat{\beta}$는 연속미분가능한 곡선이고 $\hat{\beta}'(y) = (u'(y), 1)$이며, 시작점, 끝점, 상도 같은 방식으로 정해진다. $\blacksquare$
:::

## 예시와 반례

:::example[정사각형의 한 변]
$p = (0, 0)$, $q = (1, 0)$이면 (3)에 의해 $\sigma_{p,q}(t) = (t, 0)$이고 $\sigma_{p,q}'(t) = (1, 0)$입니다. 뒤집은 곡선은 (4)에 의해 $\sigma_{q,p}(t) = (1 - t, 0)$이고 도함수는 $(-1, 0)$입니다. 두 곡선의 상은 모두 선분 $\{(t, 0) : 0 \le t \le 1\}$이지만, 하나는 $(0, 0)$에서 출발하고 다른 하나는 $(1, 0)$에서 출발합니다.
:::

:::example[포물선 조각]
$\gamma(t) = (t, t^2)$로 정한 $\gamma : [-1, 1] \to \mathbb{R}^2$는 성분 $t$와 $t^2$가 연속미분가능하므로 연속미분가능한 곡선이고 $\gamma'(t) = (1, 2t)$입니다. $\lVert \gamma'(t) \rVert^2 = 1 + 4t^2$는 $t = \pm 1$에서 가장 크므로 (2)의 $t_0$으로 $1$도 $-1$도 잡을 수 있습니다. $t_0$은 하나로 정해지지 않습니다. (7)로 $[0, 1]$ 위로 옮기면 $\tilde{\gamma}(s) = (2s - 1, (2s - 1)^2)$이고 $\tilde{\gamma}'(s) = 2\gamma'(2s - 1) = (2, 4(2s - 1))$입니다.
:::

:::counterexample[도함수가 0 인 점과 모서리]
$\gamma(t) = (t^2, t^3)$으로 정한 $\gamma : [-1, 1] \to \mathbb{R}^2$는 연속미분가능한 곡선이고 $\gamma'(t) = (2t, 3t^2)$이므로 $\gamma'(0) = (0, 0)$입니다. 상의 점 $(t^2, t^3)$은 첫째 좌표가 늘 $0$ 이상이고, $t < 0$인 갈래는 둘째 좌표가 음수, $t > 0$인 갈래는 양수인 채로 원점에서 만납니다. 그래서 상은 원점에서 뾰족한 모양이 됩니다. 도함수가 $0$이 아니기를 요구하지 않으므로 연속미분가능한 곡선의 상에도 이런 꺾인 점이 있을 수 있습니다.
:::

## 확인 질문

:::check[$\sigma_{p,q}$의 상이 $\sigma_{q,p}$의 상과 같은 까닭은?]
(4)에 의해 $\sigma_{q,p} = (\sigma_{p,q})^-$이고, 뒤집은 곡선의 상은 원래 곡선의 상과 같습니다.
:::

:::check[상수 곡선은 닫힌 곡선인가?]
그렇습니다. 모든 $t$에서 값이 같으므로 $\gamma(a) = \gamma(b)$입니다. 상은 한 점 집합입니다.
:::

:::check[$\gamma$가 닫힌 곡선이면 $\gamma^-$도 닫힌 곡선인가?]
그렇습니다. (4)에 의해 $\gamma^-$의 시작점은 $\gamma(b)$, 끝점은 $\gamma(a)$이고 둘이 같습니다.
:::
