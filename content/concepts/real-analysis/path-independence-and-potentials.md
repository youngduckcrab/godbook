---
title: 경로 독립과 퍼텐셜
title_en: Path Independence and Potentials
aliases: [경로 독립과 퍼텐셜, 경로 독립이면 퍼텐셜이 있다, 퍼텐셜의 존재와 경로 독립, path independence and potentials, path independence implies existence of a potential]
kind: theorem
field: real-analysis
msc: ["26B20"]
level: undergrad
summary: "열린집합 U ⊆ ℝⁿ 위의 벡터장 F 에 대하여, 선적분이 U 에서 경로 독립인 것과 U 안의 모든 닫힌 곡선열에서 선적분이 0 인 것은 같고, 퍼텐셜이 있으면 둘 다 성립한다. U 가 연결 열린집합이면 거꾸로 경로 독립에서 퍼텐셜이 나와 셋이 같은 말이 된다. 그 퍼텐셜은 한 점 p 에서 x 로 가는 곡선열을 따른 선적분으로 정한 함수이고, 모든 퍼텐셜은 그것에 상수를 더한 것이다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, limit-of-a-function, derivative, riemann-integral, linearity-of-the-integral, monotonicity-of-the-integral, standard-basis, open-ball, open-set-in-metric-space, convex-set, continuity-of-maps-into-rn, partial-derivative, curve-on-a-closed-interval, chain-of-curves, connected-space, zero-derivative-on-connected-open-set, polygonal-connectedness-of-open-sets, vector-field-and-line-integral, properties-of-line-integrals, potential-of-a-vector-field, fundamental-theorem-for-line-integrals, path-independent-line-integrals]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.3.1소절 Path independent integrals, Definition 9.3.2 뒤의 path connected 정의와 각주 (p.83), Proposition 9.3.3 과 증명 (pp.84–85), Proposition 9.3.4 와 증명 (pp.85–86); 9.3.2소절 Vector fields, Definition 9.3.8 뒤 문단 (p.88); 9.3.3소절 Exercises, Exercise 9.3.3, Exercise 9.3.8, Exercise 9.3.9 (p.89)"
    checked: original
    note: "출처 Proposition 9.3.3 은 경로연결인 열린집합 U 위의 일차 미분형식 ω 에 대하여 적분이 경로 독립인 것과 ω = df 인 연속미분가능한 f 가 있는 것이 같다고 진술하고, p 를 고정하면 f(x) = C + ∫_p^x ω 라고 적는다. (3)의 (iii)(퍼텐셜은 g_p 에 상수를 더한 것뿐)은 이 문장과 같은 내용이다. 출처의 앞 방향 증명은 f(x) := ∫_p^x ω 로 두고, x 를 지나 x + he_j 로 가는 경로로 f(x + he_j) − f(x) 를 x 에서 x + he_j 로 가는 적분으로 쓴 뒤, 선분 γ(t) = x + the_j 를 따라 (1/h)∫ = ∫_0^1 ω_j(x + the_j) dt 로 계산하고 ω_j 의 x 에서의 연속으로 극한이 ω_j(x) 임을 보인다. (3)의 (ii)와 (4)는 이 증명을 벡터장으로 쓴 것이고, (4)는 그 계산 단계를 진술로 올린 것이다. 출처 Proposition 9.3.4 는 같은 U 에서 ω = df 인 f 가 있는 것과 모든 조각마다 매끄러운 닫힌 경로에서 적분이 0 인 것이 같다고 진술한다. 출처의 경로연결(path connected)은 두 점을 조각마다 매끄러운 경로로 이을 수 있다는 뜻이다. 출처는 연결 열린집합이 경로연결이라는 것을 연습문제(Exercise 9.3.8)로 남기고, 각주는 열린집합에서는 연속 경로로 정의한 것과 같다고 하며 연습문제를 가리킨다(Exercise 9.3.9). 이 항목은 '연결 열린집합'을 가정하고 열린집합의 꺾은선 연결로 곡선열을 얻는다. 출처의 뒤 방향 증명은 매끄러운 경로에 대해서만 하고 조각마다 매끄러운 경로는 Exercise 9.3.3 으로 남긴다. 출처 Definition 9.3.8 뒤 문단은 벡터장 v 의 경로 적분이 경로 독립인 것과 v = ∇f 인 것이 같다고 적는다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 예의 퍼텐셜·값(11, 2ab)과 출처 위치(Example 9.2.13, 9.3.7, Exercise 9.3.8–9.3.9)를 표본 확인했다."
