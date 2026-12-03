---
title: 호의 길이 함수
title_en: Arc Length Function
aliases: [호의 길이 함수, 호의 길이로 다시 매기기, 속력이 1인 곡선, arc length function, arc-length parametrization, unit-speed curve]
kind: proposition
field: real-analysis
msc: ["26B15", "53A04"]
level: undergrad
summary: "닫힌구간 위의 연속미분가능한 곡선 γ 에 대하여 s_γ(t) = ∫_a^t ‖γ′‖ 는 연속미분가능하고 단조증가이며 s_γ′ = ‖γ′‖ 이다. 모든 점에서 γ′(t) ≠ 0 이면 s_γ 는 [a, b] 에서 [0, ℓ(γ)] 로 가는 순증가 전단사이고, 그 역함수로 다시 매긴 곡선은 속력이 늘 1 이며 [0, u] 까지의 길이가 u 이다. 속력이 늘 1 인 것은 정확히 s_γ(t) = t − a 일 때이다."
requires: [interval, real-number-arithmetic, order-properties-of-reals, real-valued-function, injective-surjective-bijective, inverse-function, norm-in-inner-product-space, curves-and-mean-value-inequality, continuously-differentiable, derivative, derivative-and-monotonicity, inverse-of-strictly-monotone-function, derivative-of-inverse-function, riemann-integral, oriented-integral, fundamental-theorem-of-calculus-second-form, continuity-agrees-with-analysis, curve-on-a-closed-interval, reparametrization-of-a-curve, length-of-a-curve]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.2.3소절 Path integral of a function, Example 9.2.18 뒤 두 문단 (p.80); 11.4.3소절 The unit circle and polar coordinates 첫 두 문단 (p.167)"
    checked: original
    note: "출처는 단순한 조각마다 매끄러운 경로 γ : [0, r] → ℝⁿ 이 모든 t ∈ [0, r] 에서 ℓ(γ([0, t])) = t 를 만족할 때 호의 길이 매개화(arc-length parametrization)라 하고, γ 가 매끄러우면 미적분의 기본정리에 의해 모든 t 에서 ‖γ′(t)‖ = 1 이라고 적으며 '속력 1 로 곡선을 도는 매개화'로 생각하라고 한다. (4)의 '속력이 늘 1 이면 s_γ(t) = t − a, 거꾸로도'는 같은 계산을 곡선 γ 의 길이로 적은 것이다. 출처는 길이를 상인 집합 γ([0, t]) 에 정하고, 이 항목은 제한한 곡선 γ|_{[a, t]} 의 길이로 적는다. 출처의 그 문단이 적는 것은 호의 길이 매개화의 정의와 ‖γ′‖ = 1 의 계산이다. (3)의 호의 길이로 다시 매기기(γ′ ≠ 0 인 곡선을 s_γ 의 역함수로 다시 매기는 것)와 그것이 속력 1 이라는 것은 이 항목이 역함수의 미분으로 보인다. 출처는 그 문단 끝에서 호의 길이 매개화 γ : [0, r] → ℝⁿ 에 대해 ∫_γ f ds = ∫_0^r f(γ(s)) ds 로 쓰는 것이 흔하다고 적는다. 출처 11.4.3소절(p.167)은 복소수값 곡선의 호의 길이를 ∫_a^b |γ′(t)| dt 로 적고, |ie^{it}| = 1 로 단위원의 둘레 2π 를 계산한 뒤 e^{it} 가 원을 호의 길이로 매개화한다(t 가 단위원 위의 호의 길이를 잰다)고 적는다. 이것은 (4)(속력이 늘 1 이면 s_γ(t) = t − a)와 같은 발상이고, 출처의 곡선은 복소수값이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 길이 계산과 출처 정의를 표본 확인했다."
added: 2026-12-03
---

