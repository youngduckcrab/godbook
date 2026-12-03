---
title: 다시 매기기와 선적분
title_en: Reparametrization and Line Integrals
aliases: [다시 매기기와 선적분, 선적분의 매개화 무관성, 조각마다 연속미분가능한 곡선을 따른 선적분, reparametrization invariance of line integrals, line integral along a piecewise continuously differentiable curve]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "곡선 γ 를 연속미분가능한 함수 h 로 다시 매긴 곡선을 따른 벡터장의 선적분은 h(c) 에서 h(d) 까지의 방향 있는 적분이다. 그래서 끝점을 지키면 값이 그대로, 끝점을 맞바꾸면 부호가 바뀌고, h(c) = h(d) 이면 0 이며, h 가 단조이거나 전단사일 필요가 없다. 같은 선분을 다른 구간 위에서 일차로 따라가는 곡선과 선분 곡선의 선적분이 같고, 선분을 둘로 쪼갤 수 있으며, 조각마다 연속미분가능한 곡선을 따른 선적분은 분할에 무관하다."
requires: [interval, real-number-arithmetic, order-properties-of-reals, mathematical-induction, real-function-space, standard-inner-product, inner-product-space, continuously-differentiable, continuity-agrees-with-analysis, curves-and-mean-value-inequality, refinement-of-a-partition, riemann-integral, oriented-integral, change-of-variables, splitting-and-shifting-finite-sums, curve-on-a-closed-interval, chain-of-curves, reparametrization-of-a-curve, piecewise-continuously-differentiable-curve, length-of-a-curve, vector-field-and-line-integral, properties-of-line-integrals]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.2.1소절 Piecewise smooth paths, Example 9.2.2 (p.71), Definition 9.2.5 (p.73); 9.2.2소절 Path integral of a one-form, Definition 9.2.9 의 조각마다 매끄러운 경로 문단 (p.74), Proposition 9.2.10 앞 문단 (p.75), Example 9.2.11 (p.75), Proposition 9.2.12 와 증명 (p.76), Example 9.2.13 (p.77); 9.2.4소절 Exercises, Exercise 9.2.4 (p.81)"
    checked: original
    note: "출처 Definition 9.2.5 는 다시 매기기 h : [c, d] → [a, b] 를 h′(t) ≠ 0 인 연속미분가능한 전단사로 정하고, h 가 순증가이면 방향을 지킨다(preserve orientation), 그렇지 않으면 방향을 뒤집는다(reverse orientation)고 한다. 출처 Proposition 9.2.12 는 이런 다시 매기기에서 ∫_{γ∘h} ω 가 방향을 지키면 ∫_γ ω, 뒤집으면 −∫_γ ω 라고 진술하고, γ 와 h 가 매끄럽고 h 가 방향을 지키는 경우를 치환적분으로 증명한 뒤 나머지를 Exercise 9.2.4 로 남긴다. (1)은 같은 치환적분을 h 가 연속미분가능하기만 하면 되는 꼴로 쓴 것이고, (2)는 h 의 단조성이나 h′ ≠ 0 없이 끝점의 값만으로 그 결론을 얻는다. 출처 Example 9.2.11 은 원을 한 번 도는 두 매개화 γ(t) = (cos t, sin t), α(t) = (cos 2πt, sin 2πt) 를 따른 적분이 모두 2π 이고, 방향을 뒤집는 β(t) = (cos(−t), sin(−t)) (t ∈ [0, 2π]) 를 따른 적분이 −2π 임을 계산한다. (3)은 선분에 대한 같은 종류의 사실이다. 출처는 조각마다 매끄러운 경로를 따른 적분을 γ 가 미분가능하지 않은 점만으로 된 가장 작은 분할로 정하고(Definition 9.2.9 의 조각마다 매끄러운 경로 문단), Proposition 9.2.10 앞 문단에서 그 명제가 아무 분할을 써도 된다는 것을 정당화한다고 적는다. (4)는 아무 두 분할에서 값이 같음을 점을 하나씩 더하는 귀납으로 증명하고, 가장 작은 분할을 쓰지 않는다. 반례 '상과 끝점이 같아도 값이 다를 수 있다'는 출처 Example 9.2.13 과 같은 발상이다. 출처는 단위원을 한 번 도는 경로와 두 번 도는 경로가 상이 같은데 −y dx + x dy 의 적분이 2π, 4π 로 다르다는 것을 보이고, 이 반례는 출처 Example 9.2.2 의 단위 정사각형 둘레와 같은 꺾은선을 한 번 돈 것과 돌고 되돌아온 것을 비교한다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 '선형성과 어림은 명제로 없다'를 Lebl II 9.2절에서 다시 찾고, 다시 매기기 정리를 끝값만 쓰는 치환으로 대조해 표본 확인했다."