added: 2026-12-03
---

:::statement
벡터장과 그 성분 $F_j$, 선적분 $\int_\Gamma F$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이고, 경로 독립은 [[path-independent-line-integrals|경로 독립인 선적분]]의 것이며, 퍼텐셜은 [[potential-of-a-vector-field|퍼텐셜]]의 것이다. 곡선열과 그 시작점, 끝점, 닫힌 곡선열, "$S$ 안의", "$x$에서 $y$로 가는" 곡선열은 [[chain-of-curves|곡선열]]의 것이고, 선분 곡선 $\sigma_{p,q}$는 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이다. 연결 열린집합은 [[zero-derivative-on-connected-open-set|연결 열린집합에서 도함수가 0 인 사상]]의 것이고, 편도함수 $\partial_j g$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이며, $e_1, \dots, e_n$은 [[standard-basis|표준기저]]이다. 아래에서 $n$은 자연수, $U$는 $\mathbb{R}^n$의 열린집합, $F$는 $U$ 위의 벡터장이고, 다음 세 조건을 생각한다.

- (가) $F$의 선적분이 $U$에서 경로 독립이다.
- (나) $F$에 퍼텐셜이 있다.
- (다) $U$ 안의 모든 닫힌 곡선열 $\Gamma$에서 $\int_\Gamma F = 0$이다.

다음이 성립한다.

1. (아무 열린집합) (가)와 (다)는 같은 말이고, (나)이면 (가)이다.
2. (연결 열린집합) $U$가 연결 열린집합이면 (가), (나), (다)는 서로 같은 말이다.
3. (퍼텐셜 만들기) $U$가 공집합이 아닌 연결 열린집합이고 (가)가 성립하며 $p \in U$라 하자.
   - (i) 모든 $x \in U$에 $p$에서 $x$로 가는 $U$ 안의 곡선열이 있고, 그런 곡선열 $\Gamma$를 따른 $\int_\Gamma F$는 $\Gamma$에 상관없이 같은 실수이다. 그 실수를 $g_p(x)$로 쓴다.
   - (ii) 함수 $g_p : U \to \mathbb{R}$는 $F$의 퍼텐셜이고 $g_p(p) = 0$이다.
   - (iii) 함수 $g : U \to \mathbb{R}$가 $F$의 퍼텐셜인 것은 정확히 모든 $x \in U$에서 $g(x) = g_p(x) + c$인 실수 $c$가 있을 때이다. 이때 $c = g(p)$이다.
4. (선분으로 구하는 편도함수) $g : U \to \mathbb{R}$이고 $x \in U$, $j \in \{1, \dots, n\}$이라 하자. 실수 $\rho > 0$이 $B(x, \rho) \subseteq U$를 만족하고, $0 < |h| < \rho$인 모든 실수 $h$에서
   $$
   g(x + he_j) - g(x) = \int_{\sigma_{x,\, x + he_j}} F
   $$
   이면, $\partial_j g(x)$가 있고 $\partial_j g(x) = F_j(x)$이다. 여기서 $\sigma_{x,\, x + he_j}$는 $U$ 안의 곡선이다.

(3)의 글자 $g_p$는 이 항목에서만 쓰는 이름이다.
:::

:::english
Let $U \subseteq \mathbb{R}^n$ be open and $F$ a vector field on $U$. Consider (a) the line integral of $F$ is path independent in $U$; (b) $F$ has a potential; (c) $\int_\Gamma F = 0$ for every closed chain $\Gamma$ in $U$.

1. For every open $U$, (a) and (c) are equivalent and (b) implies (a).
2. If $U$ is a connected open set, (a), (b), (c) are equivalent.
3. If $U$ is a nonempty connected open set, (a) holds and $p \in U$: (i) every $x \in U$ is joined to $p$ by a chain in $U$, and the integral along such a chain does not depend on the chain; call it $g_p(x)$. (ii) $g_p$ is a potential of $F$ with $g_p(p) = 0$. (iii) $g$ is a potential of $F$ iff $g = g_p + c$ for a constant $c$, and then $c = g(p)$.
4. (Partial derivatives along segments) If $B(x, \rho) \subseteq U$ and $g(x + he_j) - g(x) = \int_{\sigma_{x, x + he_j}} F$ for all $0 < |h| < \rho$, then $\partial_j g(x)$ exists and equals $F_j(x)$.
:::

## 직관