:::statement
닫힌구간과 구간은 [[interval]]의 것이고, $\mathbb{R}^n$의 노름 $\lVert \cdot \rVert$는 [[norm-in-inner-product-space|내적공간의 노름]]의 것이다. 연속미분가능한 곡선과 그 상수 곡선은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이고, 다시 매긴 곡선과 "끝점을 지키는"은 [[reparametrization-of-a-curve|곡선의 다시 매기기]]의 것이며, 곡선의 길이 $\ell(\gamma)$는 [[length-of-a-curve|곡선의 길이]]의 것이다. 실함수의 미분가능과 도함수는 [[derivative]]의 것이고, 연속미분가능은 [[continuously-differentiable]]의 것이며, 단조증가와 순증가는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다. 방향 있는 적분 $\int_\alpha^\beta f$는 [[oriented-integral]]의 것이다.

**호의 길이 함수.** $a < b$이고 $\gamma : [a, b] \to \mathbb{R}^n$이 $[a, b]$ 위의 연속미분가능한 곡선이라 하자. $t$에서의 값이 $\lVert \gamma'(t) \rVert$인 함수 $[a, b] \to \mathbb{R}$는 연속이므로([[length-of-a-curve|곡선의 길이]]의 정의의 피적분함수) $[a, b]$의 어느 두 점 사이에서도 적분가능하다. 함수 $s_\gamma : [a, b] \to \mathbb{R}$를
$$
s_\gamma(t) = \int_a^t \lVert \gamma'(\tau) \rVert\,d\tau
$$
로 정하고 $\gamma$의 **호의 길이 함수**(arc length function)라 한다. 오른쪽은 방향 있는 적분이고 $t = a$이면 $0$이다. 글자 $\tau$는 이 기호 안에서만 쓰는 적분 변수이다.

다음이 성립한다. 아래에서 $\gamma$는 위와 같다.