added: 2026-12-03
---

:::statement
벡터장과 그 선적분 $\int_\gamma F$, $\int_\Gamma F$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이다. 연속미분가능한 곡선, 그 시작점, 끝점, 상, 선분 곡선 $\sigma_{p,q}$는 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이고, 곡선열은 [[chain-of-curves|곡선열]]의 것이며, 다시 매긴 곡선 $\gamma \circ h$, "끝점을 지키는", "끝점을 맞바꾸는", 일차 다시 매기기는 [[reparametrization-of-a-curve|곡선의 다시 매기기]]의 것이다. 조각마다 연속미분가능한 곡선과 $\gamma_P$는 [[piecewise-continuously-differentiable-curve|조각마다 연속미분가능한 곡선]]의 것이고, 방향 있는 적분 $\int_\alpha^\beta f$는 [[oriented-integral|방향 있는 적분]]의 것이다. 아래에서 $n$은 자연수, $U$는 $\mathbb{R}^n$의 열린집합, $F$는 $U$ 위의 벡터장이다.

1. (다시 매기기) $a < b$이고 $\gamma : [a, b] \to \mathbb{R}^n$이 $U$ 안의 연속미분가능한 곡선이라 하고, $t$에서의 값이 $\langle F(\gamma(t)), \gamma'(t) \rangle$인 연속함수 $[a, b] \to \mathbb{R}$를 이 번호와 (2) 안에서 $w$로 쓰자. $c < d$인 실수 $c$, $d$와 함수 $h : [c, d] \to [a, b]$가 있어 $h$를 $[c, d]$ 위의 실함수로 본 것이 연속미분가능하면, $\gamma \circ h$는 $U$ 안의 연속미분가능한 곡선이고
   $$
   \int_{\gamma \circ h} F = \int_{h(c)}^{h(d)} w
   $$
   이다. 오른쪽은 방향 있는 적분이다. $h$가 단조이거나 전단사이거나 $h'$이 $0$이 아닐 필요는 없다.
2. (끝점의 값) (1)의 $\gamma$와 $h$에 대하여 다음이 성립한다.
   - (i) $h$가 끝점을 지키면, 곧 $h(c) = a$이고 $h(d) = b$이면 $\int_{\gamma \circ h} F = \int_\gamma F$이다.
   - (ii) $h$가 끝점을 맞바꾸면, 곧 $h(c) = b$이고 $h(d) = a$이면 $\int_{\gamma \circ h} F = -\int_\gamma F$이다.
   - (iii) $h(c) = h(d)$이면 $\int_{\gamma \circ h} F = 0$이다.