$n = 1$에서 이 정리는 익숙한 사실입니다. 열린구간 위의 연속함수 $f$는 한 점 $p$에서 $x$까지 적분한 함수를 원시함수로 갖고, 원시함수는 그것에 상수를 더한 것뿐입니다. (3)은 $n$이 커져도 같은 일을 합니다. $p$에서 $x$까지 가는 길은 이제 여러 가지이지만, 경로 독립이면 어느 길로 적분해도 값이 같으므로 그 값으로 함수 $g_p$를 정할 수 있습니다.

$g_p$의 $j$번째 편도함수를 구하려면 $x$에서 $e_j$ 방향으로 조금 움직였을 때 $g_p$가 얼마나 변하는지 보면 됩니다. $x$까지 가는 길에 $x$에서 $x + he_j$까지의 짧은 선분을 이어 붙이면 $x + he_j$까지 가는 길이 되므로, 그 변화는 짧은 선분을 따른 적분입니다((4)). 짧은 선분 위에서 $F$는 거의 $F(x)$이고 선분의 방향은 $e_j$이므로, 그 적분을 $h$로 나눈 것은 $F_j(x)$에 가깝습니다.

연결이라는 가정은 $p$에서 모든 점까지 가는 길이 있게 하는 데 씁니다. 연결 열린집합에서는 어느 두 점이나 그 안의 꺾은선으로 이어지기 때문입니다.

## 증명

:::idea
(1)은 [[path-independent-line-integrals|경로 독립인 선적분]]의 (1)과 (3)입니다. (2)의 남은 방향은 (3)이고, (3)의 핵심은 (4)입니다. (4)에서 선분 위의 적분을 $h \int_0^1 F_j(x + the_j)\,dt$로 바꾸고, $F_j$의 연속으로 $F_j(x + the_j)$와 $F_j(x)$의 차를 작게 만듭니다.
:::