1. (끝값과 제한의 길이) $s_\gamma(a) = 0$이고 $s_\gamma(b) = \ell(\gamma)$이다. $a < t \le b$이면 $s_\gamma(t) = \ell(\gamma|_{[a, t]})$이다.
2. (도함수와 단조) $s_\gamma$는 연속미분가능하고 모든 $t \in [a, b]$에서 $s_\gamma'(t) = \lVert \gamma'(t) \rVert$이다. $s_\gamma$는 단조증가이다. $a \le t < t' \le b$이면
   $$
   \begin{aligned}
   s_\gamma(t') - s_\gamma(t) &= \ell(\gamma|_{[t, t']}) \\
   &\ge \lVert \gamma(t') - \gamma(t) \rVert
   \end{aligned}
   $$
   이다. 모든 $t \in [a, b]$에서 $0 \le s_\gamma(t) \le \ell(\gamma)$이다.
3. (**호의 길이로 다시 매기기**) 모든 $t \in [a, b]$에서 $\gamma'(t) \ne 0_{\mathbb{R}^n}$이라 하자. $L = \ell(\gamma)$로 두면 다음이 성립한다.
   - (i) $0 < L$이고, $s_\gamma$는 순증가이며 $s_\gamma([a, b]) = [0, L]$이다. 따라서 $s_\gamma$를 $s_\gamma : [a, b] \to [0, L]$로 보면 전단사이다.
   - (ii) 그 역함수 $h : [0, L] \to [a, b]$는 연속미분가능하고, 모든 $u \in [0, L]$에서 $h'(u) = \lVert \gamma'(h(u)) \rVert^{-1}$이며 $0 < h'(u)$이다. $h(0) = a$, $h(L) = b$이므로 $h$는 끝점을 지키는 다시 매기기이다.
   - (iii) 다시 매긴 곡선 $\gamma \circ h : [0, L] \to \mathbb{R}^n$은 모든 $u \in [0, L]$에서 $\lVert (\gamma \circ h)'(u) \rVert = 1$이고, $\ell(\gamma \circ h) = L$이며, $0 < u \le L$이면 $\ell((\gamma \circ h)|_{[0, u]}) = u$이다.

   $\gamma \circ h$를 $\gamma$를 **호의 길이로 다시 매긴 곡선**이라 한다. 글자 $L$, $h$는 이 번호 안에서만 쓰는 이름이다.
4. (속력이 $1$인 곡선) 모든 $t \in [a, b]$에서 $\lVert \gamma'(t) \rVert = 1$인 것은 정확히 모든 $t \in [a, b]$에서 $s_\gamma(t) = t - a$일 때이다. 그때 $\ell(\gamma) = b - a$이다.
:::

:::english
Let $a < b$ and let $\gamma : [a, b] \to \mathbb{R}^n$ be a continuously differentiable curve on $[a, b]$. The **arc length function** of $\gamma$ is $s_\gamma : [a, b] \to \mathbb{R}$, $s_\gamma(t) = \int_a^t \lVert \gamma'(\tau) \rVert\,d\tau$ (an oriented integral, $0$ at $t = a$).

1. (End values) $s_\gamma(a) = 0$, $s_\gamma(b) = \ell(\gamma)$, and $s_\gamma(t) = \ell(\gamma|_{[a, t]})$ for $a < t \le b$.
2. (Derivative and monotonicity) $s_\gamma$ is continuously differentiable with $s_\gamma'(t) = \lVert \gamma'(t) \rVert$, and it is increasing. For $a \le t < t' \le b$, $s_\gamma(t') - s_\gamma(t) = \ell(\gamma|_{[t, t']}) \ge \lVert \gamma(t') - \gamma(t) \rVert$. Also $0 \le s_\gamma(t) \le \ell(\gamma)$.
3. (**Arc-length reparametrization**) Suppose $\gamma'(t) \ne 0$ for all $t$, and let $L = \ell(\gamma)$.
   - (i) $0 < L$, $s_\gamma$ is strictly increasing and $s_\gamma([a, b]) = [0, L]$, so $s_\gamma : [a, b] \to [0, L]$ is a bijection.
   - (ii) Its inverse $h : [0, L] \to [a, b]$ is continuously differentiable with $h'(u) = \lVert \gamma'(h(u)) \rVert^{-1} > 0$; $h(0) = a$ and $h(L) = b$, so $h$ is an endpoint-preserving reparametrization.
   - (iii) The curve $\gamma \circ h$ has speed $1$ everywhere, $\ell(\gamma \circ h) = L$, and $\ell((\gamma \circ h)|_{[0, u]}) = u$ for $0 < u \le L$.

   $\gamma \circ h$ is called the **arc-length reparametrization** of $\gamma$. The letters $L$, $h$ are used only in this item.
4. (Unit speed) $\lVert \gamma'(t) \rVert = 1$ for all $t$ exactly when $s_\gamma(t) = t - a$ for all $t$; then $\ell(\gamma) = b - a$.
:::

## 직관

$s_\gamma(t)$는 시각 $a$부터 $t$까지 점이 움직인 거리를 적은 "주행 거리계"입니다. 거리계는 뒤로 가지 않으므로 $s_\gamma$는 단조증가이고, 그 증가 속도가 바로 속력 $\lVert \gamma'(t) \rVert$입니다.

점이 한 번도 멈추지 않으면($\gamma'(t) \ne 0$) 거리계의 눈금은 서로 다른 시각에 늘 다른 값을 가리키므로, 거꾸로 "거리 $u$를 움직인 시각" $h(u)$를 읽을 수 있습니다. 시각 대신 거리를 매개변수로 쓰면 점은 늘 속력 $1$로 움직입니다. 점이 어느 시간 동안 멈춰 있으면 그동안 거리계가 같은 값에 머물러 $s_\gamma$가 단사가 아니게 됩니다.

## 증명

:::idea
$s_\gamma$는 미적분의 기본정리 둘째 꼴의 $F$이고, (1), (2)는 그것과 곡선의 길이의 쪼개기입니다. (3)은 도함수가 양수인 함수의 역함수의 미분, (4)는 도함수가 같은 두 함수의 차가 상수라는 사실입니다.
:::

:::proof
"길이 (n)"은 [[length-of-a-curve|곡선의 길이]]의 번호이고, "둘째 꼴 (n)"은 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 둘째 꼴]]의 번호이다. 길이의 정의의 피적분함수 $v_\gamma$, 곧 $v_\gamma(t) = \lVert \gamma'(t) \rVert$는 해석학 입문의 뜻의 연속함수이다(길이의 증명의 첫 문단, [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)).

**1의 증명.** 둘째 꼴을 $I = [a, b]$, $f = v_\gamma$, 밑점 $p = a$에 쓰면 $s_\gamma$는 그 항목의 $F$이다. 둘째 꼴 (6)에 의해 $s_\gamma(a) = 0$이다. $a < t \le b$이면 방향 있는 적분의 정의에 의해 $s_\gamma(t)$는 $[a, t]$ 위의 리만 적분 $\int_a^t v_\gamma$이고, 길이 (2)에 의해 이것은 $\ell(\gamma|_{[a, t]})$이다. $t = b$이면 $\gamma|_{[a, b]} = \gamma$이므로 $s_\gamma(b) = \ell(\gamma)$이다.

**2의 증명.** 둘째 꼴 (4)에 의해 $s_\gamma$는 미분가능하고 $s_\gamma' = v_\gamma$이며 연속미분가능하다. 모든 $t$에서 $0 \le v_\gamma(t)$이므로([[norm-in-inner-product-space|노름]]의 (1)) [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $s_\gamma$는 단조증가이다. $a \le t < t' \le b$이면 둘째 꼴 (1)에 의해 $s_\gamma(t') - s_\gamma(t) = \int_t^{t'} v_\gamma$이고, 길이 (2)에 의해 이것은 $\ell(\gamma|_{[t, t']})$이며 $\lVert \gamma(t') - \gamma(t) \rVert$ 이상이다. 단조증가와 (1)에 의해 $0 = s_\gamma(a) \le s_\gamma(t) \le s_\gamma(b) = \ell(\gamma)$이다.

**3의 증명.** (i): 노름 (1)에 의해 모든 $t$에서 $0 < v_\gamma(t) = s_\gamma'(t)$이므로 도함수와 증가·감소의 (4)에 의해 $s_\gamma$는 순증가이다. 따라서 $L = s_\gamma(b) > s_\gamma(a) = 0$이다. $s_\gamma$는 연속이므로 [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (4)에 의해 $s_\gamma([a, b])$는 구간이다. (2)에 의해 $s_\gamma([a, b]) \subseteq [0, L]$이다. 거꾸로 $0 \le y \le L$이면, $y = 0$이나 $y = L$은 $s_\gamma(a)$, $s_\gamma(b)$이고, $0 < y < L$이면 $0$과 $L$이 구간 $s_\gamma([a, b])$의 원소이므로 [[interval]]의 정의의 (ii)에 의해 $y \in s_\gamma([a, b])$이다. 따라서 $s_\gamma([a, b]) = [0, L]$이고, 순단조함수의 역함수의 (2)에 의해 $s_\gamma : [a, b] \to [0, L]$은 전단사이다.

(ii): [[derivative-of-inverse-function|역함수의 미분]]의 (2)를 $I = [a, b]$, $J = [0, L]$, $f = s_\gamma$에 쓴다. $s_\gamma$는 순단조인 전사이고 미분가능한 함수이며 모든 $t$에서 $s_\gamma'(t) \ne 0$이므로, 역함수 $h$는 미분가능하고 $h'(u) = s_\gamma'(h(u))^{-1} = v_\gamma(h(u))^{-1}$이며, $s_\gamma$가 연속미분가능하므로 $h$도 연속미분가능하다. $0 < v_\gamma(h(u))$이므로 $0 < h'(u)$이다([[order-properties-of-reals|실수의 순서 성질]]). $s_\gamma(a) = 0$, $s_\gamma(b) = L$이므로 $h(0) = a$, $h(L) = b$이다.

(iii): [[reparametrization-of-a-curve|곡선의 다시 매기기]]의 (1)에 의해 $(\gamma \circ h)'(u) = h'(u)\gamma'(h(u))$이고, 노름 (3)에 의해 $\lVert (\gamma \circ h)'(u) \rVert = h'(u)\,v_\gamma(h(u)) = 1$이다. 길이 (5)의 (ii)에 의해 $\ell(\gamma \circ h) = \ell(\gamma) = L$이다. $0 < u \le L$이면 길이 (2)에 의해 $\ell((\gamma \circ h)|_{[0, u]}) = \int_0^u 1\,d\tau = u$이다([[riemann-integral]]의 (5)).

**4의 증명.** 모든 $t$에서 $v_\gamma(t) = 1$이라 하자. $t$에서의 값이 $t - a$인 함수 $g : [a, b] \to \mathbb{R}$는 미분가능하고 $g' = 1$이다([[continuously-differentiable|연속미분가능한 함수]]의 (4)). (2)에 의해 $s_\gamma' = v_\gamma = g'$이므로 도함수와 증가·감소의 (2)에 의해 $s_\gamma - g$는 상수함수이고, $t = a$에서 값이 $0 - 0 = 0$이므로 모든 $t$에서 $s_\gamma(t) = t - a$이다. 거꾸로 모든 $t$에서 $s_\gamma(t) = t - a$이면 $s_\gamma = g$이므로 (2)에 의해 $v_\gamma(t) = s_\gamma'(t) = g'(t) = 1$이다. 그때 (1)에 의해 $\ell(\gamma) = s_\gamma(b) = b - a$이다. $\blacksquare$
:::

## 예시와 반례

:::example[선분 곡선의 호의 길이]
$p \ne q$이면 $\sigma_{p,q}'(t) = q - p$이므로 $s_{\sigma_{p,q}}(t) = t\lVert q - p \rVert$이고 $L = \lVert q - p \rVert$입니다. 역함수는 $h(u) = u L^{-1}$이고, 호의 길이로 다시 매긴 곡선은 $u \in [0, L]$에서 값이 $p + uL^{-1}(q - p)$인 곡선입니다. 방향 벡터 $L^{-1}(q - p)$는 단위벡터이므로 속력이 $1$입니다.
:::

:::counterexample[멈추는 곡선]
상수 곡선 $\gamma$는 $\gamma' = 0_{\mathbb{R}^n}$이므로 $s_\gamma$가 늘 $0$이고 단사가 아닙니다. $\ell(\gamma) = 0$이라 $[0, \ell(\gamma)]$는 닫힌구간도 아닙니다. 상수가 아니어도, $t \in [-1, 1]$에서 값이 $(t^3, 0)$인 곡선은 $t = 0$에서만 도함수가 $0$이고 $s_\gamma$는 순증가이지만, 그 역함수는 $s_\gamma(0)$에서 미분가능하지 않습니다([[derivative-of-inverse-function|역함수의 미분]]의 (3)). (3)의 가정 $\gamma' \ne 0$은 역함수의 미분가능성에 쓰입니다.
:::

## 확인 질문

:::check[$s_\gamma$는 언제 순증가인가?]
(3)의 (i)에 의해 $\gamma'$이 어디서도 $0_{\mathbb{R}^n}$이 아니면 순증가입니다. 예시 '멈추는 곡선'의 둘째 곡선처럼 $\gamma'$이 한 점에서만 $0$이어도 순증가일 수 있습니다.
:::

:::check[호의 길이로 다시 매긴 곡선의 상은 $\gamma$의 상과 같은가?]
그렇습니다. $h$는 끝점을 지키는 다시 매기기이므로 [[reparametrization-of-a-curve|곡선의 다시 매기기]]의 (2)의 (i)에 의해 시작점, 끝점, 상이 $\gamma$의 것과 같습니다.
:::