3. (같은 선분의 다른 매개화) $p$, $q \in \mathbb{R}^n$이고 $c < d$이며, 곡선 $\eta : [c, d] \to \mathbb{R}^n$이 모든 $s \in [c, d]$에서
   $$
   \begin{aligned}
   &\eta(s) \\
   &= p + (s - c)(d - c)^{-1}(q - p)
   \end{aligned}
   $$
   를 만족한다고 하자. 그러면 $\eta$는 $\sigma_{p,q}$를 끝점을 지키는 일차 다시 매기기로 다시 매긴 곡선이고, $\eta$와 $\sigma_{p,q}$는 시작점 $p$, 끝점 $q$와 상이 같은 연속미분가능한 곡선이다. $\eta$가 $U$ 안의 곡선이면(곧 $\sigma_{p,q}$가 $U$ 안의 곡선이면)
   $$
   \int_\eta F = \int_{\sigma_{p,q}} F = -\int_{\sigma_{q,p}} F
   $$
   이다.
4. (조각마다 연속미분가능한 곡선) $a < b$이고 곡선 $\gamma : [a, b] \to \mathbb{R}^n$이 $[a, b]$의 분할 $P$에 대해서도 분할 $T$에 대해서도 조각마다 연속미분가능하며 $\gamma([a, b]) \subseteq U$라 하자. 그러면 $\gamma_P$와 $\gamma_T$는 $U$ 안의 곡선열이고
   $$
   \int_{\gamma_P} F = \int_{\gamma_T} F
   $$
   이다. 이 공통값을 $\int_\gamma F$로 쓰고 $\gamma$를 따른 $F$의 선적분이라 한다. $\gamma$가 연속미분가능한 곡선이면 이것은 [[vector-field-and-line-integral|벡터장의 선적분]]의 정의에서 정한 $\int_\gamma F$와 같다.
5. (선분 쪼개기) $p$, $q \in \mathbb{R}^n$이고 $\sigma_{p,q}$가 $U$ 안의 곡선이라 하자. $0 < s < 1$이고 $r = (1 - s)p + sq$이면 $\sigma_{p,r}$와 $\sigma_{r,q}$는 $U$ 안의 곡선이고
   $$
   \int_{\sigma_{p,q}} F = \int_{\sigma_{p,r}} F + \int_{\sigma_{r,q}} F
   $$
   이다.
:::

:::english
Let $U \subseteq \mathbb{R}^n$ be open and $F$ a vector field on $U$.

1. (Reparametrization) Let $\gamma : [a, b] \to \mathbb{R}^n$ be a continuously differentiable curve in $U$ and $w(t) = \langle F(\gamma(t)), \gamma'(t) \rangle$. If $h : [c, d] \to [a, b]$ is continuously differentiable, then $\gamma \circ h$ is a continuously differentiable curve in $U$ and $\int_{\gamma \circ h} F = \int_{h(c)}^{h(d)} w$ (an oriented integral). $h$ need not be monotone, bijective, or have nonzero derivative.
2. (Endpoint values) (i) If $h(c) = a$ and $h(d) = b$, then $\int_{\gamma \circ h} F = \int_\gamma F$. (ii) If $h(c) = b$ and $h(d) = a$, then $\int_{\gamma \circ h} F = -\int_\gamma F$. (iii) If $h(c) = h(d)$, then $\int_{\gamma \circ h} F = 0$.
3. (Another parametrization of a segment) If $\eta : [c, d] \to \mathbb{R}^n$ satisfies $\eta(s) = p + (s - c)(d - c)^{-1}(q - p)$, then $\eta$ is $\sigma_{p,q}$ reparametrized by an endpoint-preserving linear reparametrization, the two curves have the same initial point, terminal point and image, and if they lie in $U$ then $\int_\eta F = \int_{\sigma_{p,q}} F = -\int_{\sigma_{q,p}} F$.
4. (Piecewise continuously differentiable curves) If $\gamma$ is piecewise continuously differentiable with respect to partitions $P$ and $T$ and its image lies in $U$, then $\int_{\gamma_P} F = \int_{\gamma_T} F$; this common value is denoted $\int_\gamma F$, and agrees with the earlier definition when $\gamma$ is continuously differentiable.
5. (Splitting a segment) If $\sigma_{p,q}$ lies in $U$, $0 < s < 1$ and $r = (1 - s)p + sq$, then $\int_{\sigma_{p,q}} F = \int_{\sigma_{p,r}} F + \int_{\sigma_{r,q}} F$.
:::