:::proof
"경로 독립 ($n$)", "곡선 ($n$)", "곡선열 ($n$)", "성질 ($n$)", "퍼텐셜 ($n$)", "기본정리 ($n$)"은 차례로 [[path-independent-line-integrals|경로 독립인 선적분]], [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]], [[chain-of-curves|곡선열]], [[properties-of-line-integrals|선적분의 성질]], [[potential-of-a-vector-field|퍼텐셜]], [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 번호이다.

**1의 증명.** 경로 독립 (1)과 (3)이다.

**4의 증명.** $0 < |h| < \rho$라 하자. $\lVert (x + he_j) - x \rVert = |h| < \rho$이므로 $x + he_j \in B(x, \rho)$이다. [[convex-set|볼록집합]]의 (3)에 의해 $B(x, \rho)$는 볼록이므로, 곡선 (3)에 의해 $\sigma_{x,\, x + he_j}$는 상이 $B(x, \rho) \subseteq U$에 포함되는 곡선, 곧 $U$ 안의 곡선이다. 그 도함수는 늘 $he_j$이고, 이것의 $j$번째 성분은 $h$, 나머지 성분은 $0$이다. 그래서 [[vector-field-and-line-integral|벡터장의 선적분]]의 (1)에 의해 $t \in [0, 1]$에서 피적분함수의 값은 $h F_j(x + the_j)$이고, 이 함수는 연속이고 리만 적분가능하다. $u(t) = F_j(x + the_j)$로 두면 $u$는 그 함수에 $h^{-1}$을 곱한 것이므로 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 리만 적분가능하다. 가정과 같은 번호에 의해 $g(x + he_j) - g(x) = \int_0^1 h\,u(t)\,dt = h \int_0^1 u(t)\,dt$이므로
$$
\begin{aligned}
&\frac{g(x + he_j) - g(x)}{h} - F_j(x) \\
&\quad = \int_0^1 u(t)\,dt - F_j(x) \\
&\quad = \int_0^1 (u(t) - F_j(x))\,dt
\end{aligned}
$$
이다. 마지막 등호는 상수함수 $F_j(x)$의 $[0, 1]$ 위의 적분이 $F_j(x)$라는 것([[riemann-integral]]의 (5))과 적분의 선형성의 (4)이다.

$\varepsilon > 0$이라 하자. $F$는 연속이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (1)에 의해 $F_j$는 $x$에서 연속이고, $\lVert y - x \rVert < \delta_0$인 모든 $y \in U$에서 $|F_j(y) - F_j(x)| < \varepsilon / 2$인 $\delta_0 > 0$이 있다. $\delta$를 $\delta_0$과 $\rho$ 가운데 작은 것으로 두자. $0 < |h| < \delta$이고 $t \in [0, 1]$이면 $\lVert (x + the_j) - x \rVert = t|h| \le |h| < \delta_0$이므로 $|u(t) - F_j(x)| < \varepsilon / 2$이다. [[monotonicity-of-the-integral|적분의 단조성]]의 (5)와 (3), 그리고 상수함수의 적분에 의해
$$
\begin{aligned}
&\left| \int_0^1 (u(t) - F_j(x))\,dt \right| \\
&\quad \le \int_0^1 \frac{\varepsilon}{2}\,dt = \frac{\varepsilon}{2} < \varepsilon
\end{aligned}
$$
이다. 이제 $\alpha(\tau) = g(x + \tau e_j)$로 정한 $\alpha : (-\rho, \rho) \to \mathbb{R}$를 보자([[partial-derivative|편도함수와 방향 미분계수]]의 (1)의 (i)에 의해 $\rho$는 그 정의의 조건을 만족한다). 위의 어림은 $\alpha$의 $0$에서의 차분몫이 $0 < |h| < \delta$에서 $F_j(x)$와 $\varepsilon$보다 덜 다르다는 것이므로, [[limit-of-a-function]]과 [[derivative|미분계수와 도함수]]의 정의에 의해 $\alpha$는 $0$에서 미분가능하고 $\alpha'(0) = F_j(x)$이다. 편도함수의 정의에 의해 $\partial_j g(x) = F_j(x)$이다.

**3의 증명.** (i) $U$는 연결 열린집합이므로 [[polygonal-connectedness-of-open-sets|열린집합의 꺾은선 연결]]의 (5)에 의해 그 (2)의 (다)가 $S = U$에서 성립한다. 곧 $p$에서 $x$로 가는 $U$ 안의 곡선열이 있다. 그런 두 곡선열은 시작점이 같고 끝점이 같으므로 (가)에 의해 선적분이 같다. 그래서 $g_p(x)$는 "$p$에서 $x$로 가는 $U$ 안의 곡선열 $\Gamma$로서 $\int_\Gamma F$가 그 수인 것이 있다"는 조건으로 하나로 정해지는 실수이고, 곡선열을 하나 골라 둘 필요가 없다.

(ii) $(\sigma_{p,p})$는 $p$에서 $p$로 가는 $U$ 안의 곡선열이고(곡선 (3), 곡선열 (1)) 상수 곡선 하나로 되어 있으므로 성질 (4)의 (i)과 (6)에 의해 그것을 따른 선적분은 $0$이다. 그래서 $g_p(p) = 0$이다.

$x \in U$, $j \in \{1, \dots, n\}$이라 하고 $B(x, \rho) \subseteq U$인 $\rho > 0$을 잡자. $0 < |h| < \rho$라 하자. (4)의 증명 첫 줄처럼 $\sigma_{x,\, x + he_j}$는 $x$에서 $x + he_j$로 가는 $U$ 안의 곡선이다. $\Gamma$가 $p$에서 $x$로 가는 $U$ 안의 곡선열이면, 곡선열 (1), (3)에 의해 $\Gamma$와 $(\sigma_{x,\, x + he_j})$를 이은 곡선열은 $p$에서 $x + he_j$로 가는 $U$ 안의 곡선열이고, 성질 (4)에 의해
$$
\begin{aligned}
&g_p(x + he_j) \\
&\quad = \int_\Gamma F + \int_{\sigma_{x,\, x + he_j}} F \\
&\quad = g_p(x) + \int_{\sigma_{x,\, x + he_j}} F
\end{aligned}
$$
이다. (4)에 의해 $\partial_j g_p(x)$가 있고 $F_j(x)$와 같다. $x$와 $j$는 아무것이나 되므로 퍼텐셜 (1)의 (나)에서 (가)로 가는 방향에 의해 $g_p$는 $F$의 퍼텐셜이다.

(iii) $g$가 $F$의 퍼텐셜이라 하자. $x \in U$이고 $\Gamma$가 $p$에서 $x$로 가는 $U$ 안의 곡선열이면 기본정리 (5)에 의해 $g(x) = g(p) + \int_\Gamma F = g_p(x) + g(p)$이다. 그래서 $c = g(p)$가 조건을 만족한다. 거꾸로 모든 $x$에서 $g(x) = g_p(x) + c$이면 (ii)와 퍼텐셜 (2)의 (i)에 의해 $g$는 퍼텐셜이다. 이때 $x = p$로 두면 $g(p) = 0 + c$이다.

**2의 증명.** (1)에 의해 (가)와 (다)는 같고 (나)이면 (가)이므로, (가)이면 (나)임을 보이면 된다. $U = \emptyset$이면 공집합 위의 함수는 따질 점이 없으므로 퍼텐셜이다. $U \ne \emptyset$이면 $p \in U$를 잡아 (3)의 (ii)를 쓴다. $\blacksquare$
:::

## 예시와 반례

:::example[꺾은선을 따라 적분해 퍼텐셜 구하기]
$U = \mathbb{R}^2$ 위의 $F(x, y) = (y + 1,\ x)$를 봅시다. $h(x, y) = xy + x$의 편도함수는 $y + 1$과 $x$이므로([[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)의 (i), (ii)) $F$에 퍼텐셜이 있고, (1)에 의해 (가)가 성립합니다. $p = (0, 0)$으로 두고 (3)의 $g_p$를 직접 구해 봅시다. $(a, b) \in \mathbb{R}^2$에 대하여 $(0, 0)$, $(a, 0)$, $(a, b)$를 차례로 잇는 꺾은선을 따라 적분합니다. 첫 선분 위의 점은 $(ta, 0)$이고 도함수는 $(a, 0)$이므로 피적분함수는 $(0 + 1) \cdot a + ta \cdot 0 = a$입니다. 둘째 선분 위의 점은 $(a, tb)$이고 도함수는 $(0, b)$이므로 피적분함수는 $(tb + 1) \cdot 0 + a \cdot b = ab$입니다. 그래서 $g_p(a, b) = a + ab$이고, $g_p = h$입니다. (3)의 (iii)에 의해 $F$의 퍼텐셜은 $xy + x + c$ 꼴뿐입니다.
:::

:::counterexample[연결이 아닌 열린집합에서 한 점으로 정한 함수]
$U = B(0_{\mathbb{R}^2}, 1) \cup B(3e_1, 1)$ 위의 영벡터장 $F$를 봅시다. 영벡터장은 모든 곡선 위에서 피적분함수가 값이 $0$인 상수함수이므로([[vector-field-and-line-integral|벡터장의 선적분]]의 (1)) 선적분이 모두 $0$이고([[riemann-integral]]의 (5)), (가)가 성립하며, 퍼텐셜(예: 상수함수 $0$)도 있습니다. 그러나 $p = 0_{\mathbb{R}^2}$로 두면 $3e_1$로 가는 $U$ 안의 곡선열은 없습니다. 그런 곡선열의 상은 [[chain-of-curves|곡선열]]의 (2)에 의해 연결 부분집합인데, [[zero-derivative-on-connected-open-set|연결 열린집합에서 도함수가 0 인 사상]]의 (5)에 의해 두 공은 서로소인 열린집합이어서 두 공에 모두 걸친 $U$의 부분집합은 연결이 아니기 때문입니다([[connected-space|연결공간]]의 정의). 그래서 (3)의 (i)의 앞 문장이 성립하지 않고 $g_p$를 $U$ 전체에서 정할 수 없습니다. (3)에서 연결이라는 가정은 $g_p$를 정하는 데 쓰입니다.
:::

## 확인 질문

:::check[(3)에서 기준점 $p$를 다른 점 $q \in U$로 바꾸면 $g_q$와 $g_p$는 어떤 관계인가?]
둘 다 $F$의 퍼텐셜이므로 (3)의 (iii)을 $g = g_q$에 쓰면 모든 $x \in U$에서 $g_q(x) = g_p(x) + g_q(p)$입니다. $x = q$로 두면 $0 = g_p(q) + g_q(p)$이므로 $g_q(p) = -g_p(q)$이고, $g_q(x) = g_p(x) - g_p(q)$입니다.
:::

:::check[(4)에서 $h$가 $\rho$보다 작다는 조건이 필요한 까닭은 무엇인가?]
$x + he_j$가 $U$에 들어야 $g(x + he_j)$가 정해지고, 선분 곡선 $\sigma_{x,\, x + he_j}$가 $U$ 안에 있어야 $F$의 선적분이 정해지기 때문입니다. $|h| < \rho$이면 그 선분은 볼록인 공 $B(x, \rho)$ 안에 있습니다. 편도함수는 $h$가 $0$ 가까이에서의 차분몫만 보므로 이 조건으로 충분합니다.
:::