## 직관

선적분은 점이 지나간 자리에서 힘이 한 일입니다. 다시 매기기는 같은 길을 다른 시간표로 지나는 것이고, (1)은 그 일이 "길 위에서 $h(c)$에 해당하는 자리부터 $h(d)$에 해당하는 자리까지" 한 일과 같다는 것입니다. 도중에 되돌아가면 되돌아가는 동안 한 일은 부호가 반대이므로, 같은 구간을 오간 몫은 서로 지워집니다. 그래서 끝점의 값만 남습니다((2)).

[[length-of-a-curve|곡선의 길이]]와 [[line-integral-of-a-function|함수의 선적분]]은 그렇지 않았습니다. 그 피적분함수에는 $|h'(s)|$가 들어가 오가는 몫이 지워지지 않고 더해지므로, 값이 그대로라는 것을 보이려고 1단원은 $h'$의 부호가 한쪽이라는 조건을 두었습니다. 벡터장의 선적분에는 $h'(s)$가 부호와 함께 들어갑니다.

(3)에 의해 같은 선분을 어느 구간 위에서 일차로 따라가든 선적분은 선분 곡선의 것과 같습니다. 그래서 두 곡선열에 같은 선분을 반대 방향으로 따라가는 곡선이 하나씩 들어 있으면 그 두 항은 서로 지워집니다.

## 증명

:::idea
다시 매긴 곡선의 도함수는 $h'(s)\gamma'(h(s))$이므로 피적분함수는 $w(h(s))h'(s)$이고, 이것은 치환적분의 왼쪽 꼴입니다. 치환적분은 $h$가 단조이기를 요구하지 않습니다. 분할에 무관하다는 것은 점을 하나씩 더하는 세분에 대한 귀납과 쪼개기입니다.
:::

:::hint
(5)에서는 $\sigma_{p,q}$를 $s$에서 쪼갠 두 제한이 각각 (3)의 꼴, 곧 $\sigma_{p,r}$와 $\sigma_{r,q}$를 일차로 다시 매긴 곡선임을 확인합니다. $r - p = s(q - p)$이고 $q - r = (1 - s)(q - p)$입니다.
:::

:::proof
"닫힌 곡선 ($n$)", "다시 매기기 ($n$)", "조각 ($n$)", "세분 ($n$)", "성질 ($n$)", "선적분 ($n$)"은 차례로 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]], [[reparametrization-of-a-curve|곡선의 다시 매기기]], [[piecewise-continuously-differentiable-curve|조각마다 연속미분가능한 곡선]], [[refinement-of-a-partition|분할의 세분]], [[properties-of-line-integrals|선적분의 성질]], [[vector-field-and-line-integral|벡터장의 선적분]]의 번호이다. 실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]으로 한다.

**1의 증명.** 선적분 (1)에 의해 $w$는 연속이다. 다시 매기기 (1)에 의해 $\gamma \circ h$는 $[c, d]$ 위의 연속미분가능한 곡선이고, 모든 $s$에서 $(\gamma \circ h)'(s) = h'(s)\,\gamma'(h(s))$이며, 상은 $\gamma$의 상의 부분집합이므로 $U$ 안의 곡선이다. 표준내적은 내적이므로([[standard-inner-product|표준내적]]의 (1), [[inner-product-space|내적과 내적공간]]) 둘째 자리의 실수배를 밖으로 꺼낼 수 있고, $\gamma \circ h$를 따른 피적분함수의 $s$에서의 값은
$$
\begin{aligned}
&\langle F(\gamma(h(s))), h'(s)\,\gamma'(h(s)) \rangle \\
&\quad = w(h(s))\,h'(s)
\end{aligned}
$$
이다. [[change-of-variables|치환적분]]의 (1)을 그 항목의 $[a, b]$ 자리에 $[c, d]$, $g$ 자리에 $h$, $[c, d]$ 자리에 $[a, b]$, $f$ 자리에 $w$를 두고 쓰면($w$는 [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)에 의해 해석학 입문의 뜻으로도 연속함수이고, 모든 $s$에서 $h(s) \in [a, b]$이다)
$$
\int_c^d w(h(s))\,h'(s)\,ds = \int_{h(c)}^{h(d)} w
$$
이다. 치환적분의 (1)은 $h$의 단조성을 요구하지 않는다.

**2의 증명.** (i): (1)의 오른쪽은 $\int_a^b w = \int_\gamma F$이다. (ii): (1)의 오른쪽은 $\int_b^a w$이고, [[oriented-integral|방향 있는 적분]]의 (1)에 의해 이것은 $-\int_a^b w = -\int_\gamma F$이다. (iii): 방향 있는 적분의 정의에 의해 $\int_{h(c)}^{h(c)} w = 0$이다.

**3의 증명.** 다시 매기기 (3)을 그 항목의 $[a, b]$ 자리에 $[0, 1]$을 두고 쓰면 $\rho = (1 - 0)(d - c)^{-1} = (d - c)^{-1}$은 양수이고, $s$에서의 값이 $\lambda(s) = 0 + (s - c)\rho$인 함수 $\lambda : [c, d] \to [0, 1]$은 연속미분가능하며 끝점을 지킨다. 닫힌 곡선 (3)에 의해 $\sigma_{p,q}(\lambda(s)) = p + \lambda(s)(q - p) = \eta(s)$이므로 $\eta = \sigma_{p,q} \circ \lambda$이다. 다시 매기기 (1), (2)의 (i)에 의해 $\eta$는 연속미분가능한 곡선이고 $\sigma_{p,q}$와 시작점, 끝점, 상이 같다. 상이 같으므로 $\eta$가 $U$ 안의 곡선인 것은 정확히 $\sigma_{p,q}$가 그럴 때이다. 그때 (2)의 (i)에 의해 $\int_\eta F = \int_{\sigma_{p,q}} F$이다. 닫힌 곡선 (4)에 의해 $\sigma_{q,p} = (\sigma_{p,q})^-$이고 성질 (5)에 의해 $\int_{\sigma_{q,p}} F = -\int_{\sigma_{p,q}} F$이다.

**4의 증명.** 조각 (1)에 의해 $\gamma_P$는 곡선열이고 그 상은 $\gamma([a, b]) \subseteq U$이므로 $U$ 안의 곡선열이다. $T$와 아래의 분할 $R$에서도 같다.

먼저, $\gamma$가 $P$에 대해 조각마다 연속미분가능하고 $R$이 $P$의 세분이면 $\int_{\gamma_R} F = \int_{\gamma_P} F$임을 $R - P$의 원소의 개수 $e$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. 조각 (3)의 (ii)에 의해 $\gamma$는 $R$에 대해서도 조각마다 연속미분가능하다. $e = 0$이면 세분 (1)에 의해 $R = P$이다. $e$에서 성립한다고 하고 $R - P$의 원소가 $e + 1$개라 하자. 세분 (4)에 의해 $R - P$의 원소 $y$가 있고, $R' = R - \{y\}$는 $P$의 세분이며 $R' - P$의 원소는 $e$개이고, $R = R' \cup \{y\}$이다. $\gamma$는 $R'$에 대해 조각마다 연속미분가능하다(조각 (3)의 (ii)). $R'$의 점을 $z_0, \dots, z_m$이라 하고 $z_{k-1} < y < z_k$라 하면, 조각 (3)의 (i)에 의해 $\gamma_R$는 $\gamma_{R'}$의 $k$번째 곡선 $\gamma|_{[z_{k-1}, z_k]}$ 자리에 그것을 $[z_{k-1}, y]$와 $[y, z_k]$로 제한한 두 곡선을 차례로 넣은 곡선열이다. 성질 (3)에 의해 그 두 곡선을 따른 선적분의 합은 $\int_{\gamma|_{[z_{k-1}, z_k]}} F$이고 나머지 곡선은 그대로이므로, [[splitting-and-shifting-finite-sums|유한 합의 쪼개기와 첨자 옮기기]]의 (4)에 의해 $\int_{\gamma_R} F = \int_{\gamma_{R'}} F$이다. 귀납 가정에 의해 이것은 $\int_{\gamma_P} F$이다.

이제 세분 (2)에 의해 $P \cup T$는 $P$와 $T$의 공통 세분이고, 위의 것을 $P$와 $T$에 각각 쓰면 $\int_{\gamma_P} F = \int_{\gamma_{P \cup T}} F = \int_{\gamma_T} F$이다. $\gamma$가 연속미분가능한 곡선이면 조각 (2)에 의해 $\gamma$는 분할 $\{a, b\}$에 대해 조각마다 연속미분가능하고 $\gamma_{\{a, b\}} = (\gamma)$이므로, 성질 (4)의 (i)에 의해 공통값은 정의의 $\int_\gamma F$이다.

**5의 증명.** $q - r = q - (1 - s)p - sq = (1 - s)(q - p)$이고 $r - p = s(q - p)$이다. 성질 (3)에 의해
$$
\begin{aligned}
\int_{\sigma_{p,q}} F &= \int_{\sigma_{p,q}|_{[0, s]}} F \\
&\quad + \int_{\sigma_{p,q}|_{[s, 1]}} F
\end{aligned}
$$
이다. $t \in [0, s]$이면 $\sigma_{p,q}(t) = p + t(q - p) = p + (t - 0)(s - 0)^{-1}(r - p)$이므로 $\sigma_{p,q}|_{[0, s]}$는 (3)의 $\eta$를 $p$, $r$, $[c, d] = [0, s]$로 쓴 것이다. $t \in [s, 1]$이면
$$
\begin{aligned}
&\sigma_{p,q}(t) \\
&\quad = r + (t - s)(q - p) \\
&\quad = r + (t - s)(1 - s)^{-1}(q - r)
\end{aligned}
$$
이므로 $\sigma_{p,q}|_{[s, 1]}$는 (3)의 $\eta$를 $r$, $q$, $[c, d] = [s, 1]$로 쓴 것이다. 두 제한은 $\sigma_{p,q}$의 상의 부분집합을 상으로 가지므로 $U$ 안의 곡선이고, (3)에 의해 $\sigma_{p,r}$와 $\sigma_{r,q}$는 각각 그것과 상이 같아 $U$ 안의 곡선이며 선적분이 같다. $\blacksquare$
:::

## 예시와 반례

:::example[되돌아가도 값은 그대로]
$U = \mathbb{R}^2$, $F$가 값이 $e_1 = (1, 0)$인 상수 사상이고 $\gamma = \sigma_{(0,0),(1,0)}$이라 합시다. $\gamma(t) = (t, 0)$, $\gamma'(t) = (1, 0)$이므로 (1)의 $w$는 값이 $1$인 상수함수이고 $\int_\gamma F = 1$입니다.

$h(s) = s(2s - 1)^2$으로 정한 $h : [0, 1] \to [0, 1]$은 $h(0) = 0$, $h(1) = 1$이므로 끝점을 지키지만, $0$에서 $2/27$까지 올랐다가 $0$으로 내려온 뒤 $1$까지 오릅니다. 그래도 (1)에 의해 $\int_{\gamma \circ h} F = \int_0^1 w = 1$입니다. 직접 계산하면 $(\gamma \circ h)'(s) = (h'(s), 0)$이므로 $\int_0^1 h'(s)\,ds = h(1) - h(0) = 1$로 같습니다. 반면 길이는 [[length-of-a-curve|곡선의 길이]]의 (5)의 (i)에 의해 $\ell(\gamma \circ h) = \int_0^1 |h'(s)|\,ds$이고, 오르내린 양을 모두 더한 $2/27 + 2/27 + 1 = 31/27$로 $1$보다 큽니다.

$h(s) = 4s(1 - s)$로 정한 $h : [0, 1] \to [0, 1]$은 $h(0) = h(1) = 0$이므로 $\gamma \circ h$는 $(0, 0)$에서 $(1, 0)$까지 갔다가 돌아오는 닫힌 곡선이고, (2)의 (iii)에 의해 $\int_{\gamma \circ h} F = 0$입니다.
:::

:::example[세로 선분을 다른 구간에서 따라가기]
$(2, 1)$에서 $(2, 4)$로 가는 세로 선분을 $[1, 3]$ 위에서 $\eta(s) = (2, 1) + (s - 1)2^{-1}(0, 3) = (2, (3s - 1)/2)$로 따라가 봅시다. $P(x, y) = 0$, $Q(x, y) = xy$인 $U = \mathbb{R}^2$ 위의 벡터장에 대하여 $\eta'(s) = (0, 3/2)$이므로
$$
\begin{aligned}
\int_\eta Q\,dy &= \int_1^3 2 \cdot \frac{3s - 1}{2} \cdot \frac{3}{2}\,ds \\
&= \frac{3}{2} \int_1^3 (3s - 1)\,ds \\
&= \frac{3}{2} \cdot 10 = 15
\end{aligned}
$$
입니다. 선분 곡선 $\sigma_{(2,1),(2,4)}(t) = (2, 1 + 3t)$로는 $\int_0^1 2(1 + 3t) \cdot 3\,dt = 6 \cdot (1 + 3/2) = 15$로 (3)대로 같습니다.
:::

:::counterexample[상과 끝점이 같아도 값이 다를 수 있다]
(2)는 같은 곡선 $\gamma$를 다시 매긴 곡선에 대한 것입니다. 상과 시작점·끝점이 같다는 것만으로는 선적분이 같지 않습니다. $U = \mathbb{R}^2$, $P(x, y) = -y$, $Q = 0$이라 하고 $\Gamma$를 $(0, 0)$, $(1, 0)$, $(1, 1)$, $(0, 1)$, $(0, 0)$을 차례로 잇는 꺾은선이라 합시다. 위 변 $(1 - t, 1)$에서만 피적분함수가 $P(1 - t, 1) \cdot (-1) = (-1)(-1) = 1$이고 나머지 세 변에서는 피적분함수가 $0$이므로 $\int_\Gamma P\,dx = 1$입니다. $\Gamma$와 그 뒤집은 곡선열 $\Gamma^-$를 이은 곡선열 $\Delta$는 $\Gamma$와 상이 같고 시작점과 끝점도 모두 $(0, 0)$이지만, [[properties-of-line-integrals|선적분의 성질]]의 (4), (5)에 의해 $\int_\Delta P\,dx = 1 - 1 = 0$입니다.
:::

## 확인 질문

:::check[$h : [0, 1] \to [a, b]$가 연속미분가능하고 $h(0) = h(1) = b$이면 $\int_{\gamma \circ h} F$는 얼마인가?]
$0$입니다. $h(0) = h(1)$이므로 (2)의 (iii)에 해당합니다. $h$가 어디까지 가든 상관없습니다.
:::

:::check[(4)에서 분할 $P$의 작은 구간 하나로 $\gamma$를 제한한 곡선이 상수 곡선이면 어떻게 되는가?]
그 곡선을 따른 선적분은 [[properties-of-line-integrals|선적분의 성질]]의 (6)에 의해 $0$이므로 합에 아무것도 더하지 않습니다. 곡선이 잠시 멈춰 있어도 선적분은 그대로입니다.
:::
